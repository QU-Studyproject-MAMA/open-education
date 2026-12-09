# Konventionen der Spec

Gilt für die Spec jedes Bereichs, `frontend/spec/` und `backend/spec/`. Was sich maschinell prüfen lässt, prüft `spec-check`
([Abschnitt 8](#8-spec-check)). Den Rest prüft das Review.

## 1. Ordner und Dateien

```
frontend/spec/
  summary.md              Einstieg: Zweck des Bereichs, Kapitelübersicht. Keine Anforderungen
  10-kapitelname/         Kapitel
    10-summary.md         Kapitelübersicht
    11-unterkapitel.md    Unterkapitel
    12-unterkapitel.md
  20-kapitelname/
    20-summary.md
    ...
```

- **Kapitel** haben Nummern in Zehnerschritten (10, 20, 30). Ihre Übersicht heißt wie das
  Kapitel: `10-summary.md`.
- **Unterkapitel** tragen die Kapitelnummer plus 1 bis 9 (`11` bis `19`). Braucht ein Kapitel
  mehr, wird es geteilt.
- **Jede Dateinummer kommt in der Spec nur einmal vor.** Aus ihr entstehen die IDs (Abschnitt 4).
- **IDs gelten je Bereich.** Ein Test zitiert nur Anforderungen seines Bereichs. Wer außerhalb
  davon auf eine Anforderung verweist, nennt den Bereich: `backend 31.4`.
- **Dateinamen:** Nummer, Bindestrich, Name in Kleinbuchstaben, Wörter mit Bindestrich, Umlaute
  als `ae`, `oe`, `ue`, `ss`.
- Ein kleines Kapitel darf seine Anforderungen direkt in der Übersicht tragen (IDs `10.x`).

## 2. Sprache

- **Deutsch.** Fachbegriffe nur aus dem Glossar (`glossar.md` im Wurzelordner).
  Code-Bezeichner englisch und in Backticks, so wie das Glossar sie nennt.
- **Pflichten und Rechte** stehen mit „muss“, „müssen“, „darf“, „dürfen“, Verbote mit „darf
  nicht“, „dürfen nicht“. Diese Wörter machen einen Satz zur Anforderung, und jede Anforderung
  trägt eine ID.
- **Empfehlungen** stehen mit „sollte“. Sie tragen keine ID, und nichts prüft sie.
- **Nicht** „soll“, „kann“ oder „wird“ für Pflichten: Sie lassen offen, ob etwas gilt.
- **Beschreiben, was das System tut**, aus Sicht derer, die es nutzen oder aufrufen. Eine
  Begründung in einem Satz ist erlaubt, wenn sie beim Verstehen hilft.

## 3. Anforderungen

- **Ein Block, eine Anforderung.** Ein Block ist ein Absatz, ein Listenpunkt oder eine
  Tabellenzeile. Er enthält genau eine Pflicht und trägt genau eine ID.
- **Prüfbar.** Jemand kann einen Test oder eine Review-Frage dafür schreiben, ohne nachzufragen.
  Konkrete Werte statt „schnell“, „einfach“, „benutzerfreundlich“.
- **Beobachtbar.** Die Anforderung beschreibt Verhalten an einer öffentlichen Schnittstelle: der
  Oberfläche, einer Operation des Vertrags, einem Export. Wie der Code es erreicht, steht nicht
  in der Spec.

## 4. IDs und Markierungen

Markierungen sind HTML-Kommentare am Ende des Blocks, den sie betreffen. In einer Liste dürfen
sie eingerückt auf der Folgezeile stehen.

| Markierung | Bedeutung |
|---|---|
| `<!-- req 31.4 -->` | Anforderung 31.4. Mindestens ein Test beweist sie |
| `<!-- req 31.4 planned -->` | Die Anforderung gilt, ihr Test fehlt noch |
| `<!-- req 31.4 review -->` | Nur im Review prüfbar, etwa Gestaltung oder Texte |
| `<!-- req none -->` | Der Block enthält „muss“ oder „darf“, ist aber keine Anforderung, etwa ein Verweis auf ein anderes Kapitel |
| `<!-- op createBlock -->` | Hier steht das Verhalten hinter dieser Operation des Vertrags |

- **Eine ID ist Dateinummer und Zähler:** `31.4` ist die vierte Anforderung in `31-*.md`. Die
  nächste freie ID nennt `spec-check next 31`.
- **IDs sind dauerhaft.** Sie werden nie umnummeriert.
- **Ändert sich eine Anforderung**, behält sie ihre ID, und ihre Tests gelten als veraltet
  (Abschnitt 5). Wird daraus eine andere Anforderung, wird der Block gelöscht und eine neue ID
  vergeben.
- **Streichen** heißt: den Block löschen. Tests, die ihn zitieren, meldet `spec-check`. Sie
  werden gelöscht oder zitieren die Anforderung, die an seine Stelle tritt.
- **Verschieben** in eine andere Datei heißt streichen und neu vergeben.
- **`planned`** trägt eine Anforderung, deren Test im selben PR noch nicht entsteht, etwa weil
  der Vertrag dem Code vorausgeht. **`review`** nur, wenn kein automatischer Test sinnvoll ist.
  Wer ein Kapitel ändert, prüft dessen `review`-Anforderungen mit.

## 5. Tests zitieren Anforderungen

- **Jeder Test, der eine Anforderung beweist, zitiert sie** in einem Kommentar direkt über dem
  Testfall:

  ```ts
  // req 31.4 #1a2b3c4d
  it('lehnt einen Titel mit 121 Zeichen ab', () => { ... });
  ```

  Die Zeile erzeugt `spec-check cite 31.4`.
- **Der Hash** steht für den Wortlaut der Anforderung, ohne Markierungen, Formatierung und
  Zeilenumbrüche. Eine Änderung der Formatierung lässt ihn gleich, eine Änderung des Wortlauts
  macht jedes Zitat veraltet.
- **Ein veraltetes Zitat** heißt: Der Test wurde gegen einen anderen Wortlaut geschrieben. Den
  Test gegen den neuen Wortlaut lesen, ihn anpassen, wenn er nicht mehr passt, und erst dann das
  Zitat erneuern. Nie nur den Hash ändern. Der PR nennt, welche Tests so geprüft wurden.
- Ein Test darf mehrere Anforderungen zitieren, eine Anforderung mehrere Tests haben.
- **Nur Tests zitieren.** Produktionscode trägt keine Zitate.
- **Ein Zitat ist eine Behauptung:** Dieser Test soll das beweisen. Ob er es tut, prüft das
  Review.

## 6. Vertrag und Glossar

- **Backend:** Für jede Operation des Vertrags beschreibt die Backend-Spec das Verhalten dahinter
  und markiert die Stelle mit `<!-- op operationId -->`. Fehlt eine Operation, warnt
  `spec-check`. Nennt eine Markierung eine Operation, die es nicht gibt, ist das ein Fehler.
- **Frontend:** Die Markierung ist erlaubt, wo die Oberfläche eine Operation nutzt, aber keine
  Pflicht.
- **Glossar:** Wörter aus der Spalte „Vermeiden“ meldet `spec-check` als Warnung, mit dem
  Begriff, der stattdessen gilt.

## 7. Was nicht in die Spec gehört

| Inhalt | Wohin stattdessen |
|---|---|
| Implementierung hinter der öffentlichen Schnittstelle: Klassen, Tabellen, Bibliotheken | Code, ADR, `toolchain.md` |
| Verlauf und Begründung einer Entscheidung | ADR, PR-Beschreibung |
| Projektstand, Termine, Zuständigkeiten | GitHub-Projekt |
| Belege aus Quellmaterial: UCD-Ergebnisse, Prototyp, Gespräche | Ticket |
| personenbezogene Daten jeder Art | nirgends ([summary.md](summary.md#öffentliches-repo)) |

## 8. spec-check

`spec-check` vergleicht die Spec mit den Tests, dem Vertrag und dem Glossar. Es läuft in `verify`
und damit in jedem PR. Fehler blockieren den Merge, Warnungen begründet der PR.

```
node tools/spec-check/src/cli.ts check --dir frontend       alle Prüfungen eines Bereichs
node tools/spec-check/src/cli.ts next 31 --dir frontend     nächste freie ID für Datei 31
node tools/spec-check/src/cli.ts cite 31.4 --dir frontend   Zitat für einen Test
```

| Meldung | Bedeutung | Was tun |
|---|---|---|
| `obligation-unmarked` | „muss“ oder „darf“ ohne ID | ID vergeben oder `req none` |
| `req-uncovered` | Anforderung ohne Test und ohne Markierung | Test schreiben, sonst `planned` oder `review` |
| `planned-but-tested` | `planned`, aber ein Test zitiert sie | Markierung entfernen |
| `cite-stale` | Wortlaut seit dem Zitat geändert | Test lesen, anpassen, dann Zitat erneuern |
| `cite-no-hash` | Zitat ohne Hash | Zitat aus der Meldung übernehmen |
| `cite-unknown` | Test zitiert eine ID, die es nicht gibt, etwa eine gestrichene | ID korrigieren, Nachfolger zitieren oder Test löschen |
| `id-file` | ID passt nicht zur Dateinummer | ID mit `next` neu vergeben, alte streichen |
| `id-duplicate` | ID kommt zweimal vor | eine davon neu vergeben |
| `id-multiple` | mehrere IDs in einem Block | Block teilen |
| `file-number-duplicate` | zwei Dateien mit derselben Nummer | eine umbenennen |
| `marker-syntax`, `marker-alone`, `marker-conflict` | Markierung unlesbar, ohne Text oder widersprüchlich | Markierung korrigieren |
| `op-unknown` | Markierung nennt keine Operation des Vertrags | Namen korrigieren |
| `config-file-missing` | Vertrag oder Glossar aus `spec-check.json` fehlt | Datei anlegen oder den Eintrag aus der Konfiguration nehmen |
| `op-uncovered` (Warnung) | Operation ohne Beschreibung in der Spec | Verhalten beschreiben und markieren |
| `req-no-obligation` (Warnung) | ID an einem Satz ohne „muss“ oder „darf“ | umformulieren |
| `term-avoided` (Warnung) | Wort von der Vermeiden-Liste des Glossars | Glossarbegriff verwenden |

**Was `spec-check` nicht prüft:** ob ein Test wirklich beweist, was er zitiert, ob die Spec zum
Ticket und zum Entwurf passt, und ob eine Anforderung verständlich ist. Das ist Aufgabe des
Selbstreviews und des Peer-Reviews.

## 9. ADRs

Ein ADR hält fest, warum etwas entschieden wurde. Es entsteht nur, wenn eine Entscheidung schwer
umkehrbar ist, ohne Kontext überraschen würde und eine echte Abwägung war.

- **Ablage:** `adr/NNN-kurzname.md`, dreistellig fortlaufend nummeriert, Kurzname wie
  Dateinamen der Spec.
- **Inhalt,** kurz: Kontext, Entscheidung, Folgen. Dazu das Ticket, in dem entschieden wurde,
  und die GitHub-Namen der Beteiligten.
- **Ersetzt** ein späteres ADR ein früheres, bekommt das frühere die Zeile „Ersetzt durch NNN“.
  Sonst ändert sich ein ADR nach dem Merge nicht.
