(async () => {
  const path = location.pathname.replace(/\/+$/, "") + "/";
  const pages = {
    "/en/day-trips/snorkeling/": { product: "", option: "", cta: "#book-snorkeling .cdc-book-cta__btn" },
    "/de/day-trips/snorkeling/": { product: "", option: "", cta: "#book-snorkeling .cdc-book-cta__btn" },
    "/th/day-trips/snorkeling/": { product: "", option: "", cta: "#book-snorkeling .cdc-book-cta__btn" },
    "/en/day-trips/fun-dives/": { product: "fun-dives", option: "2-dives", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/de/day-trips/fun-dives/": { product: "fun-dives", option: "2-dives", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/th/day-trips/fun-dives/": { product: "fun-dives", option: "2-dives", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/en/day-trips/try-dive/": { product: "try-dive", option: "try", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/de/day-trips/try-dive/": { product: "try-dive", option: "try", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/th/day-trips/try-dive/": { product: "try-dive", option: "try", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/en/day-trips/scuba-review/": { product: "scuba-review", option: "cdc-fresh-up", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/de/day-trips/scuba-review/": { product: "scuba-review", option: "cdc-fresh-up", cta: ".cdc-book-cta .cdc-book-cta__btn" },
    "/th/day-trips/scuba-review/": { product: "scuba-review", option: "cdc-fresh-up", cta: ".cdc-book-cta .cdc-book-cta__btn" },
  };
  const page = pages[path];
  if (!page) return;

  try {
    const response = await fetch("/snorkeling-api", {
      cache: "no-store", signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || (await response.json()).code !== "ready") return;
  } catch {
    return;
  }

  const bookingLinks = [...document.querySelectorAll(page.cta)];
  if (!bookingLinks.length || typeof HTMLDialogElement.prototype.showModal !== "function") return;

  const language = document.documentElement.lang.slice(0, 2);
  const labels = {
    "": {
      en: "Snorkeling booking request",
      de: "Buchungsanfrage fürs Schnorcheln",
      th: "ส่งคำขอจองทริปดำน้ำตื้น",
    },
    "fun-dives": {
      en: "Fun dive booking request",
      de: "Buchungsanfrage für Fun Dives",
      th: "ส่งคำขอจองฟันไดฟ์",
    },
    "try-dive": {
      en: "Try Dive booking request",
      de: "Buchungsanfrage für Try Dive",
      th: "ส่งคำขอจองลองดำน้ำ",
    },
    "scuba-review": {
      en: "Scuba Review booking request",
      de: "Buchungsanfrage für Scuba Review",
      th: "ส่งคำขอจอง Scuba Review",
    },
  };
  const label = labels[page.product]?.[language];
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
  if (page.product) {
    url.searchParams.set("product", page.product);
    url.searchParams.set("option", page.option);
  }

  bookingLinks.forEach((bookingLink) => {
    bookingLink.querySelectorAll(".cdc-book-cta__chip--line, .cdc-book-cta__sub")
      .forEach((item) => item.remove());
    bookingLink.setAttribute("aria-haspopup", "dialog");
  });

  let loadTimer;
  let ready = false;
  let activeLink = bookingLinks[0];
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
    activeLink.focus();
  });

  bookingLinks.forEach((bookingLink) => {
    bookingLink.addEventListener("click", (event) => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      activeLink = bookingLink;
      dialog.showModal();
      if (ready) return;
      form.src = url.href;
      loadTimer = setTimeout(() => {
        dialog.close();
        window.location.assign(bookingLink.href);
      }, 8000);
    });
  });
})();
