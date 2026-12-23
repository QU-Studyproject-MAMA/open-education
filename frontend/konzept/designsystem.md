# Designsystem

Dieses Konzept beschreibt die Design-Tokens und Grundkomponenten des Frontends
für die Plattform **open-education** (Desktopansicht, Umfang M2). Alle Angaben
für die Umsetzung in M2 stehen als Text in diesem Dokument; die Exportbilder aus
Figma ergänzen es visuell.

**Basis-Bibliothek (entschieden in #28):** Das Designsystem baut auf
**Nuxt UI (`@nuxt/ui` v4)** auf (MIT-Lizenz, basiert auf Reka UI und Tailwind CSS;
Entscheidung und Vergleich stehen im Kommentar zu #28, entschieden von `@Tasnim66-art`).
Der Eintrag in `guidelines/toolchain.md` folgt mit der ersten M2-Aufgabe, die
`@nuxt/ui` einbindet.

---

## 1. Design-Tokens

### 1.1 Farben

Alle Farben sind für klaren Textkontrast auf hellen Flächen ausgelegt (WCAG AA
≥ 4,5:1 für Fließtext und Labels).

| Token | Bezeichnung | Wert | Verwendung |
| --- | --- | --- | --- |
| `color-primary` | Primär (Figma) | `#1E40AF` | Primäraktionen (Buttons), aktive Links, Fußzeilen-Links, Fokus-Ring, Marken-Icon |
| `color-primary-hover` | Primär · Hover *(Ergänzung)* | `#1E3A8A` | Hover- und Lade-Zustand für Primär-Buttons und primäre Links |
| `color-primary-light` | Primär · Hell (Figma) | `#EEF3FE` | Aktiver Navigationspunkt, Icon-Hintergrund auf Karten, Sekundär-Hover |
| `color-secondary` | Sekundär (Figma) | `#0F766E` | Sekundäre Akzente, Textfarbe in Themen-Tags |
| `color-secondary-light` | Sekundär · Hell (Figma) | `#E5F4F1` | Hintergrund für Themen-Tags (z. B. „Medienkompetenz“) |
| `color-text` | Text (Figma) | `#1E293B` | Haupttext, Überschriften, Formularlabels, Eingabewerte |
| `color-text-secondary` | Sekundärtext (Figma) | `#475569` | Untertitel, Beschreibungen, Metadaten, Platzhalter, Entwurfs-Badge-Text |
| `color-bg` | Seitenhintergrund (Figma) | `#F8FAFC` | Hintergrund der Seite außerhalb von Karten und Containern |
| `color-surface` | Karte (Figma) | `#FFFFFF` | Karten, Eingabefelder, Kopf- und Fußzeile, Abschnitts-Container |
| `color-border` | Rahmen (Figma) | `#E2E8F0` | Rahmen von Karten, Containern, Sekundär-Buttons, deaktivierten Eingabefeldern und Trennlinien |
| `color-border-strong` | Rahmen · Stark *(Ergänzung)* | `#64748B` | Standard-Rahmen von Eingabefeldern (Kontrast 4,76:1 auf `color-surface`, ≥ 3:1 nach WCAG 2.1 AA 1.4.11) sowie Hover-Rahmen bei Karten und Sekundär-Buttons |
| `color-status-draft-bg` | Entwurf (Figma) | `#F1F5F9` | Hintergrund für Status-Badges „Entwurf“ und „Entwurf vorhanden“ sowie deaktivierte Eingabefelder |
| `color-warning-bg` | Warnung · Hintergrund *(Figma: Prüfung · Hintergrund)* | `#FEF3C7` | Hintergrund für Hinweis- und Warn-Banner |
| `color-warning-text` | Warnung · Text *(Figma: Prüfung · Text)* | `#92400E` | Textfarbe für Warnhinweise |
| `color-status-published-bg` | Veröffentlicht · Hintergrund (Figma) | `#DCFCE7` | Hintergrund für Status-Badge „Veröffentlicht“ und Erfolgsmeldungen |
| `color-status-published-text` | Veröffentlicht · Text (Figma) | `#166534` | Textfarbe für Status-Badge „Veröffentlicht“ und Erfolgsmeldungen |
| `color-error-bg` | Fehler · Hintergrund *(Figma: Abgelehnt · Hintergrund)* | `#FEE2E2` | Hintergrund für Fehler-Banner |
| `color-error-text` | Fehler · Text *(Figma: Abgelehnt · Text)* | `#991B1B` | Textfarbe für Fehler-Banner, Destructive-Button, Fehlerrahmen und Feld-Fehlermeldungen |
| `color-error-hover` | Fehler · Hover *(Ergänzung)* | `#7F1D1D` | Hover- und Lade-Zustand für Destructive-Buttons |
| `color-on-dark` | Text auf dunklem Grund *(Ergänzung)* | `#FFFFFF` | Textfarbe auf `color-primary`, `color-primary-hover`, `color-error-text` und `color-error-hover` |

### 1.2 Typografie

- **Schriftfamilie (`font-family-base`):** `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

| Token | Bezeichnung | Größe | Schnitt | Zeilenhöhe | Verwendung |
| --- | --- | --- | --- | --- | --- |
| `type-h1` | H1 (Figma) | `28px` | `700` (Bold) | `1.25` (`35px`) | Seitentitel (einmal pro Seite) |
| `type-h2` | H2 (Figma) | `20px` | `600` (SemiBold) | `1.35` (`27px`) | Abschnittstitel in Containern und Detailansichten |
| `type-h3` | Kartentitel / H3 *(aus Karten)* | `16px` | `600` (SemiBold) | `1.4` (`22px`) | Titel auf Baustein- und Seminar-Karten, Unterabschnitte |
| `type-body` | Body (Figma) | `15px` | `400` (Regular) | `1.55` (`23px`) | Fließtext, Beschreibungen, Formulareingaben, Einleitungen |
| `type-label` | Button & Badge (Figma) | `13px` | `500` (Medium) | `1.3` (`17px`) | Buttons, Badges, Tags, Formularlabels, Navigationslinks |
| `type-meta` | Metadaten / Hinweis *(aus Karten & Fußzeile)* | `13px` | `400` (Regular) | `1.45` (`19px`) | Karten-Metadaten (Dauer, Methode), Feldfehler, Fußzeilen-Hinweise |

### 1.3 Abstände, Radien, Rahmen & Layout

Alle Abstände basieren auf einem **4-px-Raster**.

| Kategorie | Token | Wert | Verwendung |
| --- | --- | --- | --- |
| Abstand | `space-1` | `4px` | Enger Abstand zwischen Icon und Text oder Label und Feld |
| Abstand | `space-2` | `8px` | Abstand zwischen Badges, Buttons in einer Gruppe, Fehlermeldung unter Feld |
| Abstand | `space-3` | `12px` | Innenabstand vertikale Listenpunkte, kleinere Abstände in Karten |
| Abstand | `space-4` | `16px` | Standard-Abstand zwischen Formularfeldern und Raster-Spalten (`gap`) |
| Abstand | `space-5` | `20px` | Innenabstand einzelner Inhalts-Karten |
| Abstand | `space-6` | `24px` | Innenabstand großer Abschnitts-Container, Abstand zwischen Abschnitten |
| Abstand | `space-8` | `32px` | Abstand zwischen Seitenkopf und Hauptinhalt |
| Abstand | `space-12` | `48px` | Oberer/unterer Seitenabstand auf Desktop |
| Radius | `radius-sm` | `6px` | Navigationspunkte, Icon-Badges |
| Radius | `radius-md` | `8px` | Buttons, Eingabefelder, Auswahlfelder, Hinweis-Banner |
| Radius | `radius-lg` | `12px` | Abschnitts-Container, Baustein- und Seminar-Karten |
| Radius | `radius-full` | `9999px` | Status-Badges und Themen-Tags (Pill-Form) |
| Rahmen | `border-width` | `1px` | Standard-Rahmenstärke (`solid`) |
| Fokus | `focus-ring` | `2px solid #1E40AF`, `outline-offset: 2px` | Tastaturfokus (`:focus-visible`) auf allen interaktiven Elementen |
| Layout | `layout-max-width` | `1200px` | Maximale Inhaltsbreite auf Desktop, zentriert mit `space-6` Seitenrand |
| Layout | `header-height` | `64px` | Höhe der oberen Hauptnavigation |
| Größe | `control-height-md` | `40px` | Standard-Mindesthöhe für Buttons und einzeilige Eingabefelder |
| Größe | `control-height-sm` | `32px` | Kompakte Mindesthöhe für Listen- und Karten-Buttons |

---

## 2. Grundkomponenten

Jede Grundkomponente nennt ihre Varianten, Zustände, die verwendeten Tokens
sowie kurze Hinweise zu Bedienung und Barrierefreiheit.

### 2.1 Navigation (Kopf- und Fußzeile)

Die Navigation folgt einheitlich den Bezeichnungen der Seitenstruktur (#11):

- **Varianten:**
  - *Kopfzeile (Gast):* Marken-Icon + Titel „open-education“, Navigationslinks (`Startseite`, `Bausteinkatalog`, `Seminarkatalog`), Sekundär-Button `Anmelden / Registrieren`.
  - *Kopfzeile (Angemeldet):* dieselben öffentlichen Einträge, ergänzt um die persönlichen Bereiche gemäß Seitenstruktur (`Meine Bausteine`, `Meine Seminare`) sowie Konto-Menü / `Abmelden`.
  - *Fußzeile:* Plattform-Kennung links (`open-education · MAMA`), Informations- und Rechtslinks rechts (`Über MAMA`, `Hilfe / Anleitung`, `Impressum`, `Datenschutz`).
- **Hinweis zum Figma-Export (`designsystem-farben.png`):** Die im Exportbild gezeigten Navigationspunkte „Mein Bereich“, „Prüfungs-Queue“ und „Design-System“ dienen ausschließlich der Prototyp- bzw. Designsystem-Dokumentation und sind nicht Teil der M2-Plattformnavigation. Für M2 gelten verbindlich die oben genannten Bezeichnungen der Seitenstruktur (#11).
- **Zustände (Kopfzeilen-Links):**
  - *Standard:* Text `color-text-secondary`, Hintergrund transparent.
  - *Hover:* Text `color-text`, Hintergrund `color-status-draft-bg`.
  - *Aktiv (`aria-current="page"`):* Text `color-primary`, Schriftschnitt `600` (SemiBold, nicht allein über Farbe unterscheidbar), Hintergrund `color-primary-light`, Radius `radius-sm`.
  - *Fokus:* `focus-ring`.
- **Zustände (Fußzeilen-Links):**
  - *Standard:* Text `color-primary`, Hintergrund transparent (wie im Figma-Entwurf).
  - *Hover:* Text `color-primary-hover`, Unterstreichung.
  - *Fokus:* `focus-ring`.
- **Verwendete Tokens:** `color-surface`, `color-border`, `color-primary`, `color-primary-hover`, `color-primary-light`, `color-text`, `color-text-secondary`, `color-status-draft-bg`, `type-label`, `type-meta`, `header-height`, `layout-max-width`, `space-2`, `space-4`, `space-6`, `radius-sm`, `border-width`, `focus-ring`.

### 2.2 Button

- **Varianten:**
  - *Primary:* Hauptaktion der Ansicht (z. B. „Veröffentlichen“, „Speichern“, „Anmelden“, „Hinzufügen“). Hintergrund `color-primary`, Text `color-on-dark`, kein Rahmen.
  - *Secondary:* Nebenaktion (z. B. „Abbrechen“, „Vorschau“, „Anmelden / Registrieren“, „Zurück“). Hintergrund `color-surface`, Text `color-primary`, Rahmen `border-width` `color-border`.
  - *Destructive:* Lösch- oder Entfernaktion (z. B. „Entfernen“, „Material löschen“). Hintergrund `color-error-text`, Text `color-on-dark`, kein Rahmen.
  - *Text-Link / Inline-Aktion:* Weiterführende Aktion in Karten oder Listen (z. B. „Details ansehen →“). Hintergrund transparent, Text `color-primary`.
- **Zustände:**
  - *Standard:* wie in der Variante beschrieben.
  - *Hover:* Primary → `color-primary-hover`; Secondary → Hintergrund `color-primary-light`, Rahmen `color-border-strong`; Destructive → `color-error-hover`; Text-Link → Unterstreichung.
  - *Fokus:* `focus-ring`.
  - *Aktiv (gedrückt):* leichte Abdunklung wie Hover.
  - *Deaktiviert (`disabled`):* Deckkraft `0.5`, kein Pointer-Cursor, nicht auslösbar.
  - *Laden (`aria-busy="true"`):* nicht erneut auslösbar, volle Deckkraft (`1.0`, damit der Hinweistext Kontrast ≥ 4,5:1 behält) mit Hover-Farbe der jeweiligen Variante (`color-primary-hover`, `color-primary-light` bzw. `color-error-hover`), Lade-Indikator und Hinweistext (z. B. „Wird gespeichert …“).
- **Verwendete Tokens:** `color-primary`, `color-primary-hover`, `color-primary-light`, `color-surface`, `color-border`, `color-border-strong`, `color-error-text`, `color-error-hover`, `color-on-dark`, `type-label`, `space-1`, `space-2`, `space-3`, `space-4`, `control-height-md`, `control-height-sm`, `radius-md`, `border-width`, `focus-ring`.
- **Maße:** Innenabstand `space-2` vertikal / `space-4` horizontal (`8px 16px`), Mindesthöhe `control-height-md` (`40px`); kompakt in Listen/Karten: `space-1` vertikal / `space-3` horizontal (`4px 12px`), Mindesthöhe `control-height-sm` (`32px`).

### 2.3 Eingabefelder

Umfasst einzeiliges Textfeld, Zahlenfeld (mit Einheit, z. B. „Dauer (Min.)“), Passwortfeld, Suchfeld, mehrzeiliges Textfeld (Textarea) sowie Auswahlfeld (Einzelauswahl für Methode, Mehrfachauswahl für Themen).

- **Varianten:**
  - *Text- & Passwortfeld:* Titel, E-Mail, Passwort, Zielgruppe.
  - *Zahlenfeld:* Dauer in Minuten (`type="number"`, Schrittweite `1`, ganzzahlig > 0).
  - *Mehrzeiliges Textfeld (Textarea):* Beschreibung, Lernziel, Ablauf.
  - *Suchfeld:* Suche im Bausteinkatalog, im Seminarkatalog und in der Bausteinsuche beim Erstellen eines Seminars (mit Such-Icon links und optionalem Zurücksetzen-Button rechts).
  - *Auswahlfeld:* **Methode** als Einzelauswahl (Select), **Themen** als Mehrfachauswahl (Multi-Select mit ausgewählten Themen-Tags).
- **Aufbau:** Eindeutig verknüpftes Label (`<label for="...">`, `type-label`, `color-text`) direkt über dem Feld (`space-1` Abstand), Pflichtfeld-Kennzeichnung falls erforderlich, optionaler Hilfetext (`type-meta`, `color-text-secondary`) und Fehlermeldung (`type-meta`, `color-error-text`, per `aria-describedby` verbunden) direkt unter dem Feld (`space-2`).
- **Zustände:**
  - *Standard:* Hintergrund `color-surface`, Text `color-text`, Platzhalter `color-text-secondary`, Rahmen `border-width` `color-border-strong` (`#64748B`, Kontrast 4,76:1 auf `color-surface`, damit auch leere Eingabefelder klar abgrenzbar sind; weicht zugunsten von WCAG 2.1 AA 1.4.11 vom helleren `#E2E8F0`-Rahmen im Figma-Export ab).
  - *Hover:* Rahmen `color-text-secondary` (`#475569`).
  - *Fokus:* Rahmen `color-primary`, `focus-ring`.
  - *Fehler (`aria-invalid="true"`):* Rahmen `border-width` `color-error-text`, Fehlermeldung darunter in `color-error-text` (z. B. „Gib eine ganze Zahl größer als 0 ein.“).
  - *Deaktiviert / Schreibgeschützt:* Hintergrund `color-status-draft-bg`, Text `color-text-secondary`, Rahmen `color-border`.
- **Verwendete Tokens:** `color-surface`, `color-text`, `color-text-secondary`, `color-border`, `color-border-strong`, `color-primary`, `color-status-draft-bg`, `color-error-text`, `type-label`, `type-body`, `type-meta`, `space-1`, `space-2`, `space-3`, `control-height-md`, `radius-md`, `border-width`, `focus-ring`.
- **Maße:** Einzeilige Eingabe-, Zahlen-, Such- und Auswahlfelder nutzen die Mindesthöhe `control-height-md` (`40px`) mit Innenabstand `space-2` vertikal / `space-3` horizontal (`8px 12px`).

### 2.4 Datei-Upload & Material-Liste

Für Materialien an einem Baustein (`G1.1`, `G3.1`) sowie deren Anzeige in Detailansicht und Vorschau (`G2.2`).

- **Varianten:**
  - *Upload-Bereich (Formular):* Datei-Auswahl per Button (`Secondary`), Anzeige zulässiger Dateitypen/Größe, darunter Liste der angehängten Dateien mit Dateiname, Größe und Entfernen-Aktion (`Destructive` kompakt oder Icon-Button mit Label).
  - *Material-Liste (Detailansicht / Vorschau):* Liste der angehängten Materialien mit Datei-Icon, Dateiname und Download-/Öffnen-Link (`Text-Link`).
- **Zustände:**
  - *Leer:* Hinweis „Noch keine Materialien angehängt.“ (`color-text-secondary`, `type-meta`).
  - *Auswahl / Drag-Hover:* Rahmen gestrichelt `color-primary`, Hintergrund `color-primary-light`.
  - *Hochladen:* Fortschritts- oder Ladehinweis an der Datei.
  - *Fehler:* Fehlermeldung direkt am Upload-Bereich in `color-error-text` (z. B. unzulässiger Dateityp oder Dateigröße überschritten).
  - *Angehängt:* Datei-Zeile in `color-surface` mit `color-border` und `radius-md`.
- **Verwendete Tokens:** `color-surface`, `color-border`, `color-primary`, `color-primary-light`, `color-text`, `color-text-secondary`, `color-error-text`, `type-label`, `type-meta`, `space-2`, `space-3`, `space-4`, `radius-md`, `border-width`, `focus-ring`.

### 2.5 Status-Badges & Themen-Tags

Kompakte Pill-Elemente (`radius-full`, Innenabstand `space-1` vertikal / `space-3` horizontal, `type-label`). Da Lehrende eigene Inhalte in der Erstversion selbst veröffentlichen (`G2.1`) und keine Moderations- oder Freigabe-Queue vorgesehen ist, decken die Status-Badges den M2-Umfang ab.

- **Varianten:**
  - *Status „Entwurf“ / „Entwurf vorhanden“:* Hintergrund `color-status-draft-bg`, Text `color-text-secondary`.
  - *Status „Veröffentlicht“:* Hintergrund `color-status-published-bg`, Text `color-status-published-text`.
  - *Kombination (veröffentlichte Fassung mit separatem Entwurf):* zwei Badges nebeneinander (`space-2`): `Veröffentlicht` + `Entwurf vorhanden`.
  - *Themen-Tag:* Hintergrund `color-secondary-light`, Text `color-secondary` (z. B. „Medienkompetenz“).
- **Hinweis zum Figma-Export (`designsystem-komponenten.png`):** Die im Exportbild zusätzlich dargestellten Status-Badges „Zur Prüfung“ und „Abgelehnt“ entfallen für M2; ihre Farbtokens werden als `color-warning-*` und `color-error-*` für Warn- und Fehlermeldungen (Abschnitt 2.2, 2.3, 2.4, 2.8) verwendet.
- **Zustände:**
  - *Statisch (Anzeige):* nicht interaktiv, eindeutig über Text und Farbe lesbar (nicht allein über Farbe).
  - *Entfernbar (aktiver Filter oder ausgewähltes Thema):* trägt zusätzlich ein Schließen-Icon (`×`) mit `focus-ring`; im Hover-Zustand erhält die Pill einen Rahmen `border-width` `color-border-strong` (Status-Badges) bzw. `border-width` `color-secondary` (Themen-Tag).
- **Verwendete Tokens:** `color-status-draft-bg`, `color-text-secondary`, `color-status-published-bg`, `color-status-published-text`, `color-secondary-light`, `color-secondary`, `color-border-strong`, `border-width`, `type-label`, `space-1`, `space-2`, `space-3`, `radius-full`, `focus-ring`.

### 2.6 Karte (Baustein- & Seminar-Karte)

Zeigt einen Baustein oder ein Seminar kompakt in Katalogen, persönlichen Übersichten und der Bausteinsuche im Seminar-Formular.

- **Varianten:**
  - *Katalog-Karte (öffentlich):* oben optionales Icon-Badge (`color-primary-light`, Icon `color-primary`, `radius-sm`) neben Themen-Tag(s), darunter Titel (`type-h3`), Kurzbeschreibung (`type-body`, `color-text-secondary`, max. 3 Zeilen; bei Bausteinen die Beschreibung, bei Seminaren das Lernziel, da Seminare kein separates Beschreibungsfeld haben), Metadaten-Zeile (`type-meta`, `color-text-secondary`, z. B. Dauer `30 Min.` und Methode `Gruppenarbeit` bzw. bei Seminaren Gesamtdauer & Zielgruppe), Trennlinie (`color-border`) und Fußzeile mit `Details ansehen →` (`Text-Link`).
  - *Eigene-Inhalte-Karte (persönlicher Bereich):* wie Katalog-Karte, zusätzlich mit Status-Badge(s) im Kopfbereich und Aktionen in der Fußzeile (z. B. „Bearbeiten“ / „Ansehen“).
  - *Auswahl-Karte (Bausteinsuche in „Seminar erstellen“):* kompakt mit Titel, Thema, Dauer, Methode und Button `Hinzufügen` (`Primary` kompakt) sowie Kennzeichnung, falls der Baustein bereits im Seminar enthalten ist (siehe Abschnitt *Offene fachliche Frage*).
- **Zustände:**
  - *Standard:* Hintergrund `color-surface`, Rahmen `border-width` `color-border`, Radius `radius-lg`, Innenabstand `space-5`.
  - *Hover (bei verlinkten Karten):* Rahmen `color-border-strong`.
  - *Fokus (auf Aktionslink/Button):* `focus-ring`.
  - *Bereits im Seminar enthalten (Auswahl-Karte):* dezenter Hintergrund `color-bg`; je nach Klärung der offenen Frage (Abschnitt 5) bleibt `Hinzufügen` mit Zähler-Hinweis (z. B. „Bereits im Seminar (1×)“) aktiv oder wird deaktiviert bzw. durch den Hinweis „Bereits hinzugefügt“ ersetzt.
- **Verwendete Tokens:** `color-surface`, `color-bg`, `color-border`, `color-border-strong`, `color-primary`, `color-primary-light`, `color-secondary`, `color-secondary-light`, `color-text`, `color-text-secondary`, `type-h3`, `type-body`, `type-meta`, `type-label`, `space-2`, `space-3`, `space-4`, `space-5`, `radius-sm`, `radius-lg`, `border-width`, `focus-ring`.

### 2.7 Bausteinfolge / Schritt-Liste

Stellt die geordnete Reihenfolge der Bausteine eines Seminars dar (`G1.2`, `G3.4`, `G4.6`).

- **Varianten:**
  - *Planungsliste (`Seminar erstellen`):* geordnete Einträge mit Positionsnummer, Baustein-Titel, Methode, Dauer in Minuten sowie Aktionen zum Umsortieren (per Klick/Tastatur: „Nach oben“ / „Nach unten“) und „Entfernen“. Darunter Summenzeile mit berechneter **Gesamtdauer**.
  - *Durchgeh-Ansicht (`Seminar-Detailansicht` / `Seminar-Vorschau`):* geordnete Schritt-Übersicht (z. B. nummerierte Liste oder Schritt-Leiste) mit textlicher Positionsanzeige (z. B. „Aktueller Baustein – 3 von 7“) plus Detailbereich für den aktuell gewählten Baustein mit Navigation `Vorheriger Baustein` / `Nächster Baustein` (`Secondary` / `Primary`).
- **Zustände:**
  - *Standard:* Eintrag in `color-surface`, Rahmen `color-border`, Radius `radius-md`.
  - *Aktiv (aktueller Schritt beim Durchgehen, `aria-current="step"`):* Rahmen `color-primary`, Hintergrund `color-primary-light` für den Schritt-Indikator, Schriftschnitt `600` (SemiBold) sowie explizite textliche Kennzeichnung (z. B. „Aktueller Baustein – 3 von 7“), damit der Fortschritt nicht allein über Farbe vermittelt wird.
  - *Leer (noch kein Baustein im Seminar):* Leerzustand mit Hinweis und Aktion zum Hinzufügen eines Bausteins.
  - *Fokus:* `focus-ring` auf allen Sortier-, Navigations- und Entfern-Buttons.
- **Verwendete Tokens:** `color-surface`, `color-bg`, `color-border`, `color-primary`, `color-primary-light`, `color-text`, `color-text-secondary`, `type-h3`, `type-body`, `type-label`, `type-meta`, `space-2`, `space-3`, `space-4`, `radius-md`, `border-width`, `focus-ring`.

### 2.8 Hinweis-Banner (Alert) & Leerzustand (Empty State)

Für Systemrückmeldungen (Speichern, Veröffentlichen, Validierungs- oder Speicherfehler) sowie leere Such- oder Übersichtslisten.

- **Varianten:**
  - *Erfolg:* Hintergrund `color-status-published-bg`, Text `color-status-published-text` (z. B. nach Veröffentlichen oder Registrierung).
  - *Hinweis / Warnung:* Hintergrund `color-warning-bg`, Text `color-warning-text`.
  - *Fehler:* Hintergrund `color-error-bg`, Text `color-error-text` (z. B. fehlgeschlagene Anmeldung oder Speicherfehler).
  - *Leerzustand:* zentrierter Block auf `color-surface` oder `color-bg` mit kurzer Erklärung (`type-body`, `color-text-secondary`) und optionalem Aktions-Button (z. B. „Ersten Baustein erstellen“ oder „Suche zurücksetzen“).
- **Zustände:**
  - *Sichtbar:* `role="status"` (Erfolg/Hinweis) bzw. `role="alert"` (Fehler) für Screenreader.
  - *Schließbar (optional):* Schließen-Button mit `focus-ring`.
- **Verwendete Tokens:** `color-surface`, `color-bg`, `color-border`, `color-status-published-bg`, `color-status-published-text`, `color-warning-bg`, `color-warning-text`, `color-error-bg`, `color-error-text`, `color-text-secondary`, `type-body`, `type-label`, `space-3`, `space-4`, `space-6`, `radius-md`, `radius-lg`, `border-width`, `focus-ring`.

### 2.9 Abschnitts-Container & Metadaten-Block

Strukturiert Seitenbereiche auf dem Seitenhintergrund (`color-bg`), z. B. Formulargruppen, Detailansichten (`Baustein-Detailansicht`, `Seminar-Detailansicht`) und Vorschauseiten.

- **Varianten:**
  - *Abschnitts-Container:* weiße Fläche (`color-surface`), Rahmen `color-border`, Radius `radius-lg`, Innenabstand `space-6`, Überschrift `type-h2`.
  - *Metadaten-Block:* kompakte Schlüssel-Wert-Darstellung (`type-label` für Feldname in `color-text-secondary`, `type-body` oder Tag für Wert in `color-text`), z. B. für Zielgruppe, Gesamtdauer, Methode, Themen.
- **Zustände:** statischer Layout-Container (kein eigener Interaktionszustand).
- **Verwendete Tokens:** `color-bg`, `color-surface`, `color-border`, `color-text`, `color-text-secondary`, `type-h2`, `type-label`, `type-body`, `space-2`, `space-4`, `space-6`, `radius-lg`, `border-width`.

### 2.10 Komponenten-Mapping auf Nuxt UI v4 (`@nuxt/ui`)

Die folgende Zuordnung zeigt, auf welchen Komponenten von Nuxt UI v4 die
Grundkomponenten in M2 aufbauen (mit unseren Design-Tokens aus Abschnitt 1 als
Theming):

| Grundkomponente | Nuxt UI v4 Komponenten | Hinweise zur Umsetzung |
| --- | --- | --- |
| Navigation (Kopf- & Fußzeile) | `UHeader`, `UNavigationMenu`, `UFooter` | Aktiver Link mit `color-primary-light` / `color-primary`; Gast- und Angemeldet-Varianten |
| Button | `UButton` | Varianten `solid` (Primary/Destructive), `outline` (Secondary), `link` (Text-Link); `loading` für Ladezustand |
| Eingabefelder | `UFormField`, `UInput`, `UTextarea`, `USelectMenu` | `UFormField` verbindet Label, Hilfetext und Validierungsfehler (`aria-invalid`, `aria-describedby`); `USelectMenu` als Einzelauswahl für Methode (ohne `multiple`) und als Mehrfachauswahl für Themen (mit `multiple`) |
| Datei-Upload & Material-Liste | `UFileUpload` (+ `UButton` / Listen-Zeilen) | Upload-Bereich mit Typ-/Größenprüfung; angehängte Materialien als Liste mit Entfernen-/Öffnen-Aktion |
| Status-Badges & Themen-Tags | `UBadge` | Pill-Form (`radius-full`), Status- und Themen-Farbtokens; aktive Filter mit Schließen-Aktion |
| Karte (Baustein & Seminar) | `UCard` (+ `UBadge`, `UButton`) | Header (Icon-Badge + Themen-Tag/Status), Body (Titel, Kurzbeschreibung, Metadaten), Footer (`Details ansehen →` oder `Hinzufügen`) |
| Bausteinfolge / Schritt-Liste | `UStepper` (Durchgeh-Ansicht) & geordnete Liste auf `UCard` + `UButton` (Planungsliste) | Tastaturbedienbares Umsortieren/Entfernen und Gesamtdauer-Zeile im Seminar-Formular; Schritt-Navigation in der Seminar-Detailansicht |
| Hinweis-Banner & Leerzustand | `UAlert`, `UEmpty` | Semantische Farb-Tokens für Erfolg/Hinweis/Fehler; `UEmpty` für leere Suchergebnisse und Übersichten |
| Abschnitts-Container & Metadaten-Block | `UCard` (+ semantische `<dl>`-Struktur) | Einheitlicher Container (`color-surface`, `color-border`, `radius-lg`, `space-6`) für Formulare, Detailansichten und Vorschau |

---

## 3. Abdeckung der M2-Seiten

Die folgende Übersicht zeigt, dass die definierten Grundkomponenten alle Seiten
der Seitenstruktur (#11) abdecken, die der Durchstich M2 (#19 / #27) benötigt:

| Seite (Seitenstruktur #11) | M2-Anforderungen | Verwendete Grundkomponenten |
| --- | --- | --- |
| Startseite | G2.2, G4.1 | Navigation, Abschnitts-Container, Suchfeld (Eingabefelder), Button, Karte |
| Bausteinkatalog | G2.2, G4.1 | Navigation, Suchfeld (Eingabefelder), Karte, Themen-Tags, Hinweis/Leerzustand |
| Baustein-Detailansicht | G1.1, G2.2 | Navigation, Abschnitts-Container & Metadaten-Block, Themen-Tags, Material-Liste, Button |
| Seminarkatalog | G2.2 | Navigation, Suchfeld (Eingabefelder), Karte, Hinweis/Leerzustand |
| Seminar-Detailansicht (inkl. Online-Durchgehen) | G1.2, G1.4, G2.2, G4.6 | Navigation, Abschnitts-Container & Metadaten-Block, Bausteinfolge (Durchgeh-Ansicht), Material-Liste, Button |
| Anmelden & Registrieren | Z4 | Navigation, Abschnitts-Container, Eingabefelder (Text, Passwort), Button, Hinweis-Banner |
| Übersicht (eigene Bausteine) | G2.1 | Navigation, Button, Karte (Eigene Inhalte), Status-Badges, Leerzustand |
| Baustein erstellen | G1.1, G3.1 | Navigation, Abschnitts-Container, Eingabefelder (Text, Textarea, Zahl, Select/Mehrfachauswahl), Datei-Upload, Button, Hinweis-Banner |
| Baustein-Vorschau | G1.1, G2.1 | Navigation, Abschnitts-Container & Metadaten-Block, Themen-Tags, Material-Liste, Button (Veröffentlichen / Zurück), Hinweis-Banner |
| Übersicht (eigene Seminare) | G2.1 | Navigation, Button, Karte (Eigene Inhalte), Status-Badges, Leerzustand |
| Seminar erstellen | G1.2, G1.4, G3.4 | Navigation, Abschnitts-Container, Eingabefelder (Text, Textarea, Suchfeld), Auswahl-Karten, Bausteinfolge (Planungsliste), Button, Hinweis-Banner |
| Seminar-Vorschau | G1.2, G2.1, G4.6 | Navigation, Abschnitts-Container & Metadaten-Block, Bausteinfolge (Durchgeh-Ansicht), Material-Liste, Button (Veröffentlichen / Zurück), Hinweis-Banner |

---

## 4. Grafik und Quelle

[Designsystem in Figma (Design-MAMA)](https://www.figma.com/design/WQwmqoZAXi8lzYHCf7wASP/Design-MAMA?node-id=0-1)

![Designsystem: Navigation, Farben, Typografie und Buttons](designsystem-farben.png)

![Designsystem: Typografie, Eingabefelder, Status-Badges, Karten und Fußzeile](designsystem-komponenten.png)

---

## 5. Offene fachliche Frage

- **Mehrfachverwendung eines Bausteins innerhalb desselben Seminars (Abschnitt 2.6):** `G1.4` deckt die Wiederverwendung eines Bausteins in mehreren Seminaren ab. Noch fachlich zu klären (für Mockups `#29` bzw. M2) ist, ob derselbe Baustein auch mehrfach innerhalb desselben Seminars eingesetzt werden darf (z. B. eine Reflexionsübung zu Beginn und am Ende). Falls ja, bleibt der Button `Hinzufügen` auf der Auswahl-Karte aktiv (mit Zähler-Hinweis wie „Bereits im Seminar (1×)“); falls nein, wird er deaktiviert bzw. durch „Bereits hinzugefügt“ ersetzt.
