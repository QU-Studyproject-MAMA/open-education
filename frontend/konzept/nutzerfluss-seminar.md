# Ein Seminar zusammenstellen oder bearbeiten

Lehrende stellen ein Seminar aus wiederverwendbaren Bausteinen zusammen. Änderungen der Dauer gelten nur für das aktuelle Seminar.

[Demo-Day-Aufgaben und Legende](nutzerfluss.md) · Grün für Start und Ziel, Blau für Seiten, Weiß für Aktionen, Violett für Systemreaktionen, Gelb für Entscheidungen.

## 1. Seminar anlegen und Versionen prüfen

Beim Bearbeiten kannst du die bisherige Bausteinversion behalten. Der zweite Einstieg kommt aus [nutzerfluss-baustein.md, Teil 2](nutzerfluss-baustein.md#2-speichern-und-veröffentlichen). Nach der Veröffentlichung einer neuen Bausteinversion zeigt die Bestätigung, welche deiner Seminare eine ältere Fassung verwenden. Wähle dort ein Seminar aus, um die Version zu prüfen.

```mermaid
flowchart TD
    A(["Meine Seminare aufrufen"])
    B{"Angemeldet?"}
    C["Anmelden"]
    D["Übersicht<br/>(eigene Seminare)"]
    E{"Welches Seminar?"}
    F["Seminar erstellen"]
    G["Seminar bearbeiten"]
    H["Titel, Zielgruppe, Lernziel<br/>und geplante Dauer<br/>in Minuten eingeben"]
    I{"Neuere Version<br/>verfügbar?"}
    J(["Aus der Bestätigung<br/>Seminar auswählen<br/>nutzerfluss-baustein.md<br/>Teil 2"])
    K["Bausteinversion prüfen"]
    L{"Neue Version<br/>übernehmen?"}
    M["Version aktualisieren"]
    N["Bisherige Version behalten"]
    O(["Zusammenstellen<br/>Teil 2"])
    P(["Entwurf speichern<br/>Teil 3"])
    A --> B
    B -->|Ja| D
    B -->|Nein| C
    C --> D
    D --> E
    E -->|Neu| F
    E -->|Bestehend| G
    F --> H
    G --> I
    I -->|Ja| K
    I -->|Nein| O
    J --> K
    K --> L
    L -->|Ja| M
    L -->|Nein| N
    M --> O
    N --> O
    H --> O
    H --> P
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,J,O,P punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class C,D,F,G,K seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class H,M,N aktion
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,E,I,L frage
```

## 2. Bausteine auswählen und Zeit planen

Wähle „Hinzufügen“ und öffne die [nutzerfluss-suche.md, Teil 1](nutzerfluss-suche.md#1-suchen-und-filtern). Dort kannst du nach Methode, maximaler Dauer oder Thema filtern. Mit [nutzerfluss-suche.md, Teil 2](nutzerfluss-suche.md#2-auswählen-und-ansehen) übernimmst du den gewählten Baustein in dieses Seminar. Beide Diagramme zeigen denselben Schritt „Baustein hinzufügen“. Die bisherige Zusammenstellung bleibt erhalten. Findest du nichts Passendes, kannst du die Suche verlassen und in [nutzerfluss-baustein.md, Teil 1](nutzerfluss-baustein.md#1-baustein-und-materialien-bearbeiten) einen Baustein erstellen und in [Teil 2](nutzerfluss-baustein.md#2-speichern-und-veröffentlichen) veröffentlichen. Über „Was tun?“ kannst du auch ohne Treffer zu [Teil 3](#3-speichern-und-veröffentlichen) wechseln.

```mermaid
flowchart TD
    A(["Zusammenstellung öffnen"])
    B{"Was tun?"}
    C["Bausteinsuche öffnen<br/>nutzerfluss-suche.md<br/>Teil 1"]
    D{"Baustein<br/>ausgewählt?"}
    E{"Kein passender Treffer<br/>Wie weiter?"}
    G["Baustein erstellen<br/>nutzerfluss-baustein.md<br/>Teil 1"]
    H["Veröffentlichen und<br/>zum Seminar zurückkehren<br/>nutzerfluss-baustein.md<br/>Teil 2"]
    I["Baustein hinzufügen"]
    J["Gesamtdauer aktualisieren"]
    K["Baustein entfernen,<br/>Reihenfolge oder Dauer<br/>im Seminar ändern"]
    M["Seminarangaben ändern"]
    N{"Weiterer<br/>Baustein?"}
    O(["Speichern oder Vorschau<br/>Teil 3"])
    P(["Zurück zu „Was tun?“<br/>(oben im selben Seminar)"])
    R(["Zurück zu „Was tun?“<br/>(oben im selben Seminar)"])
    Q(["Weiteren Baustein suchen<br/>nutzerfluss-suche.md<br/>Teil 1"])
    A --> B
    B -->|Hinzufügen| C
    B -->|Bearbeiten| K
    B -->|Angaben| M
    B -->|Fertig| O
    C --> D
    D -->|Ja| I
    D -->|Nein| E
    E -->|Neu| G
    E -->|Zurück| P
    G --> H
    H --> I
    I --> J
    K --> J
    M --> J
    J --> N
    N -->|Ja| Q
    N -->|Nein| R
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,O,P,R,Q punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class G seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class C,H,I,K,M aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class J system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,D,E,N frage
```

## 3. Speichern und veröffentlichen

Wenn du in der Vorschau „Nein“ wählst, gehst du zurück zur ersten Frage „Wie weiter?“ in Teil 3. Dort kannst du den Entwurf speichern oder weiterarbeiten. Speichern ist auch ohne Suchtreffer möglich. Bei fehlenden Angaben öffnet sich in [Teil 2](#2-bausteine-auswählen-und-zeit-planen) „Seminarangaben ändern“. Der Hinweis benennt das betroffene Feld und erklärt die nötige Korrektur, etwa „Geplante Dauer fehlt. Bitte in Minuten eintragen.“ Bei einer Zeitüberschreitung gilt die Änderung nur für dieses Seminar. Über [Teil 2](#2-bausteine-auswählen-und-zeit-planen) kannst du die Zusammenstellung weiter bearbeiten.

```mermaid
flowchart TD
    A(["Seminarformular"])
    B{"Wie weiter?"}
    C["Entwurf speichern"]
    D{"Gespeichert?"}
    E["Bestätigung<br/>Öffentliche Ansicht unverändert"]
    F["Speicherfehler<br/>Eingaben bleiben erhalten"]
    G{"Nach dem Speichern<br/>weiterarbeiten?"}
    H(["Zurück zu „Was tun?“<br/>Teil 2"])
    I{"Angaben vollständig?"}
    J["Feld markieren und<br/>Fehler erklären"]
    K["Gesamtdauer mit<br/>geplanter Dauer vergleichen"]
    L{"Zeit überschritten?"}
    M["Hinweis anzeigen"]
    N{"Anpassen?"}
    O["Dauer im Seminar ändern"]
    P["Seminar-Vorschau"]
    Q{"Veröffentlichen?"}
    R["Seminar veröffentlichen"]
    S["Bestätigung<br/>Neue Fassung sichtbar"]
    T(["Meine Seminare"])
    U(["Beenden<br/>Meine Seminare"])
    V(["Weiterarbeiten<br/>Teil 2"])
    W(["Eingaben behalten<br/>und erneut speichern"])
    X(["Seminarangaben ändern<br/>Feld korrigieren<br/>Teil 2"])
    Y(["Nach oben zu „Wie weiter?“<br/>in Teil 3"])
    Z(["Zurück zu „Was tun?“<br/>Teil 2"])
    A --> B
    B -->|Entwurf| C
    B -->|Vorschau| I
    B -->|Weiter bearbeiten| Z
    C --> D
    D -->|Ja| E
    D -->|Nein| F
    F --> W
    E --> G
    G --> V
    G --> U
    I -->|Nein| J
    I -->|Ja| K
    J --> X
    K --> L
    L -->|Ja| M
    L -->|Nein| P
    M --> N
    N -->|Ja| O
    N -->|Nein| P
    O --> H
    P --> Q
    Q -->|Nein| Y
    Q -->|Ja| R
    R --> S
    S --> T
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,H,T,U,V,W,X,Y,Z punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class P seite
    classDef aktion fill:#ffffff,stroke:#59636e,color:#111
    class C,O,R aktion
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class E,F,J,K,M,S system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class B,D,G,I,L,N,Q frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Wenn nötig anmelden und zur aufgerufenen Ansicht zurückkehren. | Keine direkte Anforderung |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ ein Seminar anlegen oder die veröffentlichte Fassung und einen neueren Entwurf unterscheiden. | G2.3 |
| Seminar erstellen / Seminar bearbeiten | Titel, Zielgruppe, Lernziel und geplante Dauer in Minuten eintragen. Vor der Vorschau fehlende Angaben über „Seminarangaben ändern“ direkt im markierten Feld ergänzen. | G1.2, G3.7, G3.9 |
| Seminar bearbeiten | Bei einer neueren Bausteinversion die Prüfung öffnen. Veröffentlichte Seminare ändern sich nicht automatisch. | G1.5, G1.7 |
| Bausteinversion prüfen | Aus dem Seminar oder der [Bestätigung einer Bausteinaktualisierung](nutzerfluss-baustein.md) Version und Anpassungen vergleichen. Die neue Version übernehmen oder die bisherige behalten. | G1.6, G1.7 |
| Seminar erstellen / Seminar bearbeiten | Über „Hinzufügen“ die [Bausteinsuche](nutzerfluss-suche.md#1-suchen-und-filtern) öffnen. Filter auch bei vorhandenen Treffern ändern oder entfernen. Nach der Auswahl den Baustein im selben Seminar hinzufügen. | G3.4, G4.1, G4.2, G4.3, G4.4, G4.11, [Themenfilter](nutzerfluss.md#entscheidungen) |
| Baustein erstellen / Baustein-Vorschau | Fehlenden [Baustein erstellen und veröffentlichen](nutzerfluss-baustein.md), zur begonnenen Planung zurückkehren und den Baustein hinzufügen. | G3.1, G2.1, G3.4 |
| Seminar erstellen / Seminar bearbeiten | Im Formular auch ohne Suchtreffer als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. Bei einem Speicherfehler bleiben die Eingaben im Formular erhalten. | G3.10, G2.4 |
| Seminar erstellen / Seminar bearbeiten | Gefundene Bausteine auch in mehreren Seminaren verwenden. Bei „Weiterer Baustein?“ erneut suchen und hinzufügen. Bereits hinzugefügte Bausteine bleiben sichtbar und lassen sich entfernen. | G1.4, G3.4, G3.8 |
| Seminar erstellen / Seminar bearbeiten | Reihenfolge ändern und Dauer für dieses Seminar anpassen. Die ursprüngliche Dauer des Bausteins bleibt erhalten. | G1.2, G3.5, G3.6 |
| Seminar erstellen / Seminar bearbeiten | Gesamtdauer mit der geplanten Dauer vergleichen. Bei einer Überschreitung die Dauer im Seminar anpassen oder zur Vorschau weitergehen. | G3.7 |
| Seminar-Vorschau | Das Ergebnis prüfen. Bei „Nein“ zurück zu „Wie weiter?“ oben in Teil 3. Dort lässt sich der Entwurf speichern, ohne erneut durch Teil 2 zu gehen. | G3.11 |
| Seminar-Vorschau | Die erste bzw. aktualisierte Fassung selbst veröffentlichen und die Bestätigung lesen. | G2.1, G2.5, G2.4 |
| Übersicht (eigene Seminare) | Unter „Meine Seminare“ den aktuellen Status sehen. | G2.3 |
