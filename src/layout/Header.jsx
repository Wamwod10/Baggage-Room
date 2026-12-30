import { useEffect, useState } from "react";
import {
  Bell,
  CalendarClock,
  ChevronDown,
  Languages,
  Menu,
  Search,
  SunMoon,
  Keyboard,
  Gamepad2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/AuthContext";
import baggageService from "../services/baggageService";
import notificationService from "../services/notificationService";
import settingsService from "../services/settingsService";
import { ALL_BRANCHES_LABEL, getBranchNames } from "../utils/branches";
import { getPaymentLabel } from "../utils/paymentLabels";
import { useTranslation } from "../i18n/useTranslation";
import { LANGUAGE_OPTIONS } from "../i18n/translations";
import { getTashkentClock } from "../utils/formatDate";
import BackgroundPicker from "../components/BackgroundPicker/BackgroundPicker";
import ConnectionStatus from "../components/ConnectionStatus/ConnectionStatus";
import "./header.scss";

const asArray = (value) => (Array.isArray(value) ? value : []);
const languageLabels = {
  uzLatn: "O'zbekcha",
  uzCyrl: "Ўзбекча",
  ru: "Русский",
};

export default function Header({ onMenuClick, onShortcutsOpen }) {
  const { t, language, setLanguage } = useTranslation();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const navigate = useNavigate();
  const { user, activeBranch, effectiveBranch, isSuperAdmin, setActiveBranch } =
    useAuth();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [results, setResults] = useState([]);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [headerAlerts, setHeaderAlerts] = useState([]);

  useEffect(() => {
    let disposed = false;
    let timerId = null;
    let loading = false;
    let controller = null;

    const loadAlerts = async () => {
      if (disposed || document.hidden || loading) return;

      loading = true;
      controller = new AbortController();
      try {
        const alerts = await notificationService.getSmartAlerts(effectiveBranch, { signal: controller.signal });
        if (!disposed) setHeaderAlerts(asArray(alerts));
      } catch (error) {
        if (!disposed && !error?.cancelled) setHeaderAlerts([]);
      } finally {
        loading = false;
        if (!disposed && !document.hidden) timerId = window.setTimeout(loadAlerts, 60000);
      }
    };

    const handleVisibilityChange = () => {
      window.clearTimeout(timerId);
      if (!document.hidden) void loadAlerts();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    void loadAlerts();

    return () => {
      disposed = true;
      window.clearTimeout(timerId);
      controller?.abort();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [effectiveBranch]);

  const safeHeaderAlerts = asArray(headerAlerts);
  const safeResults = search.trim() === debouncedSearch && debouncedSearch.length >= 2 ? asArray(results) : [];
  const alertCount = safeHeaderAlerts.length;
  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const query = debouncedSearch;
    if (query.length < 2 || query !== search.trim()) return undefined;
    const controller = new AbortController();

    baggageService
      .getPage({ branchName: effectiveBranch, search: query, limit: 8, signal: controller.signal })
      .then(({ items }) => {
        if (controller.signal.aborted) return;
        setResults(asArray(items).slice(0, 8));
      })
      .catch((error) => {
        if (!controller.signal.aborted && !error?.cancelled) setResults([]);
      });

    return () => {
      controller.abort();
    };
  }, [debouncedSearch, effectiveBranch, search]);

  const toggleTheme = () => {
    const settings = settingsService.get();

    const nextTheme = settings.theme === "dark" ? "light" : "dark";

    settingsService.save({
      ...settings,
      theme: nextTheme,
    });

    document.body.classList.toggle("dark", nextTheme === "dark");
  };

  const openResult = (orderId) => {
    setSearch("");
    navigate(`/sales-history?order=${orderId}`);
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearch(value);
    if (value.trim().length < 2) {
      setResults([]);
    }
  };

  return (
    <header className="header">
      <button
        type="button"
        className="header-menu-btn"
        onClick={onMenuClick}
        aria-label={t("Menyuni ochish")}
      >
        <Menu size={20} />
      </button>

      <div className="header-search-wrap">
        <div className="header-search">
          <Search size={18} />

          <input
            id="global-order-search"
            value={search}
            onChange={handleSearchChange}
            placeholder={t("Order, telefon, passport, filial, payment...")}
          />
        </div>

        {safeResults.length > 0 && (
          <div className="header-search-results">
            {safeResults.map((order) => {
              const label = order.orderNumber || "-";
              const target = order.orderNumber || "";
              return (
                <button key={label} onClick={() => openResult(target)}>
                  <div>
                    <b>{label}</b>
                    <span>
                      {order.client || "-"} - {order.phone || "-"}
                    </span>
                  </div>

                  <small>
                    {t(order.branch || "Ma'lumot yo'q")} - {t(getPaymentLabel(order.payment))}
                  </small>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="header-actions">
        {isSuperAdmin && (
          <div className="header-branch-select">
            <span>{t("Filial")}</span>
            <button
              type="button"
              onClick={() => setBranchMenuOpen((value) => !value)}
            >
              <b>{t(activeBranch)}</b>
              <ChevronDown size={15} />
            </button>

            {branchMenuOpen && (
              <div className="header-branch-menu">
                {[ALL_BRANCHES_LABEL, ...getBranchNames()].map((branch) => (
                  <button
                    type="button"
                    key={branch}
                    className={branch === activeBranch ? "active" : ""}
                    onClick={() => {
                      setActiveBranch(branch);
                      setBranchMenuOpen(false);
                    }}
                  >
                    {t(branch)}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <HeaderClock label={t("Joriy sana va vaqt")} />

        <ConnectionStatus t={t} />

        <button
          type="button"
          onClick={() => navigate("/mini-games")}
          className="header-icon-btn"
          aria-label={t("Mini Games")}
          title={t("Mini Games")}
        >
          <Gamepad2 size={18} />
        </button>

        <button
          type="button"
          onClick={onShortcutsOpen}
          className="header-icon-btn"
          aria-label={t("Keyboard shortcuts")}
          title={t("Keyboard shortcuts")}
        >
          <Keyboard size={18} />
        </button>

        <BackgroundPicker t={t} />

        <button
          onClick={toggleTheme}
          className="header-icon-btn header-theme-btn"
          aria-label={t("Theme")}
        >
          <SunMoon size={18} />
        </button>

        <div className="header-language-wrap">
          <button
            type="button"
            className="header-icon-btn header-language-btn"
            onClick={() => setLanguageMenuOpen((value) => !value)}
            aria-label={t("Language")}
          >
            <Languages size={18} />
          </button>

          {languageMenuOpen && (
            <div className="header-language-menu">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={option.value === language ? "active" : ""}
                  onClick={() => {
                    setLanguage(option.value);
                    setLanguageMenuOpen(false);
                  }}
                >
                  {languageLabels[option.value] || option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="header-notification-wrap">
          <button
            className="header-icon-btn notification"
            onClick={() => setNotificationOpen((value) => !value)}
            aria-label={t("Notifications")}
          >
            <Bell size={18} />

            {alertCount > 0 && (
              <span className="notification-badge">{alertCount}</span>
            )}
          </button>

          {notificationOpen && (
            <div className="header-notification-dropdown">
              <div className="notification-dropdown-head">
                <div>
                  <h3>{t("Notifications")}</h3>
                  <p>
                    {alertCount} {t("ta aktiv alert")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setNotificationOpen(false);
                    navigate("/notifications");
                  }}
                >
                  {t("View all")}
                </button>
              </div>

              <div className="notification-dropdown-list">
                {safeHeaderAlerts.length === 0 ? (
                  <div className="notification-dropdown-empty">
                    {t("Hozircha alert yo'q")}
                  </div>
                ) : (
                  safeHeaderAlerts.slice(0, 4).map((alert) => (
                    <button
                      key={alert.id}
                      className={`notification-dropdown-item ${alert.type}`}
                      type="button"
                      onClick={() => {
                        setNotificationOpen(false);
                        navigate("/notifications");
                      }}
                    >
                      <b>{t(alert.title || "-")}</b>
                      <span>{t(alert.message || "-")}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="header-user">
          <div>
            <h4>{t(user?.fullName || "-")}</h4>

            <p>{isSuperAdmin ? t(activeBranch || ALL_BRANCHES_LABEL) : t(user?.branchName || "-")}</p>
          </div>

          <div className="header-avatar">
            {user?.fullName?.slice(0, 1) || "A"}
          </div>
        </div>
      </div>
    </header>
  );
}

function HeaderClock({ label }) {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setCurrentDate(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const liveDate = getTashkentClock(currentDate);

  return (
    <div className="header-datetime" aria-label={label}>
      <CalendarClock size={17} />
      <div>
        <b>{liveDate.time}</b>
        <span>{liveDate.date}</span>
      </div>
    </div>
  );
}

