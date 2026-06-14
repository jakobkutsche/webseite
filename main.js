// =========================================================================
// ECHT LOKAL WERBUNG – DYNAMISCHER LOADER & INTERAKTIONEN (MAIN.JS)
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. TEXTE AUS DER CONFIG.JS IN DIE HTML-ELEMENTE INJIZIEREN
  loadTextsFromConfig();

  // 2. COOKIE-BANNER STATUS PRÜFEN
  initCookieBanner();
});

// =========================================================================
// DYNAMISCHES LADEN DER TEXTE & BILDER
// =========================================================================
function loadTextsFromConfig() {
  if (typeof CONFIG === "undefined") {
    console.error("Fehler: config.js wurde nicht vor main.js geladen!");
    return;
  }

  // A. Seitentitel und Meta-Beschreibung
  if (CONFIG.pageTitle) {
    document.title = CONFIG.pageTitle;
  }
  const metaDescEl = document.getElementById("meta-description");
  if (metaDescEl && CONFIG.metaDescription) {
    metaDescEl.setAttribute("content", CONFIG.metaDescription);
  }

  // B. Logo laden (Entweder Bild oder Platzhalter anzeigen)
  const logoLink = document.querySelector(".nav-logo");
  if (logoLink) {
    if (CONFIG.logoUrl && CONFIG.logoUrl.trim() !== "") {
      logoLink.innerHTML = `<img src="${CONFIG.logoUrl}" alt="${CONFIG.footerCopyCompanyName || 'Logo'}" class="logo-img" />`;
    } else {
      logoLink.innerHTML = `<div class="logo-placeholder"><span>LOGO</span></div>`;
    }
  }

  // C. Bilder für die Platzhalter setzen
  const setImageSource = (elementId, imageUrl) => {
    const img = document.getElementById(elementId);
    if (img) {
      if (imageUrl && imageUrl.trim() !== "") {
        img.src = imageUrl;
        // Entferne CSS-Klassen für Platzhalter, wenn ein Bild geladen wird
        img.parentElement.classList.remove('img-placeholder', 'img-placeholder-block');
      } else {
        img.removeAttribute('src'); // Löst den CSS-Fehler/Fallback aus
      }
    }
  };

  setImageSource("hero-img", CONFIG.heroImageUrl);
  setImageSource("werbetreibende-img", CONFIG.werbetreibendeImageUrl);
  setImageSource("restaurants-img", CONFIG.restaurantsImageUrl);

  // D. Einfache Text-Mappings (ID im HTML -> Wert in config.js)
  const mappings = {
    // Hero
    "hero-badge": CONFIG.heroBadge,
    "hero-headline": CONFIG.heroHeadline,
    "hero-sub": CONFIG.heroSub,
    "hero-slogan": CONFIG.heroSlogan,
    "hero-cta-primary": CONFIG.heroCtaPrimary,
    "hero-cta-secondary": CONFIG.heroCtaSecondary,
    
    // Trust Bar
    "trust-1-zahl": CONFIG.trust1Zahl,
    "trust-1-label": CONFIG.trust1Label,
    "trust-2-zahl": CONFIG.trust2Zahl,
    "trust-2-label": CONFIG.trust2Label,
    "trust-3-zahl": CONFIG.trust3Zahl,
    "trust-3-label": CONFIG.trust3Label,
    "trust-4-zahl": CONFIG.trust4Zahl,
    "trust-4-label": CONFIG.trust4Label,

    // Wie es funktioniert
    "section1-label": CONFIG.section1Label,
    "section1-title": CONFIG.section1Title,
    "section1-intro": CONFIG.section1Intro,
    "step1-title": CONFIG.step1Title,
    "step1-text": CONFIG.step1Text,
    "step2-title": CONFIG.step2Title,
    "step2-text": CONFIG.step2Text,
    "step3-title": CONFIG.step3Title,
    "step3-text": CONFIG.step3Text,

    // Werbetreibende (Überschrift & Button)
    "section2-label": CONFIG.section2Label,
    "section2-title": CONFIG.section2Title,
    "werbetreibende-cta": CONFIG.werbetreibendeCta,

    // Restaurants (Überschrift & Button)
    "section3-label": CONFIG.section3Label,
    "section3-title": CONFIG.section3Title,
    "restaurants-cta": CONFIG.restaurantsCta,

    // Vereine
    "section4-label": CONFIG.section4Label,
    "section4-title": CONFIG.section4Title,
    "section4-intro": CONFIG.section4Intro,
    "vereine-cta": CONFIG.vereineCta,

    // Preise
    "section5-label": CONFIG.section5Label,
    "section5-title": CONFIG.section5Title,
    "price1-title": CONFIG.price1Title,
    "price1-value": CONFIG.price1Value,
    "price1-unit": CONFIG.price1Unit,
    "price1-desc": CONFIG.price1Desc,
    "price2-badge": CONFIG.price2Badge,
    "price2-title": CONFIG.price2Title,
    "price2-value": CONFIG.price2Value,
    "price2-unit": CONFIG.price2Unit,
    "price2-desc": CONFIG.price2Desc,
    "price3-title": CONFIG.price3Title,
    "price3-value": CONFIG.price3Value,
    "price3-unit": CONFIG.price3Unit,
    "price3-desc": CONFIG.price3Desc,
    "price4-title": CONFIG.price4Title,
    "price4-value": CONFIG.price4Value,
    "price4-unit": CONFIG.price4Unit,
    "price4-desc": CONFIG.price4Desc,
    "pricing-note": CONFIG.pricingNote,

    // Formular
    "section6-label": CONFIG.section6Label,
    "section6-title": CONFIG.section6Title,
    "section6-intro": CONFIG.section6Intro,
    "form-submit-btn": CONFIG.formSubmitBtn,

    // Impressum
    "impressum-title": CONFIG.impressumTitle,
    "impressum-firmenname": CONFIG.impressumFirmenname,
    "impressum-adresse": CONFIG.impressumAdresse,
    "impressum-ort": CONFIG.impressumOrt,
    "impressum-vertreter": CONFIG.impressumVertreter,
    "impressum-tel": CONFIG.impressumTel,
    "impressum-ust": CONFIG.impressumUst,
    "impressum-verantwortlich": CONFIG.impressumVerantwortlich,

    // Datenschutz
    "datenschutz-title": CONFIG.datenschutzTitle,
    "ds-verantwortlicher": CONFIG.dsVerantwortlicher,
    "ds-datum": CONFIG.dsDatum,

    // Footer Slogan
    "footer-slogan": CONFIG.footerSlogan
  };

  // Schleife durch alle Mappings und Werte im HTML ersetzen
  Object.keys(mappings).forEach(id => {
    const element = document.getElementById(id);
    if (element && mappings[id] !== undefined) {
      element.innerHTML = mappings[id];
    }
  });

  // E-Mail-Adressen in Impressum & Datenschutz verlinken
  const impressumEmailEl = document.getElementById("impressum-email");
  if (impressumEmailEl && CONFIG.impressumEmail) {
    impressumEmailEl.href = `mailto:${CONFIG.impressumEmail}`;
    impressumEmailEl.textContent = CONFIG.impressumEmail;
  }

  const dsEmailEl = document.getElementById("ds-kontakt-email");
  if (dsEmailEl && CONFIG.dsKontaktEmail) {
    dsEmailEl.href = `mailto:${CONFIG.dsKontaktEmail}`;
    dsEmailEl.textContent = CONFIG.dsKontaktEmail;
  }

  // Footer Copyright Jahr & Name aktualisieren
  const footerYearEl = document.getElementById("footer-year");
  if (footerYearEl) {
    footerYearEl.textContent = new Date().getFullYear();
  }
  const footerCopyEl = document.getElementById("footer-copy");
  if (footerCopyEl && CONFIG.footerCopyCompanyName) {
    footerCopyEl.innerHTML = `© <span id="footer-year">${new Date().getFullYear()}</span> ${CONFIG.footerCopyCompanyName} – Kaarst`;
  }

  // E. Dynamische Listen laden (Vorteile)
  const populateList = (elementId, itemsArray) => {
    const listEl = document.getElementById(elementId);
    if (listEl && itemsArray && Array.isArray(itemsArray)) {
      listEl.innerHTML = itemsArray.map(item => `<li>${item}</li>`).join("");
    }
  };
  
  populateList("werbetreibende-features", CONFIG.werbetreibendeFeatures);
  populateList("restaurants-features", CONFIG.restaurantsFeatures);
}

// =========================================================================
// COOKIE-BANNER LOGIK
// =========================================================================
function initCookieBanner() {
  const banner = document.getElementById("cookie-banner");
  // Prüfen, ob der User den Banner bereits akzeptiert hat (gespeichert in localStorage)
  const isAccepted = localStorage.getItem("cookieConsentAccepted");
  if (isAccepted === "true") {
    if (banner) banner.classList.add("hidden");
  }
}

function closeCookie() {
  const banner = document.getElementById("cookie-banner");
  if (banner) {
    banner.classList.add("hidden");
  }
  localStorage.setItem("cookieConsentAccepted", "true");
}

// =========================================================================
// MOBILE NAVIGATION LOGIK
// =========================================================================
function toggleNav() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

// Schließe Menü, wenn ein Link angeklickt wird (auf Mobilgeräten)
document.addEventListener("click", (e) => {
  const navLinks = document.getElementById("nav-links");
  const toggleBtn = document.querySelector(".nav-toggle");
  if (navLinks && navLinks.classList.contains("active")) {
    if (!navLinks.contains(e.target) && e.target !== toggleBtn) {
      navLinks.classList.remove("active");
    }
  }
});

// =========================================================================
// FORMULAR-ABSENDUNG (KONTAKTFORMULAR)
// =========================================================================
async function submitForm(event) {
  event.preventDefault();

  const form = event.target;
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("form-submit-btn");

  // Formular-Werte auslesen
  const role = form.querySelector("[name='rolle']").value;
  const name = form.querySelector("[name='name']").value;
  const email = form.querySelector("[name='email']").value;
  const phone = form.querySelector("[name='telefon']").value;
  const msg = form.querySelector("[name='nachricht']").value;
  const consent = form.querySelector("[name='datenschutz']").checked;

  // DSGVO Einverständnis prüfen
  if (!consent) {
    feedback.textContent = "Bitte stimme der Datenschutzerklärung zu.";
    feedback.className = "form-feedback error";
    return;
  }

  feedback.textContent = "Nachricht wird gesendet...";
  feedback.className = "form-feedback info";
  submitBtn.disabled = true;

  // Fall A: Web3Forms ist konfiguriert (Sende im Hintergrund)
  if (CONFIG.web3formsAccessKey && CONFIG.web3formsAccessKey !== "YOUR_ACCESS_KEY_HERE" && CONFIG.web3formsAccessKey.trim() !== "") {
    try {
      const formData = new FormData();
      formData.append("access_key", CONFIG.web3formsAccessKey);
      formData.append("subject", `Echt Lokal Kaarst: Neue Anfrage von ${name} (${role})`);
      formData.append("rolle", role === "werbetreibender" ? "Werbetreibender (Sucht Fläche)" : role === "restaurant" ? "Betrieb/Restaurant (Bietet Fläche)" : "Verein / Gemeinnützig");
      formData.append("name", name);
      formData.append("email", email);
      formData.append("telefon", phone || "Nicht angegeben");
      formData.append("nachricht", msg || "Keine Nachricht");
      
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();
      
      if (result.success) {
        feedback.textContent = CONFIG.formSuccessMessage || "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.";
        feedback.className = "form-feedback success";
        form.reset();
      } else {
        throw new Error(result.message || "Fehler beim Senden.");
      }
    } catch (error) {
      console.error("Sende-Fehler:", error);
      feedback.textContent = CONFIG.formErrorMessage || "Fehler beim Senden. Bitte versuche es erneut.";
      feedback.className = "form-feedback error";
    } finally {
      submitBtn.disabled = false;
    }
  } 
  // Fall B: Kein API-Schlüssel hinterlegt (Mailto-FallBack)
  else {
    const emailTarget = CONFIG.impressumEmail || "info@example.com";
    const subjectLine = `Echt Lokal Kaarst: Anfrage (${role})`;
    const bodyContent = `Ich bin: ${role}\nName/Firma: ${name}\nE-Mail: ${email}\nTelefon: ${phone}\n\nNachricht:\n${msg}`;
    
    // Öffne Mailto-Link
    window.location.href = `mailto:${emailTarget}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;
    
    feedback.textContent = "Dein E-Mail-Programm wurde geöffnet, um die Nachricht abzusenden.";
    feedback.className = "form-feedback success";
    submitBtn.disabled = false;
  }
}
