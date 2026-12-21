# Nutzerflüsse für den Demo-Day

Die sechs Aufgaben nutzen vier gemeinsame Abläufe. Die Links führen zu den
Diagrammen und den Tabellen mit den zugehörigen Seiten und Anforderungen.

| Aufgabe | Einstieg | Weiter im Ablauf | Woran ist das Ergebnis erkennbar? |
| --- | --- | --- | --- |
| 1. Neuen Baustein veröffentlichen | [Baustein erstellen](nutzerfluss-baustein.md) | [Im Katalog prüfen](nutzerfluss-suche.md) | Die Fallanalyse ist vollständig veröffentlicht. Methode, Thema und Dauer sind erfasst. Der Baustein ist über Methode, Dauer und Thema auffindbar. |
| 2. Baustein überarbeiten | [Baustein bearbeiten](nutzerfluss-baustein.md) | [Bausteinversion im Seminar prüfen](nutzerfluss-seminar.md) | Der Baustein enthält die sechste Aussage und dauert 15 statt 10 Minuten. In Sitzung 3 lässt sich prüfen, welche Fassung verwendet wird. |
| 3. Sitzung planen | [Seminar erstellen](nutzerfluss-seminar.md) | [Veröffentlichte Sitzung ansehen](nutzerfluss-suche.md) | Alle sieben Bausteine einschließlich der Fallanalyse stehen in der vorgesehenen Reihenfolge. Nur in dieser Sitzung dauern Namensübung und Abschlussdiskussion 5 und 10 Minuten. Im Katalog bleiben es 10 und 15 Minuten. |
| 4. Finden und verlinken | [Bausteine filtern](nutzerfluss-suche.md) | [Direktlink teilen](nutzerfluss-ausgabe.md) | Angemeldet nach „Moderierte Diskussion“ und höchstens 15 Minuten filtern. Der Link öffnet im privaten Fenster ohne Anmeldung genau den gewählten Treffer. |
| 5. Seminar weitergeben | [Sitzung aus Aufgabe 3 finden](nutzerfluss-suche.md) | [Teilen, online durchgehen und exportieren](nutzerfluss-ausgabe.md) | Der Gast kann das Seminar ohne Konto Teil für Teil ansehen und die exportierte Fassung in Word oder LibreOffice bearbeiten. |
| 6. Für den Seminarraum mitnehmen | [Seminar drucken](nutzerfluss-ausgabe.md) | [Baustein einzeln drucken](nutzerfluss-ausgabe.md) | Das Handout enthält Ablauf, Zeiten und Anleitungen aller Teile. Die Fallanalyse liegt zusätzlich als einzelnes Blatt vor. |

## Legende

Grüne Ovale markieren Einstieg und Ende. Blaue Kästen benennen Seiten,
weiße Kästen Aktionen. Violette Kästen zeigen Systemreaktionen, gelbe Rauten
Entscheidungen. Die Tabellen unter den Diagrammen ordnen Aktionen den Seiten zu.

## Hinweise für die Wireframes

| Ansicht | Was der Entwurf zeigen soll |
| --- | --- |
| Baustein- und Seminar-Detailansicht | Titel, Inhalt und Ausgabemöglichkeiten sind auch beim Einstieg per Direktlink verständlich. |
| Baustein erstellen und bearbeiten | Die Dauer trägt die Einheit Minuten. „Ablauf“ hat ein eigenes Feld. Der Upload steht direkt beim Material. |
| Bausteinkatalog und Bausteinsuche | Methode, Dauer und Thema stehen als Filter bereit. „Höchstens 15 Minuten“ schließt kürzere Treffer ein. Aktive Filter lassen sich entfernen. |
| Seminar erstellen und bearbeiten | Titel, Zielgruppe, Lernziel und geplante Dauer in Minuten sind sichtbar. „Hinzufügen“ funktioniert per Klick, Touch und Tastatur. Ziehen ist optional. |
| Zeitüberschreitung | Der Hinweis führt zur Dauer des Bausteins in diesem Seminar. Die Originaldauer bleibt unverändert. |
| Beide Druckansichten | Eine Schaltfläche „Drucken“ startet den Druck. |

## Entscheidungen

- **Öffentliche Fassung und Entwurf (G2.3, G2.5)** – Neue Bausteine und Seminare sind bis zur ersten Veröffentlichung privat. Bei einer Überarbeitung bleiben die zuletzt veröffentlichten Inhalte im Katalog und über Direktlinks sichtbar. Erst die erneute Veröffentlichung ersetzt die öffentliche Fassung. Die Version eines Bausteins in bestehenden Seminaren ändert sich dabei nicht automatisch.
- **Themenfilter** – Der öffentliche Bausteinkatalog und die Bausteinsuche in der Seminarplanung bieten zusätzlich zu Methode und maximaler Dauer den Filter „Thema“. Diese Ergänzung hat keine eigene Kennung in G4.2–G4.4.

## Zu entscheiden

**Frage für das Peer-Review (G1.5–G1.7)** – Nach dem Veröffentlichen sieht die Person, die den Baustein aktualisiert hat, nur die eigenen betroffenen Seminare. Sollen andere Lehrende erst beim nächsten Bearbeiten ihres Seminars einen Hinweis auf die neue Version erhalten oder bereits früher?
