const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGS = new Set(["en", "de", "th"]);
const YES_NO = new Set(["yes", "no"]);

export const MEDICAL_TO = "info@changdiving.com";

export const MAIN_QUESTIONS = [
  {
    id: "1",
    followups: ["A1", "A2", "A3", "A4", "A5"],
    physicianOnYes: false,
    label: "Lungs, breathing, heart and/or blood affecting normal performance",
  },
  {
    id: "2",
    followups: ["B1", "B2", "B3", "B4"],
    physicianOnYes: false,
    label: "Over 45 years of age",
  },
  {
    id: "3",
    followups: [],
    physicianOnYes: true,
    label: "Unable to do moderate exercise or normal physical activity",
  },
  {
    id: "4",
    followups: ["C1", "C2", "C3", "C4"],
    physicianOnYes: false,
    label: "Eyes, ears, or nasal passages/sinuses",
  },
  {
    id: "5",
    followups: [],
    physicianOnYes: true,
    label:
      "Surgery within the last 12 months, or ongoing problems after surgery",
  },
  {
    id: "6",
    followups: ["D1", "D2", "D3", "D4", "D5"],
    physicianOnYes: false,
    label:
      "Loss of consciousness, migraine, seizures, stroke, head injury, or neurologic disease",
  },
  {
    id: "7",
    followups: ["E1", "E2", "E3", "E4"],
    physicianOnYes: false,
    label:
      "Psychological treatment, panic attacks, addiction, or learning disability",
  },
  {
    id: "8",
    followups: ["F1", "F2", "F3", "F4", "F5"],
    physicianOnYes: false,
    label: "Back problems, hernia, ulcers, or diabetes",
  },
  {
    id: "9",
    followups: ["G1", "G2", "G3", "G4", "G5", "G6"],
    physicianOnYes: false,
    label: "Stomach or intestine problems, including recent diarrhea",
  },
  {
    id: "10",
    followups: [],
    physicianOnYes: true,
    label: "Prescription medications, with listed exceptions",
  },
];

const FOLLOWUP_LABELS = {
  A1: "Chest/heart/valve surgery, implant, pneumothorax, or chronic lung disease",
  A2: "Asthma, wheezing, severe allergies, or congested airways in last 12 months",
  A3: "Heart problem, heart attack, stroke, or heart medication",
  A4: "Recurrent bronchitis and currently coughing, or diagnosed emphysema",
  A5: "Lung, breathing, heart, or blood symptoms in the last 30 days",
  B1: "Currently smoke or inhale nicotine",
  B2: "High cholesterol",
  B3: "High blood pressure",
  B4: "Close blood relative died suddenly or of cardiac disease/stroke before 50",
  C1: "Sinus surgery within the last 6 months",
  C2: "Ear disease or surgery, hearing loss, or balance problems",
  C3: "Recurrent sinusitis within the past 12 months",
  C4: "Eye surgery within the past 3 months",
  D1: "Head injury with loss of consciousness within the past 5 years",
  D2: "Persistent neurologic injury or disease",
  D3: "Recurring migraine headaches within the past 12 months",
  D4: "Blackouts or fainting within the last 5 years",
  D5: "Epilepsy, seizures, or convulsions, or medication to prevent them",
  E1: "Behavioral, mental, or psychological problems requiring treatment",
  E2: "Major depression, suicidal ideation, panic attacks, or bipolar disorder",
  E3: "Mental health condition or learning/developmental disorder requiring care",
  E4: "Addiction to drugs or alcohol requiring treatment within the last 5 years",
  F1: "Recurrent back problems in the last 6 months that limit everyday activity",
  F2: "Back or spinal surgery within the last 12 months",
  F3: "Diabetes, or gestational diabetes within the last 12 months",
  F4: "Uncorrected hernia that limits physical abilities",
  F5: "Active or untreated ulcers, problem wounds, or ulcer surgery in last 6 months",
  G1: "Ostomy surgery without medical clearance to swim or exercise",
  G2: "Dehydration requiring medical intervention within the last 7 days",
  G3: "Active or untreated stomach or intestinal ulcers, or ulcer surgery",
  G4: "Frequent heartburn, regurgitation, or GERD",
  G5: "Active or uncontrolled ulcerative colitis or Crohn’s disease",
  G6: "Bariatric surgery within the last 12 months",
};

const MAIN_BY_ID = new Map(MAIN_QUESTIONS.map((item) => [item.id, item]));
const FOLLOWUP_IDS = new Set(Object.keys(FOLLOWUP_LABELS));

function text(value, max) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed || trimmed.length > max) return "";
  return trimmed;
}

function optionalText(value, max) {
  if (value == null || value === "") return "";
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length > max) return null;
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

function isPastOrToday(value) {
  if (!isRealDate(value)) return false;
  const year = Number(value.slice(0, 4));
  if (year < 1900) return false;
  const today = new Date();
  const stamp = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate()
  );
  const dob = Date.UTC(
    year,
    Number(value.slice(5, 7)) - 1,
    Number(value.slice(8, 10))
  );
  return dob <= stamp;
}

export function needsPhysician(answers) {
  for (const question of MAIN_QUESTIONS) {
    if (question.physicianOnYes && answers[question.id] === "yes") return true;
    if (answers[question.id] !== "yes") continue;
    for (const followup of question.followups) {
      if (answers[followup] === "yes") return true;
    }
  }
  return false;
}

export function medicalIssue(input) {
  if (!input || typeof input !== "object") return "invalid";
  if (typeof input.website === "string" && input.website.trim()) return "spam";
  if (!LANGS.has(input.lang)) return "lang";
  if (text(input.name, 80).length < 2) return "name";
  const email = text(input.email, 254);
  if (!email || !EMAIL_RE.test(email)) return "email";
  if (!isPastOrToday(input.dob)) return "dob";
  if (input.declared !== true) return "declared";
  if (optionalText(input.phone, 40) === null) return "phone";
  if (optionalText(input.preferredDates, 120) === null) return "dates";

  const answers = input.answers;
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return "answers";
  }

  const expected = new Set();
  for (const question of MAIN_QUESTIONS) {
    expected.add(question.id);
    const value = answers[question.id];
    if (!YES_NO.has(value)) return "answers";
    if (value === "yes") {
      for (const followup of question.followups) expected.add(followup);
    }
  }

  const keys = Object.keys(answers);
  if (keys.length !== expected.size) return "answers";
  for (const key of keys) {
    if (!expected.has(key) || !YES_NO.has(answers[key])) return "answers";
    if (FOLLOWUP_IDS.has(key)) {
      const parent = MAIN_QUESTIONS.find((item) =>
        item.followups.includes(key)
      );
      if (!parent || answers[parent.id] !== "yes") return "answers";
    }
  }
  return "";
}

export function buildMedicalEmail(input) {
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = optionalText(input.phone, 40) || "";
  const preferredDates = optionalText(input.preferredDates, 120) || "";
  const physician = needsPhysician(input.answers);
  const lines = [
    "Name: " + name,
    "E-Mail: " + email,
    "Geburtsdatum: " + input.dob,
    "Sprache: " + input.lang,
    "Telefon: " + (phone || "—"),
    "Gewünschte Kurs- oder Tauchtermine: " + (preferredDates || "—"),
    "Erklärung bestätigt: Ja",
    "Screening: " +
      (physician
        ? "Ärztliche Beurteilung erforderlich"
        : "Laut Screening kein Arzt nötig"),
    "",
    "Antworten:",
  ];

  for (const question of MAIN_QUESTIONS) {
    const answer = input.answers[question.id].toUpperCase();
    lines.push("Q" + question.id + " [" + answer + "] " + question.label);
    if (input.answers[question.id] !== "yes") continue;
    for (const followup of question.followups) {
      lines.push(
        "  - " +
          followup +
          " [" +
          input.answers[followup].toUpperCase() +
          "] " +
          FOLLOWUP_LABELS[followup]
      );
    }
  }

  lines.push("");
  lines.push(
    physician
      ? "Hinweis: Manuelle Bearbeitung. Ärztliche Freigabe vor dem Tauchen erforderlich. Keine automatische medizinische Freigabe."
      : "Hinweis: Manuelle Bearbeitung. Keine automatische medizinische Freigabe."
  );

  return {
    to: MEDICAL_TO,
    replyTo: email,
    subject:
      "Medical Self-Check – " +
      name +
      " – " +
      (physician ? "physician recommended" : "screening clear"),
    text: lines.join("\n"),
  };
}
