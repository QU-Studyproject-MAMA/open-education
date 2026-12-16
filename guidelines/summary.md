# Guidelines

Die Guidelines legen fest, wie in diesem Repo gearbeitet wird. Sie sind verbindlich, für
Menschen und für Agenten. Sie sind nicht Teil der Spec: Die Spec sagt, was das System tut, die
Guidelines sagen, wie die Spec und der Code entstehen.

Rangfolge bei Widersprüchen: Die Spec geht Code und Tests vor. Die Guidelines gehen eigenen
Gewohnheiten und den Voreinstellungen eines Agenten vor. Wo die Guidelines schweigen, gilt
übliche Praxis. Wo eine Regel unklar ist, wird gefragt, nicht angenommen.

## Aufbau des Repos

```
guidelines/        diese Regeln, für alle Bereiche
glossar.md         Begriffe und Code-Bezeichner
frontend/spec/     Spec des Frontends, daneben sein Code und seine Tests
backend/spec/      Spec des Backends, daneben sein Code und seine Tests
frontend/konzept/  Konzepte des Frontends, etwa Nutzerfluss und Seitenstruktur
backend/konzept/   Konzepte des Backends, etwa das Datenmodell
.agents/skills/    Skills für Agenten
tools/             spec-check, Einrichtung von GitHub
```

Frontend und Backend sind Bereiche. Jeder hat seine eigene Spec und seine eigenen Tests und
gehört einem Team (CODEOWNERS). Alles außerhalb der Bereiche gehört beiden Teams.

## Dateien

| Datei | Inhalt |
|---|---|
| `summary.md` | diese Übersicht, Regeln für das öffentliche Repo |
| `workflow.md` | Ablauf einer Änderung vom Ticket bis zur Abnahme |
| `tickets.md` | Ticketarten, Zuständigkeit, Status und Felder auf GitHub, die `gh`-Befehle |
| `conventions.md` | Aufbau und Sprache der Spec, IDs, Zitate in Tests, `spec-check`, ADRs |
| `toolchain.md` | beschlossene Technik |
| `ci.md` | Pflicht-Checks und Freigaben |

## Öffentliches Repo

Das Repo ist öffentlich, mit Issues, PRs, Kommentaren, Commits und CI-Logs. Alles, was dort
geschrieben wird, kann jede Person lesen, auch nachdem es gelöscht wurde.

Nie in ein Repo, ein Issue, einen PR oder einen Commit:

- personenbezogene Daten: Namen, E-Mail-Adressen, Aussagen oder Zitate von Personen aus Studien,
  Interviews und Gesprächen. Teammitglieder erscheinen nur mit ihrem GitHub-Namen.
- Studiendaten und ihre Auswertungen mit Einzelangaben. Sie liegen in OpenCloud. Ins Repo
  gehören nur die daraus abgeleiteten Anforderungen.
- Zugangsdaten: Passwörter, Tokens, Schlüssel, Verbindungszeichenketten. Sie liegen in den
  Secrets der GitHub-Organisation oder auf dem Server.
- interne Notizen über Personen und Inhalte privater Gespräche.

Testdaten sind erfunden. Agenten prüfen vor jedem Schreiben in ein Issue, einen PR oder einen
Commit, ob etwas davon enthalten ist, und fragen im Zweifel nach, statt zu schreiben.
