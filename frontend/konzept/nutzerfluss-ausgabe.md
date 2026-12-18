# Inhalte drucken und ausgeben

Gäste und Lehrende können veröffentlichte Inhalte ausgeben. Wer bereits über die [Suche](nutzerfluss-suche.md) einen Treffer geöffnet hat, steigt direkt bei der jeweiligen Detailansicht ein.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

```mermaid
flowchart TD
    A(["Startseite"])
    B{"Was soll betrachtet werden?"}
    C["Bausteinkatalog"]
    D["Seminarkatalog"]
    E["Baustein-Detailansicht"]
    F["Seminar-Detailansicht"]
    G{"Gewünschte Ausgabe?"}
    H{"Gewünschte Ausgabe?"}
    I["Druckansicht (Karteikarte)"]
    J["Druckansicht/Handout"]
    K["Drucken"]
    L["Export"]
    M["Bearbeitbare Datei exportieren"]
    N["Direktlink kopieren"]
    O["Seminar online durchgehen"]
    P(["Fertig"])
    DL(["Direktlink öffnen"])
    OK{"Welche Fassung ist veröffentlicht?"}
    INFO["Erst nach Veröffentlichung sichtbar"]
    TR["Link weitergeben"]
    DL --> OK
    OK -->|Baustein| E
    OK -->|Seminar| F
    OK -->|Nur Entwurf| INFO
    INFO --> P
    A --> B
    B -->|Baustein| C
    B -->|Seminar| D
    C --> E
    D --> F
    E --> G
    F --> H
    G -->|Drucken| I
    G -->|Exportieren| L
    G -->|Teilen| N
    H -->|Drucken| J
    H -->|Exportieren| L
    H -->|Teilen| N
    H -->|Online ansehen| O
    I --> K
    J --> K
    K --> P
    L --> M
    M --> P
    N --> TR
    TR --> P
    O --> P
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,P,DL punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,E,F,I,J,L seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class K,M,N,O,TR aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class INFO system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,G,H,OK frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Baustein-Detailansicht / Seminar-Detailansicht | Nach dem Teilen beginnt der Weg des Gasts bei „Direktlink öffnen“. Während einer Überarbeitung öffnet der Link die zuletzt veröffentlichte Fassung. Ohne veröffentlichte Fassung erscheint nur ein Hinweis. | G2.2, G4.5 |
| Startseite | Ohne Anmeldung den gewünschten Katalog öffnen. | G2.2 |
| Bausteinkatalog / Seminarkatalog | Einen veröffentlichten Treffer öffnen. | G2.2, G4.1 |
| Baustein-Detailansicht / Seminar-Detailansicht | Druckansicht oder Export wählen oder den Direktlink kopieren und weitergeben. | G4.5, G4.7, G4.8, G4.9 |
| Druckansicht (Karteikarte) | Einen einzelnen Baustein für die Nutzung ohne Plattform drucken. | G4.9, G4.10 |
| Druckansicht/Handout | Seminarablauf, Zeiten und Anleitungen für die Nutzung ohne Plattform drucken. | G4.8, G4.10 |
| Export | Eine in Word oder LibreOffice bearbeitbare Datei ausgeben. Das Format ist noch offen. | G4.7 |
| Seminar-Detailansicht | Das Seminar online in der vorgesehenen Reihenfolge durchgehen. | G4.6 |
