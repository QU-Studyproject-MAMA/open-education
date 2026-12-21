# API-Konzept

Mit welchen Operationen das Frontend Daten liest und ändert: je Operation Methode und Pfad, was
sie fachlich entgegennimmt und zurückgibt, wer sie aufrufen darf und welche Fehler sie meldet. Es
setzt die Entscheidungen aus #24 um und stützt sich auf das [Datenmodell](datenmodell.md) aus #16,
den [Nutzerfluss](../../frontend/konzept/nutzerfluss.md) aus #12 und die
[Seitenstruktur](../../frontend/konzept/seitenstruktur.md) aus #11, in den Ständen der PRs #17,
#14 und #13.

Das Konzept ist kein Vertrag. Typen, Beispiele und die Vertragsdatei legen die Inkremente fest,
die bauen; sie leiten ihre Operationen von hier ab. Felder heißen wie im Datenmodell.

## Grundlagen

### Stil

- **REST über HTTP mit JSON,** alle Pfade unter `/api`. Der Vertrag wird in OpenAPI beschrieben.
- **Keine Versionsnummer im Pfad.** Frontend und Backend werden zusammen ausgeliefert; Brüche im
  Vertrag vermeidet der Skill `contract`.
- **Namen:** Pfade in Kleinbuchstaben mit Bindestrich und im Plural (`/api/block-versions`),
  Felder in snake_case wie im Datenmodell, Operationen in camelCase (`getBlock`). Alle
  Fachbegriffe kommen aus dem Glossar.
- **IDs** sind die UUIDs des Datenmodells.
- **Zeitpunkte** im Format von RFC 3339 mit Zeitzone.

### Anmeldung und Personenkreise

- **Better Auth** stellt unter `/api/auth` die Registrierung, die Anmeldung mit E-Mail und
  Passwort, die Abmeldung und die Abfrage der Sitzung bereit. Welche Endpunkte genau, legt die
  Aufgabe fest, die Better Auth einrichtet; das Konzept beschreibt sie nicht.
- **Angemeldet wird per Sitzungs-Cookie.** Jede Operation hier liest die Sitzung aus dem Cookie.
  Ändernde Anfragen nimmt das Backend nur von der eigenen Herkunft an: Fehlt die Kopfzeile
  `Origin`, ist sie `null` oder eine fremde Herkunft, antwortet es mit 403 `forbidden`.
- **Personenkreise,** in der Spalte *Wer* der Operationen:
  - **Gäste:** ohne Anmeldung.
  - **Angemeldete:** jedes Konto. Die Rollen sind gestuft: Moderierende dürfen alles, was
    Lehrende dürfen, Admins alles, was Moderierende dürfen.
  - **Beteiligte** eines Bausteins oder Seminars: Eigentümer:in und Mitarbeitende.
  - **Moderierende**, **Admins.**
- **Was die Person darf,** steht in jeder Antwort zu einem Baustein, einem Seminar, einer Version
  und einem Änderungsvorschlag als Liste `allowed_actions`, etwa `edit`, `publish`, `propose`,
  `fork`, `archive`, `invite`, `decide`, `moderate`. Das Frontend zeigt danach seine
  Bedienelemente. Das Backend prüft jede Operation trotzdem selbst.

### Sichtbarkeit

Wer welche Version sieht, folgt [Prüfung und Sichtbarkeit](datenmodell.md#prüfung-und-sichtbarkeit)
im Datenmodell:

| Wer | sieht |
|---|---|
| Gäste | veröffentlichte Versionen, deren neuester Prüfeintrag `verified` ist |
| Angemeldete | alle veröffentlichten Versionen |
| Beteiligte | dazu Entwürfe und Vorschläge ihrer Bausteine und Seminare |
| Die vorschlagende Person | dazu ihre eigenen Vorschläge |
| Beteiligte eines Seminars | dazu die Entwürfe von Duplikaten, die ihr Seminarentwurf enthält |
| Moderierende | dazu den Prüfverlauf jeder veröffentlichten Version, die Prüfanträge ([`listModerationRequests`](#listmoderationrequests)) und die Konten ([`listUsers`](#listusers)) |

- **Was eine Person nicht sehen darf, gibt es für sie nicht:** Das Backend antwortet mit 404,
  wie bei einer unbekannten ID. Ein Gast erfährt so nicht, dass es einen Entwurf oder eine
  ungeprüfte Version gibt. 403 gibt es nur, wenn die Person den Inhalt sieht, ihn aber nicht so
  ändern darf, wenn ihrer Rolle eine Operation nicht offensteht, etwa Lehrenden die Prüfung, oder
  wenn die Anfrage nicht von der eigenen Herkunft kommt. Nichts davon verrät einen Inhalt.
- **Katalog und Suche** zeigen je Baustein und Seminar nur die neueste veröffentlichte Version,
  die die Person sehen darf, nie einen Entwurf, und nichts Archiviertes. Direktlinks und Seminare zeigen Archiviertes weiter.
- **Der Prüfverlauf** steht in einer Version nur für Autor:in, Beteiligte und Moderierende. Alle
  anderen, die die Version sehen, bekommen nur ihren aktuellen Prüfstatus.
- **Namen von Personen** stehen nur im Prüfverlauf, bei Mitarbeitenden und bei
  Änderungsvorschlägen, und nur für die, die diese sehen. Dazu kommen das eigene Konto
  ([`getMe`](#getme)) und für Moderierende und Admins die Konten, denen sie Rollen geben oder die
  sie freischalten ([`listUsers`](#listusers), Z5); nur dort stehen auch E-Mail-Adressen.
- **Gäste bekommen keine Angaben zu Personen,** weder Namen noch IDs wie `owner_id` oder
  `author_id`. So lassen sich Inhalte nicht über eine ID einer Person zuordnen.

### Gleichzeitiges Bearbeiten

Entwürfe und Vorschläge sind die einzigen Versionen, die sich ändern. Wer sie liest, bekommt
ihren Stand als `ETag`, gebildet aus `updated_at` der Version; beim Vorschlag auch aus seinem
Status, beim Seminarentwurf auch aus `updated_at` der Entwürfe von Duplikaten darin. Wer sie
ändert, veröffentlicht oder über einen Vorschlag entscheidet, schickt diesen Stand als `If-Match`
mit:

- Passt er, führt das Backend die Operation aus und liefert den neuen Stand.
- Hat inzwischen jemand anderes gespeichert oder entschieden, antwortet es mit 412
  `version_mismatch` und ändert nichts.
- Fehlt `If-Match`, antwortet es mit 428 `precondition_required`.

Veröffentlichte Versionen ändern sich nicht; sie brauchen keinen Stand.

Der Stand dient nur `If-Match`, nicht dem Zwischenspeichern: Eine Antwort enthält auch Teile, die
sich ohne neues `updated_at` ändern, etwa `allowed_actions` oder `newer_version`. Antworten mit
`ETag` tragen deshalb `Cache-Control: no-store`, und das Backend beantwortet `If-None-Match` nicht
mit 304. Auch alle übrigen Antworten hängen von der Person ab und tragen `no-store`; ob Antworten
an Gäste zwischengespeichert werden dürfen, entscheidet die Aufgabe, die das Deployment baut.

Jede Operation, die mehrere Daten schreibt, etwa ein Seminar samt seinen Duplikaten
veröffentlichen, tut das ganz oder gar nicht.

### Entwürfe speichern und veröffentlichen

- **Als Ganzes:** Entwürfe und Vorschläge werden in einem Schritt gespeichert, mit Angaben,
  Materialien, Themen und Seminarbausteinen. Was nicht mitkommt, ist danach nicht mehr da.
- **Unvollständig erlaubt:** Speichern prüft nur, ob die Angaben gültig sind, etwa Länge, Zahl
  oder Datei. Pflichtfelder prüft erst das Veröffentlichen. So lassen sich Entwürfe jederzeit
  zwischenspeichern (G3.10).
- **Was noch fehlt:** Jede Antwort mit einem Entwurf oder Vorschlag nennt in `missing_for_publish`
  die Felder, die zum Veröffentlichen fehlen oder ungültig sind, je Feld mit Grund. Die Vorschau
  zeigt sie am Feld (G3.9, G3.11).
- **Methoden und Themen** kommen als Namen. Das Backend holt den Eintrag mit diesem Namen oder legt
  ihn an ([Methoden und Themen](datenmodell.md#methoden-und-themen)).
- **Materialien mit Datei** verweisen auf eine zuvor hochgeladene Datei
  ([`uploadFile`](#uploadfile)). Erlaubt ist eine Datei, die die Person selbst hochgeladen hat,
  auch wenn andere dieselbe Datei schon vorher hochgeladen haben, oder die schon an einem Material
  desselben Bausteins hängt; sonst gilt sie als unbekannt. Wer
  eine fremde Datei-ID kennt, kommt so nicht an die Datei.

### Fehler

Fehler haben für alle Operationen eine Form nach RFC 9457 (Problem Details), Medientyp
`application/problem+json`: `status`, `title`, `detail` und dazu `code`, die feste Kennung des
Fehlerfalls, die das Frontend auswertet. Bei ungültigen Eingaben kommt `errors` dazu, je Feld der
Pfad (etwa `materials[2].title`) und der Grund.

| `code` | Status | Wann |
|---|---|---|
| `validation_failed` | 422 | Eine Angabe ist ungültig; `errors` nennt welche. |
| `incomplete` | 422 | Beim Veröffentlichen fehlen Pflichtangaben; `errors` nennt welche. |
| `unauthenticated` | 401 | Die Operation verlangt eine Anmeldung. |
| `forbidden` | 403 | Die Person sieht den Inhalt, darf diese Operation aber nicht ausführen; ihrer Rolle steht die Operation nicht offen; oder die Anfrage kommt nicht von der eigenen Herkunft. |
| `not_found` | 404 | Es gibt den Inhalt nicht, oder die Person darf ihn nicht sehen. |
| `draft_exists` | 409 | Es gibt schon einen Entwurf; die Antwort nennt seine ID. |
| `not_published` | 409 | Die Operation braucht eine veröffentlichte Version. |
| `archived` | 409 | Der Baustein oder das Seminar ist archiviert. |
| `proposal_decided` | 409 | Über den Vorschlag ist schon entschieden. |
| `not_requested` | 409 | Der neueste Prüfeintrag ist nicht `requested`. |
| `unverified_blocks` | 409 | Eine Bausteinversion des Seminars ist noch nicht geprüft. |
| `already_collaborator` | 409 | Die Person ist schon Mitarbeitende oder Eigentümer:in. |
| `version_mismatch` | 412 | Der Stand in `If-Match` ist überholt. |
| `precondition_required` | 428 | `If-Match` fehlt. |
| `file_too_large` | 413 | Die Datei ist größer als 20 MB. |
| `unsupported_media_type` | 415 | Die Datei ist kein PDF, PNG, JPEG oder WebP, erkannt am Inhalt. |
| `rate_limited` | 429 | Zu viele Anfragen; `Retry-After` nennt, wann es wieder geht. |

`rate_limited` kann jede Operation melden. Wo und wie die Ratelimits greifen, entscheidet die
erste Aufgabe, die sie braucht (#15). Die Operationen unten nennen die übrigen Fehler ohne
`unauthenticated`, das jede Operation für Angemeldete melden kann.

### Listen

Listen kommen seitenweise: `limit` (bis 100, ohne Angabe 20) und `offset` in der Anfrage,
`items`, `total`, `limit` und `offset` in der Antwort. Ohne Treffer ist `items` leer und `total`
0 (G4.11). Nicht seitenweise kommen nur die Mitarbeitenden eines Inhalts; es sind wenige, sie
kommen auf einmal. Ungültige Angaben in der Anfrage, etwa `limit` über 100 oder ein unbekannter
Status, meldet jede Liste mit `validation_failed`.

## Darstellungen

Was die Operationen zurückgeben. Die Felder nennt das Datenmodell; hier steht, was zusammenkommt.

- **Bausteinversion:** die Felder von `block_version` mit Methode und Themen als ID und Name, die
  Materialien in ihrer Reihenfolge, je Material die Datei mit `file_name`, `media_type` und
  `size_bytes` oder keine, dazu der Prüfstatus oder Prüfverlauf ([Sichtbarkeit](#sichtbarkeit)),
  bei Entwürfen und Vorschlägen `missing_for_publish`, und `allowed_actions`.
- **Seminarversion:** die Felder von `seminar_version`, die Gesamtdauer `total_duration_minutes`
  und die Seminarbausteine in ihrer Reihenfolge. Jeder Seminarbaustein hat seine angepasste Dauer
  `duration_minutes` oder keine, die geltende Dauer `effective_duration_minutes`, die ganze
  Bausteinversion, ob ihr Baustein archiviert ist, und für Beteiligte `newer_version`: die
  neueste veröffentlichte Version des Bausteins, wenn sie neuer ist als die verwendete.
- **Baustein, Seminar:** ID, `archived_at`, die Liste der veröffentlichten Versionen, die die
  Person sieht, je mit `number`, `published_at` und Prüfstatus, für Beteiligte die ID des Entwurfs
  und die Zahl offener Vorschläge, dazu `allowed_actions`. Beim Duplikat kommt das Original dazu
  (Baustein, Version mit `number` und Titel), wenn die Person diese Version sieht; sonst steht
  dort nur, dass es ein Duplikat ist.
- **Treffer** in Katalog und Suche: ID von Baustein oder Seminar und Version, `number`, Titel,
  Beschreibung oder Lernziel, beim Baustein Dauer, Methode und Themen, beim Seminar geplante Dauer
  und Gesamtdauer, für Angemeldete der Prüfstatus.
- **Änderungsvorschlag:** die Felder von `change_proposal`, die vorgeschlagene Version, die Version,
  auf der er beruht (`based_on_id`, mit `number`), die neueste veröffentlichte `number` des
  Inhalts, damit ein veralteter Stand erkennbar ist, und die Namen der vorschlagenden und der
  entscheidenden Person.
- **Person:** ID und Name; für Admins und Moderierende in [`listUsers`](#listusers) auch
  E-Mail-Adresse, Rolle und `trusted_author`.

## Operationen

### Bausteine lesen

#### `listBlocks`

`GET /api/blocks` · Wer: alle

Bausteinkatalog und Bausteinsuche, auch beim Zusammenstellen eines Seminars (G3.4, G4.1 bis G4.4).

- Ein: Suchbegriff `q` über Titel, Beschreibung, Lernziel und die Namen von Methode und Themen;
  Filter `method_id`, `topic_id` (mehrfach, ein Treffer hat mindestens eines),
  `max_duration_minutes` (höchstens, auch kürzere); `limit`, `offset`. Alle Filter gelten
  zusammen.
- Aus: Treffer, mit Suchbegriff nach Relevanz, sonst nach Titel.
- Fehler: `validation_failed`.

#### `getBlock`

`GET /api/blocks/{blockId}` · Wer: alle, die eine Version des Bausteins sehen

Direktlink und Detailansicht eines Bausteins (G2.2, G4.5, G1.7).

- Aus: Baustein mit der neuesten veröffentlichten Version, die die Person sieht, als
  Bausteinversion. Gäste bekommen so die neueste geprüfte, auch während eine neuere geprüft wird.
  Gibt es für Beteiligte noch keine veröffentlichte, steht dort keine Version, aber die ID des
  Entwurfs.
- Fehler: `not_found`, auch wenn die Person keine Version sieht.

#### `getBlockVersion`

`GET /api/block-versions/{versionId}` · Wer: alle, die die Version sehen

Eine bestimmte Version: ältere Versionen, Vorschau eines Entwurfs, Vergleich beim Übernehmen
(G1.7, G3.11).

- Aus: Bausteinversion; bei Entwürfen und Vorschlägen mit `ETag`.
- Fehler: `not_found`.

#### `getMaterialFile`

`GET /api/materials/{materialId}/file` · Wer: alle, die die Version des Materials sehen

Lädt die Datei eines Materials herunter (G1.3).

- Aus: die Datei mit ihrem Medientyp und `X-Content-Type-Options: nosniff`, zum Herunterladen
  (`Content-Disposition: attachment`) unter `file_name`, bereinigt um Pfade und Steuerzeichen.
- Fehler: `not_found`, auch für ein Material ohne Datei.

#### `listMyBlocks`

`GET /api/me/blocks` · Wer: Angemeldete

Übersicht der eigenen Bausteine (G2.3, G3.3).

- Ein: `archived` (ohne Angabe nur nicht archivierte); `limit`, `offset`.
- Fehler: `validation_failed`.
- Aus: Bausteine, an denen die Person beteiligt ist, je mit ihrer Rolle (Eigentümer:in oder
  Mitarbeitende), dem Titel des Entwurfs oder der neuesten Version, der neuesten veröffentlichten
  `number` mit Prüfstatus, dem Entwurf mit `updated_at`, wenn es einen gibt, und der Zahl offener
  Vorschläge. Neueste Änderung zuerst.

### Bausteine bearbeiten

#### `createBlock`

`POST /api/blocks` · Wer: Angemeldete

Legt einen Baustein mit seinem ersten Entwurf an; die Person wird Eigentümer:in (G3.1, G3.2).

- Ein: Inhalt eines Entwurfs: die Angaben der Bausteinversion, Methode und Themen als Namen,
  Materialien mit Titel, Beschreibung und, wenn mit Datei, ID der Datei und `file_name`.
- Aus: 201 mit der Bausteinversion des Entwurfs und `ETag`.
- Fehler: `validation_failed`, auch für eine unbekannte Datei.

#### `getBlockDraft`

`GET /api/blocks/{blockId}/draft` · Wer: Beteiligte

Öffnet den Entwurf zum Bearbeiten (G3.3, G3.10).

- Aus: Bausteinversion des Entwurfs mit `ETag`.
- Fehler: `not_found`, auch wenn es keinen Entwurf gibt.

#### `startBlockDraft`

`POST /api/blocks/{blockId}/draft` · Wer: Beteiligte

Beginnt die Bearbeitung eines veröffentlichten Bausteins: Der Entwurf übernimmt den Inhalt der
neuesten veröffentlichten Version (G3.3, G2.5).

- Aus: 201 mit der Bausteinversion des Entwurfs und `ETag`.
- Fehler: `not_found`; `forbidden`; `draft_exists`; `archived`.

#### `updateBlockDraft`

`PUT /api/blocks/{blockId}/draft` · Wer: Beteiligte · `If-Match`

Speichert den Entwurf zwischen (G3.2, G3.3, G3.10, G2.4).

- Ein: Inhalt eines Entwurfs wie bei `createBlock`.
- Aus: Bausteinversion mit neuem `updated_at` und `ETag`.
- Fehler: `not_found`; `forbidden`; `validation_failed`; `version_mismatch`;
  `precondition_required`.

#### `publishBlockDraft`

`POST /api/blocks/{blockId}/draft/publish` · Wer: Beteiligte · `If-Match`

Veröffentlicht den Entwurf und stellt den Prüfantrag; bei freigeschalteten Lehrenden gilt die
Version sofort als geprüft (G2.1, G2.5, G2.4).

- Aus: die veröffentlichte Bausteinversion mit `number`, `published_at` und Prüfstatus, dazu die
  Seminare, an denen die Person beteiligt ist und deren neueste Version oder Entwurf eine ältere
  Version des Bausteins verwendet (G1.5, G1.7).
- Fehler: `not_found`; `forbidden`; `incomplete`; `archived`; `version_mismatch`;
  `precondition_required`.

#### `forkBlock`

`POST /api/block-versions/{versionId}/fork` · Wer: Angemeldete · ohne Seite

Dupliziert eine veröffentlichte Version in einen eigenen Baustein mit Entwurf; das Original bleibt
unverändert (Z3).

- Aus: 201 mit der Bausteinversion des neuen Entwurfs und `ETag`.
- Fehler: `not_found`; `not_published`.

#### `archiveBlock`

`POST /api/blocks/{blockId}/archive` · Wer: Eigentümer:in · ohne Seite

Archiviert den Baustein (Z9).

- Aus: Baustein mit `archived_at`.
- Fehler: `not_found`; `forbidden`; `archived`.

### Seminare lesen

#### `listSeminars`

`GET /api/seminars` · Wer: alle

Seminarkatalog und Seminarsuche (G4.1).

- Ein: Suchbegriff `q` über Titel, Zielgruppe und Lernziel; `limit`, `offset`.
- Aus: Treffer wie bei `listBlocks`.
- Fehler: `validation_failed`.

#### `getSeminar`

`GET /api/seminars/{seminarId}` · Wer: alle, die eine Version des Seminars sehen

Direktlink, Detailansicht, Durchgehen in der geplanten Reihenfolge, Druckansicht und Export
(G1.2, G1.3, G1.7, G2.2, G4.5 bis G4.8).

- Aus: Seminar mit der neuesten veröffentlichten Version, die die Person sieht, als
  Seminarversion: mit jeder Bausteinversion samt Materialien, sodass eine Anfrage für Ansicht,
  Druck und Export reicht. Ein geprüftes Seminar enthält nur geprüfte Bausteinversionen; Gäste
  sehen so nie Ungeprüftes. Beteiligte ohne veröffentlichte Version bekommen die ID des Entwurfs.
- Fehler: `not_found`.

#### `getSeminarVersion`

`GET /api/seminar-versions/{versionId}` · Wer: alle, die die Version sehen

Eine bestimmte Seminarversion: ältere Versionen und die Vorschau (G1.7, G3.11).

- Aus: Seminarversion; bei Entwürfen und Vorschlägen mit `ETag`.
- Fehler: `not_found`.

#### `listMySeminars`

`GET /api/me/seminars` · Wer: Angemeldete

Übersicht der eigenen Seminare (G2.3).

- Ein: `archived`; `block_id` für die Seminare, die diesen Baustein enthalten; `limit`, `offset`.
- Fehler: `validation_failed`.
- Aus: wie bei `listMyBlocks`, dazu je Seminar die Zahl der Seminarbausteine, für die es eine
  neuere Bausteinversion gibt.

### Seminare bearbeiten

#### `createSeminar`

`POST /api/seminars` · Wer: Angemeldete

Legt ein Seminar mit seinem ersten Entwurf an; die Person wird Eigentümer:in (G1.2, G3.4).

- Ein: Inhalt eines Seminarentwurfs: die Angaben der Seminarversion und die Seminarbausteine in
  ihrer Reihenfolge, je mit der ID einer Bausteinversion und der angepassten Dauer oder keiner.
  Erlaubt sind veröffentlichte Bausteinversionen, die die Person sieht und deren Baustein nicht
  archiviert ist, und Entwürfe von Duplikaten, an denen sie beteiligt ist.
- Aus: 201 mit der Seminarversion des Entwurfs und `ETag`.
- Fehler: `validation_failed`, auch für eine Bausteinversion, die nicht erlaubt ist.

#### `getSeminarDraft`

`GET /api/seminars/{seminarId}/draft` · Wer: Beteiligte

Öffnet den Seminarentwurf zum Bearbeiten; `newer_version` zeigt je Seminarbaustein, ob eine neuere
Bausteinversion vorliegt (G1.6, G3.10).

- Aus: Seminarversion des Entwurfs mit `ETag`.
- Fehler: `not_found`, auch wenn es keinen Entwurf gibt.

#### `startSeminarDraft`

`POST /api/seminars/{seminarId}/draft` · Wer: Beteiligte

Beginnt die Bearbeitung eines veröffentlichten Seminars mit dem Inhalt seiner neuesten
veröffentlichten Version (G2.5).

- Aus: 201 mit der Seminarversion des Entwurfs und `ETag`.
- Fehler: `not_found`; `forbidden`; `draft_exists`; `archived`.

#### `updateSeminarDraft`

`PUT /api/seminars/{seminarId}/draft` · Wer: Beteiligte · `If-Match`

Speichert den Seminarentwurf: Angaben ändern, Bausteine hinzufügen, entfernen und umsortieren,
Dauer je Seminar anpassen, eine neue Bausteinversion übernehmen (G1.6, G3.4 bis G3.8, G3.10).

- Ein: Inhalt eines Seminarentwurfs wie bei `createSeminar`. Ein Seminarbaustein, der eine
  Version verwendet, die nicht mehr erlaubt wäre, etwa von einem inzwischen archivierten
  Baustein, darf unverändert bleiben.
- Aus: Seminarversion mit neuem `updated_at`, Gesamtdauer und `ETag`.
- Fehler: `not_found`; `forbidden`; `validation_failed`; `version_mismatch`;
  `precondition_required`.

#### `publishSeminarDraft`

`POST /api/seminars/{seminarId}/draft/publish` · Wer: Beteiligte · `If-Match`

Veröffentlicht den Seminarentwurf und stellt den Prüfantrag. Entwürfe von Duplikaten darin werden
mit veröffentlicht und beantragt; dafür muss die Person an jedem dieser Duplikate beteiligt sein,
sonst `forbidden`. Ausgenommen sind nie veröffentlichte Duplikate, die nach einer Kontolöschung
dem gelöschten Konto gehören und an denen niemand mehr beteiligt ist: Sie bleiben laut
Datenmodell, damit im Seminarentwurf nichts verloren geht, und die Beteiligten des Seminars
veröffentlichen sie mit. Bei freigeschalteten Lehrenden gilt die Seminarversion sofort als geprüft, wenn
jede ihrer Bausteinversionen geprüft ist (G2.1, G2.5).

- Aus: die veröffentlichte Seminarversion mit `number`, `published_at` und Prüfstatus.
- Fehler: `not_found`; `forbidden`; `incomplete`, auch für fehlende Pflichtangaben der Duplikate
  darin (Pfad etwa `items[2].block_version.duration_minutes`; ebenso in `missing_for_publish`);
  `archived`; `version_mismatch`;
  `precondition_required`.

#### `archiveSeminar`

`POST /api/seminars/{seminarId}/archive` · Wer: Eigentümer:in · ohne Seite

Archiviert das Seminar (Z9).

- Aus: Seminar mit `archived_at`.
- Fehler: `not_found`; `forbidden`; `archived`.

### Methoden und Themen

#### `listMethods`

`GET /api/methods` · Wer: alle

Die Methoden für Auswahl, Vorschläge beim Tippen und Filter (G4.2, Z8).

- Ein: `q`, Teil des Namens, ohne Unterschied der Groß- und Kleinschreibung; `limit`, `offset`.
- Aus: Methoden mit ID und Name, nach Name. Angemeldete bekommen die auswählbaren, Gäste die der
  Versionen, die sie in Katalog und Suche sehen
  ([Methoden und Themen](datenmodell.md#methoden-und-themen)).

#### `listTopics`

`GET /api/topics` · Wer: alle

Die Themen, wie `listMethods` (Themenfilter, Z8).

### Dateien

#### `uploadFile`

`POST /api/files` · Wer: Angemeldete

Lädt eine Datei hoch, die ein Material danach im Entwurf verwendet (G3.2, G3.9).

- Ein: die Datei als `multipart/form-data`.
- Aus: 201 mit ID, `media_type`, `size_bytes` und dem Namen, unter dem sie hochgeladen wurde. Eine
  gleiche Datei, erkannt an `sha256`, bekommt die ID der vorhandenen.
- Fehler: `file_too_large`; `unsupported_media_type`.

### Mitarbeit

Für Bausteine und Seminare gleich; die Pfade beginnen mit `/api/blocks/{blockId}` oder
`/api/seminars/{seminarId}`. Alle ohne Seite.

#### `listBlockCollaborators`, `listSeminarCollaborators`

`GET …/collaborators` · Wer: Beteiligte

Zeigt, wer an einem Baustein oder Seminar mitarbeitet, damit die Eigentümer:in einladen und
entfernen kann (Z2).

- Aus: Mitarbeitende mit Name, wer sie eingeladen hat und wann.
- Fehler: `not_found`.

#### `addBlockCollaborator`, `addSeminarCollaborator`

`POST …/collaborators` · Wer: Eigentümer:in

Lädt eine Person zur Mitarbeit ein (Z2).

- Ein: E-Mail-Adresse eines bestehenden Kontos. Die Antwort verrät, ob es zu einer Adresse ein
  Konto gibt; dafür braucht diese Operation ein enges Ratelimit je Person.
- Aus: 201 mit der Person.
- Fehler: `not_found`, auch wenn es kein solches Konto gibt; `forbidden`;
  `already_collaborator`; `validation_failed`.

#### `removeBlockCollaborator`, `removeSeminarCollaborator`

`DELETE …/collaborators/{userId}` · Wer: Eigentümer:in

Beendet die Mitarbeit einer Person (Z2).

- Aus: 204.
- Fehler: `not_found`; `forbidden`.

### Änderungsvorschläge

Alle ohne Seite.

#### `createBlockProposal`, `createSeminarProposal`

`POST /api/blocks/{blockId}/proposals`, `POST /api/seminars/{seminarId}/proposals` · Wer:
Angemeldete, die nicht beteiligt sind

Schlägt eine Änderung an einem fremden Baustein oder Seminar vor, auf Grundlage seiner neuesten
veröffentlichten Version (Z1). Beteiligte bearbeiten stattdessen den Entwurf.

- Ein: Begründung `reason` und der vollständige Inhalt wie bei einem Entwurf. Seminarbausteine in
  einem Vorschlag verwenden nur veröffentlichte Bausteinversionen, keine Entwürfe von Duplikaten:
  Ein angenommener Vorschlag wird veröffentlicht, ein Entwurf darin bliebe änderbar.
- Aus: 201 mit dem Änderungsvorschlag und `ETag`.
- Fehler: `not_found`, auch wenn die Person keine veröffentlichte Version sieht; `forbidden` für
  Beteiligte; `archived`;
  `validation_failed`.

#### `listBlockProposals`, `listSeminarProposals`

`GET /api/blocks/{blockId}/proposals`, `GET /api/seminars/{seminarId}/proposals` · Wer:
Angemeldete

Die Vorschläge zu einem Baustein oder Seminar, über die Beteiligte entscheiden (Z1).

- Ein: `status`; `limit`, `offset`.
- Aus: Beteiligte bekommen alle Vorschläge des Inhalts, andere nur ihre eigenen; neueste zuerst.
- Fehler: `not_found`; `validation_failed`.

#### `listMyProposals`

`GET /api/me/proposals` · Wer: Angemeldete

Die eigenen Vorschläge mit ihrem Status und der Entscheidung mit Kommentar (Z1).

- Ein: `status`; `limit`, `offset`.
- Fehler: `validation_failed`.

#### `getProposal`

`GET /api/proposals/{proposalId}` · Wer: die vorschlagende Person und Beteiligte

Öffnet einen Vorschlag zum Lesen, Ändern oder Entscheiden, mit der Version, auf der er beruht, zum
Vergleich (Z1).

- Aus: Änderungsvorschlag mit `ETag`.
- Fehler: `not_found`.

#### `updateProposal`

`PUT /api/proposals/{proposalId}` · Wer: die vorschlagende Person · `If-Match`

Ändert einen offenen Vorschlag.

- Ein: Begründung und Inhalt wie bei `createBlockProposal`.
- Aus: Änderungsvorschlag mit neuem `ETag`.
- Fehler: `not_found`; `forbidden`; `proposal_decided`; `validation_failed`;
  `version_mismatch`; `precondition_required`.

#### `decideProposal`

`POST /api/proposals/{proposalId}/decision` · Wer: Beteiligte · `If-Match`

Nimmt einen offenen Vorschlag an oder lehnt ihn ab; die Entscheidung ist endgültig (Z1). Ein
angenommener Vorschlag wird veröffentlicht, mit der nächsten `number` und einem Prüfantrag; ist
die entscheidende Person freigeschaltet, gilt er sofort als geprüft.

- Ein: `accepted` oder `rejected`, Kommentar, beim Ablehnen Pflicht.
- Aus: Änderungsvorschlag mit Entscheidung.
- Fehler: `not_found`; `forbidden`; `proposal_decided`; `archived`; `incomplete`;
  `validation_failed`; `version_mismatch`; `precondition_required`.

### Prüfung

Alle ohne Seite.

#### `listModerationRequests`

`GET /api/moderation/requests` · Wer: Moderierende

Was auf Prüfung wartet (Z7).

- Ein: `type` (`block` oder `seminar`); `limit`, `offset`.
- Aus: Versionen, deren neuester Prüfeintrag `requested` ist, die älteste zuerst, je mit Titel,
  `number`, Zeitpunkt des Antrags und bei Seminarversionen, ob jede Bausteinversion geprüft ist.
- Fehler: `forbidden` für Lehrende; `validation_failed`.

#### `moderateBlockVersion`, `moderateSeminarVersion`

`POST /api/block-versions/{versionId}/moderation`,
`POST /api/seminar-versions/{versionId}/moderation` · Wer: Moderierende

Setzt das Ergebnis der Prüfung (Z7).

- Ein: `verified` oder `denied`, Kommentar, bei `denied` Pflicht.
- Aus: die Version mit dem neuen Prüfeintrag.
- Fehler: `not_found`; `forbidden`; `not_requested`; `validation_failed`; bei Seminarversionen
  mit `verified` `unverified_blocks`.

### Konten

#### Better Auth

Registrieren, Anmelden, Abmelden und Sitzung abfragen unter `/api/auth` (Z4); siehe
[Anmeldung](#anmeldung-und-personenkreise).

#### `getMe`

`GET /api/me` · Wer: Angemeldete

Das eigene Konto für Profil und Menü.

- Aus: ID, Name, E-Mail-Adresse, Rolle, `trusted_author`.

#### `requestAccountDeletion`

`POST /api/me/deletion` · Wer: Angemeldete

Löscht das eigene Konto wie im Datenmodell
([Ein Konto wird gelöscht](datenmodell.md#ein-konto-wird-gelöscht)) und beendet die Sitzung (Z6).

- Ein: das Passwort, zur Bestätigung.
- Aus: 204.
- Fehler: `validation_failed`, auch für ein falsches Passwort.

#### `listUsers`

`GET /api/users` · Wer: Moderierende · ohne Seite

Findet Konten, um Rollen zu vergeben und Lehrende freizuschalten (Z5).

- Ein: `q` über Name und E-Mail-Adresse; `role`; `limit`, `offset`.
- Aus: Personen mit E-Mail-Adresse, Rolle und `trusted_author`, ohne das gelöschte Konto.
- Fehler: `forbidden` für Lehrende; `validation_failed`.

#### `setUserRole`

`PUT /api/users/{userId}/role` · Wer: Admins · ohne Seite

Macht Lehrende zu Moderierenden und zurück (Z5).

- Ein: `teacher` oder `moderator`.
- Aus: die Person.
- Fehler: `not_found`; `forbidden`, auch für Admins und das gelöschte Konto als Ziel;
  `validation_failed`.

#### `setTrustedAuthor`

`PUT /api/users/{userId}/trusted-author` · Wer: Moderierende · ohne Seite

Schaltet Lehrende frei oder nimmt die Freischaltung zurück (Z5).

- Ein: `trusted_author` wahr oder falsch.
- Aus: die Person.
- Fehler: `not_found`; `forbidden` für das gelöschte Konto als Ziel; `validation_failed`.

## Seiten und Operationen

Je Seite der Seitenstruktur die Schritte des Nutzerflusses, die dort Daten lesen oder schreiben,
und ihre Operationen. Startseite, Informationsseiten und Abmelden lesen keine Daten.

| Seite | Schritte im Nutzerfluss | Operationen |
|---|---|---|
| Bausteinkatalog | Suchen, nach Methode, Dauer und Thema filtern, Filter entfernen, Treffer öffnen ([Suche](../../frontend/konzept/nutzerfluss-suche.md)) | `listBlocks`, `listMethods`, `listTopics` |
| Baustein-Detailansicht | Direktlink öffnen, Angaben und Materialien ansehen, ältere Version ansehen ([Suche](../../frontend/konzept/nutzerfluss-suche.md), [Ausgabe](../../frontend/konzept/nutzerfluss-ausgabe.md)) | `getBlock`, `getBlockVersion`, `getMaterialFile` |
| Druckansicht (Karteikarte), Export | Baustein drucken oder bearbeitbar ausgeben ([Ausgabe](../../frontend/konzept/nutzerfluss-ausgabe.md)) | `getBlock` oder `getBlockVersion`; aus der Baustein-Vorschau `getBlockDraft` |
| Seminarkatalog | Per Suchbegriff suchen, Treffer öffnen ([Suche](../../frontend/konzept/nutzerfluss-suche.md)) | `listSeminars` |
| Seminar-Detailansicht | Direktlink öffnen, ansehen, online in Reihenfolge durchgehen ([Suche](../../frontend/konzept/nutzerfluss-suche.md), [Ausgabe](../../frontend/konzept/nutzerfluss-ausgabe.md)) | `getSeminar`, `getSeminarVersion`, `getMaterialFile` |
| Druckansicht/Handout, Export | Seminar drucken oder bearbeitbar ausgeben ([Ausgabe](../../frontend/konzept/nutzerfluss-ausgabe.md)) | `getSeminar` oder `getSeminarVersion`; aus der Seminar-Vorschau `getSeminarDraft` |
| Anmelden, Registrieren | Anmelden und zurückkehren | Better Auth, dann `getMe` |
| Profil | Eigenes Konto ansehen | `getMe` |
| Einstellungen | Löschung des eigenen Kontos verlangen | `requestAccountDeletion` |
| Anderes Konto verwenden | Abmelden und anders anmelden | Better Auth, dann `getMe` |
| Übersicht (eigene Bausteine) | Entwurf und veröffentlichte Version unterscheiden, neuen Status sehen ([Baustein](../../frontend/konzept/nutzerfluss-baustein.md)) | `listMyBlocks` |
| Baustein erstellen | Angaben eintragen, Material hochladen und entfernen, als Entwurf speichern ([Baustein](../../frontend/konzept/nutzerfluss-baustein.md)) | `createBlock`, `updateBlockDraft`, `uploadFile`, `listMethods`, `listTopics` |
| Baustein bearbeiten | Angaben ändern, Material hochladen und entfernen, als Entwurf speichern ([Baustein](../../frontend/konzept/nutzerfluss-baustein.md)) | `startBlockDraft`, `getBlockDraft`, `updateBlockDraft`, `uploadFile`, `listMethods`, `listTopics` |
| Baustein-Vorschau | Inhalt prüfen, Hinweise am Feld lesen, speichern, veröffentlichen, betroffene eigene Seminare sehen ([Baustein](../../frontend/konzept/nutzerfluss-baustein.md)) | `getBlockDraft`, `updateBlockDraft`, `publishBlockDraft` |
| Übersicht (eigene Seminare) | Veröffentlichte Version und Entwurf unterscheiden, Status sehen ([Seminar](../../frontend/konzept/nutzerfluss-seminar.md)) | `listMySeminars` |
| Seminar erstellen | Angaben eintragen, Bausteine suchen, hinzufügen, entfernen, umsortieren, Dauer anpassen, Gesamtdauer sehen, als Entwurf speichern ([Seminar](../../frontend/konzept/nutzerfluss-seminar.md)) | `createSeminar`, `updateSeminarDraft`, `listBlocks`, `listMethods`, `listTopics` |
| Seminar bearbeiten | Wie Seminar erstellen, dazu neuere Bausteinversion erkennen ([Seminar](../../frontend/konzept/nutzerfluss-seminar.md)) | `startSeminarDraft`, `getSeminarDraft`, `updateSeminarDraft`, `listBlocks`, `listMethods`, `listTopics` |
| Bausteinversion prüfen | Version und Anpassungen vergleichen, neue Version übernehmen oder behalten ([Seminar](../../frontend/konzept/nutzerfluss-seminar.md)) | `listMySeminars` mit `block_id`, `getSeminarDraft`, `getBlockVersion`, `updateSeminarDraft` |
| Seminar-Vorschau | Ergebnis prüfen, speichern, veröffentlichen ([Seminar](../../frontend/konzept/nutzerfluss-seminar.md)) | `getSeminarDraft`, `updateSeminarDraft`, `publishSeminarDraft` |

**Ohne Seite** in der Seitenstruktur, für Z1 bis Z9: `forkBlock`, `archiveBlock`,
`archiveSeminar`, die Operationen zu [Mitarbeit](#mitarbeit),
[Änderungsvorschlägen](#änderungsvorschläge) und [Prüfung](#prüfung),
`listUsers`, `setUserRole`, `setTrustedAuthor`.

## Anforderungen

Welche Operationen jede Anforderung vom Miro-Board tragen; der Wortlaut steht in #24.

| Anforderung | Operationen |
|---|---|
| G1.1 | `getBlock`, `getBlockVersion`; schreiben mit `createBlock`, `updateBlockDraft` |
| G1.2 | `getSeminar` mit Seminarbausteinen in Reihenfolge und `total_duration_minutes` |
| G1.3 | `getBlock`, `getSeminar` mit Materialien und `prerequisites`; `getMaterialFile` |
| G1.4 | `createSeminar`, `updateSeminarDraft`: dieselbe Bausteinversion in beliebig vielen Seminaren |
| G1.5 | `publishBlockDraft` ändert keine Seminarversion; Seminarbausteine verweisen auf feste Versionen |
| G1.6 | `getSeminarDraft` mit `newer_version`; Übernehmen mit `updateSeminarDraft` |
| G1.7 | `number` in jeder Version; `duration_minutes` und `effective_duration_minutes` je Seminarbaustein; `getBlockVersion`; betroffene Seminare in `publishBlockDraft` |
| G1.8 | `license` in jeder Version |
| G2.1 | `publishBlockDraft`, `publishSeminarDraft` |
| G2.2 | `listBlocks`, `listSeminars`, `getBlock`, `getSeminar` ohne Anmeldung; [Sichtbarkeit](#sichtbarkeit) |
| G2.3 | `listMyBlocks`, `listMySeminars` mit Entwurf und Prüfstatus; `state` jeder Version |
| G2.4 | Antworten von `update…Draft` und `publish…Draft` mit `updated_at` und `published_at`; [Fehler](#fehler) |
| G2.5 | `startBlockDraft`, `startSeminarDraft`, dann veröffentlichen; Gäste sehen bis zur Prüfung die zuvor geprüfte Version |
| G3.1 | `createBlock` |
| G3.2 | `uploadFile`; Materialien in `createBlock`, `updateBlockDraft` |
| G3.3 | `getBlockDraft`, `startBlockDraft`, `updateBlockDraft` |
| G3.4 | `listBlocks`; Seminarbausteine in `createSeminar`, `updateSeminarDraft` |
| G3.5 | Reihenfolge der Seminarbausteine in `updateSeminarDraft` |
| G3.6 | `duration_minutes` je Seminarbaustein in `updateSeminarDraft`; die Bausteinversion bleibt |
| G3.7 | `total_duration_minutes` und `planned_duration_minutes`; die Überschreitung zeigt das Frontend |
| G3.8 | Seminarbausteine in `getSeminarDraft`; entfernen mit `updateSeminarDraft` |
| G3.9 | `validation_failed`, `incomplete` und `missing_for_publish` je Feld; `file_too_large`, `unsupported_media_type` |
| G3.10 | Entwürfe unvollständig speichern mit `updateBlockDraft`, `updateSeminarDraft`; wieder öffnen mit `getBlockDraft`, `getSeminarDraft` |
| G3.11 | `getBlockDraft`, `getSeminarDraft` mit `missing_for_publish` |
| G4.1 | `listBlocks`, `listSeminars` mit `q`, auch ohne Anmeldung |
| G4.2 | `listBlocks` mit `method_id`; `listMethods` |
| G4.3 | `listBlocks` mit `max_duration_minutes` |
| G4.4 | `listBlocks`: alle Filter gelten zusammen |
| G4.5 | `getBlock`, `getSeminar` über die ID von Baustein und Seminar |
| G4.6 | `getSeminar` mit allen Bausteinversionen in Reihenfolge |
| G4.7 bis G4.9 | `getBlock`, `getSeminar` liefern alles für Druck und Export; beides erzeugt das Frontend |
| G4.10 | keine Operation; Druck und Export gestaltet das Frontend |
| G4.11 | Filter stehen in der Anfrage; `total` 0 ohne Treffer |
| Z1 | [Änderungsvorschläge](#änderungsvorschläge) |
| Z2 | [Mitarbeit](#mitarbeit); Beteiligte bearbeiten, veröffentlichen und entscheiden über Vorschläge |
| Z3 | `forkBlock`; Duplikate in Seminarentwürfen, mit dem Seminar veröffentlicht |
| Z4 | Better Auth |
| Z5 | `listUsers`, `setUserRole`, `setTrustedAuthor` |
| Z6 | `requestAccountDeletion` |
| Z7 | [Prüfung](#prüfung); [Sichtbarkeit](#sichtbarkeit); Prüfverlauf in jeder Version für die Beteiligten |
| Z8 | `listMethods`, `listTopics`; Methode und Themen als Namen im Entwurf |
| Z9 | `archiveBlock`, `archiveSeminar`; Katalog und Suche ohne Archiviertes; `getBlock`, `getSeminar` zeigen es weiter |

## Abläufe

### Ein Baustein wird angelegt, gespeichert, veröffentlicht und geprüft

```mermaid
sequenceDiagram
    actor L as Lehrende
    actor M as Moderierende
    actor G as Gast
    participant B as Backend
    L->>B: POST /api/files (Datei)
    B-->>L: 201 Datei-ID
    L->>B: POST /api/blocks (Angaben ohne Dauer, Material mit Datei-ID)
    B-->>L: 201 Entwurf, ETag "1", missing_for_publish: duration_minutes
    L->>B: PUT /api/blocks/{id}/draft, If-Match "1" (mit Dauer)
    B-->>L: 200 Entwurf, ETag "2", missing_for_publish leer
    L->>B: POST /api/blocks/{id}/draft/publish, If-Match "2"
    B-->>L: 200 Version 1, Prüfstatus requested
    G->>B: GET /api/blocks/{id}
    B-->>G: 404 not_found
    M->>B: GET /api/moderation/requests?type=block
    B-->>M: 200 Version 1 wartet
    M->>B: POST /api/block-versions/{v1}/moderation (verified)
    B-->>M: 200 Version 1, verified
    G->>B: GET /api/blocks/{id}
    B-->>G: 200 Baustein mit Version 1
```

Ist die Lehrende freigeschaltet, antwortet schon das Veröffentlichen mit `verified`, und die
Prüfung entfällt.

### Eine neue Bausteinversion wird in ein Seminar übernommen

```mermaid
sequenceDiagram
    actor L as Lehrende
    participant B as Backend
    L->>B: POST /api/blocks/{bid}/draft/publish, If-Match
    B-->>L: 200 Version 3, betroffene Seminare: Sitzung 3
    L->>B: POST /api/seminars/{sid}/draft
    B-->>L: 201 Entwurf, ETag "1", Seminarbaustein mit Version 2, newer_version: Version 3
    L->>B: GET /api/block-versions/{v3}
    B-->>L: 200 Version 3 zum Vergleich
    Note over L: Frage: angepasste Dauer behalten?
    L->>B: PUT /api/seminars/{sid}/draft, If-Match "1" (Seminarbaustein auf Version 3, Dauer 5 oder keine)
    B-->>L: 200 Entwurf, ETag "2", neue Gesamtdauer
    L->>B: POST /api/seminars/{sid}/draft/publish, If-Match "2"
    B-->>L: 200 Seminarversion 2, Seminarversion 1 bleibt
```

### Ein Änderungsvorschlag wird gestellt und angenommen

```mermaid
sequenceDiagram
    actor V as vorschlagende Person
    actor E as Eigentümerin
    participant B as Backend
    V->>B: POST /api/blocks/{bid}/proposals (Begründung, Inhalt)
    B-->>V: 201 Vorschlag open
    E->>B: GET /api/blocks/{bid}/proposals?status=open
    B-->>E: 200 ein offener Vorschlag
    E->>B: GET /api/proposals/{pid}
    B-->>E: 200 Vorschlag, ETag "1", beruht auf Version 3
    E->>B: POST /api/proposals/{pid}/decision, If-Match "1" (accepted)
    B-->>E: 200 accepted, Version 4 veröffentlicht, Prüfstatus requested
    V->>B: GET /api/me/proposals
    B-->>V: 200 Vorschlag accepted mit Kommentar
```

### Eine gleichzeitige Änderung wird abgelehnt

```mermaid
sequenceDiagram
    actor E as Eigentümerin
    actor C as Mitarbeitende
    participant B as Backend
    E->>B: GET /api/blocks/{bid}/draft
    B-->>E: 200 Entwurf, ETag "5"
    C->>B: GET /api/blocks/{bid}/draft
    B-->>C: 200 Entwurf, ETag "5"
    C->>B: PUT /api/blocks/{bid}/draft, If-Match "5"
    B-->>C: 200 Entwurf, ETag "6"
    E->>B: PUT /api/blocks/{bid}/draft, If-Match "5"
    B-->>E: 412 version_mismatch, nichts geändert
    E->>B: GET /api/blocks/{bid}/draft
    B-->>E: 200 Entwurf, ETag "6"
    Note over E: Eingaben bleiben im Formular und werden abgeglichen
    E->>B: PUT /api/blocks/{bid}/draft, If-Match "6"
    B-->>E: 200 Entwurf, ETag "7"
```

## Entscheidungen

| Entscheidung (#24) | Stelle im Konzept |
|---|---|
| Je Operation Name, Methode und Pfad, fachliche Ein- und Ausgabe, wer, Fehler; Typen und Beispiele im Vertrag | [Operationen](#operationen) |
| REST über HTTP mit JSON unter `/api`, Vertrag in OpenAPI | [Stil](#stil) |
| Keine Versionsnummer im Pfad | [Stil](#stil) |
| Fehlerform nach RFC 9457 mit Kennung je Fehlerfall, Gründe je Feld | [Fehler](#fehler) |
| Gleichzeitiges Bearbeiten mit `ETag`, `If-Match`, 412 und 428 | [Gleichzeitiges Bearbeiten](#gleichzeitiges-bearbeiten); [Ablauf](#eine-gleichzeitige-änderung-wird-abgelehnt) |
| Nicht Sichtbares als 404; 403 bei sichtbar, aber nicht erlaubt, bei fehlender Rolle und fremder Herkunft | [Sichtbarkeit](#sichtbarkeit); [Anmeldung](#anmeldung-und-personenkreise) |
| Entwürfe und Vorschläge als Ganzes speichern; Übernehmen einer neuen Version im Seminarentwurf | [Entwürfe](#entwürfe-speichern-und-veröffentlichen); `updateSeminarDraft` |
| Entwürfe unvollständig, Pflichtfelder beim Veröffentlichen, `missing_for_publish` | [Entwürfe](#entwürfe-speichern-und-veröffentlichen); [Hinweise](#hinweise-an-andere-konzepte) |
| Listen mit `limit`, `offset`, `total` | [Listen](#listen) |
| Dateien erst hochladen, dann zuordnen; ausliefern über das Material | `uploadFile`, `getMaterialFile` |
| Better Auth unter `/api/auth`, Sitzungs-Cookie, eigene Operationen für Rolle, Freischalten, Löschen | [Anmeldung](#anmeldung-und-personenkreise); [Konten](#konten) |
| Namen nur, wo Anforderungen sie brauchen; nicht für Gäste | [Sichtbarkeit](#sichtbarkeit) |
| Einladen über die E-Mail-Adresse eines bestehenden Kontos | `addBlockCollaborator` |
| Geltende Dauer und Gesamtdauer vom Backend, Überschreitung im Frontend; Methoden und Themen als eigene Listen | [Darstellungen](#darstellungen); `listMethods`, `listTopics` |
| G1 bis G4 und Z1 bis Z9, Operationen ohne Seite gekennzeichnet | [Anforderungen](#anforderungen); [Seiten](#seiten-und-operationen) |
| Bereich Backend, Frontend-Team prüft mit | dieses Dokument in `backend/konzept/` |
| Stände der PRs #13, #14, #17 | Einleitung |
| Das Inkrement wird nicht geteilt | betrifft den Umfang, nicht den Inhalt: ein Dokument |

## Hinweise an andere Konzepte

Was beim Entwurf aufgefallen ist und in den anderen Konzepten nachgezogen werden sollte:

- **Datenmodell (#16):** Entwürfe brauchen leere Pflichtfelder, etwa `title`,
  `duration_minutes` und `method_id`, sonst lässt sich ein halb ausgefülltes Formular nicht
  zwischenspeichern (G3.10). Die Pflicht gilt erst für veröffentlichte Versionen.
- **Datenmodell (#16):** `stored_file` hält nicht fest, wer eine Datei hochgeladen hat. Das
  braucht die Regel unter [Entwürfe](#entwürfe-speichern-und-veröffentlichen), welche Dateien ein
  Material verwenden darf. Weil gleiche Dateien nur einmal gespeichert werden, sind es je Datei
  mehrere Personen.
- **Datenmodell (#16):** Ein nie veröffentlichtes Duplikat, das nach einer Kontolöschung in einem
  Seminarentwurf bleibt, gehört dem gelöschten Konto. Ist niemand mehr daran beteiligt, kann es
  niemand bearbeiten; das Konzept lässt dann die Beteiligten des Seminars es mit veröffentlichen
  (`publishSeminarDraft`). Das Modell sollte sagen, ob das so gilt.
- **Datenmodell (#16):** Verlangt das letzte Admin-Konto seine Löschung, kann danach niemand mehr
  Moderierende ernennen (Z5). Ob das Modell das verhindert, ist eine Produktfrage.
- **Datenmodell (#16):** Mitarbeitende werden ohne ihre Zustimmung eingetragen; eine Einladung,
  die sie annehmen, kennt das Modell nicht. Ob es eine braucht, ist eine Produktfrage.
- **Datenmodell (#16):** Hochgeladene Dateien, die kein Material verwendet, etwa nach einem
  abgebrochenen Formular, räumt bisher nur die Kontolöschung weg. Das Modell sollte sagen, wann sie
  sonst gelöscht werden.
- **Seitenstruktur (#11):** Für Z1 bis Z9 fehlen Seiten, siehe *Ohne Seite* unter
  [Seiten und Operationen](#seiten-und-operationen). Der Satz, eine zusätzliche Freigabe durch
  andere sei nicht vorgesehen, widerspricht der Prüfung aus Z7.
- **Nutzerfluss (#12):** Die Bestätigung nach dem Veröffentlichen sagt „Neue Fassung sichtbar“.
  Für Gäste stimmt das erst nach der Prüfung, außer bei freigeschalteten Lehrenden; die Antwort
  von `publishBlockDraft` nennt den Prüfstatus dafür.
- **Miro-Board:** Z8 steht dort noch im alten Wortlaut; es gilt der aus #15.
