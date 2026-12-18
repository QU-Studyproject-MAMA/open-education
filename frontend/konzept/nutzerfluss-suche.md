# Inhalte finden und ansehen

Lehrende und Gäste finden veröffentlichte Inhalte auch ohne Anmeldung. Die [Ausgabe](nutzerfluss-ausgabe.md) beginnt anschließend in der bereits geöffneten Detailansicht.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

## 1. Suchen und filtern

Seminare findest du über den Suchbegriff. Nur bei Bausteinen kannst du zusätzlich nach Methode, maximaler Dauer und Thema filtern. Für Aufgabe 4 kombinierst du „Moderierte Diskussion“ mit „höchstens 15 Minuten“. Entfernst du nur die Dauer, bleibt die Methode aktiv. Die Auswahl führt zu [Teil 2](#2-auswählen-und-ansehen). Ohne passenden Treffer kannst du zur [Seminarplanung in nutzerfluss-seminar.md, Teil 2](nutzerfluss-seminar.md#2-bausteine-auswählen-und-zeit-planen) zurückkehren.

```mermaid
flowchart TD
    A(["Startseite"])
    B{"Was suchen?"}
    C["Bausteinkatalog"]
    D["Seminarkatalog"]
    E(["Aus der Seminarplanung<br/>nutzerfluss-seminar.md<br/>Teil 2"])
    F["Suchbegriff eingeben<br/>oder ändern"]
    G["Optional filtern<br/>Methode, maximale Dauer, Thema"]
    H["Aktive Filter und Treffer<br/>oder „Keine Treffer“ anzeigen"]
    I{"Passender Baustein<br/>gefunden?"}
    K{"Wie weiter?"}
    L["Filter ändern, einzeln<br/>entfernen oder alle zurücksetzen"]
    M(["Zurück zum Katalog<br/>oder zur Seminarplanung<br/>nutzerfluss-seminar.md<br/>Teil 2"])
    N["Suchbegriff eingeben<br/>oder ändern"]
    O["Seminare oder<br/>„Keine Treffer“ anzeigen"]
    P{"Passendes Seminar<br/>gefunden?"}
    R["Baustein auswählen"]
    S["Seminar auswählen"]
    T(["Auswahl öffnen<br/>Teil 2"])
    A --> B
    B -->|Baustein| C
    B -->|Seminar| D
    E --> F
    C --> F
    F --> G
    G --> H
    H --> I
    I -->|Ja| R
    I -->|Nein| K
    K -->|Filter| L
    K -->|Suchbegriff| F
    K -->|Abbrechen| M
    L --> H
    D --> N
    N --> O
    O --> P
    P -->|Ja| S
    P -->|Nein| N
    R --> T
    S --> T
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,E,M,T punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class F,G,L,N,R,S aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class H,O system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,I,K,P frage
```

## 2. Auswählen und ansehen

Aus der [Seminarplanung in nutzerfluss-seminar.md, Teil 2](nutzerfluss-seminar.md#2-bausteine-auswählen-und-zeit-planen) gelangst du mit dem gewählten Baustein zurück zum begonnenen Seminar. Im Katalog öffnest du die Detailansicht. Ein Direktlink zeigt Gästen die zuletzt veröffentlichte Fassung. Von dort kannst du über [nutzerfluss-ausgabe.md](nutzerfluss-ausgabe.md) Inhalte ausgeben oder teilen oder in [Teil 1](#1-suchen-und-filtern) weitersuchen.

```mermaid
flowchart TD
    A(["Aus der Suche<br/>Teil 1"])
    B{"Wo hast du<br/>gesucht?"}
    C["Baustein zum Seminar<br/>hinzufügen"]
    D(["Zurück zum Seminar<br/>Gesamtdauer aktualisieren<br/>nutzerfluss-seminar.md<br/>Teil 2"])
    E(["Direktlink öffnen"])
    F{"Öffentliche Fassung<br/>vorhanden?"}
    G["Erst nach Veröffentlichung<br/>sichtbar"]
    H{"Welcher Inhalt?"}
    I["Baustein-Detailansicht"]
    J["Seminar-Detailansicht"]
    K["Angaben und Materialien<br/>ansehen"]
    L["Zielgruppe, Lernziel, Ablauf<br/>und Bausteine ansehen"]
    M{"Wie weiter?"}
    N(["Weitersuchen<br/>Teil 1"])
    O(["Ausgeben oder teilen<br/>nutzerfluss-ausgabe.md"])
    P(["Fertig"])
    A --> B
    B -->|Seminarplanung| C
    B -->|Katalog| H
    C --> D
    E --> F
    F -->|Ja| H
    F -->|Nein| G
    H -->|Baustein| I
    H -->|Seminar| J
    I --> K
    J --> L
    K --> M
    L --> M
    M --> N
    M --> O
    M --> P
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,D,E,N,O,P punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class I,J seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class C,K,L aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class G system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,F,H,M frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Baustein-Detailansicht / Seminar-Detailansicht | Direktlink ohne Anmeldung öffnen. Während einer Überarbeitung öffnet der Link die zuletzt veröffentlichte Fassung. Ohne veröffentlichte Fassung erscheint nur ein Hinweis. | G2.2, G4.5 |
| Startseite | Ohne Anmeldung zwischen Bausteinen und Seminaren wählen. | G2.2 |
| Bausteinkatalog | Angemeldet oder als Gast suchen. Nach Methode, maximaler Dauer oder Thema filtern. Methode und Dauer lassen sich kombinieren. „Höchstens 15 Minuten“ umfasst auch kürzere Treffer. Aktive Filter und veröffentlichte Treffer ansehen. Bei fehlenden oder unpassenden Treffern einzelne Filter entfernen, alle zurücksetzen oder den Suchbegriff ändern. Die Ergebnisse werden aktualisiert. | G2.2, G4.1, G4.2, G4.3, G4.4, G4.11, [Themenfilter](nutzerfluss.md#entscheidungen) |
| Seminar erstellen / Seminar bearbeiten | Aus der Bausteinsuche die Auswahl in das begonnene Seminar übernehmen. Die Gesamtdauer wird aktualisiert. | G3.4, G3.7 |
| Seminarkatalog | Veröffentlichte Seminare ausschließlich per Suchbegriff suchen. Bei fehlenden oder unpassenden Treffern den Suchbegriff ändern. | G2.2, G4.1, G4.11 |
| Baustein-Detailansicht | Den gewählten Baustein mit seinen Angaben, Materialien, Voraussetzungen und der Lizenz ansehen. | G1.1, G1.3, G1.8 |
| Seminar-Detailansicht | Titel, Zielgruppe, Lernziel, geplante Dauer, Ablauf, Bausteinfolge, Materialien, Voraussetzungen, Versionen, Anpassungen und Lizenz ansehen. | G1.2, G1.3, G1.7, G1.8 |
| Baustein-Detailansicht / Seminar-Detailansicht | Weitersuchen, zur Ausgabe wechseln, einen Direktlink teilen oder die Ansicht verlassen. | G4.1, G4.5, G4.7, G4.8, G4.9 |
