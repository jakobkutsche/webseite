// =========================================================================
// ECHT LOKAL WERBUNG – SEITENKONFIGURATION (TEXTE & BILDER)
// =========================================================================
// Du kannst alle Texte, Bilder und Einstellungen auf dieser Seite hier anpassen,
// OHNE den HTML-Code oder CSS-Code anfassen zu müssen!
//
// SPEICHERN: Speichere diese Datei einfach ab und lade die Webseite in deinem
// Browser neu, um deine Änderungen sofort zu sehen.
// =========================================================================

const CONFIG = {
  // ==========================================
  // 1. KONTAKTFORMULAR EINSTELLUNGEN
  // ==========================================
  // Da die Seite statisch ist (z.B. auf GitHub gehostet), nutzen wir standardmäßig
  // Web3Forms (100% kostenlos und ideal für einfache statische HTML-Seiten).
  //
  // ANLEITUNG FÜR DAS E-MAIL-FORMULAR:
  // 1. Gehe auf die Website: https://web3forms.com/
  // 2. Gib deine E-Mail-Adresse ein und klicke auf "Create Access Key".
  // 3. Du erhältst sofort einen Key per E-Mail (z. B. "521f789d-43bc-4521-bd21-12345678abcd").
  // 4. Kopiere diesen Key und füge ihn unten zwischen die Anführungszeichen ein.
  //
  // HINWEIS: Solange hier "YOUR_ACCESS_KEY_HERE" steht, nutzt das Formular automatisch
  // einen "mailto:" Link (öffnet dein E-Mail-Programm beim Absenden).
  web3formsAccessKey: "YOUR_ACCESS_KEY_HERE",

  // ==========================================
  // 2. SEITEN-METADATEN (Für Google & Browser-Tab)
  // ==========================================
  pageTitle: "Echt Lokal Werbung – Kaarst",
  metaDescription: "Lokale Werbeflächen in Kaarster Restaurants, Cafés und Friseuren. Echt lokal. Echt wirksam. Jetzt exklusive Werbeflächen sichern.",

  // ==========================================
  // 3. LOGO & BILDER-PFADE (ANLEITUNG IN ANLEITUNG.MD)
  // ==========================================
  // Du kannst deine Bilder einfach in denselben Ordner wie die HTML-Datei legen.
  // Trage dann hier einfach den Dateinamen (z.B. "mein-logo.png") ein.
  // Wenn das Feld leer gelassen wird (""), wird ein moderner Platzhalter angezeigt.
  logoUrl: "",                // Quadratisches Logo (Empfehlung: 150x150 Pixel oder SVG)
  heroImageUrl: "",           // Hauptbild im oberen Bereich (Empfehlung: Querformat, z.B. 1200x800px)
  werbetreibendeImageUrl: "", // Bild für Werbetreibende (Empfehlung: Hochkant, z.B. 800x1000px)
  restaurantsImageUrl: "",    // Bild für Restaurants/Betriebe (Empfehlung: Hochkant, z.B. 800x1000px)

  // ==========================================
  // 4. INHALTE (TEXTE) DER SEITE
  // ==========================================
  
  // --- HERO BEREICH (Ganz oben auf der Seite) ---
  heroBadge: "Lokal. Physisch. Wirksam.",
  heroHeadline: "Werbung, die <em>wirklich</em> gesehen wird.",
  heroSub: "Mitten in Kaarst. Auf Toiletten, an Tischen, vor Spiegeln – dort, wo Menschen eine Pause machen und ungeteilte Aufmerksamkeit schenken.",
  heroSlogan: "Echt lokal. Echt wirksam.",
  heroCtaPrimary: "Interesse bekunden",
  heroCtaSecondary: "Mehr erfahren",

  // --- STATISTIKEN / ZAHLEN (Trust-Bar direkt unter dem Hero-Bereich) ---
  trust1Zahl: "3",
  trust1Label: "Exklusive Startpartner gesucht",
  trust2Zahl: "100 %",
  trust2Label: "Passives Einkommen für Betriebe",
  trust3Zahl: "1 Stadt",
  trust3Label: "Fokus: Kaarst & Umgebung",
  trust4Zahl: "0 €",
  trust4Label: "Für lokale Vereine & Gemeinnütziges",

  // --- ABSCHNITT: WIE ES FUNKTIONIERT (Das Konzept) ---
  section1Label: "Das Konzept",
  section1Title: "Aufmerksamkeit dort, wo keine Ablenkung stört.",
  section1Intro: "In einer Welt voller Social-Media und Smartphone-Ablenkung nutzen wir die Momente der echten Langeweile – zum Beispiel die Toilettenpause (DIN A4/A3 Plakate für ungeteilte Aufmerksamkeit) oder das Handy-freie Warten am Tisch (kleine Acryl-Aufsteller im Format A5/A6).",
  
  step1Title: "Fläche buchen",
  step1Text: "Sie wählen Ihre idealen Werbeflächen in Restaurants, Cafés, Friseursalons oder anderen Betrieben direkt in Kaarst – passend für Ihr Budget.",
  
  step2Title: "Druck & Installation inklusive",
  step2Text: "Wir drucken Ihr Motiv und installieren es vor Ort. Auf Wunsch übernehmen wir auch das Design Ihrer Werbeplakate oder Tischaufsteller.",
  
  step3Title: "Echte Aufmerksamkeit",
  step3Text: "Gäste betrachten Ihre Werbung in ruhigen Momenten ohne Ablenkung. Ihre Werbebotschaft wird intensiv wahrgenommen und bleibt im Gedächtnis.",

  // --- ABSCHNITT: FÜR WERBETREIBENDE ---
  section2Label: "Für Werbetreibende",
  section2Title: "Ihr Unternehmen. Direkt bei den Kaarsterinnen und Kaarstern.",
  werbetreibendeFeatures: [
    "Lokale Zielgruppe in Kaarst – keine Streuverluste durch Online-Algorithmen",
    "Günstig und kalkulierbar: ab 10 € bis 20 € pro Monat und Fläche",
    "Attraktive Rabatte bei Buchung mehrerer Flächen, Quartals- oder Jahresabos",
    "Keine Überraschungen: Bezahlung der Werbeflächen bequem im Voraus",
    "Einmalige Gebühr für Druck & Installation von nur 10 € (ab 6 Monaten Miete komplett inklusive)",
    "Optionaler Design-Service für Ihre Kampagnen auf Anfrage (nur Einzelunternehmen)",
    "Soziales Engagement: Unvermietete Flächen stellen wir Kaarster Vereinen kostenlos zur Verfügung"
  ],
  werbetreibendeCta: "Jetzt unverbindlich Interesse bekunden",

  // --- ABSCHNITT: FÜR RESTAURANTS / BETRIEBE ---
  section3Label: "Für Restaurants & Betriebe",
  section3Title: "Völlig passives Einkommen – ohne Aufwand.",
  restaurantsFeatures: [
    "Sie stellen lediglich Ihre Wandflächen auf den Toiletten oder Tischflächen zur Verfügung",
    "Faires Modell: Wir mieten Ihre freien Flächen umsatzbezogen an",
    "Wir übernehmen den kompletten Druck, die Installation und die regelmäßige Pflege",
    "Ihr Angebot bleibt 100 % passiv – wir erledigen die gesamte Arbeit im Hintergrund",
    "Vereine unterstützen: Freie Flächen werden an Kaarster Vereine & gemeinnützige Zwecke vergeben",
    "Wir suchen aktuell genau 3 exklusive Startpartner in Kaarst – jetzt dabei sein!"
  ],
  restaurantsCta: "Als Startpartner bewerben",

  // --- ABSCHNITT: FÜR VEREINE & GEMEINNÜTZIGE ---
  section4Label: "Für Vereine & Gemeinnützige",
  section4Title: "Kaarst informiert Kaarst – komplett kostenlos.",
  section4Intro: "Wir glauben an die Kaarster Gemeinschaft. Unvermietete Werbeflächen stellen wir lokalen Vereinen, Initiativen und gemeinnützigen Organisationen kostenlos zur Verfügung, damit diese gratis über ihre Arbeit und Events informieren können.",
  vereineCta: "Verein anmelden",

  // --- ABSCHNITT: PREISE ---
  section5Label: "Transparente Preise",
  section5Title: "Einfach. Fair. Lokal.",
  
  price1Title: "Eine Werbefläche",
  price1Value: "10 – 20 €",
  price1Unit: "pro Monat",
  price1Desc: "Je nach Restaurant und Lage. DIN A4/A3-Plakate auf Toiletten oder kleine Acryl-Aufsteller (A5/A6) direkt auf den Tischen.",

  price2Badge: "Sparen",
  price2Title: "Laufzeit & Pakete",
  price2Value: "Rabatt",
  price2Unit: "bei Quartals- oder Jahresabo",
  price2Desc: "Günstigere Konditionen bei Buchung mehrerer Werbeflächen oder bei längerer Laufzeit. Kontaktieren Sie uns für ein Angebot.",

  price3Title: "Einrichtung",
  price3Value: "10 €",
  price3Unit: "einmalig",
  price3Desc: "Pauschale für den Druck und die Installation Ihrer Plakate vor Ort. Ab einer Laufzeit von 6 Monaten komplett gratis.",

  price4Title: "Design-Service",
  price4Value: "Auf Anfrage",
  price4Unit: "nur für Einzelunternehmen",
  price4Desc: "Sie haben kein fertiges Werbeplakat? Auf Wunsch designen wir Ihre lokale Werbekampagne individuell und professionell.",

  pricingNote: "✔ Alle Zahlungen im Voraus &nbsp;|&nbsp; ✔ Keine versteckten Gebühren &nbsp;|&nbsp; ✔ Unterstützung lokaler Vereine",

  // --- ABSCHNITT: FORMULAR TEXTE ---
  section6Label: "Interesse bekunden",
  section6Title: "Wir sind in der Startphase – seien Sie von Anfang an dabei.",
  section6Intro: "Wir betreiben aktuell aktive Marktforschung in Kaarst. Machen Sie mit: Bekunden Sie unverbindlich Interesse, damit wir Sie kontaktieren können, sobald Werbeflächen verfügbar sind oder wenn Sie Flächen anbieten möchten.",
  formSubmitBtn: "Unverbindlich Interesse bekunden",
  formSuccessMessage: "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns in Kürze bei Ihnen.",
  formErrorMessage: "Es gab einen Fehler beim Senden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt per E-Mail.",

  // ==========================================
  // 5. RECHTLICHES (IMPRESSUM & DATENSCHUTZ)
  // ==========================================
  // WICHTIG: Ersetze die Platzhalter in eckigen Klammern [ ] mit deinen echten Daten!
  
  // Impressum
  impressumTitle: "Impressum",
  impressumFirmenname: "[Firmenname noch nicht entschieden]",
  impressumAdresse: "[Straße, Hausnummer]",
  impressumOrt: "41564 Kaarst",
  impressumVertreter: "[Dein Vorname Nachname]",
  impressumEmail: "info@deinedomain.de",      // Deine Kontakt-E-Mail
  impressumTel: "[Deine Telefonnummer]",      // Deine Telefonnummer (z. B. "+49 176 ...")
  impressumUst: "Gemäß § 19 UStG wird keine Umsatzsteuer erhoben (Kleinunternehmerregelung).",
  impressumVerantwortlich: "[Dein Vorname Nachname], [Straße, Hausnummer], 41564 Kaarst",

  // Datenschutzerklärung
  datenschutzTitle: "Datenschutzerklärung",
  dsVerantwortlicher: "[Firmenname noch nicht entschieden], [Straße, Hausnummer], 41564 Kaarst, E-Mail: info@deinedomain.de",
  dsKontaktEmail: "info@deinedomain.de",      // Dieselbe E-Mail wie oben
  dsDatum: "Juni 2026",                       // Datum der Veröffentlichung der Website

  // Footer / Fußzeile
  footerSlogan: "Echt lokal. Echt wirksam.",
  footerCopyCompanyName: "Echt Lokal Werbung" // Name, der im Urheberrechtshinweis steht
};
