const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGS = new Set(["en", "de", "th"]);

export const CONTACT_TO = "info@changdiving.com";

function topic(id, kind, path, label) {
  return { id, kind, path, label };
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
    en: "Solo Diver",
    de: "Solo Diver",
    th: "Solo Diver",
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

export function publicTopics() {
  return TOPICS.map(({ id, kind, path, label }) => ({ id, kind, path, label }));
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
  const message = text(input.message, 4000);
  if (message.length < 2) return "message";
  const arrival = typeof input.arrival === "string" ? input.arrival.trim() : "";
  const departure =
    typeof input.departure === "string" ? input.departure.trim() : "";
  if (arrival && !isRealDate(arrival)) return "dates";
  if (departure && !isRealDate(departure)) return "dates";
  if (arrival && departure && departure < arrival) return "dates";
  return "";
}

export function buildContactEmail(input) {
  const topic = topicById(input.subject);
  const lang = input.lang;
  const label = topic.label[lang] || topic.label.en;
  const arrival =
    input.arrival && input.arrival.trim() ? input.arrival.trim() : "—";
  const departure =
    input.departure && input.departure.trim() ? input.departure.trim() : "—";
  const textBody = [
    "Name: " + input.name.trim(),
    "E-Mail: " + input.email.trim(),
    "Thema: " + label + " (" + topic.id + ")",
    "Anreise: " + arrival,
    "Abreise: " + departure,
    "Sprache: " + lang,
    "Seite: https://changdiving.com/" + lang + "/contact/",
    "",
    input.message.trim(),
  ].join("\n");
  return {
    to: CONTACT_TO,
    replyTo: input.email.trim(),
    subject: "Website-Kontaktanfrage – " + label,
    text: textBody,
  };
}
