# Glossar

Die Fachbegriffe der Plattform. Tickets, Specs und Code verwenden nur diese Begriffe, der Code
mit dem Bezeichner aus der zweiten Spalte. Ein Begriff kommt hinzu, sobald er entschieden ist.

| Begriff | Bezeichner | Bedeutung | Vermeiden |
|---|---|---|---|
| Änderungsvorschlag | `change_proposal` | Begründete neue Version eines fremden Bausteins oder Seminars, offen, angenommen oder abgelehnt (`open`, `accepted`, `rejected`). Offen und abgelehnt bleibt sie im Zustand `proposal`, angenommen wird sie veröffentlicht; eine Ablehnung wird begründet | |
| Archivieren | `archive` | Ausblenden statt Löschen | |
| Baustein | `block` | Didaktische Einheit mit Lernziel, Methode, Themen, Dauer und Materialien | Modul, Einheit |
| Datei | `stored_file` | Hochgeladene Datei eines Materials, auf dem Server einmal gespeichert | |
| Dauer | `duration` | Zeit in Minuten, die ein Baustein braucht oder ein Seminar geplant hat | |
| Durchführung | `procedure` | Wie ein Baustein Schritt für Schritt durchgeführt wird, Freitext | |
| Duplikat | `fork` | Eigener Baustein, kopiert aus einem anderen, mit Verweis auf das Original | Kopie, Klon |
| Eigentümer:in | `owner` | Person, der ein Baustein oder Seminar gehört | Besitzer:in |
| Eigene Methode | `custom_method` | Name einer Methode, die in der Liste fehlt, nur für diesen Baustein | |
| Eigenes Thema | `custom_topic` | Name eines Themas, das in der Liste fehlt, nur für diesen Baustein | |
| Entwurf | `draft` | Version, die noch bearbeitet wird und weder Vorschlag noch veröffentlicht ist, höchstens eine je Baustein oder Seminar | |
| Freigeschaltete Lehrende | `trusted_author` | Lehrende, deren Inhalte ohne Prüfung als geprüft gelten | verifiziert |
| Gast | `guest` | Person ohne Anmeldung | |
| Gelöschtes Konto | `deleted_account` | Konto ohne Anmeldung, dem die bleibenden Inhalte gelöschter Konten zugeordnet sind | |
| Konto | `user` | Anmeldung einer Person mit Rolle | Account, Benutzer |
| Lehrende, Moderierende, Admin | `teacher`, `moderator`, `admin` | Rollen eines Kontos | |
| Lernziel | `learning_objective` | Was Teilnehmende nach einem Baustein oder Seminar können sollen, Freitext | |
| Lizenz | `license` | Nutzungsbedingungen einer Version | |
| Löschen | `delete` | Listeneinträge löschen Admins wiederherstellbar (`deleted_at`); Bausteine, Seminare und ihre Versionen werden endgültig gelöscht nur beim Löschen eines Kontos | |
| Material | `material` | Was ein Baustein zur Durchführung braucht, mit oder ohne Datei | Anhang |
| Methode | `method` | Wie ein Baustein durchgeführt wird, genau eine je Baustein, aus der Liste der Admins oder eine eigene | |
| Mitarbeitende | `collaborator` | Zur Mitarbeit eingeladene Person | Mitautor:in |
| Prüfung | `moderation` | Verlauf der Status keine, beantragt, geprüft, abgelehnt (`none`, `requested`, `verified`, `denied`) | Review, Freigabe |
| Rolle | `role` | Was ein Konto darf: Lehrende, Moderierende oder Admin, genau eine je Konto | |
| Seminar | `seminar` | Geordnete Folge von Bausteinen mit Titel, Zielgruppe, Lernziel und geplanter Dauer | Kurs |
| Seminarbaustein | `seminar_item` | Ein Baustein an seiner Stelle in einem Seminar, mit eigener Dauer | |
| Sprache | `language` | Sprache einer Version, als Sprachcode | |
| Thema | `topic` | Inhaltliche Einordnung eines Bausteins, beliebig viele, aus der Liste der Admins oder eigene | Tag, Schlagwort |
| Veröffentlichen | `publish` | Eine Version unveränderlich machen und ihre Prüfung beantragen | |
| Version | `version` | Stand eines Bausteins oder Seminars, der nach dem Veröffentlichen unverändert bleibt | Fassung, Revision |
| Voraussetzungen | `prerequisites` | Was Durchführende oder Teilnehmende für einen Baustein mitbringen müssen, Freitext | |
| Wiederherstellen | `restore` | Einen gelöschten Eintrag der Methoden- oder Themenliste zurückholen | |
| Zielgruppe | `target_group` | Für wen ein Seminar gedacht ist, Freitext | |
| Zustand | `state` | Ob eine Version Entwurf, Vorschlag oder veröffentlicht ist (`draft`, `proposal`, `published`) | |
