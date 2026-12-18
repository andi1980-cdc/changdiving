(async () => {
  try {
    const response = await fetch("/snorkeling-api", {
      cache: "no-store", signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || (await response.json()).code !== "ready") return;
  } catch {
    return;
  }

  const bookingLink = document.querySelector("#book-snorkeling .cdc-book-cta__btn");
  if (!bookingLink || typeof HTMLDialogElement.prototype.showModal !== "function") return;

  const language = document.documentElement.lang.slice(0, 2);
  const labels = {
    en: "Snorkeling booking request",
    de: "Buchungsanfrage fürs Schnorcheln",
    th: "ส่งคำขอจองทริปดำน้ำตื้น",
  };
  const label = labels[language];
  if (!label) return;

  const style = document.createElement("style");
  style.textContent = `
    html:has(.snorkeling-booking-dialog[open]) { overflow: hidden; }
    .snorkeling-booking-dialog {
      position: fixed;
      inset: 0;
      margin: auto;
      box-sizing: border-box;
      width: min(960px, calc(100% - 24px));
      height: min(90vh, 900px);
      height: min(90dvh, 900px);
      max-width: none;
      max-height: none;
      padding: 0;
      border: 0;
      border-radius: 1rem;
      overflow: hidden;
      background: white;
    }
    .snorkeling-booking-dialog::backdrop { background: rgb(12 36 52 / 34%); }
    .snorkeling-booking-dialog iframe { display: block; width: 100%; height: 100%; border: 0; }
  `;
  document.head.append(style);

  const dialog = document.createElement("dialog");
  dialog.className = "snorkeling-booking-dialog";
  dialog.setAttribute("aria-label", label);
  const form = document.createElement("iframe");
  form.title = label;
  dialog.append(form);
  document.body.append(dialog);
  const url = new URL("/snorkeling-booking", location.origin);
  url.searchParams.set("lang", language);
  url.searchParams.set("embedded", "1");

  bookingLink.querySelectorAll(".cdc-book-cta__chip--line, .cdc-book-cta__sub")
    .forEach((item) => item.remove());
  bookingLink.setAttribute("aria-haspopup", "dialog");

  let loadTimer;
  let ready = false;
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.source !== form.contentWindow) return;
    if (event.data?.type === "cdc-snorkeling-ready") {
      ready = true;
      clearTimeout(loadTimer);
    } else if (event.data?.type === "cdc-snorkeling-close") {
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    clearTimeout(loadTimer);
    if (!ready) form.removeAttribute("src");
    bookingLink.focus();
  });

  bookingLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    if (ready) return;
    form.src = url.href;
    loadTimer = setTimeout(() => {
      dialog.close();
      window.location.assign(bookingLink.href);
    }, 8000);
  });
})();
