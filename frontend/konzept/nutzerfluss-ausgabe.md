# Inhalte drucken und ausgeben

Gäste und Lehrende können veröffentlichte Inhalte ausgeben. Wer bereits über die [Suche](nutzerfluss-suche.md) einen Treffer geöffnet hat, steigt direkt bei der jeweiligen Detailansicht ein.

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
    N --> P
    O --> P
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,P punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,E,F,I,J,K,L,M,N,O seite
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,G,H frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Startseite | Ohne Anmeldung den gewünschten Katalog öffnen. | G2.2 |
| Bausteinkatalog / Seminarkatalog | Einen veröffentlichten Treffer öffnen. | G2.2, G4.1 |
| Baustein-Detailansicht / Seminar-Detailansicht | Druckansicht oder Export wählen oder den Direktlink kopieren und weitergeben. | G4.5, G4.7, G4.8, G4.9 |
| Druckansicht (Karteikarte) | Einen einzelnen Baustein für die Nutzung ohne Plattform drucken. | G4.9, G4.10 |
| Druckansicht/Handout | Seminarablauf, Zeiten und Anleitungen für die Nutzung ohne Plattform drucken. | G4.8, G4.10 |
| Export | Eine bearbeitbare Datei ausgeben. Das Format ist noch offen. | G4.7 |
| Seminar-Detailansicht | Das Seminar online in der vorgesehenen Reihenfolge durchgehen. | G4.6 |
