(() => {
  const TITLES = {
    en: { message: "Send a message", product: "Request item" },
    de: { message: "Nachricht senden", product: "Artikel anfragen" },
    th: { message: "ส่งข้อความ", product: "สอบถามสินค้า" },
  };

  function detectLang() {
    return (location.pathname.match(/^\/(en|de|th)(?:\/|$)/) || [])[1] || "en";
  }

  function getTitle(lang, isProduct) {
    const copy = TITLES[lang] || TITLES.en;
    return isProduct ? copy.product : copy.message;
  }

  function createDialog(lang, isProduct) {
    const style = document.createElement("style");
    style.textContent = `
      html:has(.contact-form-dialog[open]) { overflow: hidden; }
      .contact-form-dialog {
        position: fixed; inset: 0; margin: auto; box-sizing: border-box;
        width: min(52rem, calc(100% - 24px));
        height: min(90vh, 60rem); height: min(90dvh, 60rem);
        max-width: none; max-height: none; padding: 0; border: 0;
        border-radius: 1rem; overflow: hidden; background: #fff;
        box-shadow: 0 24px 90px #08212c45;
      }
      .contact-form-dialog::backdrop { background: #0c2434a3; }
      .contact-form-dialog iframe { display: block; width: 100%; height: 100%; border: 0; }
      @media (max-width: 560px) {
        .contact-form-dialog { border-radius: .9rem; }
        .contact-form-dialog::backdrop { background: rgb(12 36 52 / 34%); }
      }
    `;
    document.head.append(style);

    const dialog = document.createElement("dialog");
    dialog.className = "contact-form-dialog";
    dialog.setAttribute("aria-label", getTitle(lang, isProduct));
    const frame = document.createElement("iframe");
    frame.title = getTitle(lang, isProduct);
    dialog.append(frame);
    document.body.append(dialog);

    window.addEventListener("message", (event) => {
      if (
        event.origin !== location.origin ||
        event.source !== frame.contentWindow
      )
        return;
      if (event.data?.type === "cdc-contact-close") dialog.close();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    return { dialog, frame };
  }

  let dialogInstance = null;
  let lastTrigger = null;

  function openContactForm(options = {}) {
    const lang = options.lang || detectLang();
    const topic = options.topic || "";
    const product = options.product || "";
    const source = options.source || location.pathname;
    const isProduct = !!product;

    if (!dialogInstance) {
      dialogInstance = createDialog(lang, isProduct);
    }

    const { dialog, frame } = dialogInstance;

    const params = new URLSearchParams();
    params.set("lang", lang);
    params.set("embedded", "1");
    if (topic) params.set("topic", topic);
    if (product) params.set("product", product);
    if (source) params.set("source", source);

    const url = "/contact-form?" + params.toString();

    dialog.setAttribute("aria-label", getTitle(lang, isProduct));
    frame.title = getTitle(lang, isProduct);

    if (frame.getAttribute("src") !== url) {
      frame.src = url;
    }

    dialog.showModal();
  }

  function handleTriggerClick(event) {
    const trigger = event.currentTarget;
    lastTrigger = trigger;

    const lang = trigger.dataset.contactLang || detectLang();
    const topic = trigger.dataset.contactTopic || "";
    const product = trigger.dataset.contactProduct || "";
    const source = trigger.dataset.contactSource || location.pathname;

    openContactForm({ lang, topic, product, source });
  }

  function initTriggers() {
    document.querySelectorAll("[data-contact-trigger]").forEach((el) => {
      el.addEventListener("click", handleTriggerClick);
    });

    const legacyButton = document.getElementById("open-contact");
    if (legacyButton && !legacyButton.hasAttribute("data-contact-trigger")) {
      legacyButton.addEventListener("click", () => {
        openContactForm();
      });
    }
  }

  if (dialogInstance) {
    dialogInstance.dialog.addEventListener("close", () => {
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTriggers);
  } else {
    initTriggers();
  }

  window.cdcOpenContactForm = openContactForm;
})();
