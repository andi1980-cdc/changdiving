/**
 * Chang Diving – booking form
 * Prefill: /en|de|th/book/?product=open-water-diver&option=sdi-elearning
 * Outbound: mailto / WhatsApp / LINE (no API). Channel tag in subject + body for staff calendar.
 */
(function () {
  "use strict";

  var DRAFT_MODE = true;
  var TO_EMAIL = "info@changdiving.com";
  var WA_NUMBER = "66894013927";
  /**
   * LINE Official Account basic ID with @ (e.g. "@realid"). Empty = use share URL
   * (guest picks Chang Diving / +66 894-013-927). @changdiving was not valid.
   */
  var LINE_ID = "";
  var MAX_PEOPLE = 4;

  /** Always English — staff copy into shared booking calendar. */
  var CHANNEL_LABEL = {
    email: "Email",
    whatsapp: "WhatsApp",
    line: "LINE",
  };

  function detectLang() {
    try {
      var m = (location.pathname || "").match(/^\/(en|de|th)(\/|$)/);
      if (m) return m[1];
    } catch (e) {}
    var htmlLang = (document.documentElement.lang || "").toLowerCase();
    if (htmlLang.indexOf("de") === 0) return "de";
    if (htmlLang.indexOf("th") === 0) return "th";
    return "en";
  }

  var LANG = detectLang();

  var I18N = {
    en: {
      titleSuffix: " – Chang Diving (DRAFT)",
      pageTitle: "Book your Dive Adventure",
      viewProduct: "View activity page",
      diversSection: "2. People",
      diversIntro:
        "Each person picks their <strong>own activity and package</strong>. Divers need name, date of birth and email (courses &amp; dive accident insurance). Snorkelers need fewer fields. Certification photo optional — attach files in the email app.",
      diversIntroGroup:
        "<strong>Mixed group:</strong> use the activity menus below so each person books what they want (e.g. Fun Dives + Try Dive). Same date for everyone — one shared phone in step 3.",
      snorkelSection: "2. People",
      snorkelIntro:
        "Each person picks their own activity and package. For snorkeling we only need name, date of birth, email, vegetarian preference, plus wetsuit/T-shirt size and fin/shoe size.",
      sizeWetsuitShirt: "Wetsuit / T-shirt size (EU)",
      sizeFinShoe: "Fin / shoe size (EU)",
      medicalNote:
        'Do I need a medical checkup? <a href="/en/faqs/faq-diving-health-safety-thailand/#medical-self-check" target="_blank" rel="noopener noreferrer">Check the self-test</a><br>Need a quick theory refresh? <a href="/en/posts/scuba-knowledge/theory-review/" target="_blank" rel="noopener noreferrer">Review the basics</a><br>Not sure which training agency to choose? <a href="/en/posts/straight-talk/padi-vs-sdi-tdi/" target="_blank" rel="noopener noreferrer">PADI vs SDI/TDI</a>',
      person: "Person",
      diver: "Diver",
      guest: "Guest",
      productLbl: "Activity",
      productLblGroup: "Activity for this person",
      optionLbl: "Package / option",
      optionLblGroup: "Package for this person",
      peopleMixHint:
        "Different activities in one booking? Choose 2–4 people — each picks their own activity below.",
      mixTitle: "One form, different activities",
      mixBody:
        "Same trip date for everyone. Under each person, choose their own activity and package — you do not need separate bookings.",
      mixExample1:
        "Example 1: Person 1 → Fun Dives · Person 2 → Try Dive (or Snorkeling)",
      mixExample2:
        "Example 2: Person 1 → Open Water course · Person 2 → Fun Dives on the boat days of the course",
      startedFrom: "Started from",
      mixedBooking: "Mixed booking",
      numPeople: "Number of people",
      crumbHome: "🏠 Home",
      crumbDayTrips: "Day Trips",
      crumbCourses: "Courses",
      crumbBook: "Book",
      name: "Full name (in English)",
      dob: "Date of birth",
      email: "Email (this diver)",
      emailGuest: "Email (this guest)",
      emailHint:
        "Each diver needs their <strong>own</strong> email (courses &amp; dive accident insurance).",
      emailHintGuest: "Each guest needs their <strong>own</strong> email.",
      cert: "Certification level",
      select: "— select —",
      certNone: "Non-certified",
      certScuba: "Scuba Diver (max. 12m)",
      certOw: "Open Water",
      certAdv: "Advanced",
      certRescue: "Rescue",
      certDm: "Divemaster",
      certInstr: "Instructor",
      certPhoto: "Photo of Dive Certification Card (if available)",
      certPhotoHint:
        "Draft: file is not uploaded — attach it in the email app.",
      dives: "Total dives",
      lastDive: "Last dive date",
      veg: "Vegetarian",
      allergies: "Food allergies",
      yes: "Yes",
      no: "No",
      equipHead: "Dive equipment",
      equipHint:
        '<strong style="color:#c62828">Full scuba equipment</strong> is included in the price — <strong style="color:#c62828">no extra rental fee</strong>. Please pick your sizes below so we can prepare the right gear. Tick only the items you need us to provide.',
      bcd: "BCD – size",
      wetsuit: "Wetsuit – size",
      selectSize: "— select size —",
      bcdTip:
        "Choose BCD <strong>one size smaller</strong> than EU T-shirt size.",
      mask: "Mask – please provide",
      fins: "Fins – please provide",
      regulator: "Regulator – please provide",
      shirt: "T-shirt size (EU)",
      shoes: "Shoe size (EU)",
      ownEquip:
        "<strong>Own equipment – 5% discount</strong> (only weights and tanks!)",
      insurance: "<strong>DAN dive accident insurance</strong> for this diver",
      insuranceHint:
        'Optional short-term cover. Details: <a href="/en/day-trips/insurance/" target="_blank" rel="noopener">/day-trips/insurance/</a>',
      insurancePkg: "Insurance package",
      selectPkg: "— select package —",
      gopro: "<strong>GoPro HERO 7 Black rental</strong> for this diver",
      goproHint:
        'Optional. Details: <a href="/en/day-trips/rent-gopro/" target="_blank" rel="noopener">/day-trips/rent-gopro/</a> · 700 THB / day',
      goproPkg: "GoPro rental duration",
      selectDays: "— select days —",
      needRental: "Please provide",
      ownEquipYes: "Yes – 5% discount (weights & tanks only)",
      fileNone: "(none – attach in email if available)",
      fileAttach: " (attach this file in your email)",
      subjectPrefix: "Booking Request – ",
      hello: "Hello Chang Diving Team,",
      wantBook: "I would like to book:",
      package: "Package",
      price: "Price",
      startDate: "Preferred start / trip date",
      numDivers: "Number of divers",
      numGuests: "Number of guests",
      errProduct: "Please select an activity for person ",
      errOption: "Please select a package for person ",
      equipment: "Equipment",
      bcdSize: "BCD size",
      wetsuitSize: "Wetsuit size",
      maskLbl: "Mask",
      finsLbl: "Fins",
      regLbl: "Regulator",
      ownDisc: "Own equipment 5% discount",
      danIns: "DAN dive accident insurance",
      goproRent: "GoPro HERO 7 Black rental",
      pkgNotSel: "package not selected",
      durNotSel: "duration not selected",
      sharedContact: "Shared booking contact",
      phone: "Phone number",
      hotel: "Hotel name",
      emailsNote:
        "(Each diver’s own email is listed under their diver block above.)",
      emailsNoteGuest:
        "(Each guest’s own email is listed under their guest block above.)",
      message: "Message",
      page: "Page",
      productUrl: "Activity page",
      thanks: "Thank you!",
      subjectLbl: "Subject",
      errSpam: "Spam check failed.",
      errDate: "Please choose a preferred date.",
      errPhone: "Please enter a phone number.",
      errName: "Please enter the name for diver ",
      errDob: "Please enter the date of birth for diver ",
      errEmail: "Please enter a valid email for diver ",
      errCert: "Please select the certification level for diver ",
      errIns: "Please select a DAN insurance package for diver ",
      errInsOr: " (or uncheck insurance).",
      errGopro: "Please select GoPro rental duration for diver ",
      errGoproOr: " (or uncheck GoPro).",
      errDupEmailA: "Each diver needs their own email. Diver ",
      errDupEmailB: " and diver ",
      errDupEmailC: " use the same address.",
      draftOk: "<strong>Draft ready</strong> — nothing was sent to a server.",
      draftWarn:
        " Long group messages can hit length limits on some phones — use the preview to copy/paste if needed.",
      draftUseIntro: " Send with ",
      draftUseOr: " or ",
      draftUseEnd:
        " (your form data is included; channel is tagged for our team).",
      draftUseEmail: "email",
      draftUseWhatsApp: "WhatsApp",
      draftUseLine: "LINE",
      btnLine: "LINE",
      lineHint:
        "In LINE, choose Chang Diving (+66 894-013-927) as the recipient.",
      seePage: "see page",
      otherLabel: "Other / not sure",
      otherOpt: "General booking enquiry",
      otherH1: "Booking enquiry – Chang Diving",
      funAddons: "Fun dive add-ons",
      extraDive:
        "Optional third dive (+800 THB per person/day, subject to availability)",
      extraDiveHint:
        "Non-binding request only. It is not added to the advance price. If the dive takes place, pay 800 THB per person on the boat. On multi-day trips, availability is decided separately each diving day.",
      extraDiveRequested: "Optional third dive requested",
      extraDiveYes: "Yes",
      extraDiveNo: "No",
      extraDiveEmailNote:
        "subject to availability, payable on the boat if conducted",
      extraDiveMultiDay:
        "On multi-day packages, a third dive may be available independently on each diving day and is not included in the advance price.",
      advanceExcludes:
        "Advance price is the package price above (two dives per day). The optional third dive is not included.",
      nitroxThirdNote:
        "Any additional Nitrox tank for the optional third dive is payable on the boat if conducted and is not included in the advance price.",
      summaryExtra: " · 3rd dive request",
      nitrox: "Nitrox upgrade (+100 THB / tank)",
      sidemount: "Sidemount extra tanks",
      sidemountAir: "Air (+250 THB/tank)",
      sidemountEan: "EAN/Nitrox (+300 THB/tank)",
      sidemountNo: "No (1 tank included)",
    },
    de: {
      titleSuffix: " – Chang Diving (ENTWURF)",
      pageTitle: "Buche dein Tauchabenteuer",
      viewProduct: "Zur Aktivitätsseite",
      diversSection: "2. Personen",
      diversIntro:
        "Jede Person wählt <strong>eigene Aktivität und Paket</strong>. Taucher brauchen Name, Geburtsdatum und E-Mail (Kurse &amp; Tauchunfallversicherung). Schnorchler brauchen weniger Felder. Zertifikatsfoto optional — Dateien in der E-Mail-App anhängen.",
      diversIntroGroup:
        "<strong>Gemischte Gruppe:</strong> unten bei jeder Person die passende Aktivität wählen (z.&nbsp;B. Fun Dives + Try Dive). Gleiches Datum für alle — ein gemeinsames Telefon in Schritt 3.",
      snorkelSection: "2. Personen",
      snorkelIntro:
        "Jede Person wählt eigene Aktivität und Paket. Fürs Schnorcheln brauchen wir nur: Name, Geburtsdatum, E-Mail, vegetarisch sowie Neopren/T-Shirt-Größe und Flossen-/Schuhgröße.",
      sizeWetsuitShirt: "Neoprenanzug / T-Shirt-Größe (EU)",
      sizeFinShoe: "Flossen- / Schuhgröße (EU)",
      medicalNote:
        'Brauche ich eine ärztliche Untersuchung? <a href="/de/faqs/faq-diving-health-safety-thailand/#medical-self-check" target="_blank" rel="noopener noreferrer">Selbsttest machen</a><br>Kurzer Theorie-Auffrischer? <a href="/de/posts/scuba-knowledge/theory-review/" target="_blank" rel="noopener noreferrer">Basics wiederholen</a><br>Unsicher, welche Ausbildungsorganisation? <a href="/de/posts/straight-talk/padi-vs-sdi-tdi/" target="_blank" rel="noopener noreferrer">PADI vs SDI/TDI</a>',
      person: "Person",
      diver: "Taucher",
      guest: "Gast",
      productLbl: "Aktivität",
      productLblGroup: "Aktivität für diese Person",
      optionLbl: "Paket / Option",
      optionLblGroup: "Paket für diese Person",
      peopleMixHint:
        "Unterschiedliche Aktivitäten in einer Buchung? 2–4 Personen wählen — jede Person sucht unten ihre eigene Aktivität.",
      mixTitle: "Ein Formular, verschiedene Aktivitäten",
      mixBody:
        "Gleiches Datum für alle. Bei jeder Person unten eigene Aktivität und Paket wählen — keine getrennten Buchungen nötig.",
      mixExample1:
        "Beispiel 1: Person 1 → Fun Dives · Person 2 → Try Dive (oder Schnorcheln)",
      mixExample2:
        "Beispiel 2: Person 1 → Open-Water-Kurs · Person 2 → Fun Dives an den Bootstagen des Kurses",
      startedFrom: "Gestartet von",
      mixedBooking: "Gemischte Buchung",
      numPeople: "Anzahl Personen",
      crumbHome: "🏠 Startseite",
      crumbDayTrips: "Day Trips",
      crumbCourses: "Kurse",
      crumbBook: "Buchen",
      name: "Vollständiger Name (auf Englisch)",
      dob: "Geburtsdatum",
      email: "E-Mail (dieser Taucher)",
      emailGuest: "E-Mail (dieser Gast)",
      emailHint:
        "Jeder Taucher braucht eine <strong>eigene</strong> E-Mail (Kurse &amp; Tauchunfallversicherung).",
      emailHintGuest: "Jeder Gast braucht eine <strong>eigene</strong> E-Mail.",
      cert: "Zertifizierungsstufe",
      select: "— wählen —",
      certNone: "Nicht zertifiziert",
      certScuba: "Scuba Diver (max. 12m)",
      certOw: "Open Water",
      certAdv: "Advanced",
      certRescue: "Rescue",
      certDm: "Divemaster",
      certInstr: "Instructor",
      certPhoto: "Foto der Tauchzertifikatskarte (falls vorhanden)",
      certPhotoHint:
        "Entwurf: Datei wird nicht hochgeladen — in der E-Mail-App anhängen.",
      dives: "Tauchgänge gesamt",
      lastDive: "Datum des letzten Tauchgangs",
      veg: "Vegetarisch",
      allergies: "Lebensmittelallergien",
      yes: "Ja",
      no: "Nein",
      equipHead: "Tauchausrüstung",
      equipHint:
        '<strong style="color:#c62828">Die komplette Tauchausrüstung</strong> ist im Preis enthalten — <strong style="color:#c62828">keine zusätzlichen Mietkosten</strong>. Bitte Größen wählen, damit wir die passende Ausrüstung vorbereiten können. Nur ankreuzen, was wir bereitstellen sollen.',
      bcd: "BCD – Größe",
      wetsuit: "Neoprenanzug – Größe",
      selectSize: "— Größe wählen —",
      bcdTip: "BCD <strong>eine Größe kleiner</strong> als EU-T-Shirt wählen.",
      mask: "Maske – bitte bereitstellen",
      fins: "Flossen – bitte bereitstellen",
      regulator: "Atemregler – bitte bereitstellen",
      shirt: "T-Shirt-Größe (EU)",
      shoes: "Schuhgröße (EU)",
      ownEquip:
        "<strong>Eigene Ausrüstung – 5&nbsp;% Rabatt</strong> (nur Bleigewichte und Flaschen!)",
      insurance:
        "<strong>DAN Tauchunfallversicherung</strong> für diesen Taucher",
      insuranceHint:
        'Optionaler Kurzzeitschutz. Details: <a href="/de/day-trips/insurance/" target="_blank" rel="noopener">/day-trips/insurance/</a>',
      insurancePkg: "Versicherungspaket",
      selectPkg: "— Paket wählen —",
      gopro: "<strong>GoPro HERO 7 Black Miete</strong> für diesen Taucher",
      goproHint:
        'Optional. Details: <a href="/de/day-trips/rent-gopro/" target="_blank" rel="noopener">/day-trips/rent-gopro/</a> · 700 THB / Tag',
      goproPkg: "GoPro Mietdauer",
      selectDays: "— Tage wählen —",
      needRental: "Bitte bereitstellen",
      ownEquipYes: "Ja – 5 % Rabatt (nur Bleigewichte & Flaschen)",
      fileNone: "(keine – ggf. in der E-Mail anhängen)",
      fileAttach: " (diese Datei in der E-Mail anhängen)",
      subjectPrefix: "Buchungsanfrage – ",
      hello: "Hallo Chang Diving Team,",
      wantBook: "Ich möchte buchen:",
      package: "Paket",
      price: "Preis",
      startDate: "Gewünschtes Start- / Tourdatum",
      numDivers: "Anzahl Taucher",
      numGuests: "Anzahl Gäste",
      errProduct: "Bitte Aktivität für Person ",
      errOption: "Bitte Paket für Person ",
      equipment: "Ausrüstung",
      bcdSize: "BCD-Größe",
      wetsuitSize: "Neoprenanzug-Größe",
      maskLbl: "Maske",
      finsLbl: "Flossen",
      regLbl: "Atemregler",
      ownDisc: "Eigene Ausrüstung 5 % Rabatt",
      danIns: "DAN Tauchunfallversicherung",
      goproRent: "GoPro HERO 7 Black Miete",
      pkgNotSel: "Paket nicht gewählt",
      durNotSel: "Dauer nicht gewählt",
      sharedContact: "Gemeinsamer Buchungskontakt",
      phone: "Telefonnummer",
      hotel: "Hotelname",
      emailsNote:
        "(Die eigene E-Mail jedes Tauchers steht im jeweiligen Block oben.)",
      emailsNoteGuest:
        "(Die eigene E-Mail jedes Gastes steht im jeweiligen Block oben.)",
      message: "Nachricht",
      page: "Seite",
      productUrl: "Aktivitätsseite",
      thanks: "Vielen Dank!",
      subjectLbl: "Betreff",
      errSpam: "Spam-Prüfung fehlgeschlagen.",
      errDate: "Bitte gewünschtes Datum wählen.",
      errPhone: "Bitte Telefonnummer eingeben.",
      errName: "Bitte Name für Taucher ",
      errDob: "Bitte Geburtsdatum für Taucher ",
      errEmail: "Bitte gültige E-Mail für Taucher ",
      errCert: "Bitte Zertifizierungsstufe für Taucher ",
      errIns: "Bitte DAN-Versicherungspaket für Taucher ",
      errInsOr: " wählen (oder Versicherung abwählen).",
      errGopro: "Bitte GoPro-Mietdauer für Taucher ",
      errGoproOr: " wählen (oder GoPro abwählen).",
      errDupEmailA: "Jeder Taucher braucht eine eigene E-Mail. Taucher ",
      errDupEmailB: " und Taucher ",
      errDupEmailC: " nutzen dieselbe Adresse.",
      draftOk:
        "<strong>Entwurf fertig</strong> — nichts wurde an einen Server gesendet.",
      draftWarn:
        " Lange Gruppennachrichten können auf manchen Handys Längenlimits treffen — ggf. Vorschau kopieren.",
      draftUseIntro: " Senden mit ",
      draftUseOr: " oder ",
      draftUseEnd:
        " (Formulardaten sind enthalten; der Kanal ist für unser Team gekennzeichnet).",
      draftUseEmail: "E-Mail",
      draftUseWhatsApp: "WhatsApp",
      draftUseLine: "LINE",
      btnLine: "LINE",
      lineHint: "In LINE Chang Diving (+66 894-013-927) als Empfänger wählen.",
      seePage: "siehe Seite",
      otherLabel: "Sonstiges / unsicher",
      otherOpt: "Allgemeine Buchungsanfrage",
      otherH1: "Buchungsanfrage – Chang Diving",
      funAddons: "Fun-Dive-Extras",
      extraDive:
        "Optionaler dritter Tauchgang (+800 THB pro Person/Tag, nach Verfügbarkeit)",
      extraDiveHint:
        "Unverbindliche Anfrage. Nicht im Vorauspreis enthalten. Bei Durchführung 800 THB pro Person auf dem Boot zahlen. Bei mehrtägigen Trips wird die Verfügbarkeit an jedem Tauchtag einzeln entschieden.",
      extraDiveRequested: "Optionaler dritter Tauchgang gewünscht",
      extraDiveYes: "Ja",
      extraDiveNo: "Nein",
      extraDiveEmailNote:
        "nach Verfügbarkeit, bei Durchführung auf dem Boot zu bezahlen",
      extraDiveMultiDay:
        "Bei mehrtägigen Paketen kann ein dritter Tauchgang an jedem Tauchtag unabhängig verfügbar sein und ist nicht im Vorauspreis enthalten.",
      advanceExcludes:
        "Der Vorauspreis ist der oben genannte Paketpreis (zwei Tauchgänge pro Tag). Der optionale dritte Tauchgang ist nicht enthalten.",
      nitroxThirdNote:
        "Eine zusätzliche Nitrox-Flasche für den optionalen dritten Tauchgang wird bei Durchführung auf dem Boot bezahlt und ist nicht im Vorauspreis enthalten.",
      summaryExtra: " · 3. TG angefragt",
      nitrox: "Nitrox (+100 THB / Flasche)",
      sidemount: "Sidemount Extra-Flaschen",
      sidemountAir: "Luft (+250 THB/Flasche)",
      sidemountEan: "EAN/Nitrox (+300 THB/Flasche)",
      sidemountNo: "Nein (1 Flasche inkl.)",
    },
    th: {
      titleSuffix: " – Chang Diving (ฉบับร่าง)",
      pageTitle: "จองการผจญภัยดำน้ำของคุณ",
      viewProduct: "ดูหน้ากิจกรรม",
      diversSection: "2. คน",
      diversIntro:
        "แต่ละคนเลือก<strong>กิจกรรมและแพ็กเกจของตัวเอง</strong> นักดำน้ำต้องมีชื่อ วันเกิด และอีเมล (คอร์สและประกันอุบัติเหตุดำน้ำ) ผู้ดำน้ำตื้นกรอกน้อยกว่า รูปใบรับรองเป็นทางเลือก — แนบไฟล์ในแอปอีเมล",
      diversIntroGroup:
        "<strong>กลุ่มผสม:</strong> เลือกกิจกรรมของแต่ละคนด้านล่าง (เช่น Fun Dives + Try Dive) วันเดียวกันทุกคน — ใช้เบอร์โทรร่วมในขั้นตอนที่ 3",
      snorkelSection: "2. คน",
      snorkelIntro:
        "แต่ละคนเลือกกิจกรรมและแพ็กเกจของตัวเอง สำหรับดำน้ำตื้นต้องการเพียง: ชื่อ วันเกิด อีเมล กินเจ ไซส์เวทสูท/เสื้อยืด และไซส์ตีนกบ/รองเท้า",
      sizeWetsuitShirt: "ไซส์เวทสูท / เสื้อยืด (EU)",
      sizeFinShoe: "ไซส์ตีนกบ / รองเท้า (EU)",
      medicalNote:
        'ต้องตรวจสุขภาพก่อนดำน้ำไหม? <a href="/th/faqs/faq-diving-health-safety-thailand/#medical-self-check" target="_blank" rel="noopener noreferrer">ทำแบบทดสอบด้วยตนเอง</a><br>อยากทบทวนทฤษฎีสั้น ๆ ไหม? <a href="/th/posts/scuba-knowledge/theory-review/" target="_blank" rel="noopener noreferrer">ทบทวนพื้นฐาน</a><br>ยังไม่แน่ใจว่าจะเลือกองค์กรฝึกอบรมไหน? <a href="/th/posts/straight-talk/padi-vs-sdi-tdi/" target="_blank" rel="noopener noreferrer">PADI vs SDI/TDI</a>',
      person: "บุคคล",
      diver: "นักดำน้ำ",
      guest: "ผู้ร่วมทริป",
      productLbl: "กิจกรรม",
      productLblGroup: "กิจกรรมของบุคคลนี้",
      optionLbl: "แพ็กเกจ / ตัวเลือก",
      optionLblGroup: "แพ็กเกจของบุคคลนี้",
      peopleMixHint:
        "อยากจองกิจกรรมต่างกันในครั้งเดียว? เลือก 2–4 คน — แต่ละคนเลือกกิจกรรมของตัวเองด้านล่าง",
      mixTitle: "ฟอร์มเดียว กิจกรรมต่างกันได้",
      mixBody:
        "วันเดียวกันสำหรับทุกคน ใต้แต่ละบุคคลเลือกกิจกรรมและแพ็กเกจของตัวเอง — ไม่ต้องจองแยก",
      mixExample1:
        "ตัวอย่าง 1: บุคคล 1 → Fun Dives · บุคคล 2 → Try Dive (หรือ Snorkeling)",
      mixExample2:
        "ตัวอย่าง 2: บุคคล 1 → คอร์ส Open Water · บุคคล 2 → Fun Dives ในวันเรือของคอร์ส",
      startedFrom: "เริ่มจาก",
      mixedBooking: "การจองแบบผสม",
      numPeople: "จำนวนคน",
      crumbHome: "🏠 หน้าแรก",
      crumbDayTrips: "Day Trips",
      crumbCourses: "คอร์ส",
      crumbBook: "จอง",
      name: "ชื่อ-นามสกุล (ภาษาอังกฤษ)",
      dob: "วันเกิด",
      email: "อีเมล (นักดำน้ำคนนี้)",
      emailGuest: "อีเมล (ผู้ร่วมทริปคนนี้)",
      emailHint:
        "แต่ละคนต้องใช้อีเมล<strong>ของตัวเอง</strong> (คอร์สและประกันอุบัติเหตุดำน้ำ)",
      emailHintGuest: "แต่ละคนต้องใช้อีเมล<strong>ของตัวเอง</strong>",
      cert: "ระดับใบรับรอง",
      select: "— เลือก —",
      certNone: "ยังไม่มีใบรับรอง",
      certScuba: "Scuba Diver (สูงสุด 12ม.)",
      certOw: "Open Water",
      certAdv: "Advanced",
      certRescue: "Rescue",
      certDm: "Divemaster",
      certInstr: "Instructor",
      certPhoto: "รูปบัตรใบรับรองดำน้ำ (ถ้ามี)",
      certPhotoHint: "ฉบับร่าง: ไฟล์ไม่ถูกอัปโหลด — ให้แนบในแอปอีเมล",
      dives: "จำนวนไดฟ์ทั้งหมด",
      lastDive: "วันที่ไดฟ์ล่าสุด",
      veg: "กินเจ",
      allergies: "แพ้อาหาร",
      yes: "ใช่",
      no: "ไม่",
      equipHead: "อุปกรณ์ดำน้ำ",
      equipHint:
        '<strong style="color:#c62828">อุปกรณ์ดำน้ำครบชุด</strong>รวมอยู่ในราคาแล้ว — <strong style="color:#c62828">ไม่มีค่าเช่าเพิ่มเติม</strong> กรุณาเลือกไซซ์ด้านล่าง เพื่อให้เราเตรียมอุปกรณ์ที่เหมาะสม ติ๊กเฉพาะรายการที่ต้องการให้เราจัดเตรียมให้',
      bcd: "BCD – ไซส์",
      wetsuit: "เวทสูท – ไซส์",
      selectSize: "— เลือกไซส์ —",
      bcdTip: "เลือก BCD <strong>เล็กกว่าหนึ่งไซส์</strong>จากไซส์เสื้อ EU",
      mask: "หน้ากาก – ขอให้จัดเตรียมให้",
      fins: "ตีนกบ – ขอให้จัดเตรียมให้",
      regulator: "เรกกูเลเตอร์ – ขอให้จัดเตรียมให้",
      shirt: "ไซส์เสื้อยืด (EU)",
      shoes: "ไซส์รองเท้า (EU)",
      ownEquip:
        "<strong>อุปกรณ์ส่วนตัว – ส่วนลด 5%</strong> (เฉพาะน้ำหนักและถัง!)",
      insurance:
        "<strong>ประกันอุบัติเหตุดำน้ำ DAN</strong> สำหรับนักดำน้ำคนนี้",
      insuranceHint:
        'คุ้มครองระยะสั้น (ไม่บังคับ) รายละเอียด: <a href="/th/day-trips/insurance/" target="_blank" rel="noopener">/day-trips/insurance/</a>',
      insurancePkg: "แพ็กเกจประกัน",
      selectPkg: "— เลือกแพ็กเกจ —",
      gopro: "<strong>เช่า GoPro HERO 7 Black</strong> สำหรับนักดำน้ำคนนี้",
      goproHint:
        'ไม่บังคับ รายละเอียด: <a href="/th/day-trips/rent-gopro/" target="_blank" rel="noopener">/day-trips/rent-gopro/</a> · 700 บาท / วัน',
      goproPkg: "ระยะเวลาเช่า GoPro",
      selectDays: "— เลือกจำนวนวัน —",
      needRental: "ขอให้จัดเตรียมให้",
      ownEquipYes: "ใช่ – ส่วนลด 5% (เฉพาะน้ำหนักและถัง)",
      fileNone: "(ไม่มี – แนบในอีเมลได้ถ้ามี)",
      fileAttach: " (แนบไฟล์นี้ในอีเมล)",
      subjectPrefix: "คำขอจอง – ",
      hello: "สวัสดีทีม Chang Diving,",
      wantBook: "ต้องการจอง:",
      package: "แพ็กเกจ",
      price: "ราคา",
      startDate: "วันที่เริ่ม / ทริปที่ต้องการ",
      numDivers: "จำนวนนักดำน้ำ",
      numGuests: "จำนวนผู้ร่วมทริป",
      errProduct: "กรุณาเลือกกิจกรรมสำหรับบุคคลที่ ",
      errOption: "กรุณาเลือกแพ็กเกจสำหรับบุคคลที่ ",
      equipment: "อุปกรณ์",
      bcdSize: "ไซส์ BCD",
      wetsuitSize: "ไซส์เวทสูท",
      maskLbl: "หน้ากาก",
      finsLbl: "ตีนกบ",
      regLbl: "เรกกูเลเตอร์",
      ownDisc: "อุปกรณ์ส่วนตัว ส่วนลด 5%",
      danIns: "ประกันอุบัติเหตุดำน้ำ DAN",
      goproRent: "เช่า GoPro HERO 7 Black",
      pkgNotSel: "ยังไม่ได้เลือกแพ็กเกจ",
      durNotSel: "ยังไม่ได้เลือกระยะเวลา",
      sharedContact: "ข้อมูลติดต่อร่วมของการจอง",
      phone: "เบอร์โทร",
      hotel: "ชื่อที่พัก",
      emailsNote: "(อีเมลของแต่ละคนอยู่ใต้บล็อกนักดำน้ำด้านบน)",
      emailsNoteGuest: "(อีเมลของแต่ละคนอยู่ใต้บล็อกผู้ร่วมทริปด้านบน)",
      message: "ข้อความ",
      page: "หน้า",
      productUrl: "หน้ากิจกรรม",
      thanks: "ขอบคุณ!",
      subjectLbl: "หัวข้อ",
      errSpam: "การตรวจสอบสแปมล้มเหลว",
      errDate: "กรุณาเลือกวันที่ต้องการ",
      errPhone: "กรุณากรอกเบอร์โทร",
      errName: "กรุณากรอกชื่อของนักดำน้ำคนที่ ",
      errDob: "กรุณากรอกวันเกิดของนักดำน้ำคนที่ ",
      errEmail: "กรุณากรอกอีเมลที่ถูกต้องของนักดำน้ำคนที่ ",
      errCert: "กรุณาเลือกระดับใบรับรองของนักดำน้ำคนที่ ",
      errIns: "กรุณาเลือกแพ็กเกจประกัน DAN ของนักดำน้ำคนที่ ",
      errInsOr: " (หรือยกเลิกการเลือกประกัน)",
      errGopro: "กรุณาเลือกระยะเวลาเช่า GoPro ของนักดำน้ำคนที่ ",
      errGoproOr: " (หรือยกเลิกการเลือก GoPro)",
      errDupEmailA: "แต่ละคนต้องใช้อีเมลของตัวเอง นักดำน้ำคนที่ ",
      errDupEmailB: " และคนที่ ",
      errDupEmailC: " ใช้อีเมลเดียวกัน",
      draftOk:
        "<strong>ฉบับร่างพร้อมแล้ว</strong> — ยังไม่ได้ส่งไปยังเซิร์ฟเวอร์",
      draftWarn:
        " ข้อความกลุ่มยาวอาจเกินขีดจำกัดบนบางมือถือ — ใช้ตัวอย่างเพื่อคัดลอกได้",
      draftUseIntro: " ส่งด้วย ",
      draftUseOr: " หรือ ",
      draftUseEnd: " (มีข้อมูลฟอร์มครบ และระบุช่องทางสำหรับทีมเราแล้ว)",
      draftUseEmail: "อีเมล",
      draftUseWhatsApp: "WhatsApp",
      draftUseLine: "LINE",
      btnLine: "LINE",
      lineHint: "ใน LINE ให้เลือก Chang Diving (+66 894-013-927) เป็นผู้รับ",
      seePage: "ดูหน้า",
      otherLabel: "อื่นๆ / ยังไม่แน่ใจ",
      otherOpt: "สอบถามการจองทั่วไป",
      otherH1: "สอบถามการจอง – Chang Diving",
      funAddons: "ตัวเลือกเพิ่ม Fun Dive",
      extraDive:
        "สนใจดำน้ำไดฟ์ที่ 3 เพิ่มเติม (+800 บาท/คน/วัน ขึ้นอยู่กับความพร้อมในการให้บริการ)",
      extraDiveHint:
        "เป็นความสนใจเท่านั้น ไม่รวมในราคาที่ชำระล่วงหน้า หากมีการดำน้ำจริง ชำระ 800 บาทต่อคนบนเรือ สำหรับทริปหลายวัน ความพร้อมให้บริการพิจารณาแยกในแต่ละวัน",
      extraDiveRequested: "สนใจดำน้ำไดฟ์ที่ 3 เพิ่มเติม",
      extraDiveYes: "ใช่",
      extraDiveNo: "ไม่ใช่",
      extraDiveEmailNote:
        "ขึ้นอยู่กับความพร้อมในการให้บริการ และชำระเงินบนเรือเมื่อมีการดำน้ำจริง",
      extraDiveMultiDay:
        "สำหรับแพ็กเกจหลายวัน การดำน้ำไดฟ์ที่ 3 อาจมีให้บริการแยกในแต่ละวัน และไม่รวมในราคาที่ชำระล่วงหน้า",
      advanceExcludes:
        "ราคาที่ชำระล่วงหน้าคือราคาแพ็กเกจด้านบน (2 ไดฟ์ต่อวัน) ไม่รวมไดฟ์ที่ 3",
      nitroxThirdNote:
        "ถังไนทร็อกซ์เพิ่มสำหรับไดฟ์ที่ 3 ชำระบนเรือเมื่อมีการดำน้ำจริง และไม่รวมในราคาที่ชำระล่วงหน้า",
      summaryExtra: " · สนใจไดฟ์ที่ 3",
      nitrox: "Nitrox (+100 บาท/ถัง)",
      sidemount: "Sidemount ถังเพิ่ม",
      sidemountAir: "อากาศ (+250 บาท/ถัง)",
      sidemountEan: "EAN/Nitrox (+300 บาท/ถัง)",
      sidemountNo: "ไม่ (รวม 1 ถัง)",
    },
  };

  var t = I18N[LANG] || I18N.en;

  function price(en, de, th) {
    if (LANG === "de") return de;
    if (LANG === "th") return th;
    return en;
  }

  function productsForLang() {
    var see = t.seePage;
    var p = {
      "open-water-diver": {
        h1:
          LANG === "de"
            ? "Open Water Diver Koh Chang – Zertifizierung in 3 Tagen - ab 14.490 THB"
            : LANG === "th"
              ? "Open Water Diver Koh Chang – รับใบรับรองใน 3 วัน - เริ่ม 14,490 บาท"
              : "Open Water Diver Koh Chang – Get certified in 3 days - from 14,490 THB",
        shortLabel: "Open Water Diver",
        type: "course-beginner",
        url: "/" + LANG + "/courses/open-water-diver/",
        options: [
          {
            id: "sdi-elearning",
            label: "SDI eLearning Students",
            price: price("14,490 THB", "14.490 THB", "14,490 บาท"),
          },
          {
            id: "padi-basic",
            label: "PADI Basic Students",
            price: price("14,990 THB", "14.990 THB", "14,990 บาท"),
          },
          {
            id: "padi-elearning",
            label: "PADI eLearning Students",
            price: price("16,490 THB", "16.490 THB", "16,490 บาท"),
          },
          {
            id: "scuba-diver",
            label:
              LANG === "de"
                ? "Option 2: Scuba Diver"
                : LANG === "th"
                  ? "ตัวเลือก 2: Scuba Diver"
                  : "Option 2: Scuba Diver",
            price: price("10,490 THB", "10.490 THB", "10,490 บาท"),
          },
          {
            id: "try-dive",
            label:
              LANG === "de"
                ? "Option 3: Try Dive"
                : LANG === "th"
                  ? "ตัวเลือก 3: Try Dive"
                  : "Option 3: Try Dive",
            price: price("4,890 THB", "4.890 THB", "4,890 บาท"),
          },
          {
            id: "owd-nitrox-sdi",
            label:
              LANG === "de"
                ? "OWD + Nitrox Kombi (SDI)"
                : LANG === "th"
                  ? "OWD + Nitrox คอมโบ (SDI)"
                  : "OWD + Nitrox Combo (SDI)",
            price: price("19,480 THB", "19.480 THB", "19,480 บาท"),
          },
          {
            id: "owd-nitrox-padi",
            label:
              LANG === "de"
                ? "OWD + Nitrox Kombi (PADI)"
                : LANG === "th"
                  ? "OWD + Nitrox คอมโบ (PADI)"
                  : "OWD + Nitrox Combo (PADI)",
            price: price("20,980 THB", "20.980 THB", "20,980 บาท"),
          },
        ],
      },
      "scuba-diver": {
        h1:
          LANG === "de"
            ? "Scuba Diver Koh Chang – Zertifizierung bis 12m - ab 10.490 THB"
            : LANG === "th"
              ? "Scuba Diver Koh Chang – ใบรับรองถึง 12ม. - เริ่ม 10,490 บาท"
              : "Scuba Diver Koh Chang – Certified to 12m - from 10,490 THB",
        shortLabel: "Scuba Diver",
        type: "course-beginner",
        url: "/" + LANG + "/courses/scuba-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI Scuba Diver",
            price: price("10,490 THB", "10.490 THB", "10,490 บาท"),
          },
          {
            id: "padi",
            label: "PADI Scuba Diver",
            price: price("10,490 THB", "10.490 THB", "10,490 บาท"),
          },
        ],
      },
      "open-advanced-package": {
        h1:
          LANG === "de"
            ? "Open Water + Advanced Paket Koh Chang – Zertifizierung in 4 Tagen - ab 22.490 THB"
            : LANG === "th"
              ? "Open Water + Advanced แพ็กเกจ Koh Chang – รับใบรับรองใน 4 วัน - เริ่ม 22,490 บาท"
              : "OWD + Advanced Package Koh Chang",
        shortLabel:
          LANG === "de"
            ? "OWD + Advanced Paket"
            : LANG === "th"
              ? "OWD + Advanced แพ็กเกจ"
              : "OWD + Advanced Package",
        type: "course",
        url: "/" + LANG + "/courses/open-advanced-package/",
        options: [
          {
            id: "sdi",
            label: "SDI OWD + AOWD",
            price: price("22,490 THB", "22.490 THB", "22,490 บาท"),
          },
          {
            id: "padi",
            label: "PADI OWD + AOWD",
            price: price("23,490 THB", "23.490 THB", "23,490 บาท"),
          },
        ],
      },
      advanced: {
        h1:
          LANG === "de"
            ? "Advanced Open Water Koh Chang – Zertifizierung in 2 Tagen - ab 13.490 THB"
            : LANG === "th"
              ? "Advanced Open Water Koh Chang – รับใบรับรองใน 2 วัน - เริ่ม 13,490 บาท"
              : "Advanced Diver Koh Chang",
        shortLabel: "Advanced Diver",
        type: "course",
        url: "/" + LANG + "/courses/advanced/",
        options: [
          {
            id: "sdi",
            label: "SDI AOWD",
            price: price("13,490 THB", "13.490 THB", "13,490 บาท"),
          },
          {
            id: "padi",
            label: "PADI AOWD",
            price: price("13,990 THB", "13.990 THB", "13,990 บาท"),
          },
          {
            id: "aowd-nitrox-sdi",
            label:
              LANG === "de"
                ? "AOWD + Nitrox Kombi (SDI)"
                : LANG === "th"
                  ? "AOWD + Nitrox คอมโบ (SDI)"
                  : "AOWD + Nitrox Combo (SDI)",
            price: price("18,480 THB", "18.480 THB", "18,480 บาท"),
          },
          {
            id: "aowd-nitrox-padi",
            label:
              LANG === "de"
                ? "AOWD + Nitrox Kombi (PADI)"
                : LANG === "th"
                  ? "AOWD + Nitrox คอมโบ (PADI)"
                  : "AOWD + Nitrox Combo (PADI)",
            price: price("19,980 THB", "19.980 THB", "19,980 บาท"),
          },
        ],
      },
      "open-to-divemaster": {
        h1:
          LANG === "de"
            ? "Open Water to Divemaster Praktikum Koh Chang – ab 68.800 THB"
            : LANG === "th"
              ? "Open Water to Divemaster อินเทิร์นชิป Koh Chang – เริ่ม 68,800 บาท"
              : "Open Water to Divemaster Internship Koh Chang",
        shortLabel:
          LANG === "de"
            ? "OW to Divemaster"
            : LANG === "th"
              ? "OW ถึง Divemaster"
              : "OW to Divemaster",
        type: "course",
        url: "/" + LANG + "/courses/open-to-divemaster/",
        options: [
          {
            id: "internship",
            label:
              LANG === "de"
                ? "Open Water to Divemaster Praktikum"
                : LANG === "th"
                  ? "Open Water to Divemaster อินเทิร์นชิป"
                  : "Open Water to Divemaster Internship",
            price: price("68,800 THB", "68.800 THB", "68,800 บาท"),
          },
        ],
      },
      "first-aid": {
        h1:
          LANG === "de"
            ? "Erste Hilfe (EFR) Koh Chang – 1 Tag ab 4.990 THB"
            : LANG === "th"
              ? "ปฐมพยาบาล (EFR) Koh Chang – 1 วัน เริ่ม 4,990 บาท"
              : "First Aid (EFR) Koh Chang – 1 day from 4,990 THB",
        shortLabel:
          LANG === "de"
            ? "Erste Hilfe (EFR)"
            : LANG === "th"
              ? "ปฐมพยาบาล (EFR)"
              : "First Aid (EFR)",
        type: "course",
        url: "/" + LANG + "/courses/first-aid/",
        options: [
          {
            id: "efr",
            label:
              LANG === "de"
                ? "Erste Hilfe / EFR"
                : LANG === "th"
                  ? "ปฐมพยาบาล / EFR"
                  : "First Aid / EFR",
            price: price("4,990 THB", "4.990 THB", "4,990 บาท"),
          },
        ],
      },
      "rescue-diver": {
        h1:
          LANG === "de"
            ? "Rescue Diver Koh Chang – Zertifizierung in 3 Tagen - ab 14.990 THB"
            : LANG === "th"
              ? "Rescue Diver Koh Chang – รับใบรับรองใน 3 วัน - เริ่ม 14,990 บาท"
              : "Rescue Diver Koh Chang – Get certified in 3 days - from 14,990 THB",
        shortLabel: "Rescue Diver",
        type: "course",
        url: "/" + LANG + "/courses/rescue-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI Rescue",
            price: price("14,990 THB", "14.990 THB", "14,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Rescue",
            price: price("15,490 THB", "15.490 THB", "15,490 บาท"),
          },
        ],
      },
      "master-scuba-diver": {
        h1:
          LANG === "de"
            ? "Master Scuba Diver Koh Chang – ab 50.524 THB"
            : LANG === "th"
              ? "Master Scuba Diver Koh Chang – เริ่ม 50,524 บาท"
              : "Master Scuba Diver Koh Chang – from 50,524 THB",
        shortLabel: "Master Scuba Diver",
        type: "course",
        url: "/" + LANG + "/courses/master-scuba-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI MSD",
            price: price("50,524 THB", "50.524 THB", "50,524 บาท"),
          },
          {
            id: "padi",
            label: "PADI MSD",
            price: price("62,424 THB", "62.424 THB", "62,424 บาท"),
          },
        ],
      },
      divemaster: {
        h1:
          LANG === "de"
            ? "Divemaster Koh Chang – ab 29.990 THB"
            : LANG === "th"
              ? "Divemaster Koh Chang – เริ่ม 29,990 บาท"
              : "Divemaster Koh Chang – from 29,990 THB",
        shortLabel: "Divemaster",
        type: "course",
        url: "/" + LANG + "/courses/divemaster/",
        options: [
          {
            id: "sdi",
            label: "SDI Divemaster",
            price: price("29,990 THB", "29.990 THB", "29,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Divemaster",
            price: price("29,990 THB", "29.990 THB", "29,990 บาท"),
          },
        ],
      },
      "efr-instructor": {
        h1:
          LANG === "de"
            ? "EFR Instructor Koh Chang – ab 9.990 THB"
            : LANG === "th"
              ? "EFR Instructor Koh Chang – เริ่ม 9,990 บาท"
              : "EFR Instructor Koh Chang – from 9,990 THB",
        shortLabel: "EFR Instructor",
        type: "course",
        url: "/" + LANG + "/courses/efr-instructor/",
        options: [
          {
            id: "efri",
            label: "EFR Instructor (EFRI)",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
        ],
      },
      "sdi-idc": {
        h1:
          LANG === "de"
            ? "SDI Instructor Development Course Koh Chang – ab 34.990 THB"
            : LANG === "th"
              ? "SDI Instructor Development Course Koh Chang – เริ่ม 34,990 บาท"
              : "SDI Instructor Development Course Koh Chang – from 34,990 THB",
        shortLabel: "SDI IDC",
        type: "course",
        url: "/" + LANG + "/courses/sdi-idc/",
        options: [
          {
            id: "idc",
            label: "SDI Instructor Development Course",
            price: price("34,990 THB", "34.990 THB", "34,990 บาท"),
          },
        ],
      },
      "sdi-ie": {
        h1:
          LANG === "de"
            ? "SDI Instructor Exam Koh Chang – ab 9.990 THB"
            : LANG === "th"
              ? "SDI Instructor Exam Koh Chang – เริ่ม 9,990 บาท"
              : "SDI Instructor Exam Koh Chang – from 9,990 THB",
        shortLabel: "SDI IE",
        type: "course",
        url: "/" + LANG + "/courses/sdi-ie/",
        options: [
          {
            id: "ie",
            label: "SDI Instructor Examination",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
        ],
      },
      "instructor-crossover": {
        h1:
          LANG === "de"
            ? "Instructor Crossover Koh Chang – ab 15.990 THB"
            : LANG === "th"
              ? "Instructor Crossover Koh Chang – เริ่ม 15,990 บาท"
              : "Instructor Crossover Koh Chang – from 15,990 THB",
        shortLabel: "Instructor Crossover",
        type: "course",
        url: "/" + LANG + "/courses/instructor-crossover/",
        options: [
          {
            id: "crossover",
            label: "SDI/TDI Instructor Crossover",
            price: price("15,990 THB", "15.990 THB", "15,990 บาท"),
          },
        ],
      },
      "deep-wreck-nitrox": {
        h1:
          LANG === "de"
            ? "Tief-, Wrack- & Nitrox-Spezialkurse Koh Chang – 2-Tage-Paket ab 19.490 THB"
            : LANG === "th"
              ? "แพ็กเกจสเปเชียลตี้ Deep, Wreck & Nitrox เกาะช้าง – 2 วัน เริ่ม 19,490 บาท"
              : "Deep, Wreck & Nitrox Specialties Koh Chang – 2-day package from 19,490 THB",
        shortLabel:
          LANG === "de" ? "Tief, Wrack & Nitrox" : "Deep, Wreck & Nitrox",
        type: "course",
        url: "/" + LANG + "/courses/deep-wreck-nitrox/",
        options: [
          {
            id: "sdi",
            label:
              LANG === "de"
                ? "SDI-Paket (2 Tage, 5 Tauchgänge)"
                : LANG === "th"
                  ? "แพ็กเกจ SDI (2 วัน, 5 ไดฟ์)"
                  : "SDI Package (2 days, 5 dives)",
            price: price("19,490 THB", "19.490 THB", "19,490 บาท"),
          },
          {
            id: "padi",
            label:
              LANG === "de"
                ? "PADI-Paket (4 Tage, 8 Tauchgänge)"
                : LANG === "th"
                  ? "แพ็กเกจ PADI (4 วัน, 8 ไดฟ์)"
                  : "PADI Package (4 days, 8 dives)",
            price: price("27,490 THB", "27.490 THB", "27,490 บาท"),
          },
        ],
      },
      "nitrox-diver": {
        h1:
          LANG === "de"
            ? "Nitrox Diver Koh Chang – ab 7.990 THB"
            : LANG === "th"
              ? "Nitrox Diver Koh Chang – เริ่ม 7,990 บาท"
              : "Nitrox Diver Koh Chang – from 7,990 THB",
        shortLabel: "Nitrox Diver",
        type: "course",
        url: "/" + LANG + "/courses/nitrox-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI Nitrox (with dives)",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Nitrox (with dives)",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
          {
            id: "theory",
            label:
              LANG === "de"
                ? "SDI nur Theorie"
                : LANG === "th"
                  ? "SDI เฉพาะทฤษฎี"
                  : "SDI Theory only",
            price: price("4,990 THB", "4.990 THB", "4,990 บาท"),
          },
          {
            id: "theory-padi",
            label:
              LANG === "de"
                ? "PADI nur Theorie"
                : LANG === "th"
                  ? "PADI เฉพาะทฤษฎี"
                  : "PADI Theory only",
            price: price("5,990 THB", "5.990 THB", "5,990 บาท"),
          },
        ],
      },
      "nitrox-blender": {
        h1:
          LANG === "de"
            ? "Nitrox Gas Blender Koh Chang – ab 9.990 THB"
            : LANG === "th"
              ? "Nitrox Gas Blender Koh Chang – เริ่ม 9,990 บาท"
              : "Nitrox Gas Blender Koh Chang – from 9,990 THB",
        shortLabel: "Nitrox Gas Blender",
        type: "course",
        url: "/" + LANG + "/courses/nitrox-blender/",
        options: [
          {
            id: "tdi",
            label: "TDI Nitrox Gas Blender",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Nitrox Gas Blender",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
        ],
      },
      "deep-diver": {
        h1:
          LANG === "de"
            ? "Deep Diver Koh Chang – ab 7.990 THB"
            : LANG === "th"
              ? "Deep Diver Koh Chang – เริ่ม 7,990 บาท"
              : "Deep Diver Koh Chang – from 7,990 THB",
        shortLabel: "Deep Diver",
        type: "course",
        url: "/" + LANG + "/courses/deep-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI Deep Diver",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Deep Diver",
            price: price("11,990 THB", "11.990 THB", "11,990 บาท"),
          },
        ],
      },
      "wreck-diver": {
        h1:
          LANG === "de"
            ? "Wreck Diver Koh Chang – ab 9.990 THB"
            : LANG === "th"
              ? "Wreck Diver Koh Chang – เริ่ม 9,990 บาท"
              : "Wreck Diver Koh Chang – from 9,990 THB",
        shortLabel: "Wreck Diver",
        type: "course",
        url: "/" + LANG + "/courses/wreck-diver/",
        options: [
          {
            id: "sdi",
            label: "SDI Wreck Diver",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Wreck Diver",
            price: price("11,990 THB", "11.990 THB", "11,990 บาท"),
          },
        ],
      },
      night: {
        h1:
          LANG === "de"
            ? "Night Diver Koh Chang – ab 7.990 THB"
            : LANG === "th"
              ? "Night Diver Koh Chang – เริ่ม 7,990 บาท"
              : "Night Diver Koh Chang – from 7,990 THB",
        shortLabel: "Night Diver",
        type: "course",
        url: "/" + LANG + "/courses/night/",
        options: [
          {
            id: "sdi",
            label: "SDI Night Diver",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Night Diver",
            price: price("11,990 THB", "11.990 THB", "11,990 บาท"),
          },
        ],
      },
      navigation: {
        h1:
          LANG === "de"
            ? "Navigation Specialty Koh Chang – ab 7.990 THB"
            : LANG === "th"
              ? "Navigation Specialty Koh Chang – เริ่ม 7,990 บาท"
              : "Navigation Specialty Koh Chang – from 7,990 THB",
        shortLabel: "Navigation",
        type: "course",
        url: "/" + LANG + "/courses/navigation/",
        options: [
          {
            id: "sdi",
            label: "SDI Navigation",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Navigation",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
        ],
      },
      "search-recovery": {
        h1:
          LANG === "de"
            ? "Search & Recovery Koh Chang – ab 7.990 THB"
            : LANG === "th"
              ? "Search & Recovery Koh Chang – เริ่ม 7,990 บาท"
              : "Search & Recovery Koh Chang – from 7,990 THB",
        shortLabel: "Search & Recovery",
        type: "course",
        url: "/" + LANG + "/courses/search-recovery/",
        options: [
          {
            id: "sdi",
            label: "SDI Search & Recovery",
            price: price("7,990 THB", "7.990 THB", "7,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Search & Recovery",
            price: price("11,990 THB", "11.990 THB", "11,990 บาท"),
          },
        ],
      },
      sidemount: {
        h1:
          LANG === "de"
            ? "Sidemount Diver Koh Chang – ab 9.990 THB"
            : LANG === "th"
              ? "Sidemount Diver Koh Chang – เริ่ม 9,990 บาท"
              : "Sidemount Diver Koh Chang – from 9,990 THB",
        shortLabel: "Sidemount Diver",
        type: "course",
        url: "/" + LANG + "/courses/sidemount/",
        options: [
          {
            id: "sdi",
            label: "SDI Sidemount",
            price: price("9,990 THB", "9.990 THB", "9,990 บาท"),
          },
          {
            id: "padi",
            label: "PADI Sidemount",
            price: price("11,990 THB", "11.990 THB", "11,990 บาท"),
          },
          {
            id: "solo-combo",
            label:
              LANG === "de"
                ? "Solo + Sidemount Kombi (SDI)"
                : LANG === "th"
                  ? "Combo Solo + Sidemount (SDI)"
                  : "Solo + Sidemount Combo (SDI)",
            price: price("16,990 THB", "16.990 THB", "16,990 บาท"),
          },
        ],
      },
      "solo-diver": {
        h1:
          LANG === "de"
            ? "SDI Solo Diver Koh Chang – ab 8.990 THB"
            : LANG === "th"
              ? "SDI Solo Diver Koh Chang – เริ่ม 8,990 บาท"
              : "SDI Solo Diver Koh Chang – from 8,990 THB",
        shortLabel: "Solo Diver",
        type: "course",
        url: "/" + LANG + "/courses/solo-diver/",
        options: [
          {
            id: "solo",
            label: "SDI Solo Diver",
            price: price("8,990 THB", "8.990 THB", "8,990 บาท"),
          },
          {
            id: "solo-combo",
            label:
              LANG === "de"
                ? "Solo + Sidemount Kombi (SDI)"
                : LANG === "th"
                  ? "Combo Solo + Sidemount (SDI)"
                  : "Solo + Sidemount Combo (SDI)",
            price: price("16,990 THB", "16.990 THB", "16,990 บาท"),
          },
        ],
      },
      "advanced-wreck": {
        h1:
          LANG === "de"
            ? "TDI Advanced Wreck Koh Chang – ab 18.990 THB"
            : LANG === "th"
              ? "TDI Advanced Wreck Koh Chang – เริ่ม 18,990 บาท"
              : "TDI Advanced Wreck Koh Chang – from 18,990 THB",
        shortLabel: "TDI Advanced Wreck",
        type: "tech",
        url: "/" + LANG + "/courses/advanced-wreck/",
        options: [
          {
            id: "rec-b",
            label:
              LANG === "de"
                ? "Rec Paket B (nur Kurs)"
                : LANG === "th"
                  ? "Rec Package B (course only)"
                  : "Rec Package B (course only)",
            price: price("18,990 THB", "18.990 THB", "18,990 บาท"),
          },
          {
            id: "rec-a",
            label:
              LANG === "de"
                ? "Rec Paket A (erweitert)"
                : LANG === "th"
                  ? "Rec Package A (extended)"
                  : "Rec Package A (extended)",
            price: price("20,990 THB", "20.990 THB", "20,990 บาท"),
          },
          {
            id: "tech-b",
            label:
              LANG === "de"
                ? "Tech Paket B (nur Kurs)"
                : LANG === "th"
                  ? "Tech Package B (course only)"
                  : "Tech Package B (course only)",
            price: price("24,990 THB", "24.990 THB", "24,990 บาท"),
          },
          {
            id: "tech-a",
            label:
              LANG === "de"
                ? "Tech Paket A (erweitert)"
                : LANG === "th"
                  ? "Tech Package A (extended)"
                  : "Tech Package A (extended)",
            price: price("34,990 THB", "34.990 THB", "34,990 บาท"),
          },
        ],
      },
      "advanced-nitrox": {
        h1:
          LANG === "de"
            ? "TDI Advanced Nitrox Kurs – Maximieren Sie Ihre Tauchzeit"
            : LANG === "th"
              ? "TDI Advanced Nitrox Course – เพิ่มเวลาดำน้ำ"
              : "TDI Advanced Nitrox Koh Chang",
        shortLabel: "TDI Advanced Nitrox",
        type: "tech",
        url: "/" + LANG + "/courses/advanced-nitrox/",
        options: [
          {
            id: "single",
            label: "TDI Advanced Nitrox (EAN 21–100% O₂)",
            price: price("14,990 THB", "14.990 THB", "14,990 บาท"),
          },
          {
            id: "package",
            label: "Deco Procedures + Advanced Nitrox",
            price: price("33,990 THB", "33.990 THB", "33,990 บาท"),
          },
        ],
      },
      "deco-procedures": {
        h1:
          LANG === "de"
            ? "TDI Decompression Procedures Diver – Grenzen erweitern"
            : LANG === "th"
              ? "TDI Decompression Procedures Diver – ขยายขีดจำกัด"
              : "TDI Decompression Procedures Koh Chang",
        shortLabel: "TDI Decompression Procedures",
        type: "tech",
        url: "/" + LANG + "/courses/deco-procedures/",
        options: [
          {
            id: "single",
            label: "Decompression Procedures",
            price: price("24,990 THB", "24.990 THB", "24,990 บาท"),
          },
          {
            id: "package",
            label: "Deco Procedures + Advanced Nitrox",
            price: price("33,990 THB", "33.990 THB", "33,990 บาท"),
          },
        ],
      },
      "intro-to-tech": {
        h1:
          LANG === "de"
            ? "TDI Intro to Tech Koh Chang – ab 14.990 THB"
            : LANG === "th"
              ? "TDI Intro to Tech Koh Chang – เริ่ม 14,990 บาท"
              : "TDI Intro to Tech Koh Chang – from 14,990 THB",
        shortLabel: "TDI Intro to Tech",
        type: "tech",
        url: "/" + LANG + "/courses/intro-to-tech/",
        options: [
          {
            id: "intro",
            label: "TDI Intro to Tech",
            price: price("14,990 THB", "14.990 THB", "14,990 บาท"),
          },
        ],
      },
      "tdi-sidemount": {
        h1:
          LANG === "de"
            ? "TDI Sidemount Koh Chang – ab 14.990 THB"
            : LANG === "th"
              ? "TDI Sidemount Koh Chang – เริ่ม 14,990 บาท"
              : "TDI Sidemount Koh Chang – from 14,990 THB",
        shortLabel: "TDI Sidemount",
        type: "tech",
        url: "/" + LANG + "/courses/tdi-sidemount/",
        options: [
          {
            id: "sidemount",
            label: "TDI Sidemount Diver",
            price: price("14,990 THB", "14.990 THB", "14,990 บาท"),
          },
          {
            id: "solo-combo",
            label:
              LANG === "de"
                ? "TDI Sidemount + SDI Solo"
                : "TDI Sidemount + SDI Solo Diver",
            price: price("21,990 THB", "21.990 THB", "21,990 บาท"),
          },
          {
            id: "adv-nitrox-combo",
            label:
              LANG === "de"
                ? "TDI Sidemount + Advanced Nitrox"
                : "TDI Sidemount + Advanced Nitrox",
            price: price("23,990 THB", "23.990 THB", "23,990 บาท"),
          },
        ],
      },
      "tech-package": {
        h1:
          LANG === "de"
            ? "TDI Tech Package Koh Chang – ab 66.990 THB"
            : LANG === "th"
              ? "TDI Tech Package Koh Chang – เริ่ม 66,990 บาท"
              : "TDI Tech Package Koh Chang – from 66,990 THB",
        shortLabel: "TDI Tech Package",
        type: "tech",
        url: "/" + LANG + "/courses/tech-package/",
        options: [
          {
            id: "package",
            label:
              LANG === "de"
                ? "Adv. Nitrox + Deco + Adv. Wreck"
                : LANG === "th"
                  ? "Adv. Nitrox + Deco + Adv. Wreck"
                  : "Adv. Nitrox + Deco + Adv. Wreck",
            price: price("66,990 THB", "66.990 THB", "66,990 บาท"),
          },
        ],
      },
      "tdi-additional-training-dive": {
        h1:
          LANG === "de"
            ? "TDI Zusätzlicher Trainingstauchgang – 4.490 THB"
            : LANG === "th"
              ? "TDI ไดฟ์ฝึกเพิ่มเติม – 4,490 บาท"
              : "TDI Additional Training Dive – 4,490 THB",
        shortLabel:
          LANG === "de"
            ? "TDI Zusätzlicher Trainingstauchgang"
            : LANG === "th"
              ? "TDI ไดฟ์ฝึกเพิ่มเติม"
              : "TDI Additional Training Dive",
        type: "tech",
        url: "/" + LANG + "/courses/technical-diving-courses/",
        options: [
          {
            id: "dive",
            label:
              LANG === "de"
                ? "TDI Zusätzlicher Trainingstauchgang"
                : LANG === "th"
                  ? "TDI ไดฟ์ฝึกเพิ่มเติม"
                  : "TDI Additional Training Dive",
            price: price("4,490 THB", "4.490 THB", "4,490 บาท"),
          },
        ],
      },
      "additional-training-dive": {
        h1:
          LANG === "de"
            ? "Zusätzlicher Trainingstauchgang – 2.790 THB pro Tauchgang"
            : LANG === "th"
              ? "ไดฟ์ฝึกเพิ่มเติม – 2,790 บาทต่อไดฟ์"
              : "Additional Training Dive – 2,790 THB per dive",
        shortLabel:
          LANG === "de"
            ? "Zusätzlicher Trainingstauchgang"
            : LANG === "th"
              ? "ไดฟ์ฝึกเพิ่มเติม"
              : "Additional Training Dive",
        type: "course",
        url: "/" + LANG + "/courses/beginner-courses/",
        options: [
          {
            id: "dive",
            label:
              LANG === "de"
                ? "Zusätzlicher Trainingstauchgang"
                : LANG === "th"
                  ? "ไดฟ์ฝึกเพิ่มเติม"
                  : "Additional Training Dive",
            price: price(
              "2,790 THB / dive",
              "2.790 THB / Tauchgang",
              "2,790 บาท / ไดฟ์"
            ),
          },
        ],
      },
      "fun-dives": {
        h1:
          LANG === "de"
            ? "Fun Dives Koh Chang – Geführte Bootstauchgänge ab 3.290 THB"
            : LANG === "th"
              ? "ฟันไดฟ์เกาะช้าง – ดำน้ำจากเรือ เริ่มต้น 3,290 บาท"
              : "Fun Dives Koh Chang – Guided Boat Dives from 3,290 THB",
        shortLabel: LANG === "th" ? "ฟันไดฟ์" : "Fun Dives",
        type: "daytrip",
        url: "/" + LANG + "/day-trips/fun-dives/",
        options: [
          {
            id: "2-dives",
            label:
              LANG === "de"
                ? "2 Tauchgänge"
                : LANG === "th"
                  ? "2 ไดฟ์"
                  : "2 Dives",
            price: price("3,290 THB", "3.290 THB", "3,290 บาท"),
          },
          {
            id: "4-dives",
            label:
              LANG === "de"
                ? "4 Tauchgänge"
                : LANG === "th"
                  ? "4 ไดฟ์"
                  : "4 Dives",
            price: price("5,990 THB", "5.990 THB", "5,990 บาท"),
          },
          {
            id: "6-dives",
            label:
              LANG === "de"
                ? "6 Tauchgänge"
                : LANG === "th"
                  ? "6 ไดฟ์"
                  : "6 Dives",
            price: price("8,090 THB", "8.090 THB", "8,090 บาท"),
          },
          {
            id: "8-dives",
            label:
              LANG === "de"
                ? "8 Tauchgänge"
                : LANG === "th"
                  ? "8 ไดฟ์"
                  : "8 Dives",
            price: price("9,590 THB", "9.590 THB", "9,590 บาท"),
          },
          {
            id: "10-dives",
            label:
              LANG === "de"
                ? "10 Tauchgänge"
                : LANG === "th"
                  ? "10 ไดฟ์"
                  : "10 Dives",
            price: price("10,490 THB", "10.490 THB", "10,490 บาท"),
          },
        ],
      },
      "try-dive": {
        h1:
          LANG === "de"
            ? "Try Dive Koh Chang – 2 Riff-Tauchgänge, keine Zertifizierung - ab 4.890 THB"
            : LANG === "th"
              ? "Try Dive Koh Chang – 2 ไดฟ์แนวปะการัง ไม่ต้องมีใบรับรอง - เริ่ม 4,890 บาท"
              : "Try Dive Koh Chang",
        shortLabel: "Try Dive",
        type: "daytrip",
        url: "/" + LANG + "/day-trips/try-dive/",
        options: [
          {
            id: "try",
            label: "Try Dive",
            price: price("4,890 THB", "4.890 THB", "4,890 บาท"),
          },
        ],
      },
      "scuba-review": {
        h1:
          LANG === "de"
            ? "Scuba Review Koh Chang – 2 Auffrischungstauchgänge - ab 3.950 THB"
            : LANG === "th"
              ? "Scuba Review Koh Chang – 2 ไดฟ์ทบทวน - เริ่ม 3,950 บาท"
              : "Scuba Review Koh Chang – 2 refresher dives - from 3,950 THB",
        shortLabel: "Scuba Review",
        type: "daytrip",
        url: "/" + LANG + "/day-trips/scuba-review/",
        options: [
          {
            id: "cdc-fresh-up",
            label: "CDC Fresh-Up",
            price: price("3,950 THB", "3.950 THB", "3,950 บาท"),
          },
          {
            id: "padi-review",
            label: "PADI Scuba Review",
            price: price("4,890 THB", "4.890 THB", "4,890 บาท"),
          },
          {
            id: "sdi-review",
            label: "SDI Scuba Review",
            price: price("4,890 THB", "4.890 THB", "4,890 บาท"),
          },
        ],
      },
      snorkeling: {
        h1:
          LANG === "de"
            ? "Schnorcheln auf Koh Chang – Entdecke die Unterwasserwelt mit unserem Tauchboot"
            : LANG === "th"
              ? "ดำน้ำตื้นที่เกาะช้าง – สำรวจโลกใต้น้ำกับเรือดำน้ำของเรา"
              : "Snorkeling Koh Chang",
        shortLabel:
          LANG === "de"
            ? "Schnorcheln"
            : LANG === "th"
              ? "ดำน้ำตื้น"
              : "Snorkeling",
        type: "daytrip",
        url: "/" + LANG + "/day-trips/snorkeling/",
        options: [
          {
            id: "snorkel",
            label:
              LANG === "de"
                ? "Schnorchel-Tour"
                : LANG === "th"
                  ? "ทริปดำน้ำตื้น"
                  : "Snorkeling trip",
            price: see,
          },
        ],
      },
      other: {
        h1: t.otherH1,
        shortLabel: t.otherLabel,
        type: "other",
        url: "/" + LANG + "/contact/",
        options: [{ id: "other", label: t.otherOpt, price: "" }],
      },
    };
    return p;
  }

  var PRODUCTS = productsForLang();

  function $(id) {
    return document.getElementById(id);
  }

  function qs(name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || "";
    } catch (e) {
      return "";
    }
  }

  var SIZES_BCD = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
  var SIZES_WETSUIT = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
  var SIZES_SHIRT = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
  var SIZES_SHOE = [];
  for (var shoe = 34; shoe <= 46; shoe++) SIZES_SHOE.push(String(shoe));

  function selectOptions(sizes, placeholder) {
    var html = '<option value="">' + placeholder + "</option>";
    for (var i = 0; i < sizes.length; i++) {
      html += '<option value="' + sizes[i] + '">' + sizes[i] + "</option>";
    }
    return html;
  }

  function fieldVal(root, name) {
    var el = root.querySelector('[name="' + name + '"]');
    if (!el) return "";
    if (el.type === "checkbox") return el.checked ? "Yes" : "No";
    if (el.type === "file") {
      if (!el.files || !el.files.length) return t.fileNone;
      var names = [];
      for (var i = 0; i < el.files.length; i++) names.push(el.files[i].name);
      return names.join(", ") + t.fileAttach;
    }
    return String(el.value || "").trim();
  }

  function setField(root, name, value) {
    var el = root.querySelector('[name="' + name + '"]');
    if (!el || value == null || value === "") return;
    if (el.type === "checkbox") {
      el.checked = value === "Yes" || value === true;
      return;
    }
    if (el.type === "file") return;
    el.value = value;
  }

  var primaryKey = "open-water-diver";
  var primaryOption = "";
  var STAFF_ONLY_PRODUCTS = {
    "additional-training-dive": true,
    "tdi-additional-training-dive": true,
  };

  function isCustomerBookable(key) {
    return !!PRODUCTS[key] && !STAFF_ONLY_PRODUCTS[key];
  }

  function getProduct(key) {
    return PRODUCTS[key] || PRODUCTS.other;
  }

  function findOption(productKey, optionId) {
    var list = getProduct(productKey).options || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === optionId) return list[i];
    }
    return list[0] || { id: "", label: "", price: "" };
  }

  function isSnorkelKey(key) {
    return key === "snorkeling";
  }

  function optionOptionsHtml(productKey, preferred) {
    var list = getProduct(productKey).options || [];
    var chosen = findOption(productKey, preferred).id;
    var html = "";
    list.forEach(function (o) {
      var label = o.price ? o.label + " – " + o.price : o.label;
      html +=
        '<option value="' +
        o.id +
        '"' +
        (o.id === chosen ? " selected" : "") +
        ">" +
        label +
        "</option>";
    });
    return html;
  }

  function productOptionsHtml(selectedKey) {
    var html = "";
    Object.keys(PRODUCTS).forEach(function (key) {
      if (!isCustomerBookable(key)) return;
      html +=
        '<option value="' +
        key +
        '"' +
        (key === selectedKey ? " selected" : "") +
        ">" +
        PRODUCTS[key].shortLabel +
        "</option>";
    });
    return html;
  }

  function funAddonsHtml(id) {
    return (
      '<h3 class="cdc-book__subhead">' +
      t.funAddons +
      "</h3>" +
      '<div class="cdc-book__grid cdc-book__grid--2">' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-extra">' +
      t.extraDive +
      "</label>" +
      '<select id="' +
      id +
      '-extra" name="extraDive">' +
      '<option value="No">' +
      t.no +
      "</option>" +
      '<option value="Yes">' +
      t.yes +
      "</option></select>" +
      '<p class="cdc-book__hint">' +
      t.extraDiveHint +
      "</p></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-nitrox">' +
      t.nitrox +
      "</label>" +
      '<select id="' +
      id +
      '-nitrox" name="nitrox">' +
      '<option value="No">' +
      t.no +
      "</option>" +
      '<option value="Yes">' +
      t.yes +
      "</option></select></div>" +
      '<div class="cdc-book__field" style="grid-column:1/-1"><label for="' +
      id +
      '-sidemount">' +
      t.sidemount +
      "</label>" +
      '<select id="' +
      id +
      '-sidemount" name="sidemount">' +
      '<option value="No">' +
      t.sidemountNo +
      "</option>" +
      '<option value="Air">' +
      t.yes +
      " – " +
      t.sidemountAir +
      "</option>" +
      '<option value="EAN">' +
      t.yes +
      " – " +
      t.sidemountEan +
      "</option></select></div>" +
      "</div>"
    );
  }

  function personBodySnorkel(id) {
    return (
      '<div class="cdc-book__grid cdc-book__grid--2">' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-name">' +
      t.name +
      "</label>" +
      '<input id="' +
      id +
      '-name" name="name" type="text" autocomplete="name" required /></div>' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-dob">' +
      t.dob +
      "</label>" +
      '<input id="' +
      id +
      '-dob" name="dob" type="date" required /></div>' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-email">' +
      t.emailGuest +
      "</label>" +
      '<input id="' +
      id +
      '-email" name="email" type="email" autocomplete="email" required />' +
      '<p class="cdc-book__hint">' +
      t.emailHintGuest +
      "</p></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-veg">' +
      t.veg +
      "</label>" +
      '<select id="' +
      id +
      '-veg" name="vegetarian"><option value="">—</option><option value="No">' +
      t.no +
      '</option><option value="Yes">' +
      t.yes +
      "</option></select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-wetsuit-shirt">' +
      t.sizeWetsuitShirt +
      "</label>" +
      '<select id="' +
      id +
      '-wetsuit-shirt" name="wetsuitShirt">' +
      selectOptions(SIZES_WETSUIT, t.selectSize) +
      "</select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-fin-shoe">' +
      t.sizeFinShoe +
      "</label>" +
      '<select id="' +
      id +
      '-fin-shoe" name="finShoe">' +
      selectOptions(SIZES_SHOE, t.selectSize) +
      "</select></div>" +
      "</div>"
    );
  }

  function personBodyDiver(id, includeFunAddons, includeGopro) {
    return (
      '<div class="cdc-book__grid cdc-book__grid--2">' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-name">' +
      t.name +
      "</label>" +
      '<input id="' +
      id +
      '-name" name="name" type="text" autocomplete="name" required /></div>' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-dob">' +
      t.dob +
      "</label>" +
      '<input id="' +
      id +
      '-dob" name="dob" type="date" required /></div>' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-email">' +
      t.email +
      "</label>" +
      '<input id="' +
      id +
      '-email" name="email" type="email" autocomplete="email" required />' +
      '<p class="cdc-book__hint">' +
      t.emailHint +
      "</p></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-cert">' +
      t.cert +
      "</label>" +
      '<select id="' +
      id +
      '-cert" name="cert" required>' +
      '<option value="">' +
      t.select +
      "</option>" +
      '<option value="Non-certified">' +
      t.certNone +
      "</option>" +
      '<option value="Scuba Diver (max. 12m)">' +
      t.certScuba +
      "</option>" +
      '<option value="Open Water">' +
      t.certOw +
      "</option>" +
      '<option value="Advanced">' +
      t.certAdv +
      "</option>" +
      '<option value="Rescue">' +
      t.certRescue +
      "</option>" +
      '<option value="Divemaster">' +
      t.certDm +
      "</option>" +
      '<option value="Instructor">' +
      t.certInstr +
      "</option>" +
      "</select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-cert-photo">' +
      t.certPhoto +
      "</label>" +
      '<input id="' +
      id +
      '-cert-photo" name="certPhoto" type="file" accept="image/*,.pdf" />' +
      '<p class="cdc-book__hint">' +
      t.certPhotoHint +
      "</p></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-dives">' +
      t.dives +
      "</label>" +
      '<select id="' +
      id +
      '-dives" name="dives">' +
      '<option value="">' +
      t.select +
      "</option>" +
      '<option value="0">0</option>' +
      '<option value="2">2</option>' +
      '<option value="4">4</option>' +
      '<option value="5+">5+</option>' +
      '<option value="10+">10+</option>' +
      '<option value="20+">20+</option>' +
      '<option value="50+">50+</option>' +
      '<option value="100+">100+</option>' +
      "</select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-last">' +
      t.lastDive +
      "</label>" +
      '<input id="' +
      id +
      '-last" name="lastDive" type="date" /></div>' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-veg">' +
      t.veg +
      "</label>" +
      '<select id="' +
      id +
      '-veg" name="vegetarian"><option value="">—</option><option value="No">' +
      t.no +
      '</option><option value="Yes">' +
      t.yes +
      "</option></select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-allergies">' +
      t.allergies +
      "</label>" +
      '<input id="' +
      id +
      '-allergies" name="allergies" type="text" /></div>' +
      "</div>" +
      '<h3 class="cdc-book__subhead">' +
      t.equipHead +
      "</h3>" +
      '<p class="cdc-book__hint">' +
      t.equipHint +
      "</p>" +
      '<div class="cdc-book__grid cdc-book__equip-list">' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-bcd">' +
      t.bcd +
      "</label>" +
      '<select id="' +
      id +
      '-bcd" name="bcd">' +
      selectOptions(SIZES_BCD, t.selectSize) +
      "</select>" +
      '<p class="cdc-book__hint">' +
      t.bcdTip +
      "</p></div>" +
      '<div class="cdc-book__field cdc-book__checkfield"><label class="cdc-book__check">' +
      '<input id="' +
      id +
      '-reg" name="regulator" type="checkbox" value="Need" />' +
      "<span>" +
      t.regulator +
      "</span></label></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-wetsuit-shirt">' +
      t.sizeWetsuitShirt +
      "</label>" +
      '<select id="' +
      id +
      '-wetsuit-shirt" name="wetsuitShirt">' +
      selectOptions(SIZES_WETSUIT, t.selectSize) +
      "</select></div>" +
      '<div class="cdc-book__field cdc-book__checkfield"><label class="cdc-book__check">' +
      '<input id="' +
      id +
      '-mask" name="mask" type="checkbox" value="Need" />' +
      "<span>" +
      t.mask +
      "</span></label></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-fin-shoe">' +
      t.sizeFinShoe +
      "</label>" +
      '<select id="' +
      id +
      '-fin-shoe" name="finShoe">' +
      selectOptions(SIZES_SHOE, t.selectSize) +
      "</select></div>" +
      '<div class="cdc-book__field cdc-book__checkfield"><label class="cdc-book__check">' +
      '<input id="' +
      id +
      '-own" name="ownEquipment" type="checkbox" value="Yes" />' +
      "<span>" +
      t.ownEquip +
      "</span></label></div>" +
      '<div class="cdc-book__field cdc-book__checkfield"><label class="cdc-book__check">' +
      '<input id="' +
      id +
      '-ins" name="insurance" type="checkbox" value="Yes" data-insurance-toggle />' +
      "<span>" +
      t.insurance +
      "</span></label>" +
      '<p class="cdc-book__hint" style="margin:0.35rem 0 0 1.5rem">' +
      t.insuranceHint +
      "</p></div>" +
      '<div class="cdc-book__field" data-insurance-package hidden>' +
      '<label for="' +
      id +
      '-ins-pkg">' +
      t.insurancePkg +
      "</label>" +
      '<select id="' +
      id +
      '-ins-pkg" name="insurancePackage">' +
      '<option value="">' +
      t.selectPkg +
      "</option>" +
      '<option value="1 Day Coverage – 20 USD">1 Day Coverage – 20 USD</option>' +
      '<option value="2 Days Coverage – 30 USD">2 Days Coverage – 30 USD</option>' +
      '<option value="5 Days Coverage – 40 USD">5 Days Coverage – 40 USD</option>' +
      '<option value="10 Days Coverage – 50 USD">10 Days Coverage – 50 USD</option>' +
      '<option value="30 Days Coverage – 60 USD">30 Days Coverage – 60 USD</option>' +
      "</select></div>" +
      (includeGopro
        ? '<div class="cdc-book__field cdc-book__checkfield"><label class="cdc-book__check">' +
          '<input id="' +
          id +
          '-gopro" name="gopro" type="checkbox" value="Yes" data-gopro-toggle />' +
          "<span>" +
          t.gopro +
          "</span></label>" +
          '<p class="cdc-book__hint" style="margin:0.35rem 0 0 1.5rem">' +
          t.goproHint +
          "</p></div>" +
          '<div class="cdc-book__field" data-gopro-package hidden>' +
          '<label for="' +
          id +
          '-gopro-pkg">' +
          t.goproPkg +
          "</label>" +
          '<select id="' +
          id +
          '-gopro-pkg" name="goproPackage">' +
          '<option value="">' +
          t.selectDays +
          "</option>" +
          '<option value="1 Day – 700 THB">1 Day – 700 THB</option>' +
          '<option value="2 Days – 1,400 THB">2 Days – 1,400 THB</option>' +
          '<option value="3 Days – 2,100 THB">3 Days – 2,100 THB</option>' +
          '<option value="4 Days – 2,800 THB">4 Days – 2,800 THB</option>' +
          '<option value="5 Days – 3,500 THB">5 Days – 3,500 THB</option>' +
          "</select></div>"
        : "") +
      "</div>" +
      (includeFunAddons ? funAddonsHtml(id) : "")
    );
  }

  function personBodyHtml(id, productKey) {
    if (isSnorkelKey(productKey)) return personBodySnorkel(id);
    return personBodyDiver(
      id,
      productKey === "fun-dives",
      productKey !== "try-dive"
    );
  }

  function personTemplate(index, productKey, optionId, isGroup) {
    var n = index + 1;
    var id = "p" + n;
    var key = PRODUCTS[productKey] ? productKey : "other";
    var snorkel = isSnorkelKey(key);
    var prodLbl = isGroup ? t.productLblGroup : t.productLbl;
    var optLbl = isGroup ? t.optionLblGroup : t.optionLbl;
    return (
      '<fieldset class="cdc-book__person' +
      (isGroup ? " cdc-book__person--group" : "") +
      '" data-person="' +
      n +
      '" data-mode="' +
      (snorkel ? "snorkel" : "diver") +
      '">' +
      "<legend>" +
      t.person +
      " " +
      n +
      "</legend>" +
      '<div class="cdc-book__grid cdc-book__grid--2">' +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-product">' +
      prodLbl +
      "</label>" +
      '<select id="' +
      id +
      '-product" name="productKey" required>' +
      productOptionsHtml(key) +
      "</select></div>" +
      '<div class="cdc-book__field"><label for="' +
      id +
      '-option">' +
      optLbl +
      "</label>" +
      '<select id="' +
      id +
      '-option" name="optionId" required>' +
      optionOptionsHtml(key, optionId) +
      "</select></div>" +
      "</div>" +
      "<div data-person-body>" +
      personBodyHtml(id, key) +
      "</div>" +
      "</fieldset>"
    );
  }

  function snapshotPerson(fs) {
    return {
      productKey: fieldVal(fs, "productKey"),
      optionId: fieldVal(fs, "optionId"),
      name: fieldVal(fs, "name"),
      dob: fieldVal(fs, "dob"),
      email: fieldVal(fs, "email"),
      cert: fieldVal(fs, "cert"),
      dives: fieldVal(fs, "dives"),
      lastDive: fieldVal(fs, "lastDive"),
      vegetarian: fieldVal(fs, "vegetarian"),
      allergies: fieldVal(fs, "allergies"),
      insurance: fieldVal(fs, "insurance"),
      insurancePackage: fieldVal(fs, "insurancePackage"),
      gopro: fieldVal(fs, "gopro"),
      goproPackage: fieldVal(fs, "goproPackage"),
      bcd: fieldVal(fs, "bcd"),
      mask: fieldVal(fs, "mask"),
      regulator: fieldVal(fs, "regulator"),
      wetsuitShirt: fieldVal(fs, "wetsuitShirt"),
      finShoe: fieldVal(fs, "finShoe"),
      ownEquipment: fieldVal(fs, "ownEquipment"),
      extraDive: fieldVal(fs, "extraDive") || "No",
      nitrox: fieldVal(fs, "nitrox") || "No",
      sidemount: fieldVal(fs, "sidemount") || "No",
    };
  }

  function applyPersonData(fs, data) {
    if (!data) return;
    Object.keys(data).forEach(function (key) {
      if (key === "productKey" || key === "optionId") return;
      setField(fs, key, data[key]);
    });
  }

  function bindPersonControls(fs) {
    var prod = fs.querySelector('[name="productKey"]');
    var opt = fs.querySelector('[name="optionId"]');
    if (prod && !prod._cdcBound) {
      prod._cdcBound = true;
      prod.addEventListener("change", function () {
        onPersonProductChange(fs);
      });
    }
    if (opt && !opt._cdcBound) {
      opt._cdcBound = true;
      opt.addEventListener("change", updateHeadingAndSummary);
    }
    if (!isSnorkelKey(fieldVal(fs, "productKey"))) {
      bindInsuranceToggle(fs);
      syncInsurancePackage(fs);
      bindGoproToggle(fs);
      syncGoproPackage(fs);
    }
    ["extraDive", "nitrox", "sidemount"].forEach(function (name) {
      var el = fs.querySelector('[name="' + name + '"]');
      if (el && !el._cdcBoundSummary) {
        el._cdcBoundSummary = true;
        el.addEventListener("change", updateHeadingAndSummary);
      }
    });
  }

  function onPersonProductChange(fs) {
    var data = snapshotPerson(fs);
    var key = fieldVal(fs, "productKey") || "other";
    if (!PRODUCTS[key]) key = "other";
    var opt = fs.querySelector('[name="optionId"]');
    if (opt) opt.innerHTML = optionOptionsHtml(key, "");
    var body = fs.querySelector("[data-person-body]");
    var id = "p" + (fs.getAttribute("data-person") || "1");
    if (body) body.innerHTML = personBodyHtml(id, key);
    fs.setAttribute("data-mode", isSnorkelKey(key) ? "snorkel" : "diver");
    applyPersonData(fs, data);
    bindInsuranceToggle(fs);
    syncInsurancePackage(fs);
    bindGoproToggle(fs);
    syncGoproPackage(fs);
    ["extraDive", "nitrox", "sidemount"].forEach(function (name) {
      var el = fs.querySelector('[name="' + name + '"]');
      if (el && !el._cdcBoundSummary) {
        el._cdcBoundSummary = true;
        el.addEventListener("change", updateHeadingAndSummary);
      }
    });
    syncPeopleUi();
    updateHeadingAndSummary();
  }

  function defaultProductForIndex(index, prev) {
    if (prev && prev[index] && prev[index].productKey) {
      return prev[index].productKey;
    }
    if (index === 0) return primaryKey;
    if (prev && prev[0] && prev[0].productKey) return prev[0].productKey;
    return primaryKey;
  }

  function defaultOptionForIndex(index, productKey, prev) {
    if (
      prev &&
      prev[index] &&
      prev[index].productKey === productKey &&
      prev[index].optionId
    ) {
      return prev[index].optionId;
    }
    if (index === 0 && productKey === primaryKey) return primaryOption;
    if (prev && prev[0] && prev[0].productKey === productKey) {
      return prev[0].optionId || "";
    }
    return findOption(productKey, "").id;
  }

  function renderPeople() {
    var countSel = $("book-people-count");
    var host = $("book-people");
    if (!countSel || !host) return;
    var count = parseInt(countSel.value, 10) || 1;
    if (count < 1) count = 1;
    if (count > MAX_PEOPLE) count = MAX_PEOPLE;

    var prev = {};
    host.querySelectorAll(".cdc-book__person").forEach(function (fs, i) {
      prev[i] = snapshotPerson(fs);
    });

    var isGroup = count >= 2;
    var html = "";
    for (var i = 0; i < count; i++) {
      var pk = defaultProductForIndex(i, prev);
      var oid = defaultOptionForIndex(i, pk, prev);
      html += personTemplate(i, pk, oid, isGroup);
    }
    host.innerHTML = html;

    host.querySelectorAll(".cdc-book__person").forEach(function (fs, i) {
      applyPersonData(fs, prev[i]);
      bindPersonControls(fs);
    });

    var groupNote = $("book-group-note");
    if (groupNote) {
      groupNote.hidden = !isGroup;
      var titleEl = $("book-group-note-title");
      var bodyEl = $("book-group-note-body");
      var example1El = $("book-group-note-example");
      var example2El = $("book-group-note-example-2");
      if (titleEl) titleEl.textContent = t.mixTitle;
      if (bodyEl) bodyEl.textContent = t.mixBody;
      if (example1El) example1El.textContent = t.mixExample1;
      if (example2El) example2El.textContent = t.mixExample2;
    }
    var mixHint = $("book-people-mix-hint");
    if (mixHint) {
      mixHint.textContent = t.peopleMixHint;
      mixHint.hidden = isGroup;
    }
    syncPeopleUi();
    updateHeadingAndSummary();
  }

  function syncAddonPackage(fs, toggleSel, wrapSel, selectName) {
    var toggle = fs.querySelector(toggleSel);
    var wrap = fs.querySelector(wrapSel);
    var sel = fs.querySelector('[name="' + selectName + '"]');
    if (!toggle || !wrap) return;
    var on = !!toggle.checked;
    wrap.hidden = !on;
    if (sel) sel.required = on;
    if (!on && sel) sel.value = "";
  }

  function syncInsurancePackage(fs) {
    syncAddonPackage(
      fs,
      "[data-insurance-toggle]",
      "[data-insurance-package]",
      "insurancePackage"
    );
  }

  function syncGoproPackage(fs) {
    syncAddonPackage(
      fs,
      "[data-gopro-toggle]",
      "[data-gopro-package]",
      "goproPackage"
    );
  }

  function bindInsuranceToggle(fs) {
    var toggle = fs.querySelector("[data-insurance-toggle]");
    if (!toggle || toggle._cdcBound) return;
    toggle._cdcBound = true;
    toggle.addEventListener("change", function () {
      syncInsurancePackage(fs);
    });
  }

  function bindGoproToggle(fs) {
    var toggle = fs.querySelector("[data-gopro-toggle]");
    if (!toggle || toggle._cdcBound) return;
    toggle._cdcBound = true;
    toggle.addEventListener("change", function () {
      syncGoproPackage(fs);
    });
  }

  function syncPeopleUi() {
    var people = document.querySelectorAll("#book-people .cdc-book__person");
    var anyDiver = false;
    var isGroup = people.length >= 2;
    people.forEach(function (fs) {
      if (!isSnorkelKey(fieldVal(fs, "productKey"))) anyDiver = true;
    });
    var section = $("book-people-heading");
    if (section) section.textContent = t.diversSection;
    var intro = $("book-people-intro");
    if (intro) {
      intro.innerHTML = isGroup ? t.diversIntroGroup : t.diversIntro;
      intro.classList.toggle("cdc-book__intro--group", isGroup);
    }
    var medical = $("book-medical-note");
    if (medical) {
      medical.hidden = people.length > 0 && !anyDiver;
      medical.innerHTML = t.medicalNote;
    }
    var countLabel = document.querySelector('label[for="book-people-count"]');
    if (countLabel) countLabel.textContent = t.numPeople;
  }

  function peopleSummaries() {
    var parts = [];
    document
      .querySelectorAll("#book-people .cdc-book__person")
      .forEach(function (fs) {
        var key = fieldVal(fs, "productKey") || "other";
        var opt = findOption(key, fieldVal(fs, "optionId"));
        var chunk = getProduct(key).shortLabel;
        if (opt.label) chunk += " · " + opt.label;
        if (key === "fun-dives") {
          if (fieldVal(fs, "extraDive") === "Yes") chunk += t.summaryExtra;
          if (fieldVal(fs, "nitrox") === "Yes") chunk += " · +Nitrox";
          var side = fieldVal(fs, "sidemount");
          if (side === "Air") chunk += " · +SM air";
          if (side === "EAN") chunk += " · +SM EAN";
        }
        parts.push(chunk);
      });
    return parts;
  }

  function syncBreadcrumb() {
    var nav = $("breadcrumb");
    if (!nav) return;
    var origin = getProduct(primaryKey);
    var sep = " › ";
    var html = '<a href="/' + LANG + '/">' + t.crumbHome + "</a>";
    if (origin.type === "daytrip") {
      html +=
        sep + '<a href="/' + LANG + '/day-trips/">' + t.crumbDayTrips + "</a>";
    } else if (origin.type && origin.type !== "other") {
      html +=
        sep + '<a href="/' + LANG + '/courses/">' + t.crumbCourses + "</a>";
    }
    if (origin.url && origin.type !== "other") {
      html +=
        sep + '<a href="' + origin.url + '">' + origin.shortLabel + "</a>";
    }
    html += sep + t.crumbBook;
    nav.innerHTML = html;
  }

  function updateHeadingAndSummary() {
    var firstKey = primaryKey;
    var firstFs = document.querySelector("#book-people .cdc-book__person");
    if (firstFs) firstKey = fieldVal(firstFs, "productKey") || primaryKey;
    var info = getProduct(firstKey);
    var productTitle = $("book-product-title");
    if (productTitle) productTitle.textContent = info.h1;
    document.title = t.pageTitle + t.titleSuffix;

    syncBreadcrumb();
    syncPeopleUi();

    var summaries = peopleSummaries();
    var summary = $("book-summary");
    if (summary) {
      if (!summaries.length) {
        var opt = findOption(primaryKey, primaryOption);
        summary.textContent = [
          t.startedFrom + ": " + getProduct(primaryKey).shortLabel,
        ]
          .concat(opt.label ? [opt.label] : [])
          .concat(opt.price ? [opt.price] : [])
          .join(" · ");
      } else if (summaries.length === 1) {
        summary.textContent = summaries[0];
      } else {
        var keys = {};
        document
          .querySelectorAll("#book-people .cdc-book__person")
          .forEach(function (fs) {
            keys[fieldVal(fs, "productKey") || "other"] = true;
          });
        var mixed = Object.keys(keys).length > 1;
        summary.textContent =
          (mixed ? t.mixedBooking + ": " : "") + summaries.join(" · ");
      }
    }
    var link = $("book-product-link");
    if (link) {
      link.href = info.url;
      link.textContent = t.viewProduct;
      link.hidden = !info.url;
    }
  }

  function formatSidemount(val) {
    if (val === "Air") return t.yes + " – " + t.sidemountAir;
    if (val === "EAN") return t.yes + " – " + t.sidemountEan;
    return t.sidemountNo;
  }

  function collectPeople() {
    var people = [];
    document
      .querySelectorAll("#book-people .cdc-book__person")
      .forEach(function (fs) {
        var productKey = fieldVal(fs, "productKey") || "other";
        if (!PRODUCTS[productKey]) productKey = "other";
        var product = getProduct(productKey);
        var opt = findOption(productKey, fieldVal(fs, "optionId"));
        var snorkel = isSnorkelKey(productKey);
        var row = {
          productKey: productKey,
          productLabel: product.shortLabel,
          productUrl: product.url,
          h1: product.h1,
          optionId: opt.id,
          optionLabel: opt.label,
          optionPrice: opt.price || "",
          name: fieldVal(fs, "name"),
          dob: fieldVal(fs, "dob"),
          email: fieldVal(fs, "email"),
          snorkel: snorkel,
          vegetarian: (function () {
            var v = fieldVal(fs, "vegetarian");
            if (v === "Yes") return t.yes;
            if (v === "No") return t.no;
            return v;
          })(),
          wetsuitShirt: fieldVal(fs, "wetsuitShirt"),
          finShoe: fieldVal(fs, "finShoe"),
        };
        if (!snorkel) {
          row.cert = fieldVal(fs, "cert");
          row.certPhoto = fieldVal(fs, "certPhoto");
          row.dives = fieldVal(fs, "dives");
          row.lastDive = fieldVal(fs, "lastDive");
          row.allergies = fieldVal(fs, "allergies");
          row.insurance = fieldVal(fs, "insurance") === "Yes" ? "Yes" : "No";
          row.insurancePackage = fieldVal(fs, "insurancePackage");
          row.gopro = fieldVal(fs, "gopro") === "Yes" ? "Yes" : "No";
          row.goproPackage = fieldVal(fs, "goproPackage");
          row.bcd = fieldVal(fs, "bcd");
          row.mask = fieldVal(fs, "mask") === "Yes" ? t.needRental : t.no;
          row.regulator =
            fieldVal(fs, "regulator") === "Yes" ? t.needRental : t.no;
          row.ownEquipment =
            fieldVal(fs, "ownEquipment") === "Yes" ? t.ownEquipYes : t.no;
        }
        if (productKey === "fun-dives") {
          row.funAddons = {
            extraDive: fieldVal(fs, "extraDive") || "No",
            nitrox: fieldVal(fs, "nitrox") || "No",
            sidemount: fieldVal(fs, "sidemount") || "No",
          };
        }
        people.push(row);
      });
    return people;
  }

  function collectPayload() {
    var people = collectPeople();
    var first = people[0] || {
      productKey: primaryKey,
      productLabel: getProduct(primaryKey).shortLabel,
      productUrl: getProduct(primaryKey).url,
      h1: getProduct(primaryKey).h1,
      optionLabel: findOption(primaryKey, primaryOption).label,
    };
    return {
      draft: DRAFT_MODE,
      lang: LANG,
      primaryKey: primaryKey,
      productKey: first.productKey,
      h1: first.h1,
      productLabel: first.productLabel,
      productUrl: first.productUrl,
      optionLabel: first.optionLabel,
      startDate: ($("book-date") && $("book-date").value) || "",
      peopleCount: people.length,
      people: people,
      phone: ($("book-phone") && $("book-phone").value.trim()) || "",
      hotel: ($("book-hotel") && $("book-hotel").value.trim()) || "",
      message: ($("book-message") && $("book-message").value.trim()) || "",
      website: ($("book-website") && $("book-website").value.trim()) || "",
    };
  }

  function buildEmail(payload, channel) {
    var mixed = false;
    var keys = {};
    payload.people.forEach(function (p) {
      keys[p.productKey] = true;
    });
    if (Object.keys(keys).length > 1) mixed = true;

    var channelName = CHANNEL_LABEL[channel] || "";
    var subject =
      t.subjectPrefix +
      (mixed
        ? t.mixedBooking
        : payload.productLabel +
          (payload.optionLabel ? " (" + payload.optionLabel + ")" : "")) +
      (payload.peopleCount > 1 ? " × " + payload.peopleCount : "") +
      (channelName ? " [" + channelName + "]" : "");

    var lines = [t.hello, ""];
    if (channelName) {
      lines.push("Booking request via: " + channelName);
      lines.push("");
    }
    lines.push(
      t.wantBook,
      payload.startDate ? "• " + t.startDate + ": " + payload.startDate : "",
      "• " + t.numPeople + ": " + payload.peopleCount,
      ""
    );

    payload.people.forEach(function (p, i) {
      lines.push("—— " + t.person + " " + (i + 1) + " ——");
      lines.push("• " + t.productLbl + ": " + p.productLabel);
      lines.push("• " + t.package + ": " + p.optionLabel);
      // Package price only. Optional third dives, and any Nitrox tank for
      // those dives, stay out of the advance amount.
      if (p.optionPrice) lines.push("• " + t.price + ": " + p.optionPrice);
      lines.push("• " + t.name + ": " + p.name);
      lines.push("• " + t.dob + ": " + p.dob);
      lines.push(
        "• " +
          (p.snorkel ? t.emailGuest : t.email).replace(/ \(.*\)$/, "") +
          ": " +
          p.email
      );
      lines.push("• " + t.veg + ": " + (p.vegetarian || "—"));
      if (!p.snorkel) {
        lines.push("• " + t.cert + ": " + p.cert);
        lines.push("• " + t.certPhoto + ": " + p.certPhoto);
        lines.push("• " + t.dives + ": " + p.dives);
        lines.push("• " + t.lastDive + ": " + p.lastDive);
        lines.push("• " + t.allergies + ": " + p.allergies);
        lines.push(t.equipment + ":");
        lines.push("• " + t.bcdSize + ": " + (p.bcd || "—"));
        lines.push("• " + t.regLbl + ": " + p.regulator);
      }
      lines.push("• " + t.sizeWetsuitShirt + ": " + (p.wetsuitShirt || "—"));
      if (!p.snorkel) {
        lines.push("• " + t.maskLbl + ": " + p.mask);
      }
      lines.push("• " + t.sizeFinShoe + ": " + (p.finShoe || "—"));
      if (!p.snorkel) {
        lines.push("• " + t.ownDisc + ": " + p.ownEquipment);
        lines.push(
          "• " +
            t.danIns +
            ": " +
            (p.insurance === "Yes"
              ? t.yes + " – " + (p.insurancePackage || t.pkgNotSel)
              : t.no)
        );
        if (p.productKey !== "try-dive") {
          lines.push(
            "• " +
              t.goproRent +
              ": " +
              (p.gopro === "Yes"
                ? t.yes + " – " + (p.goproPackage || t.durNotSel)
                : t.no)
          );
        }
      }
      if (p.funAddons) {
        var a = p.funAddons;
        var multiDay =
          p.optionId === "4-dives" ||
          p.optionId === "6-dives" ||
          p.optionId === "8-dives" ||
          p.optionId === "10-dives";
        lines.push(t.funAddons + ":");
        lines.push(
          "• " +
            t.extraDiveRequested +
            ": " +
            (a.extraDive === "Yes" ? t.extraDiveYes : t.extraDiveNo) +
            " (" +
            t.extraDiveEmailNote +
            ")."
        );
        if (a.extraDive === "Yes") {
          lines.push("• " + t.advanceExcludes);
          if (multiDay) lines.push("• " + t.extraDiveMultiDay);
        }
        var nitroxLine =
          "• " + t.nitrox + ": " + (a.nitrox === "Yes" ? t.yes : t.no);
        if (a.extraDive === "Yes" && a.nitrox === "Yes") {
          nitroxLine += " " + t.nitroxThirdNote;
        }
        lines.push(nitroxLine);
        lines.push("• " + t.sidemount + ": " + formatSidemount(a.sidemount));
      }
      lines.push("");
    });

    lines.push(t.sharedContact + ":");
    lines.push("• " + t.phone + ": " + payload.phone);
    lines.push("• " + t.hotel + ": " + payload.hotel);
    lines.push(t.emailsNote);
    lines.push("");
    if (payload.message) {
      lines.push(t.message + ":");
      lines.push(payload.message);
      lines.push("");
    }
    lines.push(t.thanks);

    return {
      subject: subject,
      body: lines
        .filter(function (l) {
          return l !== undefined && l !== null;
        })
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim(),
    };
  }

  function mailtoHref(subject, body) {
    return (
      "mailto:" +
      TO_EMAIL +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function whatsappHref(subject, body) {
    var text = "*" + subject + "*\n\n" + body;
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function lineHref(subject, body) {
    var text = subject + "\n\n" + body;
    if (LINE_ID) {
      return (
        "https://line.me/R/oaMessage/" +
        encodeURIComponent(LINE_ID) +
        "/?" +
        encodeURIComponent(text)
      );
    }
    // No OA basic ID yet — share sheet with prefilled booking text
    return "https://line.me/R/share?text=" + encodeURIComponent(text);
  }

  function buildOutboundLinks(payload) {
    var mailEmail = buildEmail(payload, "email");
    var mailWa = buildEmail(payload, "whatsapp");
    var mailLine = buildEmail(payload, "line");
    var mailto = mailtoHref(mailEmail.subject, mailEmail.body);
    var wa = whatsappHref(mailWa.subject, mailWa.body);
    var line = lineHref(mailLine.subject, mailLine.body);
    var mailLink = $("book-mailto");
    var waLink = $("book-whatsapp");
    var lineLink = $("book-line");
    if (mailLink) mailLink.href = mailto;
    if (waLink) waLink.href = wa;
    if (lineLink) {
      if (line) {
        lineLink.href = line;
        lineLink.hidden = false;
      } else {
        lineLink.hidden = true;
      }
    }
    return { mailto: mailto, wa: wa, line: line };
  }

  function prepareOutbound(channel) {
    var payload = collectPayload();
    var err = validate(payload);
    if (err) return { ok: false, err: err };
    var links = buildOutboundLinks(payload);
    var mail = buildEmail(payload, channel || null);
    return { ok: true, mail: mail, links: links, payload: payload };
  }

  function showStatus(kind, html) {
    var box = $("book-status");
    if (!box) return;
    box.hidden = false;
    box.className = "cdc-book__status cdc-book__status--" + kind;
    box.innerHTML = html;
  }

  function validate(payload) {
    if (payload.website) return t.errSpam;
    if (!payload.startDate) return t.errDate;
    if (!payload.phone) return t.errPhone;
    var emails = {};
    for (var i = 0; i < payload.people.length; i++) {
      var p = payload.people[i];
      var n = i + 1;
      if (!p.productKey || !isCustomerBookable(p.productKey))
        return t.errProduct + n + ".";
      if (!p.optionId && !p.optionLabel) return t.errOption + n + ".";
      if (!p.name || p.name.length < 2) return t.errName + n + ".";
      if (!p.dob) return t.errDob + n + ".";
      if (!p.email || p.email.indexOf("@") < 1) return t.errEmail + n + ".";
      if (!p.snorkel) {
        if (!p.cert) return t.errCert + n + ".";
        if (p.insurance === "Yes" && !p.insurancePackage) {
          return t.errIns + n + t.errInsOr;
        }
        if (p.gopro === "Yes" && !p.goproPackage) {
          return t.errGopro + n + t.errGoproOr;
        }
      }
      var key = p.email.toLowerCase();
      if (emails[key]) {
        return (
          t.errDupEmailA + emails[key] + t.errDupEmailB + n + t.errDupEmailC
        );
      }
      emails[key] = n;
    }
    return "";
  }

  function clearStatus() {
    var box = $("book-status");
    if (!box) return;
    box.hidden = true;
    box.innerHTML = "";
  }

  function onFormSubmit(e) {
    e.preventDefault();
  }

  function onWhatsAppClick(e) {
    var result = prepareOutbound("whatsapp");
    if (!result.ok) {
      e.preventDefault();
      showStatus("error", result.err);
      return;
    }
    clearStatus();
    e.currentTarget.href = result.links.wa;
  }

  function onMailtoClick(e) {
    var result = prepareOutbound("email");
    if (!result.ok) {
      e.preventDefault();
      showStatus("error", result.err);
      return;
    }
    clearStatus();
    e.currentTarget.href = result.links.mailto;
  }

  function onLineClick(e) {
    var result = prepareOutbound("line");
    if (!result.ok || !result.links.line) {
      e.preventDefault();
      if (!result.ok) showStatus("error", result.err);
      return;
    }
    clearStatus();
    e.currentTarget.href = result.links.line;
  }

  function init() {
    var form = $("cdc-book-form");
    if (!form) return;

    primaryKey = qs("product") || "open-water-diver";
    if (!isCustomerBookable(primaryKey)) primaryKey = "open-water-diver";
    primaryOption = qs("option") || "";
    if (primaryOption && !findOption(primaryKey, primaryOption).id) {
      primaryOption = findOption(primaryKey, "").id;
    } else if (!primaryOption) {
      primaryOption = findOption(primaryKey, "").id;
    }

    var peopleQ = parseInt(qs("people"), 10);
    if ($("book-people-count")) {
      if (peopleQ >= 1 && peopleQ <= MAX_PEOPLE) {
        $("book-people-count").value = String(peopleQ);
      }
      if (!$("book-people-count")._cdcBoundCount) {
        $("book-people-count")._cdcBoundCount = true;
        $("book-people-count").addEventListener("change", renderPeople);
      }
    }

    if (!form._cdcBoundSubmit) {
      form._cdcBoundSubmit = true;
      form.addEventListener("submit", onFormSubmit);
    }

    var mailLink = $("book-mailto");
    var waLink = $("book-whatsapp");
    var lineLink = $("book-line");
    if (mailLink && !mailLink._cdcBoundClick) {
      mailLink._cdcBoundClick = true;
      mailLink.addEventListener("click", onMailtoClick);
    }
    if (waLink && !waLink._cdcBoundClick) {
      waLink._cdcBoundClick = true;
      waLink.addEventListener("click", onWhatsAppClick);
    }
    if (lineLink) {
      lineLink.hidden = false;
      var lineLabel = lineLink.querySelector(".btn-cta__label");
      if (lineLabel && t.btnLine) lineLabel.textContent = t.btnLine;
      if (t.lineHint) lineLink.title = t.lineHint;
      if (!lineLink._cdcBoundClick) {
        lineLink._cdcBoundClick = true;
        lineLink.addEventListener("click", onLineClick);
      }
    }

    renderPeople();
  }

  function boot() {
    try {
      init();
    } catch (err) {
      if (typeof console !== "undefined" && console.error) {
        console.error("booking-form init failed", err);
      }
    }
  }

  function bootIfEmpty() {
    var host = $("book-people");
    if (!host) return;
    if (!host.querySelector(".cdc-book__person")) boot();
  }

  // Deferred scripts often run at readyState "interactive" (not "loading").
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  // Fallback if the first pass ran too early or threw.
  document.addEventListener("DOMContentLoaded", bootIfEmpty);
  if (typeof window !== "undefined") {
    window.addEventListener("load", bootIfEmpty);
  }
})();
