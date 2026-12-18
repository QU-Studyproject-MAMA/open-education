# Inhalte drucken und ausgeben

Gäste und Lehrende können veröffentlichte Inhalte ausgeben. Wer bereits über die [Suche](nutzerfluss-suche.md) einen Treffer geöffnet hat, steigt direkt bei der jeweiligen Detailansicht ein.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

## Druck, Export und Weitergabe

Wer einen Direktlink erhält, steigt ohne Anmeldung ein. Bei der Online-Ansicht eines Seminars lassen sich die Bausteine der Reihe nach durchgehen.

```mermaid
flowchart TD
    A(["Startseite"])
    B{"Welcher Katalog?"}
    C["Bausteinkatalog"]
    D["Seminarkatalog"]
    E(["Direktlink öffnen"])
    F{"Veröffentlicht?"}
    G["Erst nach Veröffentlichung<br/>sichtbar"]
    H["Baustein-Detailansicht<br/>oder Seminar-Detailansicht"]
    I{"Was möchtest<br/>du tun?"}
    J["Drucken"]
    K{"Welcher Inhalt?"}
    L["Druckansicht (Karteikarte)"]
    M["Druckansicht/Handout"]
    N["Druck starten"]
    O["„Export“ anklicken"]
    U["Format auswählen"]
    P["Bearbeitbare Datei<br/>exportieren"]
    Q["Direktlink kopieren"]
    R["Link weitergeben"]
    S["Seminar online<br/>durchgehen"]
    T(["Fertig"])
    A --> B
    B -->|Baustein| C
    B -->|Seminar| D
    C --> H
    D --> H
    E --> F
    F -->|Nein| G
    F -->|Ja| H
    H --> I
    I --> J
    I --> O
    I --> Q
    I -->|Nur Seminar| S
    J --> K
    K -->|Baustein| L
    K -->|Seminar| M
    L --> N
    M --> N
    N --> T
    O --> U
    U --> P
    P --> T
    Q --> R
    R --> T
    S --> T
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,E,T punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,H,L,M seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class J,N,O,U,P,Q,R,S aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class G system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,F,I,K frage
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
| Export | „Export“ anklicken, das Format auswählen und eine in Word oder LibreOffice bearbeitbare Datei ausgeben. Welche Formate zur Wahl stehen, ist noch offen. | G4.7 |
| Seminar-Detailansicht | Das Seminar online in der vorgesehenen Reihenfolge durchgehen. | G4.6 |
