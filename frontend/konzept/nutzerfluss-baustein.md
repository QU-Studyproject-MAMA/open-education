# Einen Baustein erstellen oder bearbeiten

Lehrende können eigene Bausteine als Entwurf speichern oder selbst veröffentlichen. Grün markiert Start und Ziel, Blau die Seiten und Aktionen, Violett die Systemreaktionen und Gelb die Entscheidungen.

```mermaid
flowchart TD
    A(["Anmelden"])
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
    T["Veröffentlichung bestätigen"]
    V["Speichern bestätigen"]
    U(["Meine Bausteine"])
    A --> B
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
    R --> V
    V --> L
    S --> T
    T --> U
    classDef punkt fill:#adf2b9,stroke:#59636e,color:#111
    class A,U punkt
    classDef seite fill:#cce8ff,stroke:#59636e,color:#111
    class B,D,E,F,H,M,N,R,S seite
    classDef system fill:#edb4ff,stroke:#59636e,color:#111
    class J,K,P,T,V system
    classDef frage fill:#fffbd1,stroke:#59636e,color:#111
    class C,G,I,L,O,Q frage
```

## Schritte und Anforderungen

| Seite | Schritt | Anforderungen |
| --- | --- | --- |
| Anmelden | Mit dem eigenen Konto anmelden. | Keine direkte Anforderung |
| Übersicht (eigene Bausteine) | Unter „Meine Bausteine“ Entwurf und veröffentlichte Fassung unterscheiden. Neuen oder eigenen Baustein wählen. | G2.3, G3.3 |
| Baustein erstellen | Angaben in die beschrifteten Felder eintragen. | G1.1, G3.1 |
| Baustein bearbeiten | Die Angaben eines eigenen Bausteins ändern. | G1.1, G3.3 |
| Baustein erstellen / Baustein bearbeiten | Vorhandenes Material direkt entfernen oder neues hochladen. Beim Hochladen Dateityp und Größe prüfen lassen und bei Fehlern die Auswahl korrigieren. | G3.2, G3.9 |
| Baustein erstellen / Baustein bearbeiten | Im Formular als Entwurf speichern. Nach der Bestätigung weiterarbeiten oder zur Übersicht zurückkehren. | G3.10, G2.4 |
| Baustein-Vorschau | Inhalt vor der Veröffentlichung prüfen. Bei ungültigen Eingaben den Hinweis lesen und im Formular nachbessern. | G3.9, G3.11 |
| Baustein-Vorschau | Zum Formular zurückkehren oder die erste bzw. aktualisierte Fassung selbst veröffentlichen und die Bestätigung lesen. | G2.1, G2.5, G2.4 |
| Übersicht (eigene Bausteine) | Den neuen Status unter „Meine Bausteine“ sehen. | G2.3 |
