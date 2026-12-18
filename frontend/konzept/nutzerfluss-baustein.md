# Einen Baustein erstellen oder bearbeiten

Lehrende können eigene Bausteine als Entwurf speichern oder selbst veröffentlichen.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

```mermaid
flowchart TD
    A(["Meine Bausteine aufrufen"])
    AUTH{"Angemeldet?"}
    LOGIN["Anmelden"]
    B["Meine Bausteine öffnen"]
    C{"Welcher Baustein?"}
    D["Baustein erstellen"]
    E["Baustein bearbeiten"]
    F["Bausteininformationen eingeben oder ändern"]
    G{"Gewünschte Aktion im Formular?"}
    H["Material hochladen"]
    I{"Dateityp und Größe zulässig?"}
    J["Fehler beim Hochladen erklären"]
    K["Material anzeigen"]
    L{"Weiterarbeiten?"}
    M["Vorhandenes Material entfernen"]
    N["Baustein-Vorschau"]
    O{"Eingabefelder gültig?"}
    P["Fehlerhafte Eingaben erklären"]
    Q{"Veröffentlichen?"}
    R["Entwurf speichern"]
    S["Baustein veröffentlichen"]
    T["Veröffentlichung bestätigen – neue Fassung sichtbar"]
    V["Entwurf gespeichert – öffentliche Ansicht unverändert"]
    U(["Meine Bausteine"])
    SAVE{"Gespeichert?"}
    ERR["Speichern fehlgeschlagen – Eingaben bleiben erhalten"]
    CH{"Nutzen eigene Seminare eine ältere Fassung?"}
    LIST["Betroffene eigene Seminare anzeigen"]
    PICK{"Jetzt ein Seminar prüfen?"}
    CHECK(["Bausteinversion prüfen"])
    FROM{"Aus der Seminarplanung gekommen?"}
    BACK(["Zurück zum Seminar und Baustein hinzufügen"])
    A --> AUTH
    AUTH -->|Nein| LOGIN
    LOGIN --> B
    AUTH -->|Ja| B
    B --> C
    C -->|Neu| D
    C -->|Eigener Baustein| E
    D --> F
    E --> F
    F --> G
    G -->|Material hinzufügen| H
    G -->|Material entfernen| M
    G -->|Zwischenspeichern| R
    G -->|Vorschau| N
    H --> I
    I -->|Nein| J
    I -->|Ja| K
    J --> G
    K --> G
    L -->|Ja| F
    L -->|Nein| U
    M --> G
    N --> O
    O -->|Nein| P
    O -->|Ja| Q
    P --> F
    Q -->|Nein| F
    Q -->|Ja| S
    R --> SAVE
    SAVE -->|Ja| V
    SAVE -->|Nein| ERR
    ERR --> F
    V --> L
    S --> T
    T --> CH
    CH -->|Ja| LIST
    LIST --> PICK
    PICK -->|Ja| CHECK
    PICK -->|Später| U
    CH -->|Nein| FROM
    FROM -->|Nein| U
    FROM -->|Ja| BACK
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,U,CHECK,BACK punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class LOGIN,B,D,E,N seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class F,H,M,R,S aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class J,K,P,T,V,ERR,LIST system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class AUTH,C,G,I,L,O,Q,SAVE,CH,PICK,FROM frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Wenn nötig anmelden und zur aufgerufenen Ansicht zurückkehren. | Keine direkte Anforderung |
| Übersicht (eigene Bausteine) | Unter „Meine Bausteine“ Entwurf und veröffentlichte Fassung unterscheiden. Neuen oder eigenen Baustein wählen. | G2.3, G3.3 |
| Baustein erstellen | Titel, Thema, Methode, Dauer in Minuten und Ablauf eintragen. | G1.1, G3.1 |
| Baustein bearbeiten | Die Angaben eines eigenen Bausteins ändern. | G1.1, G3.3 |
| Baustein erstellen / Baustein bearbeiten | Vorhandenes Material direkt entfernen oder neues hochladen. Beim Hochladen Dateityp und Größe prüfen lassen und bei Fehlern die Auswahl korrigieren. | G3.2, G3.9 |
| Baustein erstellen / Baustein bearbeiten | Im Formular als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. Bei einem Speicherfehler bleiben die Eingaben im Formular erhalten. | G3.10, G2.4 |
| Baustein-Vorschau | Inhalt vor der Veröffentlichung prüfen. Bei ungültigen Eingaben den Hinweis lesen und im Formular nachbessern. | G3.9, G3.11 |
| Baustein-Vorschau | Zum Formular zurückkehren oder die erste bzw. aktualisierte Fassung selbst veröffentlichen und die Bestätigung lesen. | G2.1, G2.5, G2.4 |
| Baustein-Vorschau | Nach einer Aktualisierung nennt die Bestätigung die eigenen betroffenen Seminare. Ein Seminar auswählen oder die Prüfung verschieben. | G1.5, G1.7, G2.5 |
| Bausteinversion prüfen | Im [Seminar](nutzerfluss-seminar.md) über die Version entscheiden. | G1.6 |
| Seminar erstellen / Seminar bearbeiten | Nach Veröffentlichung eines fehlenden Bausteins zur begonnenen Seminarplanung zurückkehren und ihn hinzufügen. | G3.4 |
| Übersicht (eigene Bausteine) | Den neuen Status unter „Meine Bausteine“ sehen. | G2.3 |
