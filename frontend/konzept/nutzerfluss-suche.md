# Inhalte finden und ansehen

Lehrende und Gäste finden veröffentlichte Inhalte auch ohne Anmeldung. Die [Ausgabe](nutzerfluss-ausgabe.md) beginnt anschließend in der bereits geöffneten Detailansicht.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

```mermaid
flowchart TD
    A(["Startseite"])
    B{"Was wird gesucht?"}
    C["Bausteinkatalog"]
    D["Seminarkatalog"]
    E["Suchbegriff für Bausteine eingeben"]
    F{"Filter verwenden?"}
    G["Nach Methode, maximaler Dauer oder Thema filtern"]
    H["Aktive Filter anzeigen"]
    I["Veröffentlichte Bausteine anzeigen"]
    J["Suchbegriff für Seminare eingeben"]
    K["Veröffentlichte Seminare anzeigen"]
    L{"Bausteine gefunden?"}
    M["Keine Treffer – Suche anpassen"]
    N["Baustein auswählen"]
    O["Baustein-Detailansicht"]
    P{"Seminare gefunden?"}
    Q["Keine Treffer – Suche anpassen"]
    R["Seminar auswählen"]
    S["Seminar-Detailansicht"]
    T["Informationen und Materialien ansehen"]
    U["Seminarablauf und Bausteine ansehen"]
    V{"Weitere Aktion?"}
    W["Zum Nutzerfluss Drucken und Ausgeben"]
    X(["Fertig"])
    DL(["Direktlink öffnen"])
    OK{"Welche Fassung ist veröffentlicht?"}
    INFO["Erst nach Veröffentlichung sichtbar"]
    FA{"Aktive Filter?"}
    FB["Filter entfernen"]
    DL --> OK
    OK -->|Baustein| O
    OK -->|Seminar| S
    OK -->|Nur Entwurf| INFO
    INFO --> X
    A --> B
    B -->|Baustein| C
    B -->|Seminar| D
    C --> E
    E --> F
    F -->|Ja| G
    F -->|Nein| I
    G --> H
    H --> I
    D --> J
    J --> K
    I --> L
    L -->|Nein| M
    L -->|Ja| N
    M --> FA
    FA -->|Ja| FB
    FB --> I
    FA -->|Nein| E
    N --> O
    O --> T
    K --> P
    P -->|Nein| Q
    P -->|Ja| R
    Q --> J
    R --> S
    S --> U
    T --> V
    U --> V
    V -->|Weitersuchen| B
    V -->|Ausgeben oder teilen| W
    V -->|Beenden| X
    W --> X
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,X,DL punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,O,S seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class E,G,J,N,R,T,U,W,FB aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class H,I,K,M,Q,INFO system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,F,L,P,V,FA,OK frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Baustein-Detailansicht / Seminar-Detailansicht | Direktlink ohne Anmeldung öffnen. Während einer Überarbeitung öffnet der Link die zuletzt veröffentlichte Fassung. Ohne veröffentlichte Fassung erscheint nur ein Hinweis. | G2.2, G4.5 |
| Startseite | Ohne Anmeldung zwischen Bausteinen und Seminaren wählen. | G2.2 |
| Bausteinkatalog | Angemeldet oder als Gast suchen. Nach Methode, maximaler Dauer oder Thema filtern. Methode und Dauer lassen sich kombinieren. „Höchstens 15 Minuten“ umfasst auch kürzere Treffer. Aktive Filter und veröffentlichte Treffer ansehen. Bei fehlenden Treffern Filter entfernen oder den Suchbegriff ändern. | G2.2, G4.1, G4.2, G4.3, G4.4, G4.11, [Themenfilter](nutzerfluss.md#entscheidungen) |
| Seminarkatalog | Nach veröffentlichten Seminaren suchen. Bei fehlenden Treffern den Suchbegriff ändern. | G2.2, G4.1, G4.11 |
| Baustein-Detailansicht | Den gewählten Baustein mit seinen Angaben, Materialien, Voraussetzungen und der Lizenz ansehen. | G1.1, G1.3, G1.8 |
| Seminar-Detailansicht | Ablauf, Bausteinfolge, Materialien, Voraussetzungen, Versionen, Anpassungen und Lizenz ansehen. | G1.2, G1.3, G1.7, G1.8 |
| Baustein-Detailansicht / Seminar-Detailansicht | Weitersuchen, zur Ausgabe wechseln, einen Direktlink teilen oder die Ansicht verlassen. | G4.1, G4.5, G4.7, G4.8, G4.9 |
