# Continuous Integration

## verify

`.github/workflows/verify.yml` läuft in jedem PR und auf `main`: die Tests von `spec-check`,
dann `spec-check` für `frontend` und `backend`. Weitere Schritte kommen hinzu, sobald ihre
Werkzeuge in `toolchain.md` stehen.

## Pflicht für den Merge

- `verify` und `selbstreview` sind grün.
- Alle Review-Threads sind gelöst.
- Eine Freigabe über CODEOWNERS: `frontend/` gibt das Frontend-Team frei, `backend/` das
  Backend-Team.
- Alles außerhalb der Bereiche gibt je eine Person aus beiden Teams frei. GitHub verlangt nur
  eine Freigabe, die zweite ist Absprache.

## selbstreview

Der Skill `review` setzt den Status am geprüften Commit, wenn kein Befund offen ist:

```
gh api repos/QU-Studyproject-MAMA/open-education/statuses/<sha> \
  -f state=success -f context=selbstreview -f description="Selbstreview ohne offenen Befund"
```

`.github/workflows/ready-guard.yml` stellt einen PR, der ohne diesen Status auf *bereit* steht,
zurück auf Entwurf.
