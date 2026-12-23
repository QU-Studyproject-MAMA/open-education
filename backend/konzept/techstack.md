# Techstack

Womit die Plattform gebaut wird und wie die Teile zusammenspielen. Grundlage sind die Entscheidungen
in #33, #15, #24 und #28.

## Leitlinie: durchgängig TypeScript

Alles, was das Team selbst schreibt, ist in TypeScript: Frontend, Backend und Tests. Was noch
gewählt wird, muss sich aus TypeScript nutzen lassen und Typen mitbringen. PostgreSQL und Nginx sind
fertige Programme, die daneben laufen.

## Überblick

Verteilungsdiagramm im Stil von UML: welche Teile wo laufen.

```mermaid
flowchart TB
    subgraph client["«device» Gerät der Nutzenden"]
        browser["«execution environment»<br/><b>Browser</b><br/>Gäste, Lehrende,<br/>Moderierende, Admins"]
    end

    subgraph server["«device» Linux-Server"]
        nginx["«component»<br/><b>Nginx</b><br/>Reverse Proxy, TLS"]

        subgraph fe["«component» Frontend, TypeScript"]
            nuxt["<b>Vue mit Nuxt, als SPA</b><br/>Routing, Baukasten-Editor,<br/>Visualisierung"]
            nuxtui["<b>Nuxt UI v4</b><br/>Grundkomponenten"]
        end

        subgraph be["«component» Backend, TypeScript auf Node.js"]
            nest["<b>NestJS</b><br/>REST-API: Bausteine, Seminare,<br/>Prüfung, Hochladen"]
            auth["<b>Better Auth</b><br/>Konten, Anmeldung, Sitzung"]
            prisma["<b>Prisma 7</b><br/>ORM, Migrationen"]
        end

        db[("«database»<br/><b>PostgreSQL</b><br/>Bausteine, Seminare,<br/>Versionen, Konten")]
        files["«artifact»<br/><b>Dateisystem</b><br/>Bilder und PDFs"]
    end

    browser -->|HTTPS| nginx
    nginx -->|"/"| nuxt
    nginx -->|"/api, REST mit JSON,<br/>Vertrag in OpenAPI"| nest
    nuxt -->|verwendet| nuxtui
    nest -->|"/api/auth"| auth
    nest --> prisma
    auth --> prisma
    prisma -->|SQL| db
    nest -->|liest und schreibt| files
```

Nginx liefert das Frontend als fertige Dateien aus. Im Browser ruft das Frontend das Backend über
REST mit JSON unter `/api` auf, immer durch Nginx.

## Technik je Teil

Festgelegt sind nur die Versionen von Prisma und Nuxt UI. Bei „später“ entscheidet die erste Aufgabe
in M2, die die Technik einbindet ([Versionen](#versionen)).

| Teil | Technik | Version | Grund | Entschieden |
|---|---|---|---|---|
| Sprache | TypeScript | später | eine Sprache in Frontend und Backend | #33 |
| Frontend | Vue mit Nuxt | später | Nuxt bringt Routing und Projektstruktur mit und passt zu Nuxt UI | #33, #34 |
| Komponenten | Nuxt UI | 4 | barrierefreie Komponenten mit Typen, Grundlage des Designsystems | #28 |
| Laufzeit des Backends | Node.js | später | Laufzeit für NestJS und Better Auth | #33 |
| Backend | NestJS | später | modularer Aufbau für eine REST-API in TypeScript | #33 |
| Schnittstelle | REST mit JSON, Vertrag in OpenAPI | | passt zu den Ressourcen des Datenmodells, Vertrag maschinell prüfbar | #24 |
| Anmeldung | Better Auth | später | eigene Konten in der eigenen Datenbank, in TypeScript | #15 |
| Datenbank | PostgreSQL | später | relationales Modell mit Beziehungen und eindeutigen Regeln (#16) | #33 |
| Datenbankzugriff (ORM) | Prisma | 7 | siehe [Prisma](#prisma-als-orm) | #34 |
| Dateien | Dateisystem des Servers | | Dateien liegen außerhalb der Datenbank (#16), kein weiterer Dienst nötig | #33 |
| Reverse Proxy | Nginx | später | beendet TLS, leitet `/` ans Frontend und `/api` ans Backend | #33 |

## Dateien, Druck und Export

- **Hochgeladene Materialien** liefert das Backend aus. Es prüft vorher, ob die Person die Version
  sehen darf (#16, #24). Nginx liefert sie nicht direkt aus.
- **Druck und Export** erzeugt das Frontend aus den Daten des Backends (#15).

## Nuxt als SPA

Nuxt läuft als Single-Page Application (`ssr: false`). Die Seiten entstehen im Browser, und Nginx
liefert nur fertige Dateien aus.

- **Alternative:** SSR. Der Server bereitet die Seiten vor. Öffentliche Seiten sind dann schneller
  sichtbar und für Suchmaschinen leichter lesbar. Nuxt kann das auch nur für einzelne Seiten
  einschalten.
- **Grund für die SPA:** SSR braucht einen zusätzlichen Node.js-Prozess neben NestJS. Die SPA ist
  einfacher zu betreiben, und keine Anforderung aus G1 bis G4 verlangt SSR.
- **Folge:** Sollen öffentliche Bausteine und Seminare gut über Suchmaschinen gefunden werden, etwa
  mit der Erweiterung E4 (OER-Austausch), ist die Wahl neu zu prüfen. Ein späterer Wechsel kostet
  Arbeit, weil der Code des Frontends dann auch auf dem Server laufen muss.

Quelle: [Nuxt: Rendering](https://nuxt.com/docs/4.x/guide/concepts/rendering), geprüft am
23.12.2026.

## Prisma als ORM

Prisma erzeugt TypeScript-Typen aus einem gut lesbaren Schema und bringt Migrationen mit. Better
Auth und NestJS beschreiben beide die Einbindung. Alternative: Drizzle, näher an SQL. Zu beachten:

- **Version 7 festlegen.** Better Auth unterstützt Prisma 8 noch nicht, auf npm ist `prisma` aber
  schon bei Version 8. [Better Auth: Prisma](https://better-auth.com/docs/adapters/prisma)
- **Höchstens ein Entwurf je Baustein und Seminar** braucht einen eindeutigen Index mit Bedingung.
  In Prisma 7 ist das eine Vorschaufunktion (`partialIndexes`).
  [Prisma: Indexe](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/indexes)
- **Methoden- und Themennamen ohne Unterschied der Groß- und Kleinschreibung** und Regeln wie „genau
  eines von beiden Feldern“ kommen als SQL von Hand in die Migration.
  [Prisma: Migrationen ergänzen](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/unsupported-database-features)
- **Modulformat:** Prisma 7 erzeugt standardmäßig ES-Module. Das muss zum Backend passen.
  [NestJS: Prisma](https://docs.nestjs.com/recipes/prisma)

## Versionen

Prisma 7 ist festgelegt, Nuxt UI 4 kommt aus #28. Alle anderen Versionen entscheidet die erste
Aufgabe in M2, die die Technik einbindet. Empfehlungen dafür, geprüft am 23.12.2026:

- **Node.js 24 (LTS).** Wird bis 30.04.2028 gepflegt. Node.js 26 ist die neuere LTS-Version, Prisma
  7 nennt in seinen
  [Voraussetzungen](https://www.prisma.io/docs/orm/v7/reference/system-requirements) aber nur 20, 22
  und 24. Quelle: [Node.js: Zeitplan](https://github.com/nodejs/Release).
- **PostgreSQL 18.** Wird bis 14.11.2030 gepflegt und ist die neueste Version, die Prisma 7
  [aufführt](https://www.prisma.io/docs/orm/v7/reference/supported-databases). PostgreSQL 19 ist
  erst seit November 2026 da. Quelle:
  [PostgreSQL: Versionen](https://www.postgresql.org/support/versioning/).

## Hinweise an andere Konzepte

- **Datenmodell (#16):** Die Regeln, die das Schema von Prisma nicht abdeckt, stehen unter
  [Prisma](#prisma-als-orm). Am Modell ändert sich dadurch nichts.
- **API-Konzept (#25):** Dateien dürfen bis zu 20 MB groß sein. Nginx begrenzt Anfragen ohne
  Einstellung auf 1 MB (`client_max_body_size`), das muss die Aufgabe anpassen, die das Hochladen
  baut.
- **Designsystem (#28):** setzt Nuxt voraus und nennt den SSR-Betrieb als Kriterium. Nuxt UI läuft
  auch in einer SPA, am Designsystem ändert sich nichts.

## Bewusst später

| Was | Wer entscheidet |
|---|---|
| Versionen außer Prisma und Nuxt UI | die erste Aufgabe in M2, die die Technik einbindet |
| Einbindung von Better Auth in NestJS, etwa über `@thallesp/nestjs-better-auth` | die Aufgabe in M2, die die Anmeldung einrichtet |
| Linting, Formatierung, Paketverwaltung | die erste Aufgabe in M2, die sie braucht |
| Test-Werkzeuge | die erste Aufgabe, die Tests schreibt |
| Ratelimits | die erste Aufgabe, die sie braucht (#15) |
| Deployment | eigener Punkt in M1 (#9) |
