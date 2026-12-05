(() => {
  const SCRIPT_FLAG = "__laLlavePurchaseTrust";
  const TRUST_ID = "purchase-trust-066";
  const SALES_ID = "purchase-sales-066";
  const CHECKOUT_HEADING_ID = "purchase-checkout-heading-066";
  const INTERNATIONAL_DIALOG_ID = "purchase-international-066";
  const HOMEPAGE_INTERNATIONAL_ID = "homepage-international-066";
  const STYLE_ID = "purchase-trust-066-styles";
  const PURCHASE_PATH = "/comprar";
  let internationalReturnFocus = null;
  let purchaseRevealScheduled = false;

  // The static /comprar HTML is visible to crawlers, but differs from the
  // fully interactive React layout. Reveal only once React and this landing
  // have both mounted, to avoid the left-to-center first-paint jump.
  function revealPurchaseWhenReady() {
    if (!isDedicatedPurchase() ||
        purchaseRevealScheduled ||
        !document.documentElement.classList.contains("llave-purchase-booting") ||
        !document.querySelector(".site > #compra-directa #purchase-sales-066") ||
        !document.querySelector(".site > #compra-directa .sale-form")) {
      return;
    }

    purchaseRevealScheduled = true;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        purchaseRevealScheduled = false;
        if (document.querySelector(".site > #compra-directa #purchase-sales-066") &&
            document.querySelector(".site > #compra-directa .sale-form")) {
          document.documentElement.classList.remove("llave-purchase-booting");
        }
      });
    });
  }


  if (window[SCRIPT_FLAG]) {
    return;
  }

  window[SCRIPT_FLAG] = true;

  const isDedicatedPurchase = () =>
    window.location.pathname.replace(/\/+$/, "") === PURCHASE_PATH;

  const isHomepage = () =>
    (window.location.pathname.replace(/\/+$/, "") || "/") === "/";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* Compra: negro uniforme desde la primera carga, sin fotografías. */
      html.llave-dedicated-purchase,
      html.llave-dedicated-purchase body {
        background: #020303 !important;
      }
      html.llave-dedicated-purchase .background {
        display: none !important;
      }
      html.llave-dedicated-purchase .site {
        position: relative;
        z-index: 1;
      }

      /* =========================================================
       * LANDING COMERCIAL /COMPRAR
       * Se inyecta dentro de #compra-directa para conservar
       * intactos React, checkout y Mercado Pago.
       * ======================================================= */
      #${SALES_ID} {
        display: none;
      }

      html.llave-dedicated-purchase #${SALES_ID} {
        position: relative;
        z-index: 12;
        display: block;
        grid-column: 1 / -1;
        width: 100%;
        margin: 0 0 clamp(34px, 5vw, 66px);
        color: #f3efe4;
      }

      #${SALES_ID} * {
        box-sizing: border-box;
      }

      #${SALES_ID} .ps-editorial-proof {
        margin: 28px 0 38px;
        padding: clamp(24px, 4vw, 42px);
        border: 1px solid rgba(241,193,90,.24);
        background: rgba(5,8,9,.65);
      }
      #${SALES_ID} .ps-editorial-proof h2 {
        margin: 0 0 12px;
        font: 800 clamp(22px,3vw,34px)/1.2 Georgia,serif;
      }
      #${SALES_ID} .ps-proof-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(240px,1fr));
        gap: 16px;
        margin-top: 22px;
      }
      #${SALES_ID} .ps-proof-card {
        display: grid;
        gap: 10px;
        padding: 24px;
        border: 1px solid rgba(241,193,90,.26);
        background: rgba(255,255,255,.035);
        color: #f3efe4;
        text-decoration: none;
        transition: background .2s,border-color .2s;
      }
      #${SALES_ID} .ps-proof-card:hover,
      #${SALES_ID} .ps-proof-card:focus-visible {
        border-color: #f1c15a;
        background: rgba(241,193,90,.08);
      }
      #${SALES_ID} .ps-proof-type,
      #${SALES_ID} .ps-proof-cta { color: #f1c15a; font-size: 11px; letter-spacing: .1em; font-weight: 800; }
      #${SALES_ID} .ps-proof-card strong { font: 700 23px/1.2 Georgia,serif; }
      #${SALES_ID} .ps-proof-card span:not(.ps-proof-type):not(.ps-proof-cta) { line-height: 1.6; color: #c8c2b7; }

      #${SALES_ID} .ps-hero {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 0.92fr) minmax(320px, 0.78fr);
        align-items: center;
        gap: clamp(30px, 5vw, 76px);
        min-height: 540px;
        padding: clamp(34px, 5vw, 68px);
        overflow: hidden;
        border: 1px solid rgba(241, 193, 90, 0.26);
        background:
          radial-gradient(circle at 78% 24%, rgba(217, 155, 36, 0.15), transparent 31%),
          radial-gradient(circle at 14% 88%, rgba(85, 109, 110, 0.10), transparent 34%),
          linear-gradient(105deg, rgba(7, 10, 11, 0.74), rgba(7, 9, 9, 0.49) 55%, rgba(3, 5, 5, 0.39));
        box-shadow: 0 34px 90px rgba(0, 0, 0, 0.40);
      }

      #${SALES_ID} .ps-hero::after {
        content: "066";
        position: absolute;
        right: -0.04em;
        top: -0.19em;
        color: rgba(241, 193, 90, 0.026);
        font: 900 clamp(190px, 30vw, 430px)/1 Georgia, serif;
        pointer-events: none;
      }

      #${SALES_ID} .ps-copy,
      #${SALES_ID} .ps-book {
        position: relative;
        z-index: 2;
      }

      #${SALES_ID} .ps-eyebrow {
        margin: 0 0 13px;
        color: #e0a846;
        font-size: 11px;
        font-weight: 950;
        letter-spacing: 0.22em;
        text-transform: uppercase;
      }

      #${SALES_ID} .ps-hook {
        margin: 0;
        max-width: 760px;
        color: #f5f0e4;
        font: 800 clamp(30px, 4.2vw, 48px)/1.06 Georgia, "Times New Roman", serif;
        letter-spacing: 0.005em;
        text-transform: uppercase;
        text-wrap: balance;
      }

      #${SALES_ID} .ps-hook span {
        display: block;
        margin-top: 14px;
        color: #f1c15a;
        font-size: clamp(17px, 2vw, 23px);
        line-height: 1.35;
        letter-spacing: 0.04em;
      }

      #${SALES_ID} .ps-title {
        margin: 25px 0 0;
        color: rgba(243, 239, 228, 0.88);
        font-size: clamp(16px, 1.7vw, 20px);
        font-weight: 850;
        letter-spacing: 0.03em;
      }

      #${SALES_ID} .ps-subtitle {
        margin: 7px 0 0;
        color: rgba(243, 239, 228, 0.62);
        font-size: 13px;
        font-weight: 750;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }

      #${SALES_ID} .ps-lead {
        margin: 22px 0 0;
        max-width: 650px;
        color: rgba(243, 239, 228, 0.76);
        font-size: clamp(15px, 1.55vw, 18px);
        line-height: 1.72;
      }

      #${SALES_ID} .ps-price-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 18px;
        margin-top: 26px;
      }

      #${SALES_ID} .ps-price {
        color: #f3efe4;
        font-size: clamp(29px, 3vw, 38px);
        font-weight: 950;
        letter-spacing: -0.02em;
      }

      #${SALES_ID} .ps-shipping {
        color: rgba(243, 239, 228, 0.58);
        font-size: 12px;
        line-height: 1.55;
      }

      #${SALES_ID} .ps-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 26px;
      }

      #${SALES_ID} .ps-primary,
      #${SALES_ID} .ps-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 52px;
        padding: 0 22px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 950;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        transition: transform 170ms ease, filter 170ms ease, border-color 170ms ease;
      }

      #${SALES_ID} .ps-primary {
        border: 1px solid rgba(241, 193, 90, 0.78);
        color: #171109;
        background: linear-gradient(180deg, #f0c264, #b97a1b);
        box-shadow: 0 14px 42px rgba(217, 155, 36, 0.20);
      }

      #${SALES_ID} .ps-secondary {
        border: 1px solid rgba(243, 239, 228, 0.20);
        color: rgba(243, 239, 228, 0.80);
        background: rgba(255, 255, 255, 0.025);
      }

      #${SALES_ID} .ps-primary:hover,
      #${SALES_ID} .ps-primary:focus-visible,
      #${SALES_ID} .ps-secondary:hover,
      #${SALES_ID} .ps-secondary:focus-visible {
        transform: translateY(-2px);
        filter: brightness(1.06);
        outline: none;
      }

      #${SALES_ID} .ps-microtrust {
        margin: 14px 0 0;
        color: rgba(243, 239, 228, 0.48);
        font-size: 11px;
        line-height: 1.6;
      }

      #${SALES_ID} .ps-international,
      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international {
        display: grid;
        justify-items: start;
        gap: 6px;
        margin-top: 12px;
      }

      #${SALES_ID} .ps-international-button,
      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international-button {
        min-height: 44px;
        padding: 0 18px;
        border: 1px solid rgba(241, 193, 90, 0.42);
        border-radius: 4px;
        color: #f1c15a;
        background: rgba(217, 155, 36, 0.055);
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 0.13em;
        text-transform: uppercase;
        cursor: pointer;
      }

      #${SALES_ID} .ps-international-button:hover,
      #${SALES_ID} .ps-international-button:focus-visible,
      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international-button:hover,
      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international-button:focus-visible {
        border-color: rgba(241, 193, 90, 0.82);
        background: rgba(217, 155, 36, 0.11);
        outline: none;
      }

      #${SALES_ID} .ps-international-note,
      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international-note {
        color: rgba(243, 239, 228, 0.48);
        font-size: 10px;
        line-height: 1.5;
      }

      #${HOMEPAGE_INTERNATIONAL_ID} {
        margin: 18px 0 22px;
        padding: 16px;
        border: 1px solid rgba(241, 193, 90, 0.18);
        background: rgba(217, 155, 36, 0.035);
      }

      #${HOMEPAGE_INTERNATIONAL_ID} .ps-international {
        margin-top: 0;
      }

      #${INTERNATIONAL_DIALOG_ID}[hidden] {
        display: none;
      }

      #${INTERNATIONAL_DIALOG_ID} {
        position: fixed;
        inset: 0;
        z-index: 10050;
        display: grid;
        place-items: center;
        padding: 18px;
        background: rgba(0, 0, 0, 0.82);
        backdrop-filter: blur(5px);
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-panel {
        position: relative;
        width: min(820px, 100%);
        max-height: min(86vh, 820px);
        overflow-y: auto;
        padding: clamp(24px, 4vw, 38px);
        border: 1px solid rgba(241, 193, 90, 0.34);
        background:
          radial-gradient(circle at 90% 0%, rgba(217, 155, 36, 0.12), transparent 34%),
          #080908;
        box-shadow: 0 30px 90px rgba(0, 0, 0, 0.72);
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-close {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        border: 1px solid rgba(243, 239, 228, 0.18);
        border-radius: 50%;
        color: #f3efe4;
        background: rgba(255, 255, 255, 0.035);
        font-size: 22px;
        cursor: pointer;
      }

      #${INTERNATIONAL_DIALOG_ID} h2 {
        margin: 0;
        padding-right: 42px;
        color: #f3efe4;
        font: 800 clamp(26px, 4vw, 42px)/1.04 Georgia, "Times New Roman", serif;
        text-transform: uppercase;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-eyebrow {
        margin: 0 0 9px;
        color: #e0a846;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 0.18em;
        text-transform: uppercase;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-lead,
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-legal {
        color: rgba(243, 239, 228, 0.60);
        line-height: 1.6;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-language-label {
        display: block;
        margin: 0 0 5px;
        color: #f3efe4;
        font-size: 12px;
      }
      #${INTERNATIONAL_DIALOG_ID} [data-ps-intl-language] {
        margin: 0 0 16px;
        padding: 8px 12px;
        background: #171a20;
        color: #f3efe4;
        border: 1px solid rgba(241, 193, 90, 0.4);
        border-radius: 4px;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-lead {
        margin: 10px 0 22px;
        font-size: 14px;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-country {
        padding: 16px;
        border: 1px solid rgba(241, 193, 90, 0.16);
        background: rgba(255, 255, 255, 0.018);
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-country-toggle {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        list-style: none;
        min-height: 48px;
        color: #f1c15a;
        font-size: 13px;
        font-weight: 850;
      }
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-country-toggle::-webkit-details-marker { display: none; }
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-country-toggle:focus-visible {
        outline: 2px solid #f1c15a;
        outline-offset: 4px;
      }
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-flag { font-size: 29px; line-height: 1; }
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-chevron { margin-left: auto; font-size: 22px; transition: transform .2s ease; }
      #${INTERNATIONAL_DIALOG_ID} details[open] .ps-intl-chevron { transform: rotate(180deg); }
      #${INTERNATIONAL_DIALOG_ID} details[open] .ps-intl-links { padding-top: 12px; }
      @media (max-width: 560px) {
        #${INTERNATIONAL_DIALOG_ID} .ps-intl-grid { grid-template-columns: 1fr; }
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-links {
        display: grid;
        gap: 8px;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 44px;
        padding: 10px 12px;
        border: 1px solid rgba(243, 239, 228, 0.16);
        color: #f3efe4;
        background: rgba(255, 255, 255, 0.025);
        font-size: 12px;
        font-weight: 800;
        line-height: 1.35;
        text-decoration: none;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-link::after {
        content: "↗";
        color: #f1c15a;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-link:hover,
      #${INTERNATIONAL_DIALOG_ID} .ps-intl-link:focus-visible {
        border-color: rgba(241, 193, 90, 0.58);
        background: rgba(217, 155, 36, 0.08);
        outline: none;
      }

      #${INTERNATIONAL_DIALOG_ID} .ps-intl-legal {
        margin: 18px 0 0;
        font-size: 10px;
        text-align: center;
      }

      #${SALES_ID} .ps-book {
        display: grid;
        place-items: center;
        min-height: 390px;
      }

      #${SALES_ID} .ps-book img {
        display: block;
        width: min(400px, 86%);
        max-height: 480px;
        object-fit: contain;
        filter: drop-shadow(28px 34px 32px rgba(0, 0, 0, 0.58));
      }

      #${SALES_ID} .ps-story {
        display: grid;
        grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
        gap: clamp(28px, 5vw, 70px);
        margin-top: clamp(28px, 4vw, 50px);
        padding: clamp(30px, 4.4vw, 54px);
        border: 1px solid rgba(241, 193, 90, 0.16);
        background: rgba(4, 5, 5, 0.67);
      }

      #${SALES_ID} .ps-story h2,
      #${SALES_ID} .ps-fit h2,
      #${SALES_ID} .ps-sample h2 {
        margin: 0;
        color: #f3efe4;
        font: 800 clamp(25px, 3.2vw, 40px)/1.08 Georgia, "Times New Roman", serif;
        text-transform: uppercase;
        text-wrap: balance;
      }

      #${SALES_ID} .ps-story h2 span {
        color: #f1c15a;
      }

      #${SALES_ID} .ps-story p {
        margin: 17px 0 0;
        color: rgba(243, 239, 228, 0.70);
        font-size: 15px;
        line-height: 1.75;
      }

      #${SALES_ID} .ps-story strong {
        color: #f3efe4;
      }

      #${SALES_ID} .ps-fit {
        display: grid;
        align-content: start;
      }

      #${SALES_ID} .ps-fit-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin-top: 20px;
      }

      #${SALES_ID} .ps-fit-card {
        min-height: 112px;
        padding: 17px;
        border: 1px solid rgba(241, 193, 90, 0.12);
        background: rgba(255, 255, 255, 0.018);
        color: rgba(243, 239, 228, 0.70);
        font-size: 13px;
        line-height: 1.58;
      }

      #${SALES_ID} .ps-fit-card b {
        display: block;
        margin-bottom: 6px;
        color: #e5b552;
        font-size: 11px;
        letter-spacing: 0.09em;
        text-transform: uppercase;
      }

      #${SALES_ID} .ps-sample {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 24px;
        margin-top: 18px;
        padding: 26px 30px;
        border: 1px solid rgba(241, 193, 90, 0.18);
        background:
          linear-gradient(110deg, rgba(217, 155, 36, 0.07), transparent 44%),
          rgba(3, 4, 4, 0.72);
      }

      #${SALES_ID} .ps-sample p {
        margin: 9px 0 0;
        color: rgba(243, 239, 228, 0.62);
        font-size: 13px;
        line-height: 1.65;
      }

      #${CHECKOUT_HEADING_ID} {
        margin: 0 0 22px;
        padding: 0 0 20px;
        border-bottom: 1px solid rgba(241, 193, 90, 0.16);
      }

      #${CHECKOUT_HEADING_ID} .pch-kicker {
        margin: 0 0 8px;
        color: #e0a846;
        font-size: 10px;
        font-weight: 950;
        letter-spacing: 0.18em;
        text-transform: uppercase;
      }

      #${CHECKOUT_HEADING_ID} h2 {
        margin: 0;
        color: #f3efe4;
        font: 800 clamp(24px, 3vw, 34px)/1.08 Georgia, "Times New Roman", serif;
        text-transform: uppercase;
      }

      #${CHECKOUT_HEADING_ID} p:last-child {
        margin: 9px 0 0;
        color: rgba(243, 239, 228, 0.58);
        font-size: 12px;
        line-height: 1.55;
      }

      html.llave-dedicated-purchase
        #compra-directa .sale-content > .kicker,
      html.llave-dedicated-purchase
        #compra-directa .sale-content > h2,
      html.llave-dedicated-purchase
        #compra-directa .sale-content > .sale-lead,
      html.llave-dedicated-purchase
        #compra-directa .sale-content > .sale-price-block {
        display: none !important;
      }

      html.llave-dedicated-purchase
        #compra-directa .sale-form {
        scroll-margin-top: 18px;
      }

      html.llave-dedicated-purchase
        #compra-directa .checkout-button {
        min-height: 54px;
        font-weight: 950;
        letter-spacing: 0.06em;
      }

      /* =========================================================
       * AJRAZ10 COMPACTO EN /COMPRAR
       * Mantiene intacta toda la lógica de validación,
       * double opt-in y descuento. Solo reduce fricción visual.
       * ======================================================= */
      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout {
        padding: 14px 16px !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-checkout-label {
        margin-bottom: 8px !important;
        font-size: 10px !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        #ajraz10-checkout-status {
        margin: 7px 0 0 !important;
        font-size: 10px !important;
        line-height: 1.45 !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock {
        margin-top: 10px !important;
        padding-top: 10px !important;
        border-top: 1px solid rgba(241, 193, 90, 0.12) !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-copy {
        position: relative;
        display: grid !important;
        grid-template-columns: auto 1fr auto;
        gap: 8px;
        align-items: center;
        margin: 0 !important;
        padding: 8px 10px !important;
        border: 1px solid rgba(241, 193, 90, 0.12);
        background: rgba(255, 255, 255, 0.015);
        cursor: pointer;
        user-select: none;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-copy:hover,
      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-copy:focus-visible {
        border-color: rgba(241, 193, 90, 0.34);
        background: rgba(217, 155, 36, 0.045);
        outline: none;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-title {
        display: inline !important;
        margin: 0 !important;
        color: rgba(243, 239, 228, 0.72) !important;
        font-size: 10px !important;
        letter-spacing: 0.06em !important;
        white-space: nowrap;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-text {
        display: inline !important;
        margin: 0 !important;
        color: #e0a846 !important;
        font-size: 10px !important;
        font-weight: 850 !important;
        line-height: 1.4 !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock-toggle {
        color: #e0a846;
        font-size: 16px;
        font-weight: 900;
        line-height: 1;
        transition: transform 160ms ease;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-inline-panel {
        display: none !important;
        margin-top: 10px !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock.is-open
        .ajraz10-inline-panel {
        display: block !important;
      }

      html.llave-dedicated-purchase
        #compra-directa #ajraz10-checkout
        .ajraz10-unlock.is-open
        .ajraz10-unlock-toggle {
        transform: rotate(45deg);
      }

      @media (max-width: 720px) {
        html.llave-dedicated-purchase
          #compra-directa #ajraz10-checkout
          .ajraz10-unlock-copy {
          grid-template-columns: 1fr auto;
          gap: 4px 8px;
        }

        html.llave-dedicated-purchase
          #compra-directa #ajraz10-checkout
          .ajraz10-unlock-title {
          grid-column: 1;
          white-space: normal;
        }

        html.llave-dedicated-purchase
          #compra-directa #ajraz10-checkout
          .ajraz10-unlock-text {
          grid-column: 1;
        }

        html.llave-dedicated-purchase
          #compra-directa #ajraz10-checkout
          .ajraz10-unlock-toggle {
          grid-column: 2;
          grid-row: 1 / span 2;
        }
      }

      /* =========================================================
       * BLOQUE INDEPENDIENTE DE CONFIANZA
       * ======================================================= */
      #${TRUST_ID} {
        position: relative;
        z-index: 10;
        width: min(1060px, calc(100% - 40px));
        margin: 26px auto 64px;
        padding: 24px 26px;
        border: 1px solid rgba(241, 193, 90, 0.24);
        background:
          radial-gradient(circle at 10% 10%, rgba(217, 155, 36, 0.08), transparent 32%),
          linear-gradient(180deg, rgba(9, 9, 8, 0.96), rgba(2, 3, 3, 0.96));
        color: rgba(243, 239, 228, 0.78);
        box-shadow: 0 22px 55px rgba(0, 0, 0, 0.28);
      }

      html.llave-dedicated-purchase
        .site > #${TRUST_ID} {
        display: block !important;
      }

      #${TRUST_ID} .pt-title {
        margin: 0 0 20px;
        color: #f1c15a;
        font-size: 12px;
        font-weight: 950;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        text-align: center;
      }

      #${TRUST_ID} .pt-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px 28px;
      }

      #${TRUST_ID} .pt-item {
        display: grid;
        grid-template-columns: 30px minmax(0, 1fr);
        gap: 11px;
        align-items: start;
        padding: 4px 0;
      }

      #${TRUST_ID} .pt-icon {
        display: block;
        color: #f1c15a;
        font-size: 18px;
        line-height: 1.4;
        text-align: center;
      }

      #${TRUST_ID} .pt-copy {
        margin: 0;
        color: rgba(243, 239, 228, 0.70);
        font-size: 13px;
        line-height: 1.55;
      }

      #${TRUST_ID} .pt-copy strong {
        color: #f3efe4;
        font-weight: 850;
      }

      #${TRUST_ID} .pt-note {
        margin: 20px 0 0;
        padding-top: 17px;
        border-top: 1px solid rgba(241, 193, 90, 0.15);
        color: rgba(243, 239, 228, 0.50);
        font-size: 11px;
        line-height: 1.65;
        text-align: center;
      }

      #${TRUST_ID} a {
        color: #f1c15a;
        text-decoration: none;
      }

      #${TRUST_ID} a:hover,
      #${TRUST_ID} a:focus-visible {
        text-decoration: underline;
        text-underline-offset: 3px;
        outline: none;
      }

      @media (max-width: 820px) {
        #${SALES_ID} .ps-hero,
        #${SALES_ID} .ps-story {
          grid-template-columns: 1fr;
        }

        #${SALES_ID} .ps-hero {
          min-height: 0;
          padding: 28px 22px;
        }

        #${SALES_ID} .ps-book {
          order: -1;
          min-height: 265px;
        }

        #${SALES_ID} .ps-book img {
          width: min(310px, 76vw);
          max-height: 330px;
        }

        #${SALES_ID} .ps-hook {
          font-size: clamp(32px, 10vw, 48px);
        }

        #${SALES_ID} .ps-story {
          padding: 28px 22px;
        }

        #${SALES_ID} .ps-sample {
          grid-template-columns: 1fr;
          padding: 24px 22px;
        }
      }

      @media (max-width: 560px) {
        #${SALES_ID} {
          margin-bottom: 32px;
        }

        #${SALES_ID} .ps-hero {
          gap: 12px;
          padding: 14px 14px 18px;
        }

        #${SALES_ID} .ps-book {
          min-height: 0;
        }

        #${SALES_ID} .ps-book img {
          width: min(190px, 58vw);
          max-height: 205px;
        }

        #${SALES_ID} .ps-eyebrow {
          margin-bottom: 7px;
          font-size: 9px;
          line-height: 1.45;
          letter-spacing: 0.16em;
        }

        #${SALES_ID} .ps-hook {
          font-size: clamp(27px, 8.4vw, 34px);
          line-height: 1;
        }

        #${SALES_ID} .ps-hook span {
          margin-top: 4px;
        }

        #${SALES_ID} .ps-title {
          margin-top: 14px;
          font-size: 14px;
        }

        #${SALES_ID} .ps-subtitle {
          margin-top: 5px;
          font-size: 10.5px;
          line-height: 1.45;
        }

        #${SALES_ID} .ps-lead {
          display: none;
        }

        #${SALES_ID} .ps-price-row {
          align-items: flex-start;
          gap: 3px;
          margin-top: 14px;
        }

        #${SALES_ID} .ps-price,
        #${SALES_ID} .ps-shipping {
          width: 100%;
        }

        #${SALES_ID} .ps-price {
          font-size: 30px;
        }

        #${SALES_ID} .ps-shipping {
          font-size: 10.5px;
        }

        #${SALES_ID} .ps-actions {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
          margin-top: 14px;
        }

        #${SALES_ID} .ps-primary,
        #${SALES_ID} .ps-secondary {
          width: 100%;
          padding-left: 14px;
          padding-right: 14px;
        }

        #${SALES_ID} .ps-secondary {
          min-height: 46px;
        }

        #${SALES_ID} .ps-international,
        #${HOMEPAGE_INTERNATIONAL_ID} .ps-international {
          justify-items: stretch;
        }

        #${SALES_ID} .ps-international-button,
        #${HOMEPAGE_INTERNATIONAL_ID} .ps-international-button {
          width: 100%;
        }

        #${INTERNATIONAL_DIALOG_ID} {
          place-items: end center;
          padding: 0;
        }

        #${INTERNATIONAL_DIALOG_ID} .ps-intl-panel {
          width: 100%;
          max-height: 91vh;
          padding: 26px 16px 20px;
          border-right: 0;
          border-bottom: 0;
          border-left: 0;
        }

        #${INTERNATIONAL_DIALOG_ID} .ps-intl-grid {
          grid-template-columns: 1fr;
        }
        #${SALES_ID} .ps-microtrust {
          margin-top: 8px;
          font-size: 9.5px;
          line-height: 1.5;
        }

        #${SALES_ID} .ps-fit-grid {
          grid-template-columns: 1fr;
        }

        #${SALES_ID} .ps-fit-card {
          min-height: 0;
        }

        #${TRUST_ID} {
          width: calc(100% - 40px);
          margin: 22px auto 38px;
          padding: 21px 18px;
        }

        #${TRUST_ID} .pt-title {
          margin-bottom: 18px;
          font-size: 11px;
          line-height: 1.5;
        }

        #${TRUST_ID} .pt-grid {
          grid-template-columns: 1fr;
          gap: 15px;
        }

        #${TRUST_ID} .pt-item {
          grid-template-columns: 28px minmax(0, 1fr);
        }

        #${TRUST_ID} .pt-copy {
          font-size: 13px;
        }

        #${TRUST_ID} .pt-note {
          font-size: 10.5px;
          line-height: 1.65;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createSalesLanding() {
    const block = document.createElement("div");
    block.id = SALES_ID;

    block.innerHTML = `
      <section class="ps-hero" aria-label="La Llave I: Ciudad Central — edición física">
        <div class="ps-copy">
          <p class="ps-eyebrow">EDICIÓN FÍSICA OFICIAL · DESPACHO EN CHILE</p>
          <h1 class="ps-hook">
            LA LLAVE I: CIUDAD CENTRAL
            <span>UNA NOVELA DE SUSPENSO CHILENA.</span>
          </h1>
          <p class="ps-title">Una llave marcada 066. Una memoria que no debería existir.</p>
          <p class="ps-subtitle">Thriller distópico chileno · Enrique G. Santibáñez</p>
          <p class="ps-lead">
            Paula Garrido filtró un video prohibido. Después desapareció.
            Su hermano Issei entra a buscarla y descubre una ciudad donde
            cada pista parece conducirlo hacia una verdad que alguien está
            dispuesto a borrar.
          </p>
          <div class="ps-price-row">
            <strong class="ps-price">$15.990</strong>
            <span class="ps-shipping">
              Despacho: $3.000 RM · $4.500 otras regiones
            </span>
          </div>
          <div class="ps-actions">
            <button class="ps-primary" type="button" data-ps-checkout>
              QUIERO MI EJEMPLAR
            </button>
            <button class="ps-secondary" type="button" data-ps-sample>
              LEER PRIMERAS PÁGINAS
            </button>
          </div>
          <div class="ps-international">
            <button class="ps-international-button" type="button" data-ps-international>
              COMPRAR FUERA DE CHILE
            </button>
            <span class="ps-international-note">
              Edición física y Kindle · selecciona tu país
            </span>
          </div>
          <p class="ps-microtrust">
            Pago seguro mediante Mercado Pago · Venta directa en Chile
          </p>
        </div>

        <div class="ps-book" aria-hidden="true">
          <img
            src="/assets/la-llave-edicion-fisica.png"
            alt=""
            width="1152"
            height="1536"
            fetchpriority="high"
            loading="eager"
            decoding="async"
          />
        </div>
      </section>

      <div data-cc-series></div>
      <section class="ps-editorial-proof" aria-label="Prensa, reseñas y entrevistas">
        <p class="ps-eyebrow">VOCES QUE HAN ENTRADO A CIUDAD CENTRAL</p>
        <h2>LA LLAVE EN LOS MEDIOS Y ENTRE LECTORES</h2>
        <p>Conoce las publicaciones y reseñas externas sobre la novela.</p>
        <div data-cc-press></div>
        <div class="ps-proof-grid">
          <a class="ps-proof-card" href="https://loslibrosyeva.blogspot.com/2026/09/la-llave-i-ciudad-central-enrique-g.html" target="_blank" rel="noopener noreferrer">
            <span class="ps-proof-type">RESEÑA LITERARIA · BLOG</span>
            <strong>Los libros y Eva</strong>
            <span>Reseña completa de La Llave I: Ciudad Central · 10 de septiembre de 2026</span>
            <span class="ps-proof-cta">LEER RESEÑA ↗</span>
          </a>
          <a class="ps-proof-card" href="https://www.instagram.com/reel/Degsa_iOFRu/" target="_blank" rel="noopener noreferrer">
            <span class="ps-proof-type">VIDEO · BOOKTRAILER OFICIAL</span>
            <strong>Entra al universo 066</strong>
            <span>Descubre la atmósfera cinematográfica de Ciudad Central</span>
            <span class="ps-proof-cta">VER VIDEO ↗</span>
          </a>
        </div>
      </section>

      <section class="ps-story" aria-label="Qué encontrarás en Ciudad Central">
        <div>
          <p class="ps-eyebrow">ENTRA A CIUDAD CENTRAL</p>
          <h2>CIUDAD CENTRAL NO SOLO VIGILA. <span>RECUERDA. CASTIGA. BORRA.</span></h2>
          <p>
            Issei tiene pocas certezas: su hermana desapareció, existe una
            llave marcada con el número <strong>066</strong> y alguien necesita
            que olvide lo que está a punto de descubrir.
          </p>
          <p>
            Junto a la detective Karen Ajraz seguirá una cadena de pistas,
            archivos y secretos donde cada respuesta abre una puerta más
            peligrosa que la anterior.
          </p>
          <p><strong>La verdad no se publica. Se filtra, se persigue y se paga caro.</strong></p>
        </div>

        <div class="ps-fit">
          <p class="ps-eyebrow">ESTE LIBRO PUEDE SER PARA TI SI…</p>
          <h2>BUSCAS UNA HISTORIA QUE TE OBLIGUE A SEGUIR ABRIENDO PUERTAS.</h2>
          <div class="ps-fit-grid">
            <div class="ps-fit-card">
              <b>Conspiración</b>
              Thrillers donde cada pista cambia lo que creías saber.
            </div>
            <div class="ps-fit-card">
              <b>Distopía</b>
              Vigilancia, memoria, poder, manipulación y control.
            </div>
            <div class="ps-fit-card">
              <b>Misterio</b>
              Respuestas que abren preguntas más peligrosas.
            </div>
            <div class="ps-fit-card">
              <b>Atmósfera</b>
              Una novela oscura, visual y de ritmo cinematográfico.
            </div>
          </div>
        </div>
      </section>

      <section class="ps-sample" aria-label="Muestra de lectura">
        <div>
          <p class="ps-eyebrow">NO COMPRES A CIEGAS</p>
          <h2>ABRE EL LIBRO. LEE LAS PRIMERAS PÁGINAS.</h2>
          <p>
            Revisa una muestra real de la edición impresa antes de decidir.
          </p>
        </div>
        <button class="ps-primary" type="button" data-ps-sample>
          LEER MUESTRA
        </button>
      </section>

    `;

    for (const name of ["series", "press"]) {
      const template = document.getElementById("cc-" + name + "-template");
      block.querySelector("[data-cc-" + name + "]").replaceWith(template.content.cloneNode(true));
    }
    return block;
  }

  function createInternationalDialogMarkup() {
    return `
      <div id="${INTERNATIONAL_DIALOG_ID}" role="dialog" aria-modal="true" aria-labelledby="ps-intl-title" hidden>
        <div class="ps-intl-panel">
          <button class="ps-intl-close" type="button" aria-label="Cerrar compra internacional" data-ps-intl-close>×</button>
          <label for="ps-intl-language" class="ps-intl-language-label">Idioma / Language</label>
          <select id="ps-intl-language" data-ps-intl-language aria-label="Idioma de las opciones de compra internacional">
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
          <p class="ps-eyebrow" data-ps-intl-copy="eyebrow">COMPRA INTERNACIONAL</p>
          <h2 id="ps-intl-title" data-ps-intl-copy="title">¿DESDE QUÉ PAÍS COMPRAS?</h2>
          <p class="ps-intl-lead" data-ps-intl-copy="lead">Elige tu país y el formato disponible. La compra se completa en la tienda indicada.</p>
          <div class="ps-intl-grid">
            ${createInternationalCountry("México", [
              ["Libro físico · Buscalibre", "https://www.buscalibre.com.mx/libro-la-llave-i/9789564237244/p/67709800", "buscalibre", "physical"],
              ["Kindle · Amazon México", "https://www.amazon.com.mx/Llave-I-Ciudad-Central-ebook/dp/B0GX31SRTT", "amazon", "kindle"],
            ])}
            ${createInternationalCountry("Perú", [
              ["Libro físico · Buscalibre Perú", "https://www.buscalibre.pe/libro-la-llave-i/9789564237244/p/67709800", "buscalibre", "physical"],
            ])}
            ${createInternationalCountry("Argentina", [
              ["Libro físico · Mercado Libre", "https://www.mercadolibre.com.ar/la-llave-i-ciudad-central/up/MLAU4150165812", "mercado_libre", "physical"],
            ])}
            ${createInternationalCountry("Estados Unidos", [
              ["Libro físico · Bookshop.org", "https://bookshop.org/p/books/la-llave-i-ciudad-central-enrique-g-santibanez/bd358ad71eed0bb7", "bookshop", "physical"],
              ["Libro físico · Kinokuniya USA (librería japonesa)", "https://usa.kinokuniya.com/ja/products/9789564237244", "kinokuniya", "physical"],
              ["Libro físico · Walmart USA", "https://www.walmart.com/ip/20236806723?classType=REGULAR", "walmart", "physical"],
              ["Kindle · Amazon.com", "https://www.amazon.com/Llave-Ciudad-Central-Spanish-ebook/dp/B0GX31SRTT", "amazon", "kindle"],
            ])}
            ${createInternationalCountry("Brasil", [
              ["Libro físico · Amazon Brasil", "https://www.amazon.com.br/Llave-I-Ciudad-Central/dp/9564237246", "amazon", "physical"],
              ["Kindle · Amazon Brasil", "https://www.amazon.com.br/Llave-Ciudad-Central-Spanish-ebook/dp/B0GX31SRTT", "amazon", "kindle"],
            ])}
            ${createInternationalCountry("España", [
              ["Libro físico · Amazon España", "https://www.amazon.es/-/en/Enrique-G-Santiba%C3%B1ez/dp/9564237246", "amazon", "physical"],
              ["Kindle · Amazon España", "https://www.amazon.es/Llave-I-Ciudad-Central-ebook/dp/B0GX31SRTT", "amazon", "kindle"],
            ])}
            ${createInternationalCountry("Suecia", [
              ["Libro físico · Adlibris", "https://www.adlibris.com/sv/bok/la-llave-i-9789564237244", "adlibris", "physical"],
            ])}
            ${createInternationalCountry("Irlanda", [
              ["Libro físico · Amazon Irlanda", "https://www.amazon.ie/Books-Enrique-Santib%C3%A1%C3%B1ez/s?rh=n%3A80926538031%2Cp_27%3AEnrique%2BSantib%25C3%25A1%25C3%25B1ez", "amazon", "physical"],
            ])}
            ${createInternationalCountry("Otros países", [
              ["Libro físico · Buscalibre Internacional", "https://www.buscalibre.com/int-es/libro-la-llave-i/9789564237244/p/67709800", "buscalibre", "physical"],
              ["Kindle · Amazon.com", "https://www.amazon.com/Llave-Ciudad-Central-Spanish-ebook/dp/B0GX31SRTT", "amazon", "kindle"],
            ])}
          </div>
          <p class="ps-intl-legal" data-ps-intl-copy="legal">Precios, impuestos, disponibilidad y plazos dependen de cada tienda y país.</p>
        </div>
      </div>
    `;
  }

  function createInternationalCountry(country, links) {
    const countryKey = country
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, "_");

    const linkMarkup = links
      .map(([label, href, store, format]) => `
        <a class="ps-intl-link" href="${href}" target="_blank" rel="noopener noreferrer" data-ps-intl-link data-country="${countryKey}" data-store="${store}" data-format="${format}">
          ${label}
        </a>
      `)
      .join("");

    const flag = ({
      "México": "🇲🇽", "Argentina": "🇦🇷", "Estados Unidos": "🇺🇸",
      "Brasil": "🇧🇷", "España": "🇪🇸", "Suecia": "🇸🇪",
      "Irlanda": "🇮🇪", "Perú": "🇵🇪", "Otros países": "🌎",
    })[country] || "🌍";

    return `
      <details class="ps-intl-country" aria-label="Opciones para ${country}">
        <summary class="ps-intl-country-toggle">
          <span class="ps-intl-flag" aria-hidden="true">${flag}</span>
          <span class="ps-intl-country-name">${country}</span>
          <span class="ps-intl-chevron" aria-hidden="true">⌄</span>
        </summary>
        <div class="ps-intl-links">${linkMarkup}</div>
      </details>
    `;
  }

  function createHomepageInternationalCta() {
    const block = document.createElement("div");
    block.id = HOMEPAGE_INTERNATIONAL_ID;
    block.innerHTML = `
      <div class="ps-international">
        <button class="ps-international-button" type="button" data-ps-international>
          COMPRAR FUERA DE CHILE
        </button>
        <span class="ps-international-note">
          Edición física y Kindle · selecciona tu país
        </span>
      </div>
    `;
    return block;
  }

  function createCheckoutHeading() {
    const heading = document.createElement("div");
    heading.id = CHECKOUT_HEADING_ID;
    heading.innerHTML = `
      <p class="pch-kicker">COMPRA DIRECTA · DESPACHO EN CHILE</p>
      <h2>¿DÓNDE ENVIAMOS TU EJEMPLAR?</h2>
      <p>
        Completa tus datos para calcular el despacho y continuar al pago seguro.
      </p>
    `;
    return heading;
  }

  function openSampleReader() {
    const opener = document.querySelector(
      "#book-sample-showcase .bs-open"
    );

    if (opener instanceof HTMLElement) {
      opener.click();
      return true;
    }

    return false;
  }

  function scrollToCheckout() {
    const form = document.querySelector(
      "#compra-directa .sale-form"
    );

    if (!form) {
      return;
    }

    form.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.setTimeout(() => {
      const firstInput = form.querySelector(
        'input:not([type="hidden"]), select, textarea'
      );

      if (firstInput instanceof HTMLElement) {
        firstInput.focus({ preventScroll: true });
      }
    }, 520);
  }

  function internationalPlacement(block) {
    return block?.id === HOMEPAGE_INTERNATIONAL_ID
      ? "homepage_purchase_section"
      : "dedicated_purchase_hero";
  }

  function trackInternationalEvent(eventName, params = {}, placement) {
    if (typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", eventName, {
      ...params,
      placement: placement || "international_purchase",
      page_path: window.location.pathname,
    });
  }

  // Localize the international purchase dialog without modifying the checkout or payment flow.
  const internationalCopy = {
    es: {
      eyebrow: "COMPRA INTERNACIONAL",
      title: "¿DESDE QUÉ PAÍS COMPRAS?",
      lead: "Elige tu país y el formato disponible. La compra se completa en la tienda indicada.",
      legal: "Precios, impuestos, disponibilidad y plazos dependen de cada tienda y país.",
      close: "Cerrar compra internacional",
    },
    en: {
      eyebrow: "INTERNATIONAL PURCHASE",
      title: "WHICH COUNTRY ARE YOU BUYING FROM?",
      lead: "Choose your country and available format. Checkout takes place at the listed retailer.",
      legal: "Prices, taxes, availability and delivery times depend on each retailer and country.",
      close: "Close international purchase options",
    },
  };

  function setInternationalLanguage(value) {
    const dialog = document.getElementById(INTERNATIONAL_DIALOG_ID);
    if (!dialog) return;
    const locale = value === "en" ? "en" : "es";
    const copy = internationalCopy[locale];
    dialog.lang = locale;
    dialog.querySelectorAll("[data-ps-intl-copy]").forEach((node) => {
      const key = node.getAttribute("data-ps-intl-copy");
      if (copy[key]) node.textContent = copy[key];
    });
    const close = dialog.querySelector("[data-ps-intl-close]");
    if (close) close.setAttribute("aria-label", copy.close);
    const selector = dialog.querySelector("[data-ps-intl-language]");
    if (selector && selector.value !== locale) selector.value = locale;
  }

  function openInternationalDialog(block) {
    const dialog = document.getElementById(INTERNATIONAL_DIALOG_ID);

    if (!(dialog instanceof HTMLElement)) {
      return;
    }

    internationalReturnFocus = document.activeElement;
    dialog.dataset.placement = internationalPlacement(block);
    dialog.hidden = false;
    const pageLanguage = document.querySelector('nav select[aria-label="Idioma"]')?.value;
    setInternationalLanguage(pageLanguage === "en" ? "en" : "es");
    document.body.style.overflow = "hidden";
    dialog.querySelector("[data-ps-intl-close]")?.focus();
    trackInternationalEvent(
      "international_buy_open",
      {},
      internationalPlacement(block)
    );
  }

  function closeInternationalDialog() {
    const dialog = document.getElementById(INTERNATIONAL_DIALOG_ID);

    if (!(dialog instanceof HTMLElement) || dialog.hidden) {
      return;
    }

    dialog.hidden = true;
    document.body.style.overflow = "";

    if (internationalReturnFocus instanceof HTMLElement) {
      internationalReturnFocus.focus();
    }
  }

  function bindSalesActions(block) {
    if (!block || block.dataset.psBound === "true") {
      return;
    }

    block.dataset.psBound = "true";

    block.addEventListener("click", (event) => {
      const target =
        event.target instanceof Element
          ? event.target
          : null;

      if (!target) {
        return;
      }

      if (target.closest("[data-ps-checkout]")) {
        scrollToCheckout();
        return;
      }

      if (target.closest("[data-ps-international]")) {
        openInternationalDialog(block);
        return;
      }

      if (target.closest("[data-ps-sample]")) {
        if (!openSampleReader()) {
          const checkout = document.querySelector(
            "#compra-directa .sale-form"
          );

          checkout?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  }

  function bindInternationalDialog(dialog) {
    if (!dialog || dialog.dataset.psBound === "true") {
      return;
    }

    dialog.dataset.psBound = "true";

    dialog.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;

      if (!target) {
        return;
      }

      if (target.closest("[data-ps-intl-close]")) {
        closeInternationalDialog();
        return;
      }

      const internationalLink = target.closest("[data-ps-intl-link]");

      if (internationalLink instanceof HTMLAnchorElement) {
        trackInternationalEvent("international_buy_click", {
          country: internationalLink.dataset.country || "unknown",
          store: internationalLink.dataset.store || "unknown",
          format: internationalLink.dataset.format || "unknown",
          link_url: internationalLink.href,
        }, dialog.dataset.placement || "international_purchase");
        return;
      }

      if (target === dialog) {
        closeInternationalDialog();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeInternationalDialog();
      }
    });
  }

  function ensureInternationalDialog() {
    let dialog = document.getElementById(INTERNATIONAL_DIALOG_ID);

    if (!dialog) {
      document.body.insertAdjacentHTML(
        "beforeend",
        createInternationalDialogMarkup()
      );
      dialog = document.getElementById(INTERNATIONAL_DIALOG_ID);
    }

    bindInternationalDialog(dialog);
    return Boolean(dialog);
  }

  function ensureSalesLanding() {
    if (!isDedicatedPurchase()) {
      return false;
    }

    const purchaseSection =
      document.getElementById("compra-directa");

    if (!purchaseSection) {
      return false;
    }

    let landing = document.getElementById(SALES_ID);

    if (!landing) {
      landing = createSalesLanding();
      purchaseSection.insertAdjacentElement("afterbegin", landing);
    } else if (purchaseSection.firstElementChild !== landing) {
      purchaseSection.insertAdjacentElement("afterbegin", landing);
    }

    bindSalesActions(landing);

    const saleContent = purchaseSection.querySelector(".sale-content");
    const saleForm = saleContent?.querySelector(".sale-form");

    if (saleContent && saleForm) {
      let heading = document.getElementById(CHECKOUT_HEADING_ID);

      if (!heading) {
        heading = createCheckoutHeading();
      }

      if (saleForm.previousElementSibling !== heading) {
        saleContent.insertBefore(heading, saleForm);
      }
    }

    return true;
  }

  function ensureHomepageInternationalCta() {
    if (!isHomepage()) {
      return false;
    }

    const saleContent = document.querySelector(
      "#compra-directa .sale-content"
    );
    const saleForm = saleContent?.querySelector(".sale-form");

    if (!saleContent || !saleForm) {
      return false;
    }

    let block = document.getElementById(HOMEPAGE_INTERNATIONAL_ID);

    if (!block) {
      block = createHomepageInternationalCta();
    }

    if (saleForm.previousElementSibling !== block) {
      saleContent.insertBefore(block, saleForm);
    }

    bindSalesActions(block);
    return true;
  }

  function syncCheckoutCta() {
    if (!isDedicatedPurchase()) {
      return;
    }

    const button = document.querySelector(
      "#compra-directa .checkout-button"
    );

    const total = document.querySelector(
      "#compra-directa .sale-summary .sale-total strong"
    );

    if (!(button instanceof HTMLButtonElement) || button.disabled) {
      return;
    }

    const totalText = String(total?.textContent || "").trim();

    if (!totalText) {
      return;
    }

    const desired = `CONTINUAR A MERCADO PAGO · ${totalText}`;

    if (button.textContent?.trim() !== desired) {
      button.textContent = desired;
    }
  }

  function createTrustBlock() {
    const block = document.createElement("aside");

    block.id = TRUST_ID;

    block.setAttribute(
      "aria-label",
      "Compra segura y despacho en Chile"
    );

    block.innerHTML = `
      <p class="pt-title">
        COMPRA SEGURA · DESPACHO CHILE
      </p>

      <div class="pt-grid">
        <div class="pt-item">
          <span class="pt-icon" aria-hidden="true">🔒</span>
          <p class="pt-copy">
            <strong>Pago seguro</strong><br />
            Pago procesado mediante Mercado Pago.
          </p>
        </div>

        <div class="pt-item">
          <span class="pt-icon" aria-hidden="true">🚚</span>
          <p class="pt-copy">
            <strong>Región Metropolitana</strong><br />
            Entrega estimada de 1 a 4 días hábiles.
          </p>
        </div>

        <div class="pt-item">
          <span class="pt-icon" aria-hidden="true">📦</span>
          <p class="pt-copy">
            <strong>Otras regiones</strong><br />
            Entrega estimada de 3 a 9 días hábiles.
          </p>
        </div>

        <div class="pt-item">
          <span class="pt-icon" aria-hidden="true">📍</span>
          <p class="pt-copy">
            <strong>Seguimiento</strong><br />
            Recibirás información de seguimiento cuando tu pedido sea despachado.
          </p>
        </div>
      </div>

      <p class="pt-note">
        Plazos estimados desde la confirmación del pago.
        Despachos mediante Blue Express u operadores logísticos asociados,
        según cobertura y operación. Zonas rurales o extremas pueden requerir
        plazo adicional. Tus derechos de garantía y retracto se rigen por la
        normativa chilena vigente. Consultas:
        <a href="mailto:contacto@lallaveoficial.com">contacto@lallaveoficial.com</a>
      </p>
    `;

    return block;
  }

  function ensureTrustBlock() {
    const purchaseSection =
      document.getElementById("compra-directa");

    if (!purchaseSection) {
      return false;
    }

    let block = document.getElementById(TRUST_ID);

    if (!block) {
      block = createTrustBlock();
    }

    if (purchaseSection.nextElementSibling !== block) {
      purchaseSection.insertAdjacentElement("afterend", block);
    }

    return true;
  }

  function compactPromoUI() {
    if (!isDedicatedPurchase()) {
      return;
    }

    const checkout = document.getElementById("ajraz10-checkout");
    const unlock = checkout?.querySelector(".ajraz10-unlock");
    const trigger = unlock?.querySelector(".ajraz10-unlock-copy");
    const panel = unlock?.querySelector(".ajraz10-inline-panel");

    if (!checkout || !unlock || !trigger || !panel) {
      return;
    }

    if (trigger.dataset.compactAjraz10 !== "true") {
      trigger.dataset.compactAjraz10 = "true";
      trigger.setAttribute("role", "button");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", "ajraz10-inline-panel-compact");
      panel.id = "ajraz10-inline-panel-compact";

      trigger.innerHTML = `
        <span class="ajraz10-unlock-title">¿NO TIENES CÓDIGO?</span>
        <span class="ajraz10-unlock-text">Obtén 10% con Archivo 066</span>
        <span class="ajraz10-unlock-toggle" aria-hidden="true">+</span>
      `;

      const toggle = () => {
        const open = unlock.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(open));
      };

      trigger.addEventListener("click", toggle);
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    }
  }

  function ensureAll() {
    ensureInternationalDialog();
    ensureSalesLanding();
    ensureHomepageInternationalCta();
    ensureTrustBlock();
    compactPromoUI();
    syncCheckoutCta();
    revealPurchaseWhenReady();
  }

  function start() {
    document.addEventListener("change", (event) => {
      if (event.target?.matches?.("[data-ps-intl-language]")) {
        setInternationalLanguage(event.target.value);
      }
    });
    injectStyles();
    ensureAll();

    let scheduled = false;

    const observer = new MutationObserver(() => {
      if (scheduled) {
        return;
      }

      scheduled = true;

      window.requestAnimationFrame(() => {
        scheduled = false;
        ensureAll();
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["disabled", "class"],
    });

    [250, 750, 1500, 3000].forEach((delay) => {
      window.setTimeout(ensureAll, delay);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
