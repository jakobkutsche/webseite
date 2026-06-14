# 📖 Schritt-für-Schritt Anleitung: Echt Lokal Webseite einrichten & online stellen

Diese Anleitung erklärt dir, wie du deine neue Webseite anpasst, Bilder einfügst, das E-Mail-Formular einrichtest und alles kostenlos über GitHub hostest.

---

## 🛠️ Schritt 1: Texte anpassen (Ohne Programmierkenntnisse)

Alle Textelemente der Webseite befinden sich an einem einzigen Ort: in der Datei **[config.js](file:///C:/Users/jakob/Downloads/Werbung/config.js)**. 

1. Öffne die Datei `config.js` mit einem beliebigen Texteditor (z. B. Windows Notepad / Editor, VS Code oder Notepad++).
2. Suche den Text, den du ändern möchtest.
3. Ändere den Text, der sich **innerhalb der Anführungszeichen `""`** befindet.
   - *Beispiel:* Ändere `heroBadge: "Lokal. Physisch. Wirksam.",` in `heroBadge: "Dein neuer Slogan",`.
4. Speichere die Datei (`Strg + S`).
5. Öffne die `index.html` in deinem Webbrowser (Doppelklick auf die Datei) – deine Änderungen sind sofort sichtbar!

---

## 🖼️ Schritt 2: Logo und Bilder einfügen

Für das quadratische Logo und die Bilder sind moderne, grüne Platzhalter vordefiniert. Um diese durch deine eigenen Bilder zu ersetzen:

1. **Bilder vorbereiten & speichern:**
   - Speichere deine Bilddateien direkt in denselben Ordner wie die `index.html` (Ordner: `Werbung`).
   - Verwende gängige Formate wie `.png`, `.jpg`, `.jpeg` oder `.svg` (für Logos).
   - Benenne die Dateien einfach (z. B. `mein-logo.png`, `hero-bild.jpg`, `aufsteller.jpg`, `betrieb.jpg`).

2. **Pfade in `config.js` eintragen:**
   - Öffne `config.js` und trage den genauen Dateinamen bei den entsprechenden Einstellungen ein:
     ```javascript
     logoUrl: "mein-logo.png",                // Dein quadratisches Logo
     heroImageUrl: "hero-bild.jpg",           // Das große Hauptbild oben
     werbetreibendeImageUrl: "aufsteller.jpg", // Bild für Werbetreibende
     restaurantsImageUrl: "betrieb.jpg"        // Bild für Restaurants/Friseure
     ```
   - Speichere die Datei. Sobald ein Pfad eingetragen ist, verschwindet der Platzhalter und dein Bild wird automatisch und passgenau angezeigt.

---

## ✉️ Schritt 3: E-Mail-Formular einrichten (Web3Forms)

Da eine über GitHub Pages gehostete Seite statisch ist, kann sie E-Mails nicht direkt selbst verschicken. Wir nutzen dafür den kostenlosen Dienst **Web3Forms**.

1. Gehe auf die Website [https://web3forms.com/](https://web3forms.com/).
2. Trage im Feld deine E-Mail-Adresse ein (an diese werden die Anfragen geschickt).
3. Klicke auf **"Create Access Key"**.
4. Du erhältst sofort eine E-Mail von Web3Forms mit deinem Schlüssel (z. B. `521f789d-43bc-4521-bd21-12345678abcd`).
5. Öffne `config.js` und trage diesen Schlüssel bei `web3formsAccessKey` ein:
   ```javascript
   web3formsAccessKey: "DEIN-ERHALTENER-KEY-HIER",
   ```
6. Speichere die Datei. Ab jetzt leitet das Formular alle Einsendungen direkt und im Hintergrund als formatierte E-Mail an dich weiter!

*Hinweis:* Solange kein gültiger Schlüssel eingetragen ist, öffnet das Formular beim Absenden das E-Mail-Programm des Nutzers (`mailto:`-Link) als automatische Ausweichlösung.

---

## 🌐 Schritt 4: Webseite kostenlos über GitHub hosten

Du kannst deine Website in weniger als 5 Minuten kostenlos im Internet veröffentlichen:

1. **GitHub-Konto erstellen:** Erstelle ein kostenloses Konto auf [GitHub.com](https://github.com/), falls du noch keines hast.
2. **Repository anlegen:**
   - Klicke auf das **"+"** oben rechts -> **New repository**.
   - Gib dem Repository einen Namen (z. B. `echt-lokal-werbung`).
   - Wähle **Public** (öffentlich) aus.
   - Klicke unten auf **Create repository**.
3. **Dateien hochladen:**
   - Klicke auf den Link **"uploading an existing file"** auf der Startseite deines Repositories.
   - Ziehe alle 4 Dateien aus deinem Ordner `Werbung` per Drag & Drop hinein:
     - `index.html`
     - `style.css`
     - `config.js`
     - `main.js`
     - *Und deine eventuellen Bilddateien.*
   - Klicke unten auf den grünen Button **Commit changes** (Änderungen speichern).
4. **GitHub Pages aktivieren:**
   - Gehe im Menü deines Repositories auf **Settings** (Einstellungen).
   - Klicke in der linken Seitenleiste auf **Pages**.
   - Wähle unter *Build and deployment* -> *Branch* die Option **`main`** (oder `master`) und als Ordner **`/ (root)`**.
   - Klicke auf **Save** (Speichern).
5. **Fertig!** Nach ca. 1-2 Minuten lädt die Seite und oben wird dir deine Web-Adresse angezeigt (z. B. `https://deinbenutzername.github.io/echt-lokal-werbung/`).

---

## ⚖️ Rechtliches (DSGVO, Impressum & Datenschutz)

In der `config.js` findest du ganz unten Platzhalter für dein **Impressum** und deine **Datenschutzerklärung**:
- Trage dort unbedingt deine echten Kontaktdaten sowie deinen Namen ein, um Abmahnungen zu vermeiden.
- Ein funktionsfähiger Cookie-Hinweis (Cookie-Banner) ist bereits integriert, der über `main.js` gesteuert wird und speichert, wenn der Nutzer auf "Verstanden" klickt. Da die Seite keine Tracking- oder Werbe-Cookies setzt, ist sie standardmäßig absolut DSGVO-konform.
