# Einen Baustein erstellen oder bearbeiten

Lehrende können eigene Bausteine als Entwurf speichern oder selbst veröffentlichen.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

## 1. Baustein und Materialien bearbeiten

Auch aus der Seminarplanung kannst du hier einen fehlenden Baustein anlegen. Sobald die Angaben fertig sind, geht es zu [Teil 2](#2-speichern-und-veröffentlichen).

```mermaid
flowchart TD
    A(["Meine Bausteine aufrufen"])
    B{"Angemeldet?"}
    C["Anmelden"]
    D["Übersicht<br/>(eigene Bausteine)"]
    E{"Welcher<br/>Baustein?"}
    F["Baustein erstellen"]
    G["Baustein bearbeiten"]
    H["Angaben eintragen<br/>oder ändern"]
    I{"Material<br/>bearbeiten?"}
    J["Material hochladen"]
    K{"Typ und Größe<br/>zulässig?"}
    L["Material anzeigen"]
    M["Fehler erklären"]
    N["Material entfernen"]
    O(["Speichern oder Vorschau<br/>Teil 2"])
    A --> B
    B -->|Nein| C
    B -->|Ja| D
    C --> D
    D --> E
    E -->|Neu| F
    E -->|Bestehend| G
    F --> H
    G --> H
    H --> I
    I -->|Hinzufügen| J
    I -->|Entfernen| N
    I -->|Fertig| O
    J --> K
    K -->|Ja| L
    K -->|Nein| M
    L --> I
    M --> I
    N --> I
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,O punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,F,G seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class H,J,N aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class L,M system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,E,I,K frage
```

## 2. Speichern und veröffentlichen

Aus der Vorschau kannst du den Entwurf direkt speichern. Bei einem Eingabefehler führt der Hinweis in [Teil 1](#1-baustein-und-materialien-bearbeiten) zu „Angaben eintragen oder ändern“, direkt zum markierten Feld. Bei einem Speicherfehler bleiben die Eingaben erhalten. Bei einer Aktualisierung kannst du aus der Bestätigung direkt zur [Versionsprüfung in nutzerfluss-seminar.md, Teil 1](nutzerfluss-seminar.md#1-seminar-anlegen-und-versionen-prüfen) wechseln. Einen neu erstellten Baustein übernimmst du in [nutzerfluss-seminar.md, Teil 2](nutzerfluss-seminar.md#2-bausteine-auswählen-und-zeit-planen).

```mermaid
flowchart TD
    A(["Aus dem Formular<br/>Teil 1"])
    B{"Wie weiter?"}
    C["Entwurf speichern"]
    D{"Gespeichert?"}
    E["Bestätigung<br/>Öffentliche Ansicht unverändert"]
    F["Speicherfehler<br/>Eingaben bleiben erhalten"]
    G{"Weiterarbeiten?"}
    H(["Angaben ändern<br/>Teil 1"])
    I["Baustein-Vorschau"]
    J{"Angaben gültig?"}
    K["Fehler am Feld erklären<br/>z. B. Titel fehlt"]
    L{"Wie weiter in<br/>der Vorschau?"}
    M["Baustein veröffentlichen"]
    N["Bestätigung<br/>Neue Fassung sichtbar"]
    O{"Eigene Seminare<br/>mit älterer Version?"}
    P["Betroffene eigene<br/>Seminare anzeigen"]
    Q{"Jetzt prüfen?"}
    R(["Seminar auswählen<br/>Version prüfen<br/>nutzerfluss-seminar.md<br/>Teil 1"])
    S{"Für ein Seminar<br/>neu erstellt?"}
    T(["Zurück zum Seminar<br/>Baustein hinzufügen<br/>nutzerfluss-seminar.md<br/>Teil 2"])
    Y(["Im Formular bleiben<br/>und erneut speichern"])
    X(["Markiertes Feld korrigieren<br/>Teil 1"])
    U(["Meine Bausteine"])
    V(["Meine Bausteine"])
    W(["Meine Bausteine"])
    A --> B
    B -->|Entwurf| C
    B -->|Vorschau| I
    C --> D
    D -->|Ja| E
    D -->|Nein| F
    E --> G
    G -->|Ja| H
    G -->|Nein| U
    F --> Y
    I --> L
    L -->|Bearbeiten| H
    L -->|Entwurf speichern| C
    L -->|Veröffentlichen| J
    J -->|Nein| K
    J -->|Ja| M
    K --> X
    M --> N
    N --> O
    O -->|Ja| P
    O -->|Nein| S
    P --> Q
    Q -->|Ja| R
    Q -->|Später| V
    S -->|Ja| T
    S -->|Nein| W
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,H,R,T,Y,X,U,V,W punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class I seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class C,M aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class E,F,K,N,P system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,D,G,J,L,O,Q,S frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Wenn nötig anmelden und zur aufgerufenen Ansicht zurückkehren. | Keine direkte Anforderung |
| Übersicht (eigene Bausteine) | Unter „Meine Bausteine“ Entwurf und veröffentlichte Fassung unterscheiden. Neuen oder eigenen Baustein wählen. | G2.3, G3.3 |
| Baustein erstellen | Titel, Beschreibung, Lernziel, Thema, Methode, Dauer in Minuten und Ablauf eintragen. | G1.1, G3.1 |
| Baustein bearbeiten | Die Angaben eines eigenen Bausteins ändern. | G1.1, G3.3 |
| Baustein erstellen / Baustein bearbeiten | Vorhandenes Material direkt entfernen oder neues hochladen. Beim Hochladen Dateityp und Größe prüfen lassen und bei Fehlern die Auswahl korrigieren. | G3.2, G3.9 |
| Baustein erstellen / Baustein bearbeiten | Im Formular als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. Bei einem Speicherfehler bleiben die Eingaben im Formular erhalten. | G3.10, G2.4 |
| Baustein-Vorschau | Inhalt vor der Veröffentlichung prüfen. Bei ungültigen Eingaben den Hinweis am betroffenen Feld lesen und unter „Angaben eintragen oder ändern“ korrigieren. | G3.9, G3.11 |
| Baustein-Vorschau | Zum Bearbeiten zurückkehren, direkt als Entwurf speichern oder die erste bzw. aktualisierte Fassung veröffentlichen. Die Bestätigung abwarten. | G2.1, G2.5, G2.4, G3.10 |
| Baustein-Vorschau | Nach einer Aktualisierung nennt die Bestätigung die eigenen betroffenen Seminare. Ein Seminar auswählen oder die Prüfung verschieben. | G1.5, G1.7, G2.5 |
| Bausteinversion prüfen | Im [Seminar](nutzerfluss-seminar.md) über die Version entscheiden. | G1.6 |
| Seminar erstellen / Seminar bearbeiten | Nach Veröffentlichung eines fehlenden Bausteins zur begonnenen Seminarplanung zurückkehren und ihn hinzufügen. | G3.4 |
| Übersicht (eigene Bausteine) | Den neuen Status unter „Meine Bausteine“ sehen. | G2.3 |
