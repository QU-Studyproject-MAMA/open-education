# Arbeitsablauf

Gilt für jede Änderung an Spec, Code oder Tests. Fragen und Erklärungen ohne Änderungswunsch
laufen ohne diesen Ablauf. Ticketarten, Status und die `gh`-Befehle stehen in
[tickets.md](tickets.md).

## Überblick

```
Inkrement   1 Entwerfen → 2 Klären → 3 Aufteilen
                                         ↓   je Aufgabe ein PR, eine frische Sitzung
Aufgabe     4 Lesen → 5 Spec ändern → 6 Planen → 7 Freigeben
                                                      ↓
            10 Selbstreview ← 9 Verifizieren ← 8 Implementieren
                  ↓
PR          11 Peer-Review → 12 Merge
Inkrement   13 Abnahme auf dem Server
```

- **Inkrement:** eine Fähigkeit, die man in etwa einer Woche bauen und vorführen kann, durch
  Vertrag, Backend und Frontend. Ein Issue. Konzept-Inkremente entwerfen, statt zu bauen
  ([Konzept](#konzept)).
- **Aufgabe:** der Teil eines Inkrements in einem Bereich: Frontend, Backend oder Gemeinsam
  (Vertrag, Guidelines, Glossar, Skills, Werkzeuge). Ein Sub-Issue des Inkrements.
- **Eine Aufgabe ist genau ein PR.**
- **Menschen entscheiden, Agenten fragen.** Fehlt eine Entscheidung, hält der Agent an und
  fragt. Er trifft sie nicht selbst, auch keine kleine.
- **Entscheidungen gehören zur Arbeit, die sie braucht.** Was ein Inkrement braucht, entscheidet
  das Team beim Klären. Braucht eine Technikentscheidung eigene Arbeit, etwa einen Vergleich von
  Optionen, ist sie Teil einer Aufgabe. Ein eigenes Ticket bekommt sie nicht.
- **Agenten führen aus, die Autor:in verantwortet.** Agenten dürfen Code, Spec, Git, PRs und
  Tickets bedienen. Was ein Agent tut, gilt als Handlung der Autor:in: Sie liest, was in ihrem
  Namen rausgeht, und steht dafür ein.

Die Skills in `.agents/skills/` führen durch die Schritte: `increment` (1, 3, 13), `clarify` (2),
`implement` (4 bis 10), `review` (10, 11). `decide` bereitet Technikentscheidungen vor (2, 6).
`implement` ruft `spec-writing`, `contract` und `tdd` in den Schritten 5 und 8.

## Inkrement

### 1. Entwerfen

Die verantwortliche Person schreibt mit dem Agenten das Inkrement-Ticket aus den Anforderungen
und dem Quellmaterial:

- **Ziel:** was danach möglich ist, in ein bis zwei Sätzen.
- **Verhalten** aus Sicht derer, die es nutzen.
- **Akzeptanzkriterien,** die sich bei der Abnahme vorführen lassen.
- **Nicht enthalten:** was naheliegt, aber nicht dazugehört.
- **Quellen:** Nutzungsanforderungen vom Miro-Board mit ID und Wortlaut, Konzepte aus
  Konzept-Inkrementen, Entwürfe in Figma. Keine Studiendaten.

### 2. Klären

Der Agent interviewt das Team, bei Produktfragen auch den Product Owner:

- Er stellt nummerierte Fragen in Runden, jede mit seiner Empfehlung und ihrer Begründung.
- Was sich in Code, Spec, Vertrag oder Glossar nachlesen lässt, schlägt er selbst nach. Fragen
  darf er nur nach Entscheidungen.
- Jede Entscheidung steht danach im Ticket, mit dem GitHub-Namen der Person, die sie getroffen
  hat.
- Neue Begriffe brauchen einen Glossareintrag. Ist eine Entscheidung schwer umkehrbar,
  überraschend und eine echte Abwägung, braucht sie ein ADR
  ([conventions.md](conventions.md#9-adrs)). Eine beschlossene
  Abhängigkeit braucht einen Eintrag in `toolchain.md`.
- Glossar, ADRs und `toolchain.md` liegen im Repo und ändern sich nur per PR. Was beim Klären
  dafür entschieden wird, steht zuerst im Inkrement und kommt mit der ersten Aufgabe, die es
  braucht, ins Repo.

Sind alle Fragen entschieden, folgt das Aufteilen.

### 3. Aufteilen

Der Agent schlägt je Bereich eine Aufgabe vor, die verantwortliche Person bestätigt:

- **Jede Aufgabe ist ein Auftrag an den Agenten:** Sie beschreibt Verhalten, nicht Vorgehen,
  hat prüfbare Akzeptanzkriterien, sagt, was nicht dazugehört, und nennt keine Dateipfade.
- **Abhängigkeiten** als GitHub-Verknüpfung „blocked by“: Die Vertragsaufgabe blockiert Backend
  und Frontend. Beide beginnen, sobald der PR der Vertragsaufgabe offen ist, gestapelt darauf
  ([Branches, Commits und PRs](#branches-commits-und-prs)). Das Frontend arbeitet gegen
  Mockdaten.
- **Technikfragen,** die nach dem Klären offen sind, gehören zu der Aufgabe, die sie braucht: Sie
  nennt sie unter *Zu entscheiden*. Eine Aufgabe darf vor allem aus einer Entscheidung bestehen,
  etwa der Wahl einer Bibliothek zusammen mit ihrem ersten Einsatz.
- **Zu groß für einen PR?** Passt eine Aufgabe nicht in eine Agentensitzung oder wäre ihr PR
  nicht in etwa einer Stunde zu prüfen, wird sie hier in zwei Aufgaben geteilt, nicht später.

Die Aufgaben werden als Sub-Issues des Inkrements angelegt. Danach steht das Inkrement auf
*Bereit*.

## Aufgabe

Die Schritte 4 bis 10 laufen in einer Sitzung je Aufgabe. Wird die Sitzung zu lang, schreibt
der Agent eine Übergabe-Notiz in die Aufgabe, und es geht in einer neuen Sitzung weiter.

### 4. Lesen

In dieser Reihenfolge:

1. die Aufgabe mit allen Kommentaren. Bei Widersprüchen gilt der jüngste Kommentar.
2. das Inkrement mit seinen Entscheidungen und verknüpften Issues.
3. die betroffenen Spec-Kapitel und diese Guidelines.
4. den Vertrag, wo die Aufgabe ihn berührt, und die verlinkten Entwürfe.

Bleibt danach etwas offen, geht es zurück zu Schritt 2. Die Aufgabe steht dann auf *Klären*.

### 5. Spec ändern

- Erst die Spec, dann der Code. Die Spec hält fest, was nach dieser Aufgabe gilt.
- Nach [conventions.md](conventions.md): Glossarbegriffe, eine Anforderung je Block, IDs mit
  `spec-check next`.
- Neue Anforderungen ohne Test tragen vorerst `planned`. Die Markierung fällt in Schritt 8 weg.
- Der Agent schlägt vor, die Autor:in formuliert mit. Wortlaut ist eine Entscheidung.

### 6. Planen

Der Plan nennt:

- die Anforderungen, die entstehen oder sich ändern, mit IDs.
- die Module, die sich ändern.
- die Testeinstiege: an welchen öffentlichen Schnittstellen getestet wird.
- neue Abhängigkeiten. Erlaubt sind nur solche aus `toolchain.md`. Jede andere ist eine
  Technikentscheidung: Nennt die Aufgabe sie unter *Zu entscheiden*, bereitet der Agent sie hier
  vor, mit Kriterien, Optionen mit Quellen und Empfehlung. Sonst geht es zurück zu Schritt 2.
- was ausdrücklich nicht geändert wird.

### 7. Freigeben

Die Autor:in liest Spec-Diff und Plan und gibt sie frei. Vorher entsteht kein Code. Passt etwas
nicht, geht es zurück zu Schritt 5 oder 2.

Enthält der Plan eine Technikentscheidung, trifft das Team sie vor der Freigabe. Sie steht danach
mit den GitHub-Namen der Beteiligten in der Aufgabe.

### 8. Implementieren

- **Testgetrieben:** erst ein Test, der fehlschlägt, dann der Code, der ihn grün macht.
- Getestet wird an den vereinbarten öffentlichen Schnittstellen. Gemockt werden nur Systeme
  außerhalb des eigenen Bereichs.
- Jeder neue Test zitiert seine Anforderung ([conventions.md](conventions.md#5-tests-zitieren-anforderungen)).
  Die `planned`-Markierung der Anforderung fällt weg.
- **Bestehende Tests werden nur geändert, wenn ihre Anforderung in dieser Aufgabe geändert
  wurde.** Sonst wird der Code korrigiert.
- Keine Abhängigkeit, die nicht in `toolchain.md` steht.
- Eine Technikentscheidung aus Schritt 7 kommt in denselben PR: der Eintrag in `toolchain.md`, wo
  nötig ein ADR in `adr/`.

### 9. Verifizieren

- `verify` ist grün, also auch `spec-check`.
- Jede Warnung von `spec-check` ist behoben oder im PR begründet.
- Jeder geänderte Test ist gelesen: Er prüft, was seine Anforderung sagt.
- Jedes Akzeptanzkriterium der Aufgabe ist einmal durchgespielt. Bei der Oberfläche mit
  Screenshot für den PR.

### 10. Selbstreview

Der Agent prüft die Änderung in frischem Kontext, also in einer neuen Sitzung oder einem
Sub-Agenten:

- **Vor dem Push.** Das Selbstreview prüft den lokalen Branch, bevor jemand anderes ihn sieht.
  Sein Bericht geht nur an die Autor:in, nicht in den PR und nicht ins Issue.
- **Zwei Achsen, jede in eigenem Kontext:** Ticket und Spec gegen Code und Tests, mit einer
  Konsistenztabelle als Arbeitsmittel des Agenten. Standards: Tests, Sicherheit,
  Datenintegrität, Barrierefreiheit, Wartbarkeit, Architektur, Performance.
- **Nur belegte Befunde.** Jeder nennt die Eingabe, die das Falsche auslöst. Vermutungen stehen
  getrennt.
- **Jeder Befund wird behoben oder geschlossen.** Schließen darf nur die Autor:in, mit einer Zeile
  `Dismissed: <Befund> - <Grund>` in der Commit-Nachricht. Ein geschlossener Befund bleibt
  geschlossen.
- **Erst ohne offenen Befund** pusht `review` den geprüften Commit, setzt an ihm den Status
  `selbstreview`, öffnet den PR gleich *bereit* und setzt die Aufgabe auf *Review*.

Jeder neue Commit braucht einen neuen Lauf. Nach Korrekturen prüft `review` nur, was sich
seitdem geändert hat.

## PR

### 11. Peer-Review

Ein Teammitglied aus dem zuständigen Team (CODEOWNERS) prüft Spec und Code gemeinsam. Änderungen
außerhalb der Bereiche gibt je eine Person aus beiden Teams frei. Es darf
`review` in der Rolle Reviewer nutzen. Kommentare beantwortet die Autor:in mit einer Korrektur
oder einer Begründung. Jede Korrektur geht vor dem Push durch einen neuen Selbstreview-Lauf.
Nach dem Push fordert die Autor:in das Review bei allen erneut an, die den PR schon geprüft haben.
Eine Freigabe gilt nur für den Stand, den die Reviewer:in geprüft hat: Kommt danach ein Commit
dazu, braucht der PR eine neue Freigabe ([ci.md](ci.md#pflicht-für-den-merge)). Kamen seit der
Freigabe nur Merges von `main` dazu, auch mit gelösten Konflikten, gibt die Autor:in selbst frei
([ci.md](ci.md#ausnahme-ohne-freigabe-mergen)).

### 12. Merge

Die Autor:in merged per Squash, wenn `verify`, `selbstreview` und die Freigabe grün sind, am
besten über `implement`: Es setzt danach das Inkrement und die Aufgaben, die diese blockiert hat,
weiter ([tickets.md](tickets.md#status)). Die Aufgabe schließt mit dem Merge. Wann ein PR ohne Freigabe gemergt werden darf, regelt
[ci.md](ci.md#ausnahme-ohne-freigabe-mergen).

## 13. Abnahme

Sind alle Aufgaben eines Inkrements gemergt und auf dem Staging-Server, führt das Team es dem
Product Owner gegen seine Akzeptanzkriterien vor. Was dabei auffällt, wird ein Fehler als
Sub-Issue des Inkrements oder Teil eines späteren Inkrements. Sind diese Fehler behoben, ist das
Inkrement *Fertig* und wird geschlossen.

## Konzept

Konzept-Inkremente entwerfen, statt zu bauen: Nutzerfluss, Seitenstruktur, Datenmodell. Sie
tragen das Label `konzept`. Spätere Inkremente nennen ihre Konzepte unter *Quellen*. Ein Konzept
ist keine Spec: Was daraus gilt, schreibt die Aufgabe, die es umsetzt, in ihre Spec.

Es gelten die Schritte oben, mit diesen Abweichungen:

- **Entwerfen (1):** Ein Konzept-Inkrement lässt sich in etwa einer Woche entwerfen und
  vorstellen, ohne Vertrag und ohne dass jeder Bereich beteiligt sein muss. Die
  Akzeptanzkriterien nennen, was die Konzepte zeigen.
- **Aufteilen (3):** je Konzept eine Aufgabe, im Bereich, der es verantwortet. Keine
  Vertragsaufgabe. Baut ein Konzept auf einem anderen auf, etwa die Seitenstruktur auf dem
  Nutzerfluss, ist seine Aufgabe von der des anderen blockiert und wird auf sie gestapelt,
  solange deren PR offen ist ([Branches, Commits und PRs](#branches-commits-und-prs)).
- **Spec ändern bis Implementieren (5 bis 8)** entfallen. Die Autor:in erstellt das Konzept im
  Ordner `konzept/` des Bereichs der Aufgabe, also `frontend/konzept/` oder `backend/konzept/`.
- **Format:** Text zuerst, in Markdown: Gliederungen als verschachtelte Liste, Abläufe und
  Modelle als Mermaid-Diagramm. So zeigt der Diff, was sich ändert, und Agenten können es lesen.
  Ein Bild darf ergänzen, als Datei daneben, mit einem Link auf seine Quelle, etwa in Miro oder
  Figma, sofern die Quelle keine Studiendaten enthält. Dateinamen wie in der Spec
  ([conventions.md](conventions.md#1-ordner-und-dateien)), aber ohne Nummer, etwa
  `seitenstruktur.md`.
- **Verifizieren (9):** `verify` ist grün. Statt die Akzeptanzkriterien durchzuspielen, nennt
  der Nachweis je Akzeptanzkriterium die Stelle im Konzept.
- **Selbstreview bis Merge (10 bis 12)** wie sonst. Das Selbstreview prüft das Konzept gegen
  Aufgabe, Inkrement und die Anforderungen, die sie nennen.
- **Abnahme (13):** Das Team stellt die Konzepte dem Product Owner vor, statt sie auf dem
  Server vorzuführen. Was sich danach ändern soll, wird eine neue Aufgabe dieses Inkrements,
  angelegt wie beim Aufteilen, oder Teil eines späteren Inkrements. Das Inkrement ist *Fertig*,
  wenn auch diese Aufgaben gemergt sind.

## Branches, Commits und PRs

- **Branch:** `<issue-nr>-kurzname`, abgezweigt von `main`.
- **Gestapelt:** Ist eine Aufgabe von einer anderen blockiert, beginnt sie, sobald deren PR
  offen ist: Ihr Branch zweigt von deren Branch ab, und ihr PR zielt auf diesen Branch. Er zeigt
  so nur die eigene Änderung. Gemergt wird er erst nach der anderen Aufgabe: Mit deren Merge
  stellt GitHub ihn auf `main` um, und sein Branch arbeitet `main` ein. Änderungen der anderen
  Aufgabe und von `main` kommen per Merge dazu, nicht per Rebase
  ([ci.md](ci.md#ausnahme-ohne-freigabe-mergen)).
- **Commits** dürfen Agent und Person machen. Auf `main` landet ein Commit je PR (Squash).
  Commits eines Agenten tragen einen `Co-Authored-By`-Eintrag mit dem Modell.
- **Git-Identität** im Repo: der GitHub-Name und die `noreply`-Adresse von GitHub, nicht der
  eigene Name und keine eigene E-Mail-Adresse ([summary.md](summary.md#öffentliches-repo)).
- **PR-Titel:** der Titel der Aufgabe oder des Fehlers Wort für Wort, ohne die Art davor, etwa
  `Kurs anlegen (Backend)` für die Aufgabe `Aufgabe: Kurs anlegen (Backend)`. Keine
  Issue-Nummer: Das Issue verknüpft `Closes #n` in der Beschreibung, und beim Squash hängt GitHub
  die PR-Nummer an. Was sich geändert hat, steht in der Beschreibung.
- **PR-Beschreibung** nach Vorlage, kurz und ohne Erzählung: Aufgabe, berührte Spec-Kapitel und
  IDs, Nachweis (je Akzeptanzkriterium eine Zeile mit Befehl und Ergebnis oder Screenshot),
  Merge-Risiko (lässt es sich zurücknehmen, was ist betroffen), geprüfte veraltete Tests. Sonst
  ein bis drei Zeilen je Abschnitt; Listen haben eine Zeile je Eintrag. Was das Selbstreview
  fand, steht nicht darin.
- **Gepusht wird nach dem Selbstreview.** Bis dahin bleibt der Branch lokal, und der PR öffnet
  gleich *bereit*.
- **Kennzeichnung:** Issues, Kommentare und PR-Texte, die ein Agent schreibt, beginnen mit einer
  Zeile wie „Automatisch erstellt von <Modell> mit <Werkzeug>, im Auftrag von @name.“

## Was nicht tun

- Code schreiben, bevor Spec-Diff und Plan freigegeben sind.
- Eine offene Frage selbst entscheiden, statt sie zu stellen.
- Einen veralteten Hash erneuern, ohne den Test gelesen zu haben.
- Einen bestehenden Test anpassen, damit er grün wird, obwohl seine Anforderung gleich blieb.
- Eine Abhängigkeit einführen, die nicht in `toolchain.md` steht.
- Einen PR ohne grünes `selbstreview` auf *bereit* stellen oder den Status `selbstreview` von
  Hand setzen.
- Mehrere Aufgaben in einem PR oder eine Aufgabe in mehreren PRs.
- Personenbezogene Daten, Studiendaten oder Zugangsdaten in Repo, Issue oder PR.
- Etwas im eigenen Namen rausgehen lassen, das man nicht gelesen hat.
