# Bwanya – Anleitung für KI-Tutoren: Lerninhalte im Importformat liefern

Diese Anleitung richtet sich an KI-Tutoren (ChatGPT, Claude u. a.) und an Menschen, die Inhalte für Bwanya vorbereiten.
Bwanya importiert **Daten, niemals Code**. Das Ergebnis muss **ein einziges JSON-Objekt** sein (gern in einem ```json-Codeblock). Vor dem Import zeigt Bwanya eine Vorschau; nichts wird ohne Bestätigung verändert.

Maschinenlesbares Schema: `schema/bwanya-import.schema.json` · Beispiele: `examples/*.json`

## 1. Grundregeln (verbindlich)

1. **Keine erfundenen Fakten.** Jahreszahlen, Zitate, Biografien, medizinische oder wissenschaftliche Angaben nur, wenn sie belegbar sind. Im Zweifel Feld weglassen oder die Unsicherheit im Text benennen („umstritten“, „ca.“).
2. **Keine erfundenen Quellen.** Nur Quellen angeben, die tatsächlich existieren. URLs nur, wenn sie sicher stimmen; sonst `url` weglassen. Bwanya markiert **jede importierte Quelle als „noch nicht geprüft“** – `reviewStatus` und `rating` werden bewusst ignoriert.
3. **Trenne Fakt, Deutung und offene Fragen.** Kontroverse Themen mit mehreren Perspektiven darstellen; keine Zuschreibung von Meinungen ohne Beleg.
4. **Nicht Europa-zentriert.** Weltgeschichte global denken; Jahre vor Christus als negative Zahlen (`-44`); es gibt kein Jahr 0.
5. **Medizin/Naturheilkunde:** keine Behandlungsempfehlungen, nur Einordnung und Evidenzlage; Hinweis auf ärztlichen Rat.
6. **Keine persönlichen Daten** der lernenden Person ausgeben oder erfinden.
7. **Keine Fortschritte erfinden:** Lektionen niemals als abgeschlossen liefern (`status` nur `planned` oder `prepared`).
8. Keine HTML/JavaScript-Inhalte. Text ist Klartext bzw. einfaches Markdown (Überschriften `##`, Listen, **fett**, *kursiv*, Zitate `>`).

## 2. Struktur

```json
{
  "schemaVersion": 1,
  "packageType": "learningContent",
  "language": "de",
  "meta": { "title": "…", "generator": "Name des Tutors" },
  "lessons": [], "sources": [], "persons": [], "concepts": [],
  "events": [], "flashcards": [], "books": [], "summaries": []
}
```

* `schemaVersion` (Pflicht): immer `1`.
* `packageType` (Pflicht): `learningContent` (Inhalte ergänzen) oder `curriculum` (ganzes Curriculum; dann ist das Objekt `curriculum` Pflicht und es können `phases`, `subjects`, `modules`, `weeks`, `lessons` folgen).
* Alle Listen sind optional; mindestens eine muss Inhalt haben. Unbekannte Felder werden mit Hinweis ignoriert.
* **IDs** (`id`) sind optional, 1–80 Zeichen aus `A–Z a–z 0–9 _ . : -`. Verweise (`sourceIds`, `conceptIds` …) zeigen auf IDs **innerhalb des Pakets** oder auf bereits vorhandene Einträge. Ohne `id` vergibt Bwanya eine.

## 3. Lektionen (`lessons`)

Eine Lektion wird einer vorhandenen Lektion zugeordnet über `id` **oder** `weekNumber` + `dayOfWeek` (1 = Montag … 7 = Sonntag). Bestehender Fortschritt (Status, erledigte Aufgaben) bleibt erhalten.

| Feld | Typ | Hinweis |
|---|---|---|
| `title` | Text, Pflicht | Kurz und eindeutig formulieren |
| `subtitle` | Text, optional (max. 300 Zeichen) | Erläuternde zweite Zeile auf Heute und in der Lektion |
| `topic`, `objective`, `intro` | Text | Lernziel in einem Satz, überprüfbar formuliert |
| `durationMin` | 5–240 | Standard 45 |
| `difficulty` | 1–3 | |
| `subject` | Text | Name eines Fachgebiets |
| `materials` | Liste von Texten | |
| `activities` | Liste | siehe unten – bilden den Ablauf; die Dauer wird in 15/30/45-Min-Varianten gekürzt |
| `content` | Markdown | der eigentliche Lerntext |
| `reflectionPrompts` | Liste von Texten | Fragen zur Reflexion |
| `contentState` | `outline`, `drafted`, `ready` | |
| `sourceIds`, `personIds`, `conceptIds`, `eventIds`, `tags` | Listen | |

**Aktivität:** `title`, `kind` (`read`, `listen`, `video`, `write`, `handwriting`, `research`, `conversation`, `debate`, `language`, `geography`, `timeline`, `practice`, `reflection`, `quiz`, `flashcards`, `free`), `minutes` (1–240), `mode` (`analog`, `digital`, `either`) – alle Pflicht; optional `instructions`, `priority` (1 = unverzichtbar, 2 = wichtig, 3 = entbehrlich), `group` (`input`, `application`, `retrieval`). Zielverteilung: ca. 60 % Input, 25 % Anwendung, 15 % Abruf; Bildschirmzeit moderat, analoge Aufgaben bevorzugt.

## 4. Weitere Objekte (Auszug)

* **sources:** `title` (Pflicht), `url` (nur http/https), `author`, `publisher`, `publishedAt`, `type` (`website`, `youtube`, `podcast`, `study`, `book`, `article`, `documentary`, `bible`, `person`, `historical`, `question`, `observation`, `other`, `material`), `topic`, `note`, `passage`, `reliability: { significance, conflicts, method, limitations }`.
* **persons:** `name` (Pflicht), `born`, `died`, `birthYear`, `deathYear`, `approxLife`, `origin`, `region`, `epoch`, `field`, `bio`, `significance`, `ideas`, `controversies`, `assessments`.
* **concepts:** `term`, `definition` (beide Pflicht), `explanation`, `example`, `counterExample`, `similar`, `distinction`.
* **events:** `title`, `startYear` (Pflicht, Ganzzahl; negativ = v. Chr.), `endYear`, `approximate`, `kind` (`event`, `period`, `epoch`), `region`, `description`.
* **flashcards:** `front`, `back` (Pflicht), `kind`, `hint`, `tags`; bei Mandarin zusätzlich `hanzi`, `pinyin`, `german`, `example`. Mandarin-Karten gelten als **ungeprüft**, bis die lernende Person sie bestätigt.
* **books:** `title`, `author` (Pflicht), `genre`, `totalPages`, `status`.
* **summaries:** `text` (Pflicht) plus `lessonId` oder `weekNumber` + `dayOfWeek`; wird an die Lektion angehängt.

Grenzen: max. 12 MB, max. 5000 Einträge je Liste, Texte begrenzt (siehe Schema).

## 5. Antwortformat

Gib **zuerst** den JSON-Codeblock aus, danach höchstens eine kurze Liste „Was ist unsicher / sollte geprüft werden?“. Bwanya erkennt den Codeblock auch in einer längeren Antwort.

## 6. Beispiel

Die vollständige Beispiellektion `examples/example-lesson.json` enthält Lerntext, Material, Quellen, 45-Minuten-Ablauf, Reflexionsfragen und Karteikarte. Daneben stehen `examples/example-diagnostics.json` für persönliche Ausgangsdiagnostik, `examples/example-learning-content.json` und `examples/example-curriculum.json` bereit.

## 7. Häufige Fehler

* Kommentare oder abschließende Kommas im JSON · Jahre als Text (`"44 v. Chr."` statt `-44`) · Aufzählungswerte frei erfunden (`kind: "lesen"`) · `status: "completed"` · Links mit `javascript:` oder `data:` (werden abgelehnt).


## Ergänzung: Bauwerke und Bewertungen
- `monuments`: Name, Kategorien, Land/Ort, Region, Epoche, Bauzeit, Baumeister, Stil, Funktion, Bedeutung, UNESCO-Status, Quellen-Verweise. **Keine Bilddaten und keine erfundenen Angaben**; unbekannte Felder weglassen. Bildquellen/Lizenzen nur eintragen, wenn sie belegt sind.
- `assessments`: nur dokumentierte Bewertungen (Fach, Stufe 0–5, Datum, Grundlage, Notiz). Keine Ergebnisse erfinden und keine Quellen als „geprüft“ markieren.
- Beispiel: `examples/example-monuments.json`.

## Ergänzung 1.2: Diagnostik, Bildverweise, Lektions-Import
- `diagnostics`: nur **dokumentierte** Ergebnisse. Felder: `area`, `score`, `maxScore` (> 0, `score` ≤ `maxScore`), `date`, `method`; optional `percent`, `observations`, `limitations`. Werte **nicht** umrechnen oder schätzen; Originalskala beibehalten. Fehlen Angaben, den Eintrag weglassen statt Zahlen zu erfinden. Beispiel: `examples/example-diagnostics.json` (erfunden, nur zur Anschauung).
- `monuments`: optional `imageUrl` (nur Verweis; beim Import wird **nichts** heruntergeladen; ladbar sind später nur Adressen auf `upload.wikimedia.org`), `imageLicense`, `imageLicenseUrl`, `imageAuthor`, `imageSource`, `imageAttributionRequired`, `imageNote`. Lizenz/Urheber nur eintragen, wenn belegt; nie als „geprüft“ ausgeben.
- Wird ein Paket über „Lernpaket importieren“ nach einer Lektion geladen, werden neue Begriffe/Personen/Ereignisse/Bauwerke/Quellen mit der Lektion verknüpft. Sie gelten damit **nicht** als gelernt: Status bleibt „neu“, Quellen „ungeprüft“.

## Bericht für bereits absolvierten Unterricht

Verwende **learningReport** als Pakettyp, wenn der Unterricht tatsächlich stattgefunden hat. Das Objekt **report** braucht eine stabile **id**, das Unterrichtsdatum **date** und den Lernweg **way**. Erlaubt sind **ai**, **human**, **independent** und **retrospective**. Verwende die Lektions-ID aus dem Auftrag. Ohne ID kann die lernende Person in der Vorschau eine vorhandene Lektion auswählen.

- **summary**, **goals** und **activities** dokumentieren, was tatsächlich bearbeitet wurde. **timeBasis** und **time.basis** unterscheiden **reported**, **estimated**, **planned** und **measured**. Fehlende Zeitangaben bleiben offen.
- **checks** speichert Originalwerte als **score** und **maxScore** sowie **label**, **method**, **origin** und **limitations**. Qualitative Rückmeldungen brauchen keine Punkte. Eine Eigenbewertung auf der Skala 0–5 erfolgt separat.
- **personalInsight** ist eine tatsächlich geäußerte persönliche Erkenntnis. **tutorFeedback** ist eine Rückmeldung des Tutors. **gaps**, **questions** und **reviewSuggestions** bleiben sichtbare Vorschläge oder offene Anliegen.
- **evidence** hält die belegte Art der Leistung fest. **related** verweist auf Inhalte. **relationships** enthält ausdrücklich formulierte Beziehungen mit Ursprung und Status. Gemeinsames Auftreten zweier Begriffe belegt noch keine fachliche Beziehung.
- Resultierende Quellen, Begriffe, Personen, Ereignisse und Karteikarten können auf oberster Ebene beiliegen. Eine Karte kommt nach der ersten bewussten Bewertung in den Wiederholungsplan.
- Der Abschluss erfolgt nach Bestätigung in Bwanya. Eine bereits übernommene Berichts-ID gehört dauerhaft zu genau einem Bericht.

[Vorbereitete Lektion](examples/example-lesson.json) · [KI-Lernbericht](examples/example-ai-report.json) · [Menschliches Briefing](examples/example-human-briefing.md) · [Menschlicher Lernbericht](examples/example-human-report.json)


## Zuordnung ab Bwanya 1.5.1

Verwende für dieselbe Unterrichtsdokumentation dieselbe `report.id`. Bwanya erkennt einen gespeicherten Bericht anhand dieser ID und blockiert die erneute Übernahme. Eine zusätzliche Berichts-ID allein bedeutet keine zusätzliche Lerneinheit.

Existiert für Lektion und Datum Unterricht, entscheidet die lernende Person in der Vorschau, ob der Bericht diese Einheit ergänzt oder eine weitere dokumentiert. Eine vorhandene dokumentierte Dauer hat bei einer Ergänzung Vorrang. Gib Minuten nur mit bekannter Grundlage an und lass unbekannte Werte aus. Die optionale Einordnung `personalInsight` bleibt nach ausdrücklicher Bestätigung im Bericht. Verwende sie nur für tatsächlich von der lernenden Person stammende Aussagen. Tutorinterpretationen gehören zu `tutorFeedback`. Ein Lernbericht erzeugt ab 1.5.1 keinen neuen Journaleintrag.

Prüfergebnisse behalten Originalpunkte, Methode, Herkunft und Einschränkungen. Solche Werte werden einzeln dargestellt. Sie beeinflussen keine Selbsteinschätzung oder Langzeitfestigung automatisch. Das JSON-Schema bleibt Version 1.
