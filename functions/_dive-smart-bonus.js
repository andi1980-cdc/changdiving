const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGS = new Set(["en", "de", "th"]);
const QUESTION_IDS = Array.from(
  { length: 22 },
  (_, index) => "q" + (index + 1)
);

export const QUIZ_TO = "info@changdiving.com";

export const ACTIVITIES = [
  {
    id: "fun-dives",
    label: { en: "Fun Dives", de: "Fun Dives", th: "ฟันไดฟ์" },
  },
  {
    id: "scuba-review",
    label: { en: "Scuba Review", de: "Scuba Review", th: "Scuba Review" },
  },
  { id: "try-dive", label: { en: "Try Dive", de: "Try Dive", th: "Try Dive" } },
  {
    id: "snorkeling",
    label: { en: "Snorkeling", de: "Schnorcheln", th: "ดำน้ำตื้น" },
  },
  {
    id: "open-water-diver",
    label: {
      en: "Open Water Diver",
      de: "Open Water Diver",
      th: "Open Water Diver",
    },
  },
  {
    id: "scuba-diver",
    label: { en: "Scuba Diver", de: "Scuba Diver", th: "Scuba Diver" },
  },
  {
    id: "open-advanced-package",
    label: {
      en: "OWD + Advanced Package",
      de: "OWD + Advanced Paket",
      th: "OWD + Advanced แพ็กเกจ",
    },
  },
  {
    id: "advanced",
    label: { en: "Advanced Diver", de: "Advanced Diver", th: "Advanced Diver" },
  },
  {
    id: "open-to-divemaster",
    label: {
      en: "OW to Divemaster",
      de: "OW to Divemaster",
      th: "OW ถึง Divemaster",
    },
  },
  {
    id: "first-aid",
    label: {
      en: "First Aid (EFR)",
      de: "Erste Hilfe (EFR)",
      th: "ปฐมพยาบาล (EFR)",
    },
  },
  {
    id: "rescue-diver",
    label: { en: "Rescue Diver", de: "Rescue Diver", th: "Rescue Diver" },
  },
  {
    id: "master-scuba-diver",
    label: {
      en: "Master Scuba Diver",
      de: "Master Scuba Diver",
      th: "Master Scuba Diver",
    },
  },
  {
    id: "divemaster",
    label: { en: "Divemaster", de: "Divemaster", th: "Divemaster" },
  },
  {
    id: "efr-instructor",
    label: { en: "EFR Instructor", de: "EFR Instructor", th: "EFR Instructor" },
  },
  { id: "sdi-idc", label: { en: "SDI IDC", de: "SDI IDC", th: "SDI IDC" } },
  { id: "sdi-ie", label: { en: "SDI IE", de: "SDI IE", th: "SDI IE" } },
  {
    id: "instructor-crossover",
    label: {
      en: "Instructor Crossover",
      de: "Instructor Crossover",
      th: "Instructor Crossover",
    },
  },
  {
    id: "deep-wreck-nitrox",
    label: {
      en: "Deep, Wreck & Nitrox",
      de: "Tief, Wrack & Nitrox",
      th: "Deep, Wreck & Nitrox",
    },
  },
  {
    id: "nitrox-diver",
    label: { en: "Nitrox Diver", de: "Nitrox Diver", th: "Nitrox Diver" },
  },
  {
    id: "nitrox-blender",
    label: {
      en: "Nitrox Gas Blender",
      de: "Nitrox Gas Blender",
      th: "Nitrox Gas Blender",
    },
  },
  {
    id: "deep-diver",
    label: { en: "Deep Diver", de: "Deep Diver", th: "Deep Diver" },
  },
  {
    id: "wreck-diver",
    label: { en: "Wreck Diver", de: "Wreck Diver", th: "Wreck Diver" },
  },
  {
    id: "night",
    label: { en: "Night Diver", de: "Night Diver", th: "Night Diver" },
  },
  {
    id: "navigation",
    label: { en: "Navigation", de: "Navigation", th: "Navigation" },
  },
  {
    id: "search-recovery",
    label: {
      en: "Search & Recovery",
      de: "Search & Recovery",
      th: "Search & Recovery",
    },
  },
  {
    id: "sidemount",
    label: {
      en: "Sidemount Diver",
      de: "Sidemount Diver",
      th: "Sidemount Diver",
    },
  },
  {
    id: "solo-diver",
    label: { en: "SDI Solo Diver", de: "SDI Solo Diver", th: "SDI Solo Diver" },
  },
  {
    id: "advanced-wreck",
    label: {
      en: "TDI Advanced Wreck",
      de: "TDI Advanced Wreck",
      th: "TDI Advanced Wreck",
    },
  },
  {
    id: "advanced-nitrox",
    label: {
      en: "TDI Advanced Nitrox",
      de: "TDI Advanced Nitrox",
      th: "TDI Advanced Nitrox",
    },
  },
  {
    id: "deco-procedures",
    label: {
      en: "TDI Decompression Procedures",
      de: "TDI Decompression Procedures",
      th: "TDI Decompression Procedures",
    },
  },
  {
    id: "intro-to-tech",
    label: {
      en: "TDI Intro to Tech",
      de: "TDI Intro to Tech",
      th: "TDI Intro to Tech",
    },
  },
  {
    id: "tdi-sidemount",
    label: { en: "TDI Sidemount", de: "TDI Sidemount", th: "TDI Sidemount" },
  },
  {
    id: "tech-package",
    label: {
      en: "TDI Tech Package",
      de: "TDI Tech Package",
      th: "TDI Tech Package",
    },
  },
  {
    id: "tdi-technical",
    label: {
      en: "TDI / Technical Diving",
      de: "TDI / Technisches Tauchen",
      th: "TDI / ดำน้ำเทคนิค",
    },
  },
  { id: "other", label: { en: "Other", de: "Sonstiges", th: "อื่นๆ" } },
];

const ACTIVITY_BY_ID = new Map(ACTIVITIES.map((item) => [item.id, item]));

export function publicActivities() {
  return ACTIVITIES.map(({ id, label }) => ({ id, label }));
}

function text(value, max) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed || trimmed.length > max) return "";
  return trimmed;
}

function isRealDate(value) {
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

export function quizIssue(input) {
  if (!input || typeof input !== "object") return "invalid";
  if (typeof input.website === "string" && input.website.trim()) return "spam";
  if (!LANGS.has(input.lang)) return "lang";
  if (text(input.name, 80).length < 2) return "name";
  const email = text(input.email, 254);
  if (!email || !EMAIL_RE.test(email)) return "email";

  const mode = input.bookingMode;
  if (mode !== "new" && mode !== "existing") return "bookingMode";
  if (mode === "new") {
    if (!ACTIVITY_BY_ID.has(input.activity)) return "activity";
    if (!isRealDate(input.preferredDate)) return "date";
  } else if (!text(input.reference, 100)) {
    return "reference";
  }

  const answers = input.answers;
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return "answers";
  }
  const keys = Object.keys(answers);
  if (keys.length !== QUESTION_IDS.length) return "answers";
  for (const id of QUESTION_IDS) {
    if (!Object.hasOwn(answers, id)) return "answers";
    if (!text(answers[id], 400)) return "answers";
  }
  return "";
}

export function buildQuizEmail(input) {
  const lang = input.lang;
  const name = input.name.trim();
  const email = input.email.trim();
  const lines = ["Name: " + name, "E-Mail: " + email, "Sprache: " + lang];

  if (input.bookingMode === "existing") {
    lines.push("Buchungsreferenz: " + input.reference.trim());
  } else {
    const activity = ACTIVITY_BY_ID.get(input.activity);
    const label = activity.label[lang] || activity.label.en;
    lines.push("Aktivität: " + label + " (" + activity.id + ")");
    lines.push("Wunschtermin: " + input.preferredDate);
  }

  lines.push("");
  lines.push("Quiz-Antworten:");
  for (const id of QUESTION_IDS) {
    lines.push(id.toUpperCase() + ": " + input.answers[id].trim());
  }
  lines.push("");
  lines.push(
    "Hinweis: Manuelle Bearbeitung. Keine neue Buchungsreferenz, keine Reservierung, keine automatische Bonusbestätigung."
  );

  return {
    to: QUIZ_TO,
    replyTo: email,
    subject: "Dive Smart Bonus – " + name,
    text: lines.join("\n"),
  };
}
