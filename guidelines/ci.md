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
- Die Freigabe gilt für den letzten Commit. Ein neuer Commit verwirft sie, auch einer, der nur
  `main` einarbeitet. Die Autor:in fordert das Review dann erneut an
  ([Peer-Review](workflow.md#11-peer-review)), außer im festen Fall der
  [Ausnahme](#ausnahme-ohne-freigabe-mergen).

## Ausnahme: ohne Freigabe mergen

In Ausnahmefällen darf die Autor:in ihren PR selbst freigeben: Mitglieder beider Teams dürfen
`main-freigabe` beim Merge eines PRs übergehen. Das entscheidet die Autor:in, nie ein Agent.
Ein fester Fall: Hatte der PR eine Freigabe über CODEOWNERS und kamen seither nur Merges von
`main` dazu, auch mit gelösten Konflikten, gibt die Autor:in selbst frei, statt das Review erneut
anzufordern. Nach einem Rebase auf `main` gilt der feste Fall nicht.

- Der PR nennt den Grund in einer Zeile `Ohne Freigabe: <Grund>`, im festen Fall
  `Ohne Freigabe: main eingearbeitet nach Freigabe an <kurzer SHA>`.
- Die Ausnahme erspart nur die Freigabe: Das Selbstreview läuft trotzdem, `selbstreview` ist am
  letzten Commit grün, alle Review-Threads sind gelöst, und keine Änderungsanforderung ist offen.
  `--admin` übergeht das mit.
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
