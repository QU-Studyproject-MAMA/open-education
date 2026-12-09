# Tickets

Wie Arbeit auf GitHub geplant und verfolgt wird: Ticketarten, Zuständigkeit, Status, Felder und
die `gh`-Befehle dafür. Den Ablauf einer einzelnen Änderung beschreibt
[workflow.md](workflow.md).

## Ticketarten

Alles ist ein Issue in diesem Repo, angelegt mit der Vorlage aus `.github/ISSUE_TEMPLATE/`. Die
Vorlage setzt den Issue-Typ.

```
Thema         Funktionsbereich auf der Roadmap, etwa Bausteine
└── Inkrement eine Fähigkeit, in etwa einer Woche gebaut und vorgeführt (Sub-Issue)
    ├── Aufgabe   der Teil des Inkrements in einem Bereich, genau ein PR (Sub-Issue)
    └── Fehler    nur wenn er bei der Abnahme dieses Inkrements auffällt (Sub-Issue)
```

| Art | Hängt an | Schließt |
|---|---|---|
| Thema | nichts | von Hand, wenn sein letztes Inkrement fertig ist |
| Inkrement | einem Thema | von Hand, wenn es fertig ist (Schritt 13) |
| Aufgabe | einem Inkrement | mit dem Merge ihres PRs (`Closes #n`) |
| Fehler | dem Inkrement, bei dessen Abnahme er auffiel, sonst nichts | mit dem Merge seines PRs |

- **Technikentscheidungen** sind kein eigenes Ticket. Sie stehen im Inkrement (beim Klären) oder
  in einer Aufgabe unter *Zu entscheiden* ([workflow.md](workflow.md#überblick)).
- **Ein Fehler** heißt: Das System weicht von der Spec ab. Er gehört zu einem Bereich, wird wie
  eine Aufgabe bearbeitet, mit einem PR und den Schritten 4 bis 12, und beginnt mit einem Test,
  der ihn zeigt. Fehlt die Anforderung, gegen die er verstößt, ist es kein Fehler, sondern eine
  Lücke in der Spec: Sie wird Teil eines Inkrements und dort geklärt, der Fehler wird mit einem
  Verweis darauf geschlossen.
- **Abhängigkeiten** zwischen Aufgaben als „blocked by“. Die Vertragsaufgabe blockiert Backend
  und Frontend.

## Zuständig

Zuständig ist, wer im Issue unter *Assignees* steht, genau eine Person.

- **Inkrement:** die verantwortliche Person. Sie führt Entwerfen, Klären und Aufteilen und die
  Abnahme.
- **Aufgabe und Fehler:** die Autor:in. Sie trägt sich ein, wenn sie mit der Arbeit beginnt.
- **Thema:** niemand.

Ein Agent trägt nur die Person ein, in deren Auftrag er arbeitet.

## Status

Den Status trägt das GitHub-Projekt. Er ist für Inkremente und Aufgaben derselbe, bedeutet aber
je Art etwas anderes.

| Status | Inkrement | Aufgabe und Fehler |
|---|---|---|
| Backlog | nur das Ziel steht | angelegt, noch nicht dran |
| Klären | wird entworfen und geklärt (Schritt 1, 2) | eine offene Frage hält sie auf (Schritt 4) |
| Bereit | alles entschieden, Aufgaben angelegt (nach Schritt 3) | kann beginnen, nichts blockiert sie |
| In Arbeit | die erste Aufgabe hat begonnen | Entwurfs-PR ist offen |
| Review | alle Aufgaben gemergt, Abnahme steht aus | PR steht auf *bereit* |
| Fertig | abgenommen, eigene Fehler behoben | gemergt |

- **Neu:** Jedes Issue des Repos kommt von selbst ins Projekt und steht dort auf *Backlog*.
- **Von Hand** setzt den Status die zuständige Person im Projekt. Agenten bedienen das Projekt
  nicht, sie erinnern an den Wechsel.
- **Am PR:** Verknüpft ein PR eine Aufgabe oder einen Fehler mit `Closes #n`, setzt das Projekt
  sie auf *In Arbeit*. *Review* setzt die Autor:in von Hand, wenn der PR auf *bereit* steht.
  *Fertig* setzt das Projekt beim Schließen des Issues.
- **Fertig ist ein Inkrement,** wenn die Abnahme bestanden ist und die Fehler, die dabei als
  Sub-Issue angelegt wurden, behoben sind. Was das Team auf später verschiebt, ist kein Fehler
  des Inkrements, sondern Teil eines späteren.

## Felder

| Feld | Werte | Für |
|---|---|---|
| Team | Frontend, Backend, beide | Aufgabe, Fehler |
| Ausführung | Agent, Mensch | Aufgabe, Fehler |
| Iteration | eine Woche | Aufgabe, Fehler |
| Start, Ziel | Datum | Thema, Inkrement |

Dazu die eingebauten Felder *Parent issue* und *Sub-issue progress*. Den Fortschritt eines Themas
oder Inkrements zeigen seine erledigten Sub-Issues.

Neue Issues des Repos nimmt das Projekt selbst auf. Team und Ausführung setzt, wer die Aufgabe
oder den Fehler anlegt, bei Aufgaben also die verantwortliche Person des Inkrements beim
Aufteilen. Die Iteration setzt die Autor:in, wenn sie beginnt. Start und Ziel sind Daten, nicht das Ziel aus der Vorlage.

## Ansichten

- **Roadmap:** Themen und Inkremente als Balken zwischen Start und Ziel. Die Abnahmen mit dem
  Product Owner sind Meilensteine mit Fälligkeitsdatum.
- **Inkremente:** als Board nach Status.
- **Aufgaben je Team:** Aufgaben und Fehler nach Team und Status.
- **Diese Woche:** alles aus der laufenden Iteration.

## Rhythmus

- **Grob planen:** Alle Inkremente stehen früh im *Backlog*, nur mit ihrem Ziel und den Daten
  Start und Ziel.
- **Kurz vorher verfeinern:** Das nächste Inkrement wird entworfen und geklärt, während das
  aktuelle gebaut wird.
- **Verschiebt sich etwas,** werden Start und Ziel angepasst. Die Roadmap zeigt die Folgen.

## Mit gh

Agenten bedienen GitHub nur mit `git` und `gh`. `gh` muss `--parent`, `--type` und
`--add-blocked-by` kennen (`gh issue edit --help`).

```
gh issue view 42 --json title,body,comments,parent,subIssues,blockedBy,blocking
                                                               Text, Kommentare, Verknüpfungen
gh issue create --type Aufgabe --parent 40 --title "Aufgabe: …" --body-file aufgabe.md
gh issue edit 43 --add-blocked-by 41                           Abhängigkeit
gh issue edit 42 --add-assignee @me                            sich selbst eintragen
gh issue close 40 --comment "…"                                Inkrement oder Thema schließen
```

`gh issue view --comments` gibt nur die Kommentare aus, sobald die Ausgabe nicht im Terminal
landet, also bei jedem Agenten. Agenten lesen Issues deshalb mit `--json`.

Der Text eines Issues folgt den Feldern seiner Vorlage, je Feld eine Überschrift `### Feldname`,
wie GitHub ihn aus dem Formular erzeugt.
