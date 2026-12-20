(async () => {
  const path = location.pathname.replace(/\/+$/, "") + "/";
  const pages = {
    "/en/day-trips/snorkeling/": {
      product: "",
      option: "",
      cta: "#book-snorkeling .cdc-book-cta__btn",
    },
    "/de/day-trips/snorkeling/": {
      product: "",
      option: "",
      cta: "#book-snorkeling .cdc-book-cta__btn",
    },
    "/th/day-trips/snorkeling/": {
      product: "",
      option: "",
      cta: "#book-snorkeling .cdc-book-cta__btn",
    },
    "/en/day-trips/fun-dives/": {
      product: "fun-dives",
      option: "2-dives",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/de/day-trips/fun-dives/": {
      product: "fun-dives",
      option: "2-dives",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/th/day-trips/fun-dives/": {
      product: "fun-dives",
      option: "2-dives",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/en/day-trips/try-dive/": {
      product: "try-dive",
      option: "try",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/de/day-trips/try-dive/": {
      product: "try-dive",
      option: "try",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/th/day-trips/try-dive/": {
      product: "try-dive",
      option: "try",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/en/day-trips/scuba-review/": {
      product: "scuba-review",
      option: "cdc-fresh-up",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/de/day-trips/scuba-review/": {
      product: "scuba-review",
      option: "cdc-fresh-up",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
    "/th/day-trips/scuba-review/": {
      product: "scuba-review",
      option: "cdc-fresh-up",
      cta: ".cdc-book-cta .cdc-book-cta__btn",
    },
  };
  const courseHubs = new Set([
    "beginner-courses",
    "advanced-courses",
    "professional-courses",
    "specialty",
    "technical-diving-courses",
  ]);
  const customerProducts = new Set([
    "open-water-diver",
    "scuba-diver",
    "open-advanced-package",
    "open-to-divemaster",
    "first-aid",
    "advanced",
    "rescue-diver",
    "master-scuba-diver",
    "divemaster",
    "efr-instructor",
    "sdi-idc",
    "sdi-ie",
    "instructor-crossover",
    "deep-wreck-nitrox",
    "nitrox-diver",
    "nitrox-blender",
    "deep-diver",
    "wreck-diver",
    "night",
    "navigation",
    "search-recovery",
    "sidemount",
    "solo-diver",
    "advanced-wreck",
    "advanced-nitrox",
    "deco-procedures",
    "intro-to-tech",
    "tdi-sidemount",
    "tech-package",
    "fun-dives",
    "try-dive",
    "scuba-review",
    "snorkeling",
  ]);
  const productNames = {
    "open-water-diver": {
      en: "Open Water Diver",
      de: "Open Water Diver",
      th: "Open Water Diver",
    },
    "scuba-diver": { en: "Scuba Diver", de: "Scuba Diver", th: "Scuba Diver" },
    "open-advanced-package": {
      en: "OWD + Advanced Package",
      de: "OWD + Advanced Paket",
      th: "OWD + Advanced แพ็กเกจ",
    },
    "open-to-divemaster": {
      en: "OW to Divemaster",
      de: "OW to Divemaster",
      th: "OW ถึง Divemaster",
    },
    "first-aid": {
      en: "First Aid (EFR)",
      de: "Erste Hilfe (EFR)",
      th: "ปฐมพยาบาล (EFR)",
    },
    advanced: {
      en: "Advanced Diver",
      de: "Advanced Diver",
      th: "Advanced Diver",
    },
    "rescue-diver": {
      en: "Rescue Diver",
      de: "Rescue Diver",
      th: "Rescue Diver",
    },
    "master-scuba-diver": {
      en: "Master Scuba Diver",
      de: "Master Scuba Diver",
      th: "Master Scuba Diver",
    },
    divemaster: { en: "Divemaster", de: "Divemaster", th: "Divemaster" },
    "efr-instructor": {
      en: "EFR Instructor",
      de: "EFR Instructor",
      th: "EFR Instructor",
    },
    "sdi-idc": { en: "SDI IDC", de: "SDI IDC", th: "SDI IDC" },
    "sdi-ie": { en: "SDI IE", de: "SDI IE", th: "SDI IE" },
    "instructor-crossover": {
      en: "Instructor Crossover",
      de: "Instructor Crossover",
      th: "Instructor Crossover",
    },
    "deep-wreck-nitrox": {
      en: "Deep, Wreck & Nitrox",
      de: "Tief, Wrack & Nitrox",
      th: "Deep, Wreck & Nitrox",
    },
    "nitrox-diver": {
      en: "Nitrox Diver",
      de: "Nitrox Diver",
      th: "Nitrox Diver",
    },
    "nitrox-blender": {
      en: "Nitrox Gas Blender",
      de: "Nitrox Gas Blender",
      th: "Nitrox Gas Blender",
    },
    "deep-diver": { en: "Deep Diver", de: "Deep Diver", th: "Deep Diver" },
    "wreck-diver": { en: "Wreck Diver", de: "Wreck Diver", th: "Wreck Diver" },
    night: { en: "Night Diver", de: "Night Diver", th: "Night Diver" },
    navigation: { en: "Navigation", de: "Navigation", th: "Navigation" },
    "search-recovery": {
      en: "Search & Recovery",
      de: "Search & Recovery",
      th: "Search & Recovery",
    },
    sidemount: {
      en: "Sidemount Diver",
      de: "Sidemount Diver",
      th: "Sidemount Diver",
    },
    "solo-diver": { en: "Solo Diver", de: "Solo Diver", th: "Solo Diver" },
    "advanced-wreck": {
      en: "TDI Advanced Wreck",
      de: "TDI Advanced Wreck",
      th: "TDI Advanced Wreck",
    },
    "advanced-nitrox": {
      en: "TDI Advanced Nitrox",
      de: "TDI Advanced Nitrox",
      th: "TDI Advanced Nitrox",
    },
    "deco-procedures": {
      en: "TDI Decompression Procedures",
      de: "TDI Decompression Procedures",
      th: "TDI Decompression Procedures",
    },
    "intro-to-tech": {
      en: "TDI Intro to Tech",
      de: "TDI Intro to Tech",
      th: "TDI Intro to Tech",
    },
    "tdi-sidemount": {
      en: "TDI Sidemount",
      de: "TDI Sidemount",
      th: "TDI Sidemount",
    },
    "tech-package": {
      en: "TDI Tech Package",
      de: "TDI Tech Package",
      th: "TDI Tech Package",
    },
  };

  function bookTargetFromHref(href) {
    try {
      const url = new URL(href, location.origin);
      const bookPath = url.pathname.replace(/\/+$/, "") + "/";
      if (!/^\/(en|de|th)\/book\/$/.test(bookPath)) return null;
      const product = url.searchParams.get("product") || "";
      const option = url.searchParams.get("option") || "";
      if (!customerProducts.has(product)) return null;
      return { product, option };
    } catch {
      return null;
    }
  }

  function normalizeTarget(target) {
    if (!target) return null;
    if (target.product === "snorkeling") return { product: "", option: "" };
    return target;
  }

  function coursePageFromCta() {
    const match = path.match(/^\/(en|de|th)\/courses\/([^/]+)\/$/);
    if (!match || courseHubs.has(match[2])) return null;
    const bookingLink = document.querySelector(".cdc-book-cta__btn");
    if (!bookingLink) return null;
    const target = bookTargetFromHref(bookingLink.getAttribute("href") || "");
    if (!target) return null;
    return {
      product: target.product,
      option: target.option,
      cta: ".cdc-book-cta__btn",
    };
  }

  function pricesPageFromLinks() {
    if (!/^\/(en|de|th)\/prices\/$/.test(path)) return null;
    return { fromHref: true };
  }

  const page = pages[path] || coursePageFromCta() || pricesPageFromLinks();
  if (!page) return;

  try {
    const response = await fetch("/snorkeling-api", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || (await response.json()).code !== "ready") return;
  } catch {
    return;
  }

  const bookingLinks = page.fromHref
    ? [...document.querySelectorAll("a[href]")].filter((link) =>
        bookTargetFromHref(link.getAttribute("href") || "")
      )
    : [...document.querySelectorAll(page.cta)];
  if (
    !bookingLinks.length ||
    typeof HTMLDialogElement.prototype.showModal !== "function"
  )
    return;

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
  function labelFor(product) {
    const productName = productNames[product]?.[language];
    return (
      labels[product]?.[language] ||
      (productName &&
        (language === "de"
          ? "Buchungsanfrage für " + productName
          : language === "th"
            ? "ส่งคำขอจอง " + productName
            : productName + " booking request"))
    );
  }
  function targetForLink(bookingLink) {
    if (page.fromHref) {
      return normalizeTarget(
        bookTargetFromHref(bookingLink.getAttribute("href") || "")
      );
    }
    return { product: page.product, option: page.option };
  }
  function iframeUrl(product, option) {
    const next = new URL("/snorkeling-booking", location.origin);
    next.searchParams.set("lang", language);
    next.searchParams.set("embedded", "1");
    if (product) {
      next.searchParams.set("product", product);
      next.searchParams.set("option", option);
    }
    return next.href;
  }
  const initialTarget = targetForLink(bookingLinks[0]);
  const label = initialTarget && labelFor(initialTarget.product);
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
  bookingLinks.forEach((bookingLink) => {
    bookingLink
      .querySelectorAll(".cdc-book-cta__chip--line, .cdc-book-cta__sub")
      .forEach((item) => item.remove());
    bookingLink.setAttribute("aria-haspopup", "dialog");
  });

  let loadTimer;
  let ready = false;
  let loadedKey = "";
  let activeLink = bookingLinks[0];
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.source !== form.contentWindow)
      return;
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
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey)
        return;
      const target = targetForLink(bookingLink);
      const nextLabel = target && labelFor(target.product);
      if (!target || !nextLabel) return;
      event.preventDefault();
      activeLink = bookingLink;
      dialog.setAttribute("aria-label", nextLabel);
      form.title = nextLabel;
      dialog.showModal();
      const nextKey = target.product + "|" + target.option;
      if (ready && loadedKey === nextKey) return;
      ready = false;
      loadedKey = nextKey;
      form.src = iframeUrl(target.product, target.option);
      loadTimer = setTimeout(() => {
        dialog.close();
        window.location.assign(bookingLink.href);
      }, 8000);
    });
  });
})();
