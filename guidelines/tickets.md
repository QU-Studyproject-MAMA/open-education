# Tickets

Wie Arbeit auf GitHub geplant und verfolgt wird: Ticketarten, Zuständigkeit, Status, Felder und
die `gh`-Befehle dafür. Den Ablauf einer einzelnen Änderung beschreibt
[workflow.md](workflow.md).

## Ticketarten

Alles ist ein Issue in diesem Repo, angelegt mit der Vorlage aus `.github/ISSUE_TEMPLATE/`. Die
Vorlage setzt den Issue-Typ.

```
Thema         ein Meilenstein auf dem Weg zum fertigen Produkt, etwa Durchstich
└── Inkrement eine Fähigkeit, in etwa einer Woche gebaut und vorgeführt (Sub-Issue)
    ├── Aufgabe   der Teil des Inkrements in einem Bereich, genau ein PR (Sub-Issue)
    └── Fehler    nur wenn er bei der Abnahme dieses Inkrements auffällt (Sub-Issue)
```

| Art | Hängt an | Schließt |
|---|---|---|
| Thema | nichts | von Hand, wenn sein Abschluss bestanden ist |
| Inkrement | einem Thema | von Hand, wenn es fertig ist (Schritt 13) |
| Aufgabe | einem Inkrement | mit dem Merge ihres PRs (`Closes #n`) |
| Fehler | dem Inkrement, bei dessen Abnahme er auffiel, sonst nichts | mit dem Merge seines PRs |

- **Themen sind die Meilensteine** vom Miro-Board des Teams. Jedes baut auf dem vorigen auf, nennt
  die Nutzungsanforderungen, die darin fertig werden, und endet mit seinem *Abschluss*, einer
  Evaluation wie einer Vorführung beim Product Owner.
- **Den Abschluss hält, wer aus dem Team ihn übernimmt;** eine feste verantwortliche Person hat
  ein Thema nicht. Ob er bestanden ist, entscheidet das Team. Ist er bestanden, schließt die
  Person, die ihn gehalten hat, das Thema mit einem Kommentar: das Ergebnis und wohin jeder Befund
  ging. Ist er nicht bestanden, bleibt das Thema offen: Was fehlt, wird ein Inkrement darin,
  danach wird der Abschluss wiederholt. Das nächste Thema darf trotzdem beginnen.
- **Nutzungsanforderungen** stehen auf dem Miro-Board, jede mit ID, etwa G1.1 oder Z1. Der Stand
  des Boards ist im Team abgestimmt. Tickets nennen zu jeder Nutzungsanforderung, die sie brauchen,
  ID und Wortlaut, weil Agenten das Board nicht lesen können.
- **Konzept-Inkremente** tragen das Label `konzept`. Sie entwerfen, was andere Inkremente bauen,
  etwa Nutzerfluss, Seitenstruktur und Datenmodell. Wie sie vom übrigen Ablauf abweichen, steht in
  [workflow.md](workflow.md#konzept).
- **Technikentscheidungen** sind kein eigenes Ticket. Sie stehen im Inkrement (beim Klären) oder
  in einer Aufgabe unter *Zu entscheiden* ([workflow.md](workflow.md#überblick)).
- **Ein Fehler** heißt: Das System weicht von der Spec ab. Er gehört zu einem Bereich, wird wie
  eine Aufgabe bearbeitet, mit einem PR und den Schritten 4 bis 12, und beginnt mit einem Test,
  der ihn zeigt. Fehlt die Anforderung, gegen die er verstößt, ist es kein Fehler, sondern eine
  Lücke in der Spec: Sie wird Teil eines Inkrements und dort geklärt, der Fehler wird mit einem
  Verweis darauf geschlossen.
- **Abhängigkeiten** zwischen Aufgaben als „blocked by“. Die Vertragsaufgabe blockiert Backend
  und Frontend.
- **Titel:** die Art, dann der Name, etwa `Inkrement: Kurs anlegen`. Eine Aufgabe heißt nach
  ihrem Inkrement und ihrem Bereich, etwa `Aufgabe: Kurs anlegen (Backend)`, eine Aufgabe eines
  Konzept-Inkrements nach ihrem Konzept, etwa `Aufgabe: Datenmodell`. Gibt es den Namen schon,
  weil eine Aufgabe beim Aufteilen geteilt wird oder nach der Abnahme eines Konzepts eine
  dazukommt, nennt die Klammer auch, was sie unterscheidet:
  `Aufgabe: Kurs anlegen (Backend, Import)`, `Aufgabe: Datenmodell (Rollen)`. Den Namen einer
  Aufgabe oder eines Fehlers übernimmt ihr PR als Titel
  ([workflow.md](workflow.md#branches-commits-und-prs)), deshalb trägt ihn keine andere Aufgabe
  und kein anderer Fehler.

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
| Bereit | alles entschieden, Aufgaben angelegt (nach Schritt 3) | kann beginnen: nichts blockiert sie, oder nur eine Aufgabe mit offenem PR ([gestapelt](workflow.md#branches-commits-und-prs)) |
| In Arbeit | die erste Aufgabe hat begonnen | wird bearbeitet (ab Schritt 4) |
| Review | alle Aufgaben gemergt, Abnahme steht aus | PR ist offen, nach dem Selbstreview |
| Fertig | abgenommen, eigene Fehler behoben | gemergt |

- **Neu:** Jedes Issue des Repos kommt von selbst ins Projekt und steht dort auf *Backlog*.
- **Die Skills setzen den Status** mit `tools/project/set-field.sh`, sobald ihr Schritt ihn
  ändert: `increment` für Inkremente und für die Aufgaben und Fehler, die es anlegt, `implement`
  und `review` für Aufgaben und Fehler, `implement` bei der ersten Aufgabe und nach dem Merge der
  letzten auch für das Inkrement, `review` beim Öffnen eines PRs und `implement` nach einem Merge
  auch für die Aufgaben, die damit beginnen können. *Fertig* setzt das Projekt beim Schließen des
  Issues. Von Hand setzt ihn nur, wer ohne Skill arbeitet, etwa im GitHub-UI merged.
- **Voraussetzung:** `gh` mit dem Scope `project` (`gh auth refresh -s project`).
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

Neue Issues des Repos nimmt das Projekt selbst auf. Team und Ausführung setzt `increment` beim
Aufteilen und bei Fehlern aus der Abnahme, mit demselben Werkzeug; die Ausführung entscheidet die
verantwortliche Person. Bei anderen Fehlern setzt beide Felder, wer den Fehler anlegt. Die Iteration setzt die Autor:in, wenn sie beginnt. Start und Ziel sind
Daten, nicht das Ziel aus der Vorlage.

## Ansichten

- **Roadmap:** Themen und Inkremente als Balken zwischen Start und Ziel.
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
