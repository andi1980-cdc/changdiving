const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGS = new Set(["en", "de", "th"]);

export const CONTACT_TO = "info@changdiving.com";

function topic(id, kind, path, label, hint) {
  return hint ? { id, kind, path, label, hint } : { id, kind, path, label };
}

function product(id, name, ref) {
  return { id, name, ref };
}

export const PRODUCTS = [
  product("tank-alu-used", {
    en: "Aluminum Tanks with Valve (Used)",
    de: "Aluminiumflaschen mit Ventil (Gebraucht)",
    th: "ถังอลูมิเนียมพร้อมวาล์ว (มือสอง)",
  }, "TANK-ALU-USED"),
  product("apeks-xtx20-set", {
    en: "APEKS XTX-20 Regulator Set (INT)",
    de: "APEKS XTX-20 Atemregler-Set (INT)",
    th: "ชุดเร็กกูเลเตอร์ APEKS XTX-20 (INT)",
  }, "APEKS-XTX20-SET"),
  product("sp-mk2-parts", {
    en: "Scubapro MK2 First Stage (Complete in Parts)",
    de: "Scubapro MK2 Erste Stufe (Komplett in Teilen)",
    th: "Scubapro MK2 First Stage (ครบชุดแยกชิ้น)",
  }, "SP-MK2-PARTS"),
  product("su-zoop-novo", {
    en: "Suunto Zoop Novo Dive Computer",
    de: "Suunto Zoop Novo Tauchcomputer",
    th: "ไดฟ์คอมพิวเตอร์ Suunto Zoop Novo",
  }, "SU-ZOOP-NOVO"),
];

const PRODUCT_BY_ID = new Map(PRODUCTS.map((item) => [item.id, item]));

export function productById(id) {
  return PRODUCT_BY_ID.get(id) || null;
}

export const TOPICS = [
  topic("fun-dives", "trip", "day-trips/fun-dives", {
    en: "Fun Dives",
    de: "Fun Dives",
    th: "ฟันไดฟ์",
  }),
  topic("scuba-review", "trip", "day-trips/scuba-review", {
    en: "Scuba Review",
    de: "Scuba Review",
    th: "Scuba Review",
  }),
  topic("try-dive", "trip", "day-trips/try-dive", {
    en: "Try Dive",
    de: "Try Dive",
    th: "Try Dive",
  }),
  topic("snorkeling", "trip", "day-trips/snorkeling", {
    en: "Snorkeling",
    de: "Schnorcheln",
    th: "ดำน้ำตื้น",
  }),
  topic("open-water-diver", "course", "courses/open-water-diver", {
    en: "Open Water Diver",
    de: "Open Water Diver",
    th: "Open Water Diver",
  }),
  topic("scuba-diver", "course", "courses/scuba-diver", {
    en: "Scuba Diver",
    de: "Scuba Diver",
    th: "Scuba Diver",
  }),
  topic("open-advanced-package", "course", "courses/open-advanced-package", {
    en: "OWD + Advanced Package",
    de: "OWD + Advanced Paket",
    th: "OWD + Advanced แพ็กเกจ",
  }),
  topic("advanced", "course", "courses/advanced", {
    en: "Advanced Diver",
    de: "Advanced Diver",
    th: "Advanced Diver",
  }),
  topic("open-to-divemaster", "course", "courses/open-to-divemaster", {
    en: "OW to Divemaster",
    de: "OW to Divemaster",
    th: "OW ถึง Divemaster",
  }),
  topic("first-aid", "course", "courses/first-aid", {
    en: "First Aid (EFR)",
    de: "Erste Hilfe (EFR)",
    th: "ปฐมพยาบาล (EFR)",
  }),
  topic("rescue-diver", "course", "courses/rescue-diver", {
    en: "Rescue Diver",
    de: "Rescue Diver",
    th: "Rescue Diver",
  }),
  topic("master-scuba-diver", "course", "courses/master-scuba-diver", {
    en: "Master Scuba Diver",
    de: "Master Scuba Diver",
    th: "Master Scuba Diver",
  }),
  topic("divemaster", "course", "courses/divemaster", {
    en: "Divemaster",
    de: "Divemaster",
    th: "Divemaster",
  }),
  topic("efr-instructor", "course", "courses/efr-instructor", {
    en: "EFR Instructor",
    de: "EFR Instructor",
    th: "EFR Instructor",
  }),
  topic("sdi-idc", "course", "courses/sdi-idc", {
    en: "SDI IDC",
    de: "SDI IDC",
    th: "SDI IDC",
  }),
  topic("sdi-ie", "course", "courses/sdi-ie", {
    en: "SDI IE",
    de: "SDI IE",
    th: "SDI IE",
  }),
  topic("instructor-crossover", "course", "courses/instructor-crossover", {
    en: "Instructor Crossover",
    de: "Instructor Crossover",
    th: "Instructor Crossover",
  }),
  topic("deep-wreck-nitrox", "course", "courses/deep-wreck-nitrox", {
    en: "Deep, Wreck & Nitrox",
    de: "Tief, Wrack & Nitrox",
    th: "Deep, Wreck & Nitrox",
  }),
  topic("nitrox-diver", "course", "courses/nitrox-diver", {
    en: "Nitrox Diver",
    de: "Nitrox Diver",
    th: "Nitrox Diver",
  }),
  topic("nitrox-blender", "course", "courses/nitrox-blender", {
    en: "Nitrox Gas Blender",
    de: "Nitrox Gas Blender",
    th: "Nitrox Gas Blender",
  }),
  topic("deep-diver", "course", "courses/deep-diver", {
    en: "Deep Diver",
    de: "Deep Diver",
    th: "Deep Diver",
  }),
  topic("wreck-diver", "course", "courses/wreck-diver", {
    en: "Wreck Diver",
    de: "Wreck Diver",
    th: "Wreck Diver",
  }),
  topic("night", "course", "courses/night", {
    en: "Night Diver",
    de: "Night Diver",
    th: "Night Diver",
  }),
  topic("navigation", "course", "courses/navigation", {
    en: "Navigation",
    de: "Navigation",
    th: "Navigation",
  }),
  topic("search-recovery", "course", "courses/search-recovery", {
    en: "Search & Recovery",
    de: "Search & Recovery",
    th: "Search & Recovery",
  }),
  topic("sidemount", "course", "courses/sidemount", {
    en: "Sidemount Diver",
    de: "Sidemount Diver",
    th: "Sidemount Diver",
  }),
  topic("solo-diver", "course", "courses/solo-diver", {
    en: "SDI Solo Diver",
    de: "SDI Solo Diver",
    th: "SDI Solo Diver",
  }, {
    en: "Please include your certification level, number of logged dives, and training goals.",
    de: "Bitte nenne dein Brevet, die Anzahl geloggter Tauchgänge und dein Trainingsziel.",
    th: "กรุณาระบุระดับใบรับรอง จำนวนไดฟ์ที่บันทึก และเป้าหมายการฝึก",
  }),
  topic("advanced-wreck", "course", "courses/advanced-wreck", {
    en: "TDI Advanced Wreck",
    de: "TDI Advanced Wreck",
    th: "TDI Advanced Wreck",
  }),
  topic("advanced-nitrox", "course", "courses/advanced-nitrox", {
    en: "TDI Advanced Nitrox",
    de: "TDI Advanced Nitrox",
    th: "TDI Advanced Nitrox",
  }),
  topic("deco-procedures", "course", "courses/deco-procedures", {
    en: "TDI Decompression Procedures",
    de: "TDI Decompression Procedures",
    th: "TDI Decompression Procedures",
  }),
  topic("intro-to-tech", "course", "courses/intro-to-tech", {
    en: "TDI Intro to Tech",
    de: "TDI Intro to Tech",
    th: "TDI Intro to Tech",
  }),
  topic("tdi-sidemount", "course", "courses/tdi-sidemount", {
    en: "TDI Sidemount",
    de: "TDI Sidemount",
    th: "TDI Sidemount",
  }),
  topic("tech-package", "course", "courses/tech-package", {
    en: "TDI Tech Package",
    de: "TDI Tech Package",
    th: "TDI Tech Package",
  }),
  topic("tdi-technical", "course", "courses/technical-diving-courses", {
    en: "TDI / Technical Diving",
    de: "TDI / Technisches Tauchen",
    th: "TDI / ดำน้ำเทคนิค",
  }, {
    en: "Please include your certifications, number of logged dives, and desired training.",
    de: "Bitte nenne deine Brevets, die Anzahl geloggter Tauchgänge und das gewünschte Training.",
    th: "กรุณาระบุใบรับรองที่มี จำนวนไดฟ์ที่บันทึก และการฝึกที่ต้องการ",
  }),
  topic("used-gear", "product", "equipment/used-scuba-gear", {
    en: "Used Equipment Inquiry",
    de: "Anfrage Gebrauchtausrüstung",
    th: "สอบถามอุปกรณ์มือสอง",
  }),
  topic("dive-insurance", "support", "day-trips/insurance", {
    en: "Dive Insurance",
    de: "Tauchversicherung",
    th: "ประกันดำน้ำ",
  }),
  topic("privacy-request", "support", "privacy-policy", {
    en: "Privacy Request",
    de: "Datenschutzanfrage",
    th: "คำขอความเป็นส่วนตัว",
  }),
  topic("refund-request", "support", "refund-policy", {
    en: "Request a Return",
    de: "Retoure anfragen",
    th: "ขอคืนสินค้า",
  }),
  topic("refund-status", "support", "refund-policy", {
    en: "Refund Status Inquiry",
    de: "Rückerstattungsstatus erfragen",
    th: "สอบถามสถานะการคืนเงิน",
  }),
  topic("exchange-request", "support", "refund-policy", {
    en: "Request an Exchange",
    de: "Umtausch anfragen",
    th: "ขอเปลี่ยนสินค้า",
  }),
  topic("other", "other", "", {
    en: "Other",
    de: "Sonstiges",
    th: "อื่นๆ",
  }),
];

const TOPIC_BY_ID = new Map(TOPICS.map((item) => [item.id, item]));

export function topicById(id) {
  return TOPIC_BY_ID.get(id) || null;
}

const REFUND_TOPICS = new Set(["refund-request", "refund-status", "exchange-request"]);
const SHOP_EMAIL_TOPICS = new Set(["refund-request", "refund-status", "exchange-request"]);
const NO_DATES_TOPICS = new Set(["privacy-request", "refund-request", "refund-status", "exchange-request"]);

export function publicTopics() {
  return TOPICS.map(({ id, kind, path, label, hint }) => {
    const entry = { id, kind, path, label };
    if (hint) entry.hint = hint;
    if (NO_DATES_TOPICS.has(id)) entry.hideDates = true;
    if (REFUND_TOPICS.has(id)) entry.showReference = true;
    return entry;
  });
}

export function publicProducts() {
  return PRODUCTS.map(({ id, name, ref }) => ({ id, name, ref }));
}

function text(value, max) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed || trimmed.length > max) return "";
  return trimmed;
}

export function isRealDate(value) {
  if (typeof value !== "string" || !DATE_RE.test(value)) return false;
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

export function contactIssue(input) {
  if (!input || typeof input !== "object") return "invalid";
  if (typeof input.website === "string" && input.website.trim()) return "spam";
  const lang = input.lang;
  if (!LANGS.has(lang)) return "lang";
  const name = text(input.name, 80);
  if (name.length < 2) return "name";
  const email = text(input.email, 254);
  if (!email || !EMAIL_RE.test(email)) return "email";
  const topic = topicById(input.subject);
  if (!topic) return "subject";
  const isProductInquiry = topic.id === "used-gear";
  const isRefundInquiry = REFUND_TOPICS.has(topic.id);
  if (isProductInquiry) {
    const product = productById(input.product);
    if (!product) return "product";
    const qty = input.quantity;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 999) return "quantity";
  }
  if (isRefundInquiry) {
    const ref = typeof input.reference === "string" ? input.reference.trim() : "";
    if (ref && ref.length > 100) return "reference";
  }
  const message = text(input.message, 4000);
  const messageRequired = !isProductInquiry && !isRefundInquiry && topic.id !== "privacy-request";
  if (messageRequired && message.length < 2) return "message";
  const arrival = typeof input.arrival === "string" ? input.arrival.trim() : "";
  const departure =
    typeof input.departure === "string" ? input.departure.trim() : "";
  if (arrival && !isRealDate(arrival)) return "dates";
  if (departure && !isRealDate(departure)) return "dates";
  if (arrival && departure && departure < arrival) return "dates";
  return "";
}

export const SHOP_EMAIL = "shop@changdiving.com";

export function buildContactEmail(input) {
  const topic = topicById(input.subject);
  const lang = input.lang;
  const label = topic.label[lang] || topic.label.en;
  const arrival =
    input.arrival && input.arrival.trim() ? input.arrival.trim() : "—";
  const departure =
    input.departure && input.departure.trim() ? input.departure.trim() : "—";
  const sourcePage = input.sourcePage && typeof input.sourcePage === "string"
    ? input.sourcePage.trim()
    : "https://changdiving.com/" + lang + "/contact/";

  const isProductInquiry = topic.id === "used-gear";
  const isRefundInquiry = REFUND_TOPICS.has(topic.id);
  const isPrivacyRequest = topic.id === "privacy-request";
  const hideDates = NO_DATES_TOPICS.has(topic.id);
  let textBody;
  let subjectLine;
  let toEmail = CONTACT_TO;

  if (SHOP_EMAIL_TOPICS.has(topic.id)) {
    toEmail = SHOP_EMAIL;
  }

  if (isProductInquiry) {
    const product = productById(input.product);
    const productName = product.name[lang] || product.name.en;
    const qty = input.quantity;
    const message = input.message && input.message.trim() ? input.message.trim() : "—";
    textBody = [
      "Name: " + input.name.trim(),
      "E-Mail: " + input.email.trim(),
      "Produkt: " + productName + " (Ref: " + product.ref + ")",
      "Stückzahl: " + qty,
      "Anreise: " + arrival,
      "Abreise: " + departure,
      "Sprache: " + lang,
      "Seite: " + sourcePage,
      "",
      "Nachricht:",
      message,
    ].join("\n");
    subjectLine = "Artikelanfrage – " + productName + " (" + product.ref + ")";
  } else if (isRefundInquiry) {
    const ref = input.reference && input.reference.trim() ? input.reference.trim() : "—";
    const message = input.message && input.message.trim() ? input.message.trim() : "—";
    textBody = [
      "Name: " + input.name.trim(),
      "E-Mail: " + input.email.trim(),
      "Anfragetyp: " + label + " (" + topic.id + ")",
      "Buchungs-/Rechnungsnummer: " + ref,
      "Sprache: " + lang,
      "Seite: " + sourcePage,
      "",
      "Nachricht:",
      message,
    ].join("\n");
    subjectLine = label + (ref !== "—" ? " – " + ref : "");
  } else if (isPrivacyRequest) {
    const message = input.message && input.message.trim() ? input.message.trim() : "—";
    textBody = [
      "Name: " + input.name.trim(),
      "E-Mail: " + input.email.trim(),
      "Anfragetyp: " + label + " (" + topic.id + ")",
      "Sprache: " + lang,
      "Seite: " + sourcePage,
      "",
      "Nachricht:",
      message,
    ].join("\n");
    subjectLine = "Privacy Request – " + input.name.trim();
  } else {
    const lines = [
      "Name: " + input.name.trim(),
      "E-Mail: " + input.email.trim(),
      "Thema: " + label + " (" + topic.id + ")",
    ];
    if (!hideDates) {
      lines.push("Anreise: " + arrival);
      lines.push("Abreise: " + departure);
    }
    lines.push("Sprache: " + lang);
    lines.push("Seite: " + sourcePage);
    lines.push("");
    lines.push(input.message.trim());
    textBody = lines.join("\n");
    subjectLine = "Website-Kontaktanfrage – " + label;
  }

  return {
    to: toEmail,
    replyTo: input.email.trim(),
    subject: subjectLine,
    text: textBody,
  };
}
