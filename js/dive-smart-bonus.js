(function () {
  const LANG =
    document.documentElement.lang === "de" ||
    document.documentElement.lang === "th"
      ? document.documentElement.lang
      : "en";
  const COPY = {
    en: {
      title: "Submit quiz",
      intro:
        "Send your answers for manual review. This does not create a booking or confirm a bonus.",
      name: "Name",
      email: "Email",
      booking: "Booking",
      bookingNew: "I do not have a booking yet",
      bookingExisting: "I already have a booking",
      activity: "Preferred activity",
      choose: "Please choose",
      date: "Preferred date",
      reference: "Booking reference",
      send: "Submit quiz",
      clear: "Clear all answers",
      sending: "Sending…",
      sent: "Thank you. Your quiz has been received. We will review it manually and reply within 24 hours.",
      note: "Discounts cannot be multiplied or combined with other offers.",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      errActivity: "Please choose an activity.",
      errDate: "Please enter a valid preferred date.",
      errReference: "Please enter your booking reference.",
      errAnswers: "Please answer all 22 questions.",
      errSend:
        "The quiz could not be sent. Your answers and details are still here — please try again.",
      clearConfirm:
        "Are you sure you want to clear all quiz answers? This cannot be undone.",
    },
    de: {
      title: "Quiz senden",
      intro:
        "Sende deine Antworten zur manuellen Prüfung. Dabei entsteht keine Buchung und kein Bonus wird automatisch bestätigt.",
      name: "Name",
      email: "E-Mail",
      booking: "Buchung",
      bookingNew: "Ich habe noch keine Buchung",
      bookingExisting: "Ich habe bereits eine Buchung",
      activity: "Gewünschte Aktivität",
      choose: "Bitte wählen",
      date: "Wunschtermin",
      reference: "Buchungsreferenz",
      send: "Quiz senden",
      clear: "Alle Antworten löschen",
      sending: "Wird gesendet…",
      sent: "Danke. Dein Quiz ist angekommen. Wir prüfen es manuell und antworten in der Regel innerhalb von 24 Stunden.",
      note: "Rabatte können nicht multipliziert oder mit anderen Angeboten kombiniert werden.",
      errName: "Bitte gib deinen Namen ein.",
      errEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      errActivity: "Bitte wähle eine Aktivität.",
      errDate: "Bitte gib einen gültigen Wunschtermin ein.",
      errReference: "Bitte gib deine Buchungsreferenz ein.",
      errAnswers: "Bitte beantworte alle 22 Fragen.",
      errSend:
        "Das Quiz konnte nicht gesendet werden. Deine Antworten und Angaben bleiben erhalten — bitte versuche es erneut.",
      clearConfirm:
        "Bist du sicher, dass du alle Quiz-Antworten löschen möchtest? Dies kann nicht rückgängig gemacht werden.",
    },
    th: {
      title: "ส่งแบบทดสอบ",
      intro:
        "ส่งคำตอบเพื่อให้ทีมตรวจสอบด้วยตนเอง การส่งนี้ไม่สร้างการจอง และไม่ยืนยันโบนัสโดยอัตโนมัติ",
      name: "ชื่อ",
      email: "อีเมล",
      booking: "การจอง",
      bookingNew: "ฉันยังไม่มีการจอง",
      bookingExisting: "ฉันมีการจองแล้ว",
      activity: "กิจกรรมที่ต้องการ",
      choose: "กรุณาเลือก",
      date: "วันที่ต้องการ",
      reference: "หมายเลขการจอง",
      send: "ส่งแบบทดสอบ",
      clear: "ลบคำตอบทั้งหมด",
      sending: "กำลังส่ง…",
      sent: "ขอบคุณ เราได้รับแบบทดสอบแล้ว เราจะตรวจสอบด้วยตนเอง และโดยปกติจะตอบกลับภายใน 24 ชั่วโมง",
      note: "ส่วนลดไม่สามารถนำมาคูณหรือใช้ร่วมกับข้อเสนออื่นได้",
      errName: "กรุณากรอกชื่อ",
      errEmail: "กรุณากรอกอีเมลที่ถูกต้อง",
      errActivity: "กรุณาเลือกกิจกรรม",
      errDate: "กรุณากรอกวันที่ที่ต้องการให้ถูกต้อง",
      errReference: "กรุณากรอกหมายเลขการจอง",
      errAnswers: "กรุณาตอบคำถามให้ครบทั้ง 22 ข้อ",
      errSend:
        "ส่งแบบทดสอบไม่สำเร็จ คำตอบและข้อมูลที่กรอกไว้ยังอยู่ กรุณาลองอีกครั้ง",
      clearConfirm:
        "คุณแน่ใจหรือไม่ว่าต้องการลบคำตอบแบบทดสอบทั้งหมด? ไม่สามารถยกเลิกการกระทำนี้ได้",
    },
  };
  const t = COPY[LANG];
  const form = document.getElementById("dsb-form");
  if (!form) return;

  const send = document.getElementById("dsb-send");
  const status = document.getElementById("dsb-status");
  const activity = document.getElementById("dsb-activity");
  let sending = false;
  let sent = false;
  let activities = [];

  function setError(id, message) {
    const field = document.getElementById(id);
    const error = document.getElementById(id + "-error");
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.hidden = !message;
      error.textContent = message || "";
    }
  }

  function showStatus(kind, message) {
    status.hidden = !message;
    status.className =
      "cdc-book__status" +
      (kind === "error"
        ? " cdc-book__status--error"
        : kind === "pending"
          ? " cdc-book__status--pending"
          : "");
    status.textContent = message || "";
  }

  function bookingMode() {
    const checked = form.querySelector('input[name="bookingMode"]:checked');
    return checked ? checked.value : "new";
  }

  function syncBookingFields() {
    const existing = bookingMode() === "existing";
    document.getElementById("dsb-new-fields").hidden = existing;
    document.getElementById("dsb-existing-fields").hidden = !existing;
  }

  function collectAnswers() {
    const answers = {};
    for (let i = 1; i <= 22; i++) {
      const input = document.getElementById("q" + i);
      answers["q" + i] = input ? input.value.trim() : "";
    }
    return answers;
  }

  function validateForm() {
    const name = document.getElementById("dsb-name").value.trim();
    const email = document.getElementById("dsb-email").value.trim();
    const answers = collectAnswers();
    const missingAnswer = Object.values(answers).some((value) => !value);
    setError("dsb-name", name.length < 2 ? t.errName : "");
    setError(
      "dsb-email",
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? t.errEmail : ""
    );
    if (bookingMode() === "existing") {
      setError(
        "dsb-reference",
        document.getElementById("dsb-reference").value.trim()
          ? ""
          : t.errReference
      );
      setError("dsb-activity", "");
      setError("dsb-date", "");
    } else {
      setError("dsb-activity", activity.value ? "" : t.errActivity);
      setError(
        "dsb-date",
        document.getElementById("dsb-date").value ? "" : t.errDate
      );
      setError("dsb-reference", "");
    }
    setError("dsb-answers", missingAnswer ? t.errAnswers : "");
    return !(
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      missingAnswer ||
      (bookingMode() === "existing"
        ? !document.getElementById("dsb-reference").value.trim()
        : !activity.value || !document.getElementById("dsb-date").value)
    );
  }

  let turnstileScript;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!turnstileScript) {
      turnstileScript = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.onload = () => resolve(window.turnstile);
        script.onerror = () => reject(new Error("turnstile"));
        document.head.append(script);
      });
    }
    return turnstileScript;
  }

  async function verify(siteKey) {
    const turnstile = await loadTurnstile();
    const container = document.getElementById("dsb-turnstile");
    container.replaceChildren();
    return new Promise((resolve, reject) => {
      let widget;
      const cleanup = () => {
        if (widget == null) return;
        try {
          turnstile.remove(widget);
        } catch (error) {}
        widget = null;
        container.replaceChildren();
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error("turnstile"));
      }, 20000);
      widget = turnstile.render(container, {
        sitekey: siteKey,
        action: "dive_smart_bonus",
        execution: "execute",
        appearance: "interaction-only",
        callback: (token) => {
          clearTimeout(timer);
          cleanup();
          resolve(token);
        },
        "error-callback": () => {
          clearTimeout(timer);
          cleanup();
          reject(new Error("turnstile"));
        },
      });
      turnstile.execute(widget);
    });
  }

  document.getElementById("dsb-title").textContent = t.title;
  document.getElementById("dsb-form-intro").textContent = t.intro;
  document.getElementById("dsb-name-label").textContent = t.name;
  document.getElementById("dsb-email-label").textContent = t.email;
  document.getElementById("dsb-booking-label").textContent = t.booking;
  document.getElementById("dsb-booking-new-label").textContent = t.bookingNew;
  document.getElementById("dsb-booking-existing-label").textContent =
    t.bookingExisting;
  document.getElementById("dsb-activity-label").textContent = t.activity;
  document.getElementById("dsb-date-label").textContent = t.date;
  document.getElementById("dsb-reference-label").textContent = t.reference;
  document.getElementById("dsb-note").textContent = t.note;
  send.textContent = t.send;
  document.getElementById("dsb-clear").textContent = t.clear;
  activity.options[0].textContent = t.choose;

  form.querySelectorAll('input[name="bookingMode"]').forEach((input) => {
    input.addEventListener("change", syncBookingFields);
  });
  syncBookingFields();

  document.getElementById("dsb-clear").addEventListener("click", () => {
    if (!confirm(t.clearConfirm)) return;
    for (let i = 1; i <= 22; i++) {
      const input = document.getElementById("q" + i);
      if (input) input.value = "";
    }
    setError("dsb-answers", "");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || sent) return;
    if (document.getElementById("dsb-website").value.trim()) return;
    if (!validateForm()) return;
    sending = true;
    send.disabled = true;
    showStatus("pending", t.sending);
    try {
      const configResponse = await fetch("/dive-smart-bonus-api", {
        cache: "no-store",
      });
      const config = await configResponse.json();
      if (!configResponse.ok || config.code !== "ready" || !config.siteKey)
        throw new Error("unavailable");
      const token = await verify(config.siteKey);
      const payload = {
        lang: LANG,
        name: document.getElementById("dsb-name").value.trim(),
        email: document.getElementById("dsb-email").value.trim(),
        bookingMode: bookingMode(),
        answers: collectAnswers(),
        website: "",
        token,
      };
      if (payload.bookingMode === "existing") {
        payload.reference = document
          .getElementById("dsb-reference")
          .value.trim();
      } else {
        payload.activity = activity.value;
        payload.preferredDate = document.getElementById("dsb-date").value;
      }
      const response = await fetch("/dive-smart-bonus-api", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.code !== "sent")
        throw new Error(result.reason || "unavailable");
      sent = true;
      showStatus("ok", t.sent);
    } catch (error) {
      sending = false;
      send.disabled = false;
      showStatus("error", t.errSend);
    }
  });

  fetch("/dive-smart-bonus-api", { cache: "no-store" })
    .then((response) => response.json())
    .then((config) => {
      activities = Array.isArray(config.activities) ? config.activities : [];
      activities.forEach((item) => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent =
          (item.label && (item.label[LANG] || item.label.en)) || item.id;
        activity.append(option);
      });
    })
    .catch(() => showStatus("error", t.errSend));
})();
