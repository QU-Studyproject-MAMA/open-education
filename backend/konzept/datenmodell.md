# Datenmodell

Welche Daten die Plattform speichert und wie sie zusammenhängen: Bausteine und Seminare mit
ihren Versionen, Materialien und Dateien, Methoden und Themen, Prüfung, Duplikate,
Änderungsvorschläge, Mitarbeit und Konten. Es setzt die Entscheidungen aus #15 und #16 um. Was
daraus gilt, schreiben die Aufgaben, die es bauen, in ihre Spec.

## Konventionen

- **IDs:** jede Tabelle hat `id` vom Typ `uuid`, auch die Tabellen von Better Auth. Ob v4 oder
  v7, entscheidet die Aufgabe, die Postgres einrichtet.
- **Schreibweise:** Tabellen im Singular, Tabellen und Felder in snake_case. Better Auth bringt
  camelCase mit; seine Felder werden in seiner Konfiguration umbenannt (`emailVerified` wird
  `email_verified`).
- **Zeitpunkte** sind `timestamptz`. Ein leerer Zeitpunkt heißt: noch nicht geschehen
  (`published_at`, `archived_at`).
- **Nichts wird gelöscht,** außer bei der Löschung eines Kontos
  ([Konto löschen](#ein-konto-wird-gelöscht)) und bei Methoden und Themen, die keine Version mehr
  verwendet ([Methoden und Themen](#methoden-und-themen)). Bausteine und Seminare werden
  archiviert.
- **Nachvollziehbar auf allen Ebenen:** Die Plattform achtet die Autonomie der Lehrenden und
  macht Entscheidungen über ihre Inhalte transparent. Jede Prüfung und jede Entscheidung über
  einen Vorschlag trägt Person und Zeitpunkt, eine Ablehnung zusätzlich eine Begründung. Die
  Beteiligten sehen sie. Nichts davon wird überschrieben; es kommen nur Einträge hinzu.
- **Better Auth** ist das Identitätsframework. Es legt seine Tabellen in derselben Datenbank an
  und pflegt sie ([Konten und Rollen](#konten-und-rollen)). Das Diagramm zeigt davon nur das
  Konto (`user`) mit dem Stereotyp «Better Auth» und den Feldern, die von uns kommen.

## Diagramm

UML-Klassendiagramm mit dem, was die Plattform selbst speichert: je Tabelle eine Klasse, ohne
die Tabellen von Better Auth. `PK` Primärschlüssel, `FK` Fremdschlüssel, `UK`
eindeutig, `[0..1]` optional; Felder ohne `[0..1]` sind Pflicht. Die Raute steht für
Komposition: Der Teil gehört zu genau einem Ganzen und entsteht und vergeht mit ihm. Klassen mit
«enumeration» sind die erlaubten Werte eines Felds, keine Tabellen.

```mermaid
classDiagram
    direction LR

    class user {
        <<Better Auth>>
        uuid id PK
        Role role
        boolean trusted_author
        boolean deleted_account
    }
    class Role {
        <<enumeration>>
        teacher
        moderator
        admin
    }

    class block {
        uuid id PK
        uuid owner_id FK
        uuid forked_from_id FK [0..1]
        timestamptz archived_at [0..1]
        timestamptz created_at
    }
    class block_version {
        uuid id PK
        uuid block_id FK
        VersionState state
        int number [0..1]
        uuid based_on_id FK [0..1]
        uuid author_id FK
        text title
        text description
        text learning_objective
        text procedure
        text prerequisites [0..1]
        int duration_minutes
        uuid method_id FK
        text language
        text license [0..1]
        timestamptz created_at
        timestamptz updated_at
        timestamptz published_at [0..1]
    }
    class VersionState {
        <<enumeration>>
        draft
        proposal
        published
    }
    class block_version_topic {
        uuid id PK
        uuid block_version_id FK
        uuid topic_id FK
    }
    class material {
        uuid id PK
        uuid block_version_id FK
        int position
        text title
        text description [0..1]
        uuid stored_file_id FK [0..1]
        text file_name [0..1]
    }
    class stored_file {
        uuid id PK
        text sha256 UK
        MediaType media_type
        int size_bytes
        timestamptz created_at
    }
    class MediaType {
        <<enumeration>>
        application/pdf
        image/png
        image/jpeg
        image/webp
    }
    class method {
        uuid id PK
        text name UK
        timestamptz created_at
    }
    class topic {
        uuid id PK
        text name UK
        timestamptz created_at
    }

    class seminar {
        uuid id PK
        uuid owner_id FK
        timestamptz archived_at [0..1]
        timestamptz created_at
    }
    class seminar_version {
        uuid id PK
        uuid seminar_id FK
        VersionState state
        int number [0..1]
        uuid based_on_id FK [0..1]
        uuid author_id FK
        text title
        text target_group
        text learning_objective
        int planned_duration_minutes
        text language
        text license [0..1]
        timestamptz created_at
        timestamptz updated_at
        timestamptz published_at [0..1]
    }
    class seminar_item {
        uuid id PK
        uuid seminar_version_id FK
        int position
        uuid block_version_id FK
        int duration_minutes [0..1]
    }

    class block_collaborator {
        uuid id PK
        uuid block_id FK
        uuid user_id FK
        uuid invited_by_id FK
        timestamptz created_at
    }
    class seminar_collaborator {
        uuid id PK
        uuid seminar_id FK
        uuid user_id FK
        uuid invited_by_id FK
        timestamptz created_at
    }
    class change_proposal {
        uuid id PK
        uuid block_version_id FK [0..1]
        uuid seminar_version_id FK [0..1]
        ProposalStatus status
        text reason
        uuid decided_by_id FK [0..1]
        timestamptz decided_at [0..1]
        text decision_comment [0..1]
        timestamptz created_at
    }
    class ProposalStatus {
        <<enumeration>>
        open
        accepted
        rejected
    }
    class moderation_entry {
        uuid id PK
        uuid block_version_id FK [0..1]
        uuid seminar_version_id FK [0..1]
        ModerationStatus status
        text comment [0..1]
        uuid set_by_id FK
        timestamptz created_at
    }
    class ModerationStatus {
        <<enumeration>>
        none
        requested
        verified
        denied
    }

    note for user "Konto aus Better Auth: Name, E-Mail-Adresse, Passwort und Sitzungen speichert Better Auth"
    note for block_version "published_at und number genau bei published; number je block_id eindeutig; höchstens ein draft je block_id"
    note for seminar_version "published_at und number genau bei published; number je seminar_id eindeutig; höchstens ein draft je seminar_id"
    note for block_version_topic "ein Thema je Zeile, beliebig viele je Version; block_version_id und topic_id zusammen eindeutig"
    note for method "name ohne Leerzeichen am Rand, eindeutig ohne Unterschied der Groß- und Kleinschreibung; von mindestens einer Version verwendet"
    note for topic "name ohne Leerzeichen am Rand, eindeutig ohne Unterschied der Groß- und Kleinschreibung; von mindestens einer Version verwendet"
    note for block_collaborator "block_id und user_id zusammen eindeutig"
    note for seminar_collaborator "seminar_id und user_id zusammen eindeutig"
    note for change_proposal "genau eines von block_version_id und seminar_version_id; decided_by_id und decided_at genau bei accepted oder rejected; decision_comment Pflicht bei rejected"
    note for moderation_entry "genau eines von block_version_id und seminar_version_id; comment Pflicht bei denied"

    user ..> Role
    user "1" --> "*" block : besitzt
    user "1" --> "*" seminar : besitzt
    user "1" --> "*" block_version : legt an
    user "1" --> "*" seminar_version : legt an
    user "1" --> "*" moderation_entry : setzt
    user "0..1" --> "*" change_proposal : entscheidet
    user "1" --> "*" block_collaborator : lädt ein
    user "1" --> "*" seminar_collaborator : lädt ein

    block "1" *-- "1..*" block_version : hat
    block "*" --> "0..1" block_version : Original
    block_version "*" --> "0..1" block_version : entstanden aus
    block_version ..> VersionState
    block_version "*" --> "1" method : Methode
    block_version "1" *-- "*" block_version_topic : Themen
    block_version_topic "*" --> "1" topic : Thema
    block_version "1" *-- "*" material : braucht
    material "*" --> "0..1" stored_file : Datei
    stored_file ..> MediaType

    seminar "1" *-- "1..*" seminar_version : hat
    seminar_version "*" --> "0..1" seminar_version : entstanden aus
    seminar_version ..> VersionState
    seminar_version "1" *-- "*" seminar_item : enthält
    seminar_item "*" --> "1" block_version : feste Version

    block "1" *-- "*" block_collaborator
    seminar "1" *-- "*" seminar_collaborator
    block_collaborator "*" --> "1" user : Mitarbeitende
    seminar_collaborator "*" --> "1" user : Mitarbeitende
    change_proposal "0..1" --> "0..1" block_version : schlägt vor
    change_proposal "0..1" --> "0..1" seminar_version : schlägt vor
    change_proposal ..> ProposalStatus
    block_version "0..1" *-- "*" moderation_entry : Prüfverlauf
    seminar_version "0..1" *-- "*" moderation_entry : Prüfverlauf
    moderation_entry ..> ModerationStatus
```

## Erläuterung

### Konten und Rollen

- **Konto** (`user`): eigene Anmeldung mit E-Mail und Passwort, freie Registrierung, über
  Better Auth. Better Auth speichert Name, E-Mail-Adresse und Passwort-Hash in seinen Tabellen
  `user` und `account`, Sitzungen in `session` und Bestätigungscodes in `verification`; liegen
  die Ratelimits in der Datenbank, kommt `rate_limit` dazu. Felder für die Anmeldung über
  fremde Dienste, etwa Profilbild und Tokens, bleiben leer. Von uns kommen nur `role`,
  `trusted_author` und `deleted_account`, als zusätzliche Felder von `user`.
- **Rolle** (`user.role`): genau eine je Konto, gestuft. Neue Konten sind `teacher`.
  Moderierende dürfen alles, was Lehrende dürfen, Admins alles, was Moderierende dürfen. Die
  Rolle `moderator` vergibt ein Admin.
- **Freigeschaltete Lehrende** (`user.trusted_author`): Moderierende schalten Lehrende frei. Was
  sie veröffentlichen, gilt ohne weitere Prüfung als geprüft.
- **Gelöschtes Konto** (`user.deleted_account`): genau eine Zeile in `user`, ohne `account`, also
  ohne Anmeldung. Alle Verweise gelöschter Personen, die bleiben, zeigen darauf. Nichts verrät,
  welche Inhalte von derselben Person stammten.
- **Gast:** Person ohne Anmeldung, ohne Zeile in der Datenbank.

### Bausteine, Seminare und Versionen

- **Baustein** (`block`) und **Seminar** (`seminar`) tragen nur, was über ihre Versionen hinweg
  gleich bleibt: Eigentümer:in, Archivierung und beim Baustein das Original eines Duplikats.
  Alles Inhaltliche steht in der Version.
- **Version** (`block_version`, `seminar_version`) mit ihrem **Zustand** (`state`): **Entwurf**
  (`draft`), **Vorschlag** (`proposal`, dazu ein
  [Änderungsvorschlag](#duplikate-änderungsvorschläge-und-mitarbeit)) oder **veröffentlicht**
  (`published`). Entwürfe lassen sich ändern, Vorschläge nur, solange sie offen sind (`open`). Mit
  dem Veröffentlichen bekommt die Version `published`, `published_at` und ihre `number` und bleibt
  danach unverändert. `published_at` und `number` sind genau bei `published` gesetzt; `number` ist
  je Baustein und je Seminar eindeutig.
- **Höchstens ein Entwurf je Baustein und Seminar,** dazu beliebig viele Vorschläge. Die Datenbank
  sichert beides ab: je Baustein und je Seminar höchstens eine Version mit `draft`, keine `number`
  doppelt. Wer einen veröffentlichten Inhalt bearbeitet, bekommt einen neuen Entwurf mit dem Inhalt
  der neuesten veröffentlichten Version, mit ihr als `based_on_id`. Materialien und Themen werden
  mitkopiert, Dateien nicht: Sie liegen einmal da und werden nur neu verwiesen.
- **Gleichzeitiges Bearbeiten:** Eigentümer:in und Mitarbeitende bearbeiten denselben Entwurf.
  Wer speichert, schickt das `updated_at` des Stands mit, den er bearbeitet hat. Hat inzwischen
  jemand anderes gespeichert, lehnt das Backend ab, statt zu überschreiben. Jede Änderung an den
  Teilen einer Version, ihren Materialien, Themen und Seminarbausteinen, zählt als Änderung der
  Version und erhöht ihr `updated_at`.
- **Offene Vorschläge** ändert nur die vorschlagende Person. Derselbe Schutz über `updated_at`
  greift zwischen ihr und denen, die über den Vorschlag entscheiden.
- **Sprache und Lizenz** (`language`, `license`) stehen in jeder Version. Die erlaubten Werte der
  Lizenz folgen, wenn sie geklärt ist; bis dahin bleibt das Feld leer.
- **Seminarbaustein** (`seminar_item`): ein Baustein an seiner Stelle (`position`) in einer
  Seminarversion. Er verweist auf eine feste Bausteinversion, nie auf den Baustein. Neue
  Bausteinversionen ändern ihn daher nicht. `duration_minutes` ist nur gesetzt, wenn die Dauer
  für dieses Seminar angepasst ist; sonst gilt die Dauer der Bausteinversion. Mehr lässt sich je
  Baustein im Seminar nicht anpassen.
- **Neueste veröffentlichte Version:** die mit der höchsten `number`. Direktlinks zeigen auf
  einen Baustein oder ein Seminar, nicht auf eine Version. Das Backend liefert dazu die neueste
  veröffentlichte Version, die Gäste sehen dürfen ([Prüfung](#prüfung-und-sichtbarkeit)). Jede
  andere Version liefert es über ihre `id`.
- **Archivieren** (`archived_at`): Archiviertes erscheint nicht mehr in Katalog und Suche und
  lässt sich keinem Seminar mehr hinzufügen. Direktlinks und Seminare, die es schon enthalten,
  zeigen es weiter.

### Materialien und Dateien

- **Material** (`material`): was ein Baustein zur Durchführung braucht, mit einer Datei
  (`stored_file_id`) oder ohne, etwa „Moderationskarten“. Es gehört zu einer Bausteinversion und
  ändert sich mit ihr. Seminare haben keine eigenen Materialien; sie zeigen die ihrer Bausteine.
- **Datei** (`stored_file`): Erlaubt sind PDF, PNG, JPEG und WebP mit höchstens 20 MB, vorerst
  ohne Vorschaubilder. Die Datei liegt außerhalb der Datenbank auf dem Server; die Datenbank hält
  nur ihre Angaben. Gleiche Dateien liegen nur einmal da, erkannt an `sha256`. Wie die Dateien
  gespeichert und ausgeliefert werden, entscheidet die Aufgabe, die das Hochladen baut, mit
  Eintrag in `toolchain.md`. Ausgeliefert wird eine Datei erst, wenn das Backend geprüft hat, ob
  die Person die Version sehen darf. Den Namen, unter dem sie hochgeladen wurde, trägt das
  Material (`file_name`).

### Methoden und Themen

Methoden und Themen werden gleich behandelt. Eine Liste, die jemand pflegt, gibt es nicht: Was
zur Auswahl steht, ergibt sich aus den veröffentlichten Bausteinen.

- **Methode** (`method`) und **Thema** (`topic`): je eine Tabelle mit Namen. Eine Bausteinversion
  hat genau eine Methode (`method_id`) und beliebig viele Themen, in `block_version_topic` je
  Thema eine Zeile. Ein Thema kommt je Version nur einmal vor.
- **Auswählen oder neu eingeben:** Lehrende wählen beim Bearbeiten aus den auswählbaren Methoden
  und Themen; beim Tippen schlägt die Eingabe sie vor. Fehlt eine, geben sie einen neuen Namen
  ein. Gibt es den Namen schon, verweist die Version auf diesen Eintrag, sonst entsteht ein
  neuer. Holen oder Anlegen ist ein Schritt: Legen zwei Personen denselben Namen gleichzeitig an,
  landen beide beim selben Eintrag, und keines der beiden Speichern scheitert daran. Der geholte
  Eintrag bleibt bis zum Ende der speichernden Transaktion gesperrt, damit ihn niemand
  zwischendurch löscht.
- **Gleiche Namen:** Namen werden ohne Leerzeichen am Rand gespeichert. Zwei Namen, die sich nur
  in Groß- und Kleinschreibung unterscheiden, sind derselbe Eintrag; es bleibt die Schreibweise,
  mit der er entstand.
- **Auswählbar** ist ein Eintrag, sobald ihn eine veröffentlichte Version (`published`) verwendet,
  deren neuester Prüfeintrag nicht `denied` ist; ältere Versionen und archivierte Bausteine
  zählen mit. Bis dahin bieten Auswahl, Vorschläge beim Tippen und Filter ihn niemandem an; wer
  denselben Namen eintippt, landet trotzdem beim selben Eintrag. Lehnen Moderierende
  die Version ab, ist er nicht mehr auswählbar, wenn keine andere solche Version ihn verwendet.
  Methoden und Themen haben keinen eigenen Prüfverlauf; Moderierende prüfen neue Namen mit der
  Version.
- **Ungenutzte Einträge:** Verwendet keine Version einen Eintrag mehr, etwa weil ein Entwurf einen
  anderen Namen bekam, wird er gelöscht, in derselben Transaktion, die den letzten Verweis
  entfernt. Sie sperrt den Eintrag dabei. Hält eine speichernde Transaktion ihn gerade, wartet
  die Löschung und findet danach deren Verweis; läuft die Löschung schon, wartet das Holen und
  legt danach neu an. So verweist nichts auf einen gelöschten Eintrag, und kein Speichern
  scheitert.
- **Suche und Filter:** Die Suche findet Bausteine auch über die Namen ihrer Methode und Themen.
  Die Filter bieten Angemeldeten die auswählbaren Methoden und Themen, Gästen nur die der
  Versionen, die sie in Katalog und Suche sehen: der neuesten geprüften Versionen nicht
  archivierter Bausteine.

### Prüfung und Sichtbarkeit

- **Prüfverlauf** (`moderation_entry`): je Version eine Folge von Einträgen, in die nur neue
  geschrieben werden. Jeder hat einen Status, einen Kommentar und die Person, die ihn gesetzt
  hat. Es gilt der neueste. Eine neue Version beginnt mit `none`.
- **Veröffentlichen stellt einen Prüfantrag** (`requested`). Bei freigeschalteten Lehrenden
  folgt sofort `verified`, gesetzt von ihnen selbst; bei einer Seminarversion nur, wenn jede
  ihrer Bausteinversionen schon `verified` ist. Sonst bleibt es bei `requested`, und
  Moderierende prüfen.
- **Moderierende** setzen `verified` oder `denied`; bei `denied` ist der Kommentar Pflicht. Eine
  abgelehnte Version bleibt, wie sie ist; wer sie ändern will, legt eine neue an.
- **Transparenz der Prüfung:** Autor:in, Eigentümer:in und Mitarbeitende sehen den ganzen
  Prüfverlauf ihrer Inhalte, jeden Eintrag mit Status, Person, Zeitpunkt und Kommentar.
- **Gäste sehen** eine Version, wenn sie veröffentlicht ist und ihr neuester Eintrag `verified`
  ist. Solange eine neuere Version geprüft wird, sehen sie die zuvor geprüfte.
- **Ein veröffentlichtes Seminar enthält nur veröffentlichte Bausteinversionen.** Moderierende
  setzen eine Seminarversion erst auf `verified`, wenn jede ihrer Bausteinversionen `verified`
  ist. Gäste sehen so nie ungeprüfte Inhalte.
- **Wer was sieht:** Gäste das Geprüfte. Angemeldete zusätzlich alle veröffentlichten Versionen,
  Entwürfe und Vorschläge der Inhalte, die sie besitzen oder an denen sie mitarbeiten, und ihre
  eigenen Vorschläge. Moderierende alle veröffentlichten Versionen.

### Duplikate, Änderungsvorschläge und Mitarbeit

- **Duplikat** (`block.forked_from_id`): ein eigener Baustein, kopiert aus einer
  veröffentlichten Version eines anderen. Er verweist auf diese Version; das Original bleibt
  unverändert. Seminare werden nicht dupliziert.
- **Änderungsvorschlag** (`change_proposal`): eine Version eines fremden Bausteins oder Seminars
  im Zustand `proposal`, angelegt von der vorschlagenden Person (`author_id` der Version), mit
  einer Begründung (`reason`, Pflicht). Alle Lehrenden dürfen vorschlagen.
- **Entscheiden über Vorschläge:** Eigentümer:in und Mitarbeitende nehmen an (`accepted`) oder
  lehnen ab (`rejected`), nur solange der Vorschlag offen ist (`open`). Wer entscheidet, schickt das
  `updated_at` des Stands mit, den er gesehen hat; hat sich der Vorschlag inzwischen geändert oder
  hat schon jemand entschieden, lehnt das Backend ab. Die Entscheidung ist endgültig: Danach ändern
  sich weder sie noch der Inhalt des Vorschlags. Beides hält fest, wer entschieden hat und wann
  (`decided_by_id`, `decided_at`), dazu einen Kommentar (`decision_comment`): beim Ablehnen Pflicht,
  beim Annehmen freiwillig. Ein angenommener Vorschlag wird `published`. Ein abgelehnter bleibt als
  Version im Zustand `proposal` erhalten und ist an `rejected` als abgelehnt erkennbar. Die
  vorschlagende Person, Eigentümer:in und Mitarbeitende sehen die Entscheidung mit Kommentar.
- **Mitarbeitende** (`block_collaborator`, `seminar_collaborator`): Die Eigentümer:in lädt ein
  und entfernt. Mitarbeitende bearbeiten Entwürfe, veröffentlichen und nehmen Vorschläge an.
  Einladen, Entfernen und Archivieren darf nur die Eigentümer:in.

## Abläufe

### Eine neue Bausteinversion entsteht und wird in ein Seminar übernommen

1. Baustein „Fallanalyse“ hat die veröffentlichte, geprüfte Version 2 mit 10 Minuten. Das
   veröffentlichte Seminar „Sitzung 3“ hat in seiner Version 1 einen `seminar_item` auf diese
   Version mit `duration_minutes` 5.
2. Die Eigentümer:in bearbeitet den Baustein: Es entsteht ein Entwurf (`block_version` mit
   `draft`, `based_on_id` auf Version 2), mit kopierten Materialien und Themen. Sie
   ändert die Dauer auf 15 Minuten.
3. Sie veröffentlicht: Der Entwurf bekommt `published`, `published_at` und `number` 3, dazu
   einen `moderation_entry` mit `requested`. „Sitzung 3“ ändert sich nicht, ihr `seminar_item` zeigt
   weiter auf Version 2.
4. Wer „Sitzung 3“ bearbeitet, bekommt einen Seminarentwurf mit kopierten `seminar_item`. Das
   Backend erkennt, dass der Baustein eine neuere veröffentlichte Version hat, und zeigt den
   Hinweis.
5. Übernimmt die Person Version 3, zeigt der `seminar_item` darauf. Sie wird gefragt, ob ihre
   angepasste Dauer bleibt: Ja lässt `duration_minutes` bei 5, Nein leert es, dann gelten die
   15 Minuten der Version.
6. Mit dem Veröffentlichen des Seminarentwurfs entsteht Seminarversion 2. Version 1 bleibt
   unverändert.

### Ein Baustein und ein Seminar gehen vom Entwurf über die Prüfung zur Veröffentlichung

1. Eine Lehrende legt einen Baustein an: `block` mit ihr als `owner_id`, ein Entwurf als
   `block_version` mit `draft` und einem `moderation_entry` `none`. Methode und Themen wählt sie
   aus den auswählbaren. Die Methode „Fishbowl“ fehlt; sie gibt den Namen neu ein, und es entsteht
   ein `method`, den vorerst nur ihr Entwurf verwendet.
2. Sie veröffentlicht: `published`, `published_at`, `number` 1 und ein Eintrag `requested`.
   Gäste sehen den Baustein noch nicht. „Fishbowl“ ist ab jetzt für alle Lehrenden auswählbar.
3. Eine Moderierende prüft die Version mitsamt dem neuen Namen und setzt `verified` mit
   Kommentar. Ab jetzt sehen Gäste den Baustein, auch über den Direktlink, und „Fishbowl“ im
   Methodenfilter. Mit `denied` bliebe der Baustein unsichtbar und „Fishbowl“ nicht mehr
   auswählbar, solange keine andere veröffentlichte, nicht abgelehnte Version es verwendet; die
   Lehrende legt dann
   eine neue Version an.
4. Für ein Seminar gilt dasselbe mit `seminar` und `seminar_version`. Zusätzlich setzt die
   Moderierende `verified` erst, wenn jede enthaltene Bausteinversion geprüft ist.
5. Ist die Lehrende freigeschaltet, folgt in Schritt 2 auf `requested` sofort `verified`, von
   ihr selbst gesetzt; Schritt 3 entfällt. Beim Seminar gilt das nur, wenn jede enthaltene
   Bausteinversion schon geprüft ist.

### Ein Duplikat entsteht

1. Eine Lehrende plant ein Seminar und will am Baustein „Fallanalyse“ einer anderen Person mehr
   ändern als die Dauer.
2. Sie dupliziert dessen Version 3: Es entsteht ein `block` mit ihr als `owner_id` und
   `forked_from_id` auf Version 3, dazu ein Entwurf mit ihrem Inhalt, ihren Materialien und
   Themen. Das Original bleibt unverändert.
3. Sie ändert den Entwurf und setzt ihn in ihren Seminarentwurf (`seminar_item`).
4. Veröffentlicht sie das Seminar, wird das Duplikat mit ihm veröffentlicht (`published`,
   `published_at`, `number` 1, `requested`) und mit ihm geprüft: Die Moderierende setzt für die
   Seminarversion und das Duplikat je einen Eintrag.

### Ein Änderungsvorschlag wird angenommen

1. Ein Lehrender schlägt eine Änderung am Baustein einer anderen Person vor: Es entsteht eine
   `block_version` mit ihm als `author_id`, `based_on_id` auf der neuesten veröffentlichten
   Version, mit `proposal`, dazu ein `change_proposal` mit `open` und seiner Begründung
   (`reason`).
2. Eigentümer:in und Mitarbeitende sehen den Vorschlag. Ist inzwischen eine neuere Version
   veröffentlicht, zeigt `based_on_id`, dass er auf einem älteren Stand beruht.
3. Die Eigentümerin nimmt an: `change_proposal` bekommt `accepted`, `decided_by_id` und
   `decided_at`. Die vorgeschlagene Version wird veröffentlicht (`published`), mit der nächsten
   `number` und einem Prüfantrag. Ist die Eigentümerin freigeschaltet, gilt sie gleich als geprüft.
4. Lehnt sie stattdessen ab, bekommt der Vorschlag `rejected`, `decided_by_id`, `decided_at` und
   ihre Begründung (`decision_comment`). Die Version bleibt unveröffentlicht (`proposal`). Der
   Lehrende sieht die Ablehnung mit Begründung.

### Ein Konto wird gelöscht

Verlangt jemand die Löschung des eigenen Kontos, werden endgültig gelöscht: ihre Anmeldung samt
Name und E-Mail-Adresse, ihre nie veröffentlichten Bausteine und Seminare, außer Bausteinen in
einem bleibenden Seminarentwurf, ihre Vorschläge, die nicht angenommen wurden, ihre Mitarbeit an
Bausteinen und Seminaren und Methoden und Themen, die danach keine Version mehr verwendet. Alles
andere bleibt und verweist auf das gelöschte Konto.
In dieser Reihenfolge, in einer Transaktion:

1. **Anmeldung:** `session` und `account` der Person, ihre `verification`-Einträge.
2. **Unveröffentlichtes:** ihre Vorschläge, die nicht angenommen wurden (`proposal` mit ihr als
   `author_id`), samt Materialien, Themen, Seminarbausteinen, Prüfeinträgen und
   `change_proposal`. Bausteine und Seminare, die ihr gehören und nie veröffentlicht wurden, mit
   allem, was daran hängt, auch ihren Entwürfen. Ausgenommen sind nie veröffentlichte Bausteine,
   die ein bleibender Seminarentwurf enthält: Sie bleiben, damit dort nichts verloren geht.
   Dateien, auf die danach kein Material mehr verweist, werden vom Server gelöscht, Methoden und
   Themen, die keine Version mehr verwendet, aus der Datenbank.
3. **Mitarbeit:** ihre Zeilen in `block_collaborator` und `seminar_collaborator`.
4. **Umhängen auf das gelöschte Konto:** `owner_id` ihrer veröffentlichten Bausteine und Seminare
   und der nie veröffentlichten Bausteine, die nach Schritt 2 bleiben, `author_id` ihrer
   veröffentlichten Versionen, darunter angenommene Vorschläge, und ihrer Entwürfe von Bausteinen
   und Seminaren, die bleiben, eigenen wie fremden, `set_by_id` ihrer Prüfeinträge, `decided_by_id`
   ihrer Entscheidungen über Vorschläge, `invited_by_id` ihrer Einladungen.
5. **Konto:** ihre Zeile in `user`.

## Anforderungen

Wo das Modell die Nutzungsanforderungen vom Miro-Board des Teams trägt. Der Gegenstand ist hier
gekürzt; es gilt der Wortlaut auf dem Board, für Z1 bis Z9 auch in #15. Für Z8 gilt der neue
Wortlaut in #15, bis das Board ihn übernommen hat.

| Anforderung | Gegenstand | Stelle im Modell |
|---|---|---|
| G1.1 | Angaben eines Bausteins | `block_version`: `title`, `description`, `learning_objective`, `procedure`, `duration_minutes`, `method_id`; `block_version_topic` |
| G1.2 | Seminar mit geordneter Bausteinfolge, Titel, Zielgruppe, Lernziel und Gesamtdauer | `seminar_version`: `title`, `target_group`, `learning_objective`, `planned_duration_minutes`; `seminar_item` mit `position`; Gesamtdauer als Summe der `seminar_item` |
| G1.3 | Benötigte Materialien und Voraussetzungen erkennbar | `material`, `stored_file`; `block_version.prerequisites` |
| G1.4 | Baustein in mehreren Seminaren wiederverwenden | `seminar_item` verweist auf `block_version`; beliebig viele je Version |
| G1.5 | Änderungen am Baustein ändern veröffentlichte Seminare nicht automatisch | `seminar_item.block_version_id` auf eine feste Version; veröffentlichte Versionen bleiben unverändert |
| G1.6 | Lehrende entscheiden, ob sie eine neue Bausteinversion übernehmen | `seminar_item.block_version_id` im Seminarentwurf neu setzen ([Ablauf](#eine-neue-bausteinversion-entsteht-und-wird-in-ein-seminar-übernommen)) |
| G1.7 | Verwendete Version und seminarbezogene Anpassungen erkennbar | `block_version.number`, `seminar_version.number`; `seminar_item.duration_minutes` |
| G1.8 | Lizenz am Inhalt, Lizenz noch offen | `block_version.license`, `seminar_version.license` |
| G2.1 | Berechtigte Lehrende veröffentlichen eigene Inhalte selbst | `state` `published`; `moderation_entry` `requested`, bei `user.trusted_author` gleich `verified` |
| G2.2 | Gäste sehen veröffentlichte Inhalte ohne Anmeldung | `state` `published` und neuester `moderation_entry` `verified` |
| G2.3 | Lehrende erkennen, ob ein Inhalt Entwurf oder veröffentlicht ist | `state` der Version; neuester `moderation_entry` |
| G2.4 | Eindeutige Rückmeldung nach Veröffentlichen oder Speichern | `updated_at`, `published_at` der Version; die Rückmeldung selbst zeigt die Oberfläche |
| G2.5 | Lehrende veröffentlichen eine aktualisierte Version selbst | neuer Entwurf als eigene Version, beim Veröffentlichen die nächste `number`; bis zur Prüfung sehen Gäste die zuvor geprüfte |
| G3.2 | Materialien zu einem Baustein hinzufügen | `material` mit `stored_file_id` im Entwurf |
| G3.3 | Eigene Bausteine bearbeiten | `block.owner_id`, `block_collaborator`; Entwurf als `block_version` |
| G3.4 | Vorhandene Bausteine suchen und einem Seminar hinzufügen | Suche wie G4.1; `seminar_item` im Seminarentwurf |
| G3.5 | Reihenfolge der Bausteine ändern | `seminar_item.position` |
| G3.6 | Dauer je Seminar anpassen, ohne das Original zu ändern | `seminar_item.duration_minutes`; `block_version.duration_minutes` unverändert |
| G3.7 | Gesamtdauer und Überschreitung der geplanten Dauer sichtbar | Summe der Dauer der `seminar_item`; `seminar_version.planned_duration_minutes` |
| G3.8 | Hinzugefügte Bausteine erkennbar und entfernbar | `seminar_item` des Seminarentwurfs; entfernen löscht ihn aus dem Entwurf |
| G3.9 | Pflichtfelder und Hinweise auf fehlende oder ungültige Eingaben verständlich | Pflichtfelder der Versionen; erlaubte `stored_file.media_type` und `size_bytes` |
| G3.10 | Entwürfe zwischenspeichern und später weiterbearbeiten | Version mit `draft`; `updated_at` gegen gleichzeitiges Überschreiben |
| G4.1 | Veröffentlichte Bausteine ohne Anmeldung suchen | `title`, `description`, `learning_objective`, Namen von Methode und Themen der neuesten geprüften Versionen; `archived_at` leer |
| G4.2 | Nach Methode filtern | `block_version.method_id`; der Filter bietet Angemeldeten die auswählbaren Methoden, Gästen die der Versionen, die sie suchen können (G4.1) |
| G4.3 | Nach Dauer filtern | `block_version.duration_minutes` |
| G4.4 | Methoden- und Dauerfilter gleichzeitig | `method_id` und `duration_minutes` an derselben Version |
| G4.5 | Veröffentlichte Inhalte über öffentliche Direktlinks weitergeben | `block.id`, `seminar.id`; neueste geprüfte veröffentlichte Version |
| Z1 | Änderungen an fremden Inhalten begründet vorschlagen, annehmen oder begründet ablehnen | `change_proposal`: `reason`, `status`, `decided_by_id`, `decision_comment`; Version mit `proposal` |
| Z2 | Mitarbeit an Bausteinen und Seminaren mit ihren Rechten | `block_collaborator`, `seminar_collaborator`; [Mitarbeit](#duplikate-änderungsvorschläge-und-mitarbeit) |
| Z3 | Bausteine duplizieren, Original bleibt; Seminare nicht | `block.forked_from_id`; kein solches Feld an `seminar` |
| Z4 | Freie Registrierung mit eigenem Konto | `user` und `account` von Better Auth |
| Z5 | Eine Rolle je Konto; Admins ernennen Moderierende, Moderierende schalten Lehrende frei | `user.role`, `user.trusted_author` |
| Z6 | Kontolöschung; Bleibendes gehört dem gelöschten Konto | `user.deleted_account`; [Konto löschen](#ein-konto-wird-gelöscht) |
| Z7 | Prüfung jeder veröffentlichten Version, Sichtbarkeit, Begründung und Prüfverlauf | `moderation_entry`; [Prüfung und Sichtbarkeit](#prüfung-und-sichtbarkeit) |
| Z8 | Methoden und Themen | `method`, `topic`, `block_version_topic`; [Methoden und Themen](#methoden-und-themen) |
| Z9 | Archivieren statt Löschen | `archived_at`; [Archivieren](#bausteine-seminare-und-versionen) |

## Entscheidungen

| Entscheidung (#15, #16) | Stelle im Modell |
|---|---|
| Seminare werden wie Bausteine versioniert | `seminar_version` mit `state`, `published_at` und `number` |
| Je Baustein im Seminar nur die Dauer anpassbar; mehr nur per Duplikat | `seminar_item.duration_minutes`; `block.forked_from_id` |
| Beim Übernehmen einer neuen Version wird nach der Dauer gefragt | `seminar_item.duration_minutes` bleibt oder wird geleert |
| Alle Lehrenden schlagen vor, Eigentümer:innen laden ein, beide nehmen an | `change_proposal`; `block_collaborator`, `seminar_collaborator` |
| Prüfverlauf mit Status, Kommentar und Person, der neueste gilt | `moderation_entry` |
| Prüfung je Version | `moderation_entry` verweist auf `block_version` oder `seminar_version` |
| Veröffentlichen stellt einen Prüfantrag, Gäste sehen nur Geprüftes | `state` `published`; `moderation_entry` `requested`, `verified` |
| Moderierende schalten Lehrende frei | `user.trusted_author` |
| Veröffentlichte Seminare enthalten nur veröffentlichte Bausteine; Duplikate darin werden mit veröffentlicht und geprüft | `seminar_item` auf veröffentlichte `block_version`; [Duplikat](#ein-duplikat-entsteht) |
| Material mit Datei oder ohne | `material.stored_file_id` optional |
| Methoden und Themen legt an, wer einen Baustein erstellt; Admins führen zusammen und gruppieren; Moderierende prüfen sie mit dem Inhalt | ersetzt durch Methoden und Themen aus veröffentlichten Bausteinen (#16, unten) |
| Direktlinks auf die neueste veröffentlichte Version; das Backend liefert jede Version | `block.id`, `seminar.id`; `block_version.id`, `seminar_version.id` |
| Nichts wird gelöscht | `archived_at`; Zusammenführen von Methoden und Themen ersetzt, ungenutzte werden gelöscht (#16, unten) |
| Eigene Anmeldung, freie Registrierung; Moderierende ernennt ein Admin | Better-Auth-Tabellen; `user.role` |
| Better Auth als Identitätsframework | `user` mit «Better Auth»; die übrigen Tabellen unter [Konten und Rollen](#konten-und-rollen) |
| Ratelimits, wo und wie entscheidet die erste Aufgabe | `rate_limit` von Better Auth, nur wenn sie in der Datenbank liegen |
| Genau eine Methode, beliebig viele Themen | `block_version.method_id`; `block_version_topic` |
| Lernziel und Zielgruppe sind Freitext | `learning_objective`, `target_group` als `text` |
| Dateien: PDF, PNG, JPEG, WebP, höchstens 20 MB, ohne Vorschaubilder | `stored_file.media_type`, `size_bytes` |
| Lizenz später; schon jetzt ein Feld je Version | `license` in jeder Version, ohne Werteliste |
| Kontolöschung: nur Veröffentlichtes bleibt, einem gelöschten Konto zugeordnet | `user.deleted_account`; [Konto löschen](#ein-konto-wird-gelöscht) |
| Prüfeinträge und angenommene Vorschläge Gelöschter bleiben | `moderation_entry.set_by_id`, `author_id` auf das gelöschte Konto |
| Erweiterungen E1 bis E4 nicht im Modell | keine Tabelle dafür |
| Jede Version trägt ihre Sprache, keine Übersetzungen | `language` in jeder Version |
| IDs: UUID (#16) | `uuid id` in jeder Tabelle, auch in `block_collaborator` und `seminar_collaborator` |
| Schreibweise: snake_case, Better Auth umbenannt (#16) | alle Namen |
| Diagramm als UML-Klassendiagramm, nur was die Plattform selbst speichert (#16) | [Diagramm](#diagramm) |
| Vorschlag annehmen veröffentlicht ihn (#16) | [Ablauf](#ein-änderungsvorschlag-wird-angenommen) |
| Seminar erst geprüft, wenn alle Bausteinversionen geprüft sind (#16) | [Prüfung und Sichtbarkeit](#prüfung-und-sichtbarkeit) |
| Eine Rolle je Konto, gestuft (#16) | `user.role` |
| Mitarbeitende bearbeiten, veröffentlichen und nehmen an (#16) | [Mitarbeit](#duplikate-änderungsvorschläge-und-mitarbeit) |
| Methoden und Themen aus Listen, die Admins pflegen, mit eigenen Namen nur für einen Baustein (#16) | ersetzt durch Methoden und Themen aus veröffentlichten Bausteinen (#16, unten) |
| Methodenfilter mit „Andere“; eigene Themen in der Suche und einzeln (#16) | ersetzt, wie die Zeile davor |
| Ein gemeinsames gelöschtes Konto (#16) | `user.deleted_account` |
| Voraussetzungen als Freitext (#16) | `block_version.prerequisites` |
| Archiviertes nur aus Katalog und Suche (#16) | `archived_at` |
| Ein Thema je Bausteinversion nur einmal (#16) | Notiz an `block_version_topic` |
| Höchstens ein Entwurf je Baustein und Seminar (#16) | `state` `draft`, höchstens einmal je `block_id` und `seminar_id` |
| Versionsnummer beim Veröffentlichen (#16) | `number` genau bei `published`, je Baustein und Seminar eindeutig |
| Seminare werden nicht dupliziert (#16) | `forked_from_id` nur an `block` |
| Methoden und Themen ohne eigenen Prüfverlauf (#16) | `moderation_entry` nur an Versionen |
| Angemeldete sehen alle veröffentlichten Versionen, Gäste nur geprüfte (#16) | [Prüfung und Sichtbarkeit](#prüfung-und-sichtbarkeit) |
| Zustand je Version: Entwurf, Vorschlag, veröffentlicht (#16) | `state` mit `VersionState` |
| Admins löschen Listeneinträge wiederherstellbar (#16) | entfällt mit den Listen (#16, unten) |
| Freigeschaltete Lehrende: Seminar nur sofort geprüft, wenn alle Bausteinversionen geprüft sind (#16) | [Prüfung und Sichtbarkeit](#prüfung-und-sichtbarkeit) |
| Speicherung und Auslieferung der Dateien entscheidet die Aufgabe, die das Hochladen baut (#16) | [Materialien und Dateien](#materialien-und-dateien) |
| Kontolöschung: Entwürfe von Inhalten, die bleiben, bleiben auch (#16) | [Konto löschen](#ein-konto-wird-gelöscht) |
| Gleichzeitiges Speichern überschreibt nicht (#16) | `updated_at` der Version |
| Transparenz auf allen Ebenen, Autonomie der Lehrenden (#16) | [Konventionen](#konventionen) |
| Vorschläge werden begründet (#16) | `change_proposal.reason` Pflicht |
| Ablehnen eines Vorschlags mit Pflichtbegründung, Annehmen mit freiwilligem Kommentar; Beteiligte sehen die Entscheidung (#16) | `change_proposal.decided_by_id`, `decided_at`, `decision_comment` |
| Ablehnen in der Prüfung mit Pflichtkommentar; Autor:in, Eigentümer:in und Mitarbeitende sehen den ganzen Prüfverlauf (#16) | `moderation_entry.comment`; [Prüfung und Sichtbarkeit](#prüfung-und-sichtbarkeit) |
| Über Vorschläge wird nur entschieden, solange sie offen sind; die Entscheidung ist endgültig, der Vorschlag danach unveränderlich (#16) | `change_proposal.status` `open`; [Entscheiden](#duplikate-änderungsvorschläge-und-mitarbeit) |
| Änderungen an Materialien, Themen und Seminarbausteinen erhöhen `updated_at` der Version (#16) | `updated_at` |
| Offene Vorschläge ändert nur die vorschlagende Person (#16) | `author_id` der Version mit `proposal` |
| Kontolöschung: nie veröffentlichte Bausteine in bleibenden Seminarentwürfen bleiben (#16) | [Konto löschen](#ein-konto-wird-gelöscht) |
| Methoden und Themen gleich behandelt, ohne Listen der Admins: auswählbar ist, was eine veröffentlichte, nicht abgelehnte Version verwendet; neue Namen geben Lehrende ein (#16) | `method`, `topic`; [Methoden und Themen](#methoden-und-themen) |
| Methoden und Themen als Tabellen mit Namen, auf die Versionen verweisen (#16) | `block_version.method_id`, `block_version_topic.topic_id` |
| Namen gleich bis auf Groß- und Kleinschreibung und Leerzeichen am Rand; die Eingabe schlägt vorhandene vor (#16) | `method.name`, `topic.name` eindeutig |
| Filter ohne „Andere“: sie bieten Angemeldeten die auswählbaren Methoden und Themen, Gästen die der Versionen, die sie in Katalog und Suche sehen (#16) | [Methoden und Themen](#methoden-und-themen) |
| Holen oder Anlegen in einem Schritt, der geholte Eintrag gesperrt bis zum Ende der Transaktion; ungenutzte Einträge löscht die Transaktion, die den letzten Verweis entfernt (#16) | [Methoden und Themen](#methoden-und-themen) |
| Gleiche Namen aus fremden Entwürfen landen beim selben Eintrag; angeboten wird ein Eintrag erst, wenn er auswählbar ist (#16) | [Methoden und Themen](#methoden-und-themen) |
| Methoden und Themen, die keine Version mehr verwendet, werden gelöscht (#16) | Notiz an `method`, `topic`; [Konto löschen](#ein-konto-wird-gelöscht) |
