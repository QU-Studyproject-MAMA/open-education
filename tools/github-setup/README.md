# GitHub einrichten

Einmalige Schritte, damit GitHub den Ablauf aus `guidelines/workflow.md` erzwingt. Die
Befehle brauchen `gh`, angemeldet mit einem Konto, das Owner der Organisation
`QU-Studyproject-MAMA` ist. Die Reihenfolge zählt: Der Branch-Schutz kommt erst, wenn `main`
seinen ersten Commit hat.

## 1. Organisation

**Teams.** CODEOWNERS nennt die Teams `frontend` und `backend`. Sie brauchen ausdrücklich
Schreibrecht auf das Repo, auch wenn ihre Mitglieder es schon über die Organisation haben.

```
gh api -X POST orgs/QU-Studyproject-MAMA/teams -f name=frontend -f privacy=closed
gh api -X POST orgs/QU-Studyproject-MAMA/teams -f name=backend -f privacy=closed
gh api -X PUT orgs/QU-Studyproject-MAMA/teams/<team>/memberships/<github-name> -f role=member
```

**Issue-Typen.** Unter *Settings → Planning → Issue types* die Typen Thema (ein Meilenstein),
Inkrement, Aufgabe und Fehler anlegen. Die Vorlagen in `.github/ISSUE_TEMPLATE/` setzen sie. Die
vorgegebenen Typen Task, Bug und Feature werden deaktiviert.

## 2. Repo

Das Repo öffentlich anlegen, den ersten Stand auf `main` pushen und beiden Teams Schreibrecht
geben:

```
gh repo create QU-Studyproject-MAMA/open-education --public --source . --push
gh api -X PUT orgs/QU-Studyproject-MAMA/teams/frontend/repos/QU-Studyproject-MAMA/open-education -f permission=push
gh api -X PUT orgs/QU-Studyproject-MAMA/teams/backend/repos/QU-Studyproject-MAMA/open-education -f permission=push
```

Das Label für Konzept-Inkremente anlegen:

```
gh label create konzept --description "Konzept-Inkrement: entwirft statt zu bauen"
```

## 3. Branch-Schutz und Merge-Optionen

```
tools/github-setup/setup.sh
```

Das setzt: nur Squash-Merge mit dem PR-Titel als Commit-Titel, Branch nach dem Merge löschen,
und für `main` zwei Rulesets:

- `main` ([ruleset.json](ruleset.json)): Merge nur per PR, Pflicht-Check `verify`, kein
  Force-Push, kein Löschen. Niemand darf es übergehen.
- `main-freigabe` ([ruleset-freigabe.json](ruleset-freigabe.json)): eine Freigabe über
  CODEOWNERS, die ein neuer Commit verwirft, alle Review-Threads gelöst, Pflicht-Check
  `selbstreview`. Mitglieder beider Teams dürfen es beim Merge eines PRs übergehen, für die
  Ausnahmen in `guidelines/ci.md`.

Die Teams müssen vorher bestehen: Das Skript setzt ihre IDs in `main-freigabe` ein.

## 4. Projekt

Ein GitHub-Projekt der Organisation, mit dem Repo verknüpft. Status, Felder und Ansichten stehen
in [`guidelines/tickets.md`](../../guidelines/tickets.md).

- **Status** mit den Werten Backlog, Klären, Bereit, In Arbeit, Review, Fertig.
- **Felder** Team (Frontend, Backend, beide), Ausführung (Agent, Mensch), Iteration (eine
  Woche), Start und Ziel (Datum).
- **Ansichten** Roadmap (Themen und Inkremente, Datumsfelder Start und Ziel), Inkremente (Board),
  Aufgaben je Team (Tabelle nach Team), Diese Woche (Board der laufenden Iteration).
- **Eingebaute Workflows:** *Auto-add to project* nimmt jedes Issue des Repos auf (`is:issue`),
  *Item added to project* setzt *Backlog*, *Item closed* setzt *Fertig*. *Pull request linked to
  issue* und *Sync with issue status* bleiben aus: Die übrigen Status setzen die Skills mit
  [`tools/project/set-field.sh`](../project/set-field.sh), und der PR öffnet erst, wenn die
  Aufgabe schon auf *Review* gehen soll.
- **Zugriff:** Basisrolle *Write* für alle Mitglieder der Organisation.
