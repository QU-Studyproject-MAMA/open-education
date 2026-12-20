# Continuous Integration

## verify

`.github/workflows/verify.yml` läuft in jedem PR und auf `main`: die Tests von `spec-check`,
dann `spec-check` für `frontend` und `backend`. Weitere Schritte kommen hinzu, sobald ihre
Werkzeuge in `toolchain.md` stehen.

## Pflicht für den Merge

Immer, ohne Ausnahme (Ruleset `main`):

- Merge nur per PR und per Squash. Kein Force-Push auf `main`, kein Löschen.
- `verify` ist grün.

Im Regelfall dazu (Ruleset `main-freigabe`):

- `selbstreview` ist grün.
- Alle Review-Threads sind gelöst.
- Eine Freigabe über CODEOWNERS: `frontend/` gibt das Frontend-Team frei, `backend/` das
  Backend-Team.
- Alles außerhalb der Bereiche gibt je eine Person aus beiden Teams frei. GitHub verlangt nur
  eine Freigabe, die zweite ist Absprache.
- Die Freigabe gilt für den letzten Commit. Kommt nach ihr ein Commit dazu, fordert die Autor:in
  das Review erneut an ([Peer-Review](workflow.md#11-peer-review)). GitHub erzwingt das nicht:
  Eine Freigabe bleibt nach einem Push stehen.

## Ausnahme: ohne Freigabe mergen

In Ausnahmefällen darf die Autor:in ihren PR selbst freigeben: Mitglieder beider Teams dürfen
`main-freigabe` beim Merge eines PRs übergehen. Das entscheidet die Autor:in, nie ein Agent.

- Der PR nennt den Grund in einer Zeile `Ohne Freigabe: <Grund>`.
- Das Selbstreview läuft trotzdem.
- `main` gilt weiter: Auch in der Ausnahme geht nichts ohne PR und ohne grünes `verify`.

## selbstreview

Der Skill `review` setzt den Status am geprüften Commit, wenn kein Befund offen ist, nach dem
Push und bevor er den PR öffnet:

```
gh api repos/QU-Studyproject-MAMA/open-education/statuses/<sha> \
  -f state=success -f context=selbstreview -f description="Selbstreview ohne offenen Befund"
```

`.github/workflows/ready-guard.yml` stellt einen PR, der ohne diesen Status *bereit* öffnet oder
auf *bereit* gestellt wird, zurück auf Entwurf. Er verhindert Vergessen, nicht Absicht: Er läuft in der Fassung des PRs. Bei
PRs aus Forks scheitert er, weil das Token dort nur lesen darf, und bei einem Merge-Konflikt läuft
er nicht. Den Merge ohne `selbstreview` sperrt das Ruleset `main-freigabe`, außer in der Ausnahme.
