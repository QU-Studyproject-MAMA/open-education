# Ein Seminar zusammenstellen oder bearbeiten

Lehrende stellen ein Seminar aus wiederverwendbaren Bausteinen zusammen. Änderungen der Dauer gelten nur für das aktuelle Seminar.

```mermaid
flowchart TD
    A(["Anmelden"])
    B["Meine Seminare öffnen"]
    C{"Gewünschte Aktion?"}
    D["Seminar erstellen"]
    E["Seminar bearbeiten"]
    F["Seminarinformationen eingeben"]
    G{"Neue Bausteinversion verfügbar?"}
    H["Bausteinversion prüfen"]
    I{"Neue Version übernehmen?"}
    J["Bausteinversion aktualisieren"]
    K["Bisherige Version behalten"]
    L["Zusammenstellung bearbeiten"]
    M["Bausteinsuche öffnen"]
    N["Suche und Filter verwenden"]
    O{"Passende Bausteine gefunden?"}
    P["Baustein hinzufügen"]
    Q["Gesamtdauer aktualisieren"]
    R{"Weitere Bausteine hinzufügen?"}
    S{"Gewünschte Aktion im Formular?"}
    T["Baustein entfernen"]
    U["Reihenfolge und Dauer anpassen"]
    V["Gesamtdauer prüfen"]
    W{"Zeitüberschreitung?"}
    X["Hinweis anzeigen"]
    Y{"Anpassen?"}
    Z["Seminar-Vorschau"]
    AA{"Veröffentlichen?"}
    AB{"Weiterarbeiten?"}
    AC["Entwurf speichern"]
    AD["Seminar veröffentlichen"]
    AE["Veröffentlichung bestätigen"]
    AG["Speichern bestätigen"]
    AH{"Suche fortsetzen?"}
    AF(["Meine Seminare"])
    A --> B
    B --> C
    C -->|Neu| D
    C -->|Bestehend| E
    D --> F
    E --> G
    G -->|Ja| H
    G -->|Nein| L
    H --> I
    I -->|Ja| J
    I -->|Nein| K
    J --> L
    K --> L
    F -->|Bausteine suchen| M
    F -->|Zwischenspeichern| AC
    M --> N
    N --> O
    O -->|Nein| AH
    AH -->|Ja| N
    AH -->|Nein, zurück zum Formular| L
    O -->|Ja| P
    P --> Q
    Q --> R
    R -->|Ja| M
    R -->|Nein| L
    L --> S
    S -->|Hinzufügen| M
    S -->|Entfernen| T
    S -->|Anpassen| U
    S -->|Zwischenspeichern| AC
    S -->|Zur Vorschau| V
    T --> L
    U --> L
    V --> W
    W -->|Ja| X
    W -->|Nein| Z
    X --> Y
    Y -->|Ja| L
    Y -->|Nein| Z
    Z --> AA
    AA -->|Nein| L
    AA -->|Ja| AD
    AC --> AG
    AG --> AB
    AB -->|Ja| L
    AB -->|Nein| AF
    AD --> AE
    AE --> AF
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,AF punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class B,D,E,F,H,J,K,L,M,N,P,T,U,Z,AC,AD seite
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class Q,V,X,AE,AG system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class C,G,I,O,R,S,W,Y,AA,AB,AH frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Mit dem eigenen Konto anmelden. | Keine direkte Anforderung |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ ein Seminar anlegen oder einen Entwurf bzw. ein veröffentlichtes Seminar auswählen. | G2.3 |
| Seminar erstellen | Seminarinformationen eintragen und die Bausteinfolge zusammenstellen. | G1.2 |
| Seminar bearbeiten | Bei einer neueren Bausteinversion die Prüfung öffnen. Veröffentlichte Seminare ändern sich nicht automatisch. | G1.5, G1.7 |
| Bausteinversion prüfen | Version und Anpassungen vergleichen. Die neue Version übernehmen oder die bisherige behalten. | G1.6, G1.7 |
| Seminar erstellen / Seminar bearbeiten | Nach Methode, Dauer oder beidem filtern. Bei fehlenden Treffern aktive Filter prüfen und die Suche anpassen oder zum Formular zurückkehren. | G3.4, G4.1, G4.2, G4.3, G4.4, G4.11 |
| Seminar erstellen / Seminar bearbeiten | Im Formular auch ohne Suchtreffer als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. | G3.10, G2.4 |
| Seminar erstellen / Seminar bearbeiten | Gefundene Bausteine auch in mehreren Seminaren verwenden. Hinzugefügte Bausteine erkennen, weitere auswählen oder vorhandene entfernen. | G1.4, G3.4, G3.8 |
| Seminar erstellen / Seminar bearbeiten | Reihenfolge ändern und Dauer für dieses Seminar anpassen. Die ursprüngliche Dauer des Bausteins bleibt erhalten. | G1.2, G3.5, G3.6 |
| Seminar erstellen / Seminar bearbeiten | Aktualisierte Gesamtdauer prüfen. Bei einer Überschreitung die Zusammenstellung anpassen oder zur Vorschau weitergehen. | G3.7 |
| Seminar-Vorschau | Das Ergebnis prüfen und bei Bedarf zur Zusammenstellung zurückkehren. | G3.11 |
| Seminar-Vorschau | Die erste bzw. aktualisierte Fassung selbst veröffentlichen und die Bestätigung lesen. | G2.1, G2.5, G2.4 |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ den aktuellen Status sehen. | G2.3 |
