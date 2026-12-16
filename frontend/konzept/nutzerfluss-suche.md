# Inhalte finden und ansehen

Gäste finden ohne Anmeldung ausschließlich veröffentlichte Inhalte. Die [Ausgabe](nutzerfluss-ausgabe.md) beginnt anschließend in der bereits geöffneten Detailansicht.

```mermaid
flowchart TD
    A(["Startseite ohne Anmeldung"])
    B{"Was wird gesucht?"}
    C["Bausteinkatalog"]
    D["Seminarkatalog"]
    E["Suchbegriff für Bausteine eingeben"]
    F{"Filter verwenden?"}
    G["Methode, Dauer oder beides auswählen"]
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
    M --> E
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
    class A,X punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,E,G,J,N,O,R,S,T,U,W seite
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class H,I,K,M,Q system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,F,L,P,V frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Startseite | Ohne Anmeldung zwischen Bausteinen und Seminaren wählen. | G2.2 |
| Bausteinkatalog | Suchbegriff eingeben. Optional nach Methode, Dauer oder beidem filtern. Aktive Filter und veröffentlichte Treffer ansehen. Bei fehlenden Treffern die Suche anpassen. | G2.2, G4.1, G4.2, G4.3, G4.4, G4.11 |
| Seminarkatalog | Nach veröffentlichten Seminaren suchen. Bei fehlenden Treffern den Suchbegriff ändern. | G2.2, G4.1, G4.11 |
| Baustein-Detailansicht | Den gewählten Baustein mit seinen Angaben, Materialien, Voraussetzungen und der Lizenz ansehen. | G1.1, G1.3, G1.8 |
| Seminar-Detailansicht | Ablauf, Bausteinfolge, Materialien, Voraussetzungen, Versionen, Anpassungen und Lizenz ansehen. | G1.2, G1.3, G1.7, G1.8 |
| Baustein-Detailansicht / Seminar-Detailansicht | Weitersuchen, zur Ausgabe wechseln, einen Direktlink teilen oder die Ansicht verlassen. | G4.1, G4.5, G4.7, G4.8, G4.9 |
