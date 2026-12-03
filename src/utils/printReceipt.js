const PRINT_ROOT_ID = "receipt-print-root";
const PRINT_STYLE_ID = "receipt-print-style";

const DEFAULT_PRINT_HEIGHT_MM = 220;

const receiptPrintStyles = (heightMm = DEFAULT_PRINT_HEIGHT_MM) => `
  #${PRINT_ROOT_ID} {
    display: none;
  }

  @media print {
    @page {
      size: 80mm ${heightMm}mm;
      margin: 0;
    }

    html,
    body {
      display: block !important;
      width: 80mm !important;
      height: auto !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      overflow: visible !important;
    }

    body.receipt-printing > :not(#${PRINT_ROOT_ID}) {
      display: none !important;
    }

    body.receipt-printing *,
    body.receipt-printing #${PRINT_ROOT_ID},
    body.receipt-printing #${PRINT_ROOT_ID} * {
      visibility: visible !important;
    }

    body.receipt-printing #${PRINT_ROOT_ID} {
      display: block !important;
      width: 80mm !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      color: #111827 !important;
      overflow: visible !important;
      position: static !important;
      transform: none !important;
    }
  }

  /* Also apply the receipt layout during off-screen height measurement. */
    body.receipt-printing #${PRINT_ROOT_ID} * {
      box-sizing: border-box;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .thermal-receipt,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-paper {
      position: static !important;
      display: block !important;
      width: 80mm !important;
      max-width: none !important;
      margin: 0 !important;
      padding: 1mm 4mm 2mm !important;
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      background: #ffffff !important;
      color: #111827 !important;
      font-family: "Courier New", monospace !important;
      font-weight: 900 !important;
      page-break-inside: auto;
      break-inside: auto;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .thermal-receipt {
      font-size: 9px !important;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-paper {
      font-size: 11px !important;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-brand,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-footer,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-paper h3,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-paper p,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-paper small {
      text-align: center;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-logo,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-logo-placeholder {
      width: 44px;
      height: 28px;
      margin: 0 auto 5px;
      border: 2px solid #111827;
      border-radius: 4px;
      display: grid;
      place-items: center;
      font-weight: 900;
      font-size: 8px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .thermal-receipt .receipt-brand .receipt-logo-placeholder {
      width: 150px !important;
      height: 68px !important;
      margin: 0 auto 2px !important;
      padding: 0 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: hidden !important;
      border: 0 !important;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .thermal-receipt .receipt-brand .receipt-logo-placeholder img {
      width: 150px !important;
      height: 68px !important;
      object-fit: contain !important;
      flex: none !important;
    }

    /* The bundled logo has large white borders; crop only those borders. */
    body.receipt-printing #${PRINT_ROOT_ID} .thermal-receipt .receipt-brand .receipt-logo-placeholder img[src="/1.jpg"] {
      height: 112px !important;
    }

    body.receipt-printing #${PRINT_ROOT_ID} h3 {
      margin: 0;
      font-size: 13px;
      letter-spacing: 1px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} p {
      margin: 3px 0 0;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-divider,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-line {
      border-top: 1px dashed #111827;
      margin: 6px 0;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-section-title {
      margin-bottom: 4px;
      font-size: 9px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.7px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-status {
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #111827;
      border-radius: 999px;
      padding: 3px 8px;
      margin-bottom: 6px;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-row,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total-row,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      margin: 4px 0;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-row span,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total-row span,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total span {
      color: #111827;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-row b,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total-row b,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total b {
      max-width: 48mm;
      text-align: right;
      word-break: break-word;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-row--locker {
      align-items: flex-start;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-locker-meta {
      display: grid;
      gap: 1px;
      min-width: 0;
      max-width: 38mm;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-locker-meta strong {
      color: #111827;
      font-weight: 900;
      line-height: 1.2;
      word-break: break-word;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-locker-meta small {
      color: #111827;
      font-size: 8px;
      font-weight: 900;
      line-height: 1.2;
    }

    body.receipt-printing #${PRINT_ROOT_ID} small {
      color: #111827;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total-row,
    body.receipt-printing #${PRINT_ROOT_ID} .receipt-total {
      border-top: 1px solid #111827;
      padding-top: 5px;
      margin-top: 6px;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-note {
      margin-top: 6px;
      border: 1px dashed #111827;
      border-radius: 8px;
      padding: 6px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-barcode {
      height: 28px;
      margin: 6px auto;
      background: repeating-linear-gradient(
        90deg,
        #111827 0,
        #111827 2px,
        transparent 2px,
        transparent 5px
      );
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 3px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-barcode span {
      background: #ffffff;
      padding: 1px 5px;
      font-size: 8px;
      font-weight: 900;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-qr-placeholder {
      width: 58px;
      height: 58px;
      border: 2px solid #111827;
      margin: 6px auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-qr-placeholder span {
      font-weight: 900;
      font-size: 16px;
    }

    body.receipt-printing #${PRINT_ROOT_ID} .receipt-qr-placeholder small {
      margin-top: 4px;
      font-size: 6px;
      max-width: 48px;
      word-break: break-all;
    }
`;

const ensurePrintStyle = (heightMm = DEFAULT_PRINT_HEIGHT_MM) => {
  let style = document.getElementById(PRINT_STYLE_ID);

  if (!style) {
    style = document.createElement("style");
    style.id = PRINT_STYLE_ID;
    document.head.appendChild(style);
  }

  style.textContent = receiptPrintStyles(heightMm);
};

const getPrintRoot = () => {
  let root = document.getElementById(PRINT_ROOT_ID);

  if (!root) {
    root = document.createElement("div");
    root.id = PRINT_ROOT_ID;
    document.body.appendChild(root);
  }

  return root;
};

let activeCleanup = null;

export const printReceipt = (selector = "#thermal-receipt, .receipt-paper") => {
  const safeSelector =
    typeof selector === "string" ? selector : "#thermal-receipt, .receipt-paper";
  const receipt = document.querySelector(safeSelector);

  if (!receipt) {
    window.print();
    return;
  }

  ensurePrintStyle();

  // Repeated prints must not leave an old afterprint listener/timer alive.
  activeCleanup?.();

  const root = getPrintRoot();
  root.innerHTML = "";
  root.appendChild(receipt.cloneNode(true));

  let cleanupTimer = null;
  const cleanup = () => {
    if (cleanupTimer !== null) {
      window.clearTimeout(cleanupTimer);
      cleanupTimer = null;
    }
    document.body.classList.remove("receipt-printing");
    root.innerHTML = "";
    window.removeEventListener("afterprint", cleanup);
    if (activeCleanup === cleanup) activeCleanup = null;
  };

  activeCleanup = cleanup;
  window.addEventListener("afterprint", cleanup);
  document.body.classList.add("receipt-printing");

  // Measure the actual receipt at the same 80mm width before printing.
  // A fixed 220mm page can feed unused paper on thermal printers.
  const previousStyle = root.getAttribute("style");
  try {
    Object.assign(root.style, {
      display: "block",
      position: "fixed",
      left: "-10000px",
      top: "0",
      width: "80mm",
      margin: "0",
      padding: "0",
      visibility: "hidden",
      pointerEvents: "none",
    });
    const heightPx = root.getBoundingClientRect().height;
    if (Number.isFinite(heightPx) && heightPx > 0) {
      ensurePrintStyle(Math.max(40, Math.ceil(heightPx * 25.4 / 96) + 2));
    }
  } finally {
    if (previousStyle === null) root.removeAttribute("style");
    else root.setAttribute("style", previousStyle);
  }

  cleanupTimer = window.setTimeout(cleanup, 30000);
  window.print();
};
