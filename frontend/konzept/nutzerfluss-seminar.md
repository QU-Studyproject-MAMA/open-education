# Ein Seminar zusammenstellen oder bearbeiten

Lehrende stellen ein Seminar aus wiederverwendbaren Bausteinen zusammen. Änderungen der Dauer gelten nur für das aktuelle Seminar.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

```mermaid
flowchart TD
    A(["Meine Seminare aufrufen"])
    AUTH{"Angemeldet?"}
    LOGIN["Anmelden"]
    B["Meine Seminare öffnen"]
    C{"Gewünschte Aktion?"}
    D["Seminar erstellen"]
    E["Seminar bearbeiten"]
    F["Titel, Zielgruppe, Lernziel und geplante Dauer in Minuten eingeben"]
    G{"Neue Bausteinversion verfügbar?"}
    H["Bausteinversion prüfen"]
    I{"Neue Version übernehmen?"}
    J["Bausteinversion aktualisieren"]
    K["Bisherige Version behalten"]
    L["Zusammenstellung bearbeiten"]
    M["Bausteinsuche öffnen"]
    N["Nach Methode, maximaler Dauer oder Thema filtern"]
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
    AE["Veröffentlichung bestätigen – neue Fassung sichtbar"]
    AG["Entwurf gespeichert – öffentliche Ansicht unverändert"]
    AH{"Kein Treffer – wie weiter?"}
    AF(["Meine Seminare"])
    LINK(["Seminar in der Veröffentlichungsbestätigung auswählen"])
    CLEAR["Filter entfernen"]
    NEW["Baustein erstellen"]
    PUB["Im Baustein-Fluss veröffentlichen"]
    RET["Zurück zum begonnenen Seminar"]
    VALID{"Angaben vollständig?"}
    MSG["Fehlende Angaben anzeigen"]
    SAVE{"Gespeichert?"}
    ERR["Speichern fehlgeschlagen – Eingaben bleiben erhalten"]
    A --> AUTH
    AUTH -->|Nein| LOGIN
    LOGIN --> B
    AUTH -->|Ja| B
    B --> C
    C -->|Neu| D
    C -->|Bestehend| E
    D --> F
    E --> G
    LINK --> H
    G -->|Ja| H
    G -->|Nein| L
    H --> I
    I -->|Ja| J
    I -->|Nein| K
    J --> L
    K --> L
    F -->|Bausteine suchen| M
    F -->|Zur Zusammenstellung| L
    F -->|Zwischenspeichern| AC
    M --> N
    N --> O
    O -->|Nein| AH
    AH -->|Suche ändern| N
    AH -->|Mit aktiven Filtern| CLEAR
    CLEAR --> N
    AH -->|Baustein fehlt| NEW
    NEW --> PUB
    PUB --> RET
    RET --> P
    AH -->|Zurück zum Formular| L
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
    S -->|Seminarangaben ändern| F
    S -->|Zur Vorschau| VALID
    VALID -->|Nein| MSG
    MSG --> F
    VALID -->|Ja| V
    T --> L
    U --> L
    V --> W
    W -->|Ja| X
    W -->|Nein| Z
    X --> Y
    Y -->|Ja| U
    Y -->|Nein| Z
    Z --> AA
    AA -->|Nein| L
    AA -->|Ja| AD
    AC --> SAVE
    SAVE -->|Ja| AG
    SAVE -->|Nein| ERR
    ERR --> L
    AG --> AB
    AB -->|Ja| L
    AB -->|Nein| AF
    AD --> AE
    AE --> AF
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,AF,LINK punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class LOGIN,B,D,E,H,Z,NEW seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class F,J,K,L,M,N,P,T,U,AC,AD,CLEAR,PUB,RET aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class Q,V,X,AE,AG,MSG,ERR system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class AUTH,C,G,I,O,R,S,W,Y,AA,AB,AH,VALID,SAVE frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Wenn nötig anmelden und zur aufgerufenen Ansicht zurückkehren. | Keine direkte Anforderung |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ ein Seminar anlegen oder die veröffentlichte Fassung und einen neueren Entwurf unterscheiden. | G2.3 |
| Seminar erstellen / Seminar bearbeiten | Titel, Zielgruppe, Lernziel und geplante Dauer in Minuten eintragen. Vor der Vorschau fehlende Angaben ergänzen. | G1.2, G3.7, G3.9 |
| Seminar bearbeiten | Bei einer neueren Bausteinversion die Prüfung öffnen. Veröffentlichte Seminare ändern sich nicht automatisch. | G1.5, G1.7 |
| Bausteinversion prüfen | Aus dem Seminar oder der [Bestätigung einer Bausteinaktualisierung](nutzerfluss-baustein.md) Version und Anpassungen vergleichen. Die neue Version übernehmen oder die bisherige behalten. | G1.6, G1.7 |
| Seminar erstellen / Seminar bearbeiten | Nach Methode, maximaler Dauer oder Thema filtern. Methode und Dauer lassen sich kombinieren. Bei fehlenden Treffern Filter entfernen, Suche ändern oder zum Formular zurückkehren. | G3.4, G4.1, G4.2, G4.3, G4.4, G4.11, [Themenfilter](nutzerfluss.md#entscheidungen) |
| Baustein erstellen / Baustein-Vorschau | Fehlenden [Baustein erstellen und veröffentlichen](nutzerfluss-baustein.md), zur begonnenen Planung zurückkehren und den Baustein hinzufügen. | G3.1, G2.1, G3.4 |
| Seminar erstellen / Seminar bearbeiten | Im Formular auch ohne Suchtreffer als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. Bei einem Speicherfehler bleiben die Eingaben im Formular erhalten. | G3.10, G2.4 |
| Seminar erstellen / Seminar bearbeiten | Gefundene Bausteine auch in mehreren Seminaren verwenden. Hinzugefügte Bausteine erkennen, weitere auswählen oder vorhandene entfernen. | G1.4, G3.4, G3.8 |
| Seminar erstellen / Seminar bearbeiten | Reihenfolge ändern und Dauer für dieses Seminar anpassen. Die ursprüngliche Dauer des Bausteins bleibt erhalten. | G1.2, G3.5, G3.6 |
| Seminar erstellen / Seminar bearbeiten | Gesamtdauer mit der geplanten Dauer vergleichen. Bei einer Überschreitung die Dauer im Seminar anpassen oder zur Vorschau weitergehen. | G3.7 |
| Seminar-Vorschau | Das Ergebnis prüfen und bei Bedarf zur Zusammenstellung zurückkehren. | G3.11 |
| Seminar-Vorschau | Die erste bzw. aktualisierte Fassung selbst veröffentlichen und die Bestätigung lesen. | G2.1, G2.5, G2.4 |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ den aktuellen Status sehen. | G2.3 |
