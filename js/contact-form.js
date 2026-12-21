(() => {
  const button = document.getElementById("open-contact");
  if (!button) return;
  const lang =
    (location.pathname.match(/^\/(en|de|th)(?:\/|$)/) || [])[1] || "en";
  const title = {
    en: "Send a message",
    de: "Nachricht senden",
    th: "ส่งข้อความ",
  }[lang];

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
  dialog.setAttribute("aria-label", title);
  const frame = document.createElement("iframe");
  frame.title = title;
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
  dialog.addEventListener("close", () => button.focus());

  button.addEventListener("click", () => {
    dialog.showModal();
    const next = "/contact-form?lang=" + lang + "&embedded=1";
    if (frame.getAttribute("src") !== next) frame.src = next;
  });
})();
