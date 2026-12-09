# spec-check

Hält Spec, Tests, Vertrag und Glossar zusammen. Es meldet, wenn sie auseinanderlaufen:

- eine Anforderung ohne Test und ohne Markierung `planned` oder `review`
- ein Test, der eine Anforderung zitiert, deren Wortlaut sich seitdem geändert hat
- ein Test, der eine Anforderung zitiert, die es nicht gibt
- ein Satz mit „muss“ oder „darf“ ohne ID
- eine Vertragsoperation ohne Beschreibung in der Spec, oder eine Markierung ohne Operation
- Wörter, die das Glossar vermeiden will

Die Regeln dahinter stehen in [`guidelines/conventions.md`](../../guidelines/conventions.md).
Dieses Dokument erklärt nur das Werkzeug.

## Benutzen

Node.js 24 oder neuer, keine Abhängigkeiten. Node führt die TypeScript-Dateien direkt aus.

Geprüft wird ein Bereich, also ein Ordner mit `spec/` und seinen Tests. `--dir` nennt ihn,
ohne Angabe gilt der aktuelle Ordner.

```
node tools/spec-check/src/cli.ts check --dir frontend                    alle Prüfungen, Exit-Code 1 bei Fehlern
node tools/spec-check/src/cli.ts check --dir frontend --format markdown  Bericht als Tabelle, etwa für die CI-Zusammenfassung
node tools/spec-check/src/cli.ts next 31 --dir frontend                  nächste freie ID in Datei 31
node tools/spec-check/src/cli.ts cite 31.4 --dir frontend                Zitat für einen Test
```

In der CI läuft es im Workflow `verify` für jeden Bereich und schreibt den Bericht in die
Zusammenfassung des Laufs.

## Konfiguration

`spec-check.json` im Ordner des Bereichs, optional. Alle Pfade sind relativ dazu.

```json
{
  "spec": "spec",
  "tests": { "roots": ["src", "test"], "pattern": "\\.(test|spec|e2e-spec)\\.ts$" },
  "glossary": "../glossar.md",
  "contract": { "file": "../contract/openapi.json", "requireAll": true }
}
```

| Schlüssel | Bedeutung | Ohne Angabe |
|---|---|---|
| `spec` | Ordner der Spec | `spec` |
| `tests.roots` | Ordner mit Tests | `src`, `test`, `tests`, `e2e` |
| `tests.pattern` | regulärer Ausdruck für Testdateien | `.test.ts`, `.spec.ts`, `.e2e-spec.ts` und JS-Varianten |
| `glossary` | Glossar mit den Spalten „Begriff“ und „Vermeiden“ | keine Glossarprüfung |
| `contract.file` | Vertrag als gebündeltes OpenAPI-JSON | keine Vertragsprüfung |
| `contract.requireAll` | jede Operation braucht eine Markierung in der Spec (Backend) | `false` |

Fehlt eine angegebene Datei, meldet `spec-check` den Fehler `config-file-missing`.

## Tests

```
node --test tools/spec-check/test/*.test.ts
```
