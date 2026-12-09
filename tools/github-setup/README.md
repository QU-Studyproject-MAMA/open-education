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

**Issue-Typen.** Unter *Settings → Planning → Issue types* die Typen Thema, Inkrement, Aufgabe,
Entscheidung und Fehler anlegen. Die Vorlagen in `.github/ISSUE_TEMPLATE/` setzen sie. Die
vorgegebenen Typen Task, Bug und Feature werden deaktiviert.

## 2. Repo

Das Repo öffentlich anlegen, den ersten Stand auf `main` pushen und beiden Teams Schreibrecht
geben:

```
gh repo create QU-Studyproject-MAMA/open-education --public --source . --push
gh api -X PUT orgs/QU-Studyproject-MAMA/teams/frontend/repos/QU-Studyproject-MAMA/open-education -f permission=push
gh api -X PUT orgs/QU-Studyproject-MAMA/teams/backend/repos/QU-Studyproject-MAMA/open-education -f permission=push
```

## 3. Branch-Schutz und Merge-Optionen

```
tools/github-setup/setup.sh
```

Das setzt: nur Squash-Merge mit dem PR-Titel als Commit-Titel, Branch nach dem Merge löschen,
und für `main` einen Ruleset mit Merge nur per PR, einer Freigabe über CODEOWNERS, allen
Review-Threads gelöst, Pflicht-Checks `verify` und `selbstreview`, kein Force-Push, kein
Löschen.
