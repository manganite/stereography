# CLAUDE.md – Stereographische Projektion

**Gemeinsame Regeln:** @../crystallography-common/CLAUDE.md (Arbeitsweise, Git, Releases,
gemeinsamer Code, Literaturregeln; bindet seinerseits `LEITFADEN.md` ein). Claude Code lädt beide mit
dieser Datei. Fehlt der Ordner, klonen: `https://github.com/manganite/crystallography-common`.
Aufbau und Link-Adressen der App: `README.md`. Hier steht nur, was zusätzlich für diese App
gilt.

**Zweck:** Stereogramme der Symmetriegerüste der 32 Punktgruppen mit optionalem Objekt in allgemeiner
Lage; Stereogramme einfacher Polyeder in verschiedenen Lagen, skalierbar in Grösse und
Seitenverhältnissen. Live: https://manganite.github.io/stereography/ (wird genutzt, ist aber **in Entwicklung**: Link-Adressen
und Speicher noch nicht stabil, Leitfaden Abschn. 8; Thomas, 11.11.2026, crystallography-common#126).

## Entscheidungen (mit Grund)

### Ausrichtung
- **Eigenständig** (28.10.2026): ohne die Vorlesung verständlich. Ersetzt die frühere Ausrichtung
  „Begleitung zur Vorlesung“ (`docs/spezifikation.md`, Stand v1.7.0).
- **Das Skript deckt die App vollständig ab** (27.10.): jeder Fachbegriff aus Infobox, Tooltips,
  Optionen und Beispielen, notfalls als Vertiefung.
- **Didaktik vor Aufwand** (27.10.): Kapitelfolge und Nummern dürfen sich ändern; das Quiz wird
  nachgezogen.
- **Vertiefung statt Haupttext** (28.10.): Themen, die vor allem die App betreffen, eine Nebenrolle
  spielen (z. B. Schoenflies) oder erst später kommen (rhomboedrische Achsen). Ergänzungen passen sich
  in Stil, Niveau und Tiefe dem Skript an. Grundstoff steht im Quiz auf Stufe 2, nicht 3.

### Begriffe
- **Titel der Seiten** (Thomas, 22.11.2026, crystallography-common#164, Leitfaden Abschn. 9): „Stereographische Projektion –
  Punktgruppen und Kristallformen interaktiv“, Skript, Quiz und Hilfe mit „– Punktgruppen und Kristallformen“, damit die
  Begriffe, nach denen gesucht wird, im Titel stehen. Der Name der App (Kopfzeile, Manifest, Moodle, Skript-PDF) bleibt
  „Stereographische Projektion“.
- **Projektionsrichtung** für die Lage des Kristalls; **Blickrichtung** nur für die Symmetrierichtungen
  des HM-Symbols („Lage“ bleibt frei für allgemeine und spezielle Lagen).
- **Umkugel.**
- **Dritte hexagonale Blickrichtung ⟨210⟩** statt ITA ⟨1̄10⟩ (anschaulicher); das Skript nennt die
  ITA-Schreibweise.
- **Enantiomorph = chiral**, in Skript und Tooltip beide Begriffe.
- **Formnamen** nach Borchardt-Ott (Abb. 15.2, Tab. 9.5–9.8), abweichende ITA-Namen in Klammern.
- **Kleber** mit Kleber als erstem Autor zitieren, die vier Bearbeiter als weitere Autoren.

### Bedienung
- **Kein globaler Einfach/Erweitert-Modus** (verdoppelt Zustände und Links).
- **Verzerrung zweistufig** (20.10.): „Symmetrie brechen“ ist der einzige Weg zur Symmetrieänderung,
  darin „Streckung“ oder „Alle Parameter frei“ (zwei unabhängige Wege waren verwirrend).
- **Streckung** nur entlang symmetrieändernder Blickrichtungen: kubisch [001], [111], [110];
  tetragonal [100], [110]; trigonal/hexagonal [100], [210]. Die Projektionsrichtung folgt der Streckung
  nicht. Bei Beispielkristallen ausgeblendet (Zentralabstände würden nicht affin mitgestreckt).
  Umschalten in die trigonale Form im Katalog bewusst nicht umgesetzt.
- **Winkel des Gitters gemeinsam geprüft** (5.11.2026, Thomas): Nicht jede Kombination dreier Winkel
  im Bereich der Regler (60–150°, mit Symmetriebruch 50–150°) ergibt ein Gitter; bisher entstand stillschweigend eine andere Geometrie. Ein Regler
  bleibt deshalb beim letzten gültigen Wert stehen, der Grund steht darunter; so entspricht das Eingestellte
  immer dem Dargestellten. Link mit solchen Winkeln: Winkel der Vorgabe; gespeicherter Zustand: Gitter der Vorgabe. Fast flache
  Zellen sind ausgeschlossen (`GITTER_MIN` in `js/polyhedra.js`: V/(abc) ≥ 0,1).
- **Eine Prüfung für Link und Speicher** (6.11.2026, #96, Leitfaden Abschn. 5.2): `zustandPruefen()` in
  `js/zustand.js` prüft jedes Feld des Zustands, für den Speicher (`ausSpeicher`, nur Stände der aktuellen Version)
  und nach dem Lesen eines Links. Neue Felder gehören dorthin und in `tests/rundlauf.test.mjs`. Zahlen werden
  wie im Link seit jeher auf den nächsten gültigen Wert gesetzt, nach Leitfaden 5.2 (Entscheidung Thomas,
  6.11.2026, crystallography-common#84).
- **Bereiche der Gitterregler je Modus** (8.11.2026, Thomas, #100, #106): „Alle Parameter frei“ übernimmt das
  gestreckte Gitter, und das lag oft ausserhalb der Regler (c/a bis 0,125 bzw. 6, γ bis 53,13°). Statt das Gitter
  beim Umschalten zu begrenzen (der Kristall spränge) sind die Bereiche mit Symmetriebruch weiter: c/a 0,125–6,
  Winkel 50–150°, so weit wie eine Streckung des unverzerrten Gitters kommt; unverzerrt bleibt es bei c/a 0,25–3
  und 60–150° (gleiche Bereiche hätten das Problem nur verschoben: c/a = 6, s = 0,5 ergäbe 12). b/a 0,4–3 überall,
  im Link wie am Regler. Eine Quelle: `GITTER_BEREICH` in `js/polyhedra.js` für Regler, Link und Speicher; der
  Speicher setzt auch das freie Gitter in seine Bereiche. b/a und c/a mit logarithmischem Regler (Wert ln x), damit
  der übliche Bereich trotz 0,125–6 fein einstellbar bleibt; `aria-valuetext` nennt den Wert. Fallstrick: Die
  Schritte des Reglers zählen ab ln(Minimum) und treffen 1 nicht; der Wert wird deshalb auf 0,01 gerundet wie im
  Link, und der bewegte Regler wird danach nicht neu gesetzt (`reglerWert`, `syncLatSliders` in `js/main.js`).
- **Einrasten** des Ausgangspols immer (Achse 4°, Spiegelebene 3°), kein Schalter.
- **Seitenleiste und Tafel** (Thomas, 12.11.2026, #140, crystallography-common#130, Leitfaden Abschn. 5.1): Zone und
  Winkel sind Werkzeuge auf der Zeichnung und stehen deshalb im Kopf der Tafel, als Symbol mit Name im `aria-label`; mit
  Text bräche der Kopf schon bei 1280 px Fensterbreite um. Damit er auch bei 1024 px (iPad Pro hochkant, Tafeln 320 px)
  einzeilig bleibt, bricht der Untertitel unter den Titel um (Wahl Thomas statt eines zweizeiligen Kopfs). Anleitungstexte
  (Zählweise von ρ und φ, Ziehen des Ausgangspols, Hinweis zur Formauswahl, Streckung, Gestalt) stehen im ⓘ, in Tooltip
  oder Legende; Texte, die auch mit der Maus zu sehen sind (Legenden, Kenndaten, Hinweise), sagen „wählen“ statt
  „antippen“ (#147). Tooltips straffen statt Angaben zur Funktion streichen; längere nur als Ausnahme, die
  `tests/common.test.mjs` nennt (`laenger`; Thomas, 15.11.2026, PR #156); in der Seitenleiste bleiben Hinweise zum Zustand (kubisches Gitter ohne freie Parameter, ungültige Winkel,
  gesperrte Regler).
  **Zoom der 3D-Konstruktion** (#144, Leitfaden Abschn. 5.1): − und + im Kopf der Tafel als Symbol wie in plane-groups, an
  den Grenzen von Rad und zwei Fingern gesperrt, auf dem Telefon nicht (zwei Finger). Werkzeuge, Zoom und Export bilden
  eine Gruppe (`.kopfknoepfe`), die als Ganzes rechtsbündig umbricht; der Titel bricht nicht (`white-space: nowrap`). In
  „Kristallformen“ ist der Kopf der 3D-Tafel damit von 1000 bis 1084 px zweizeilig (bei 1024 px 75 statt 50 px; ohne Gruppe
  brach „Export“ allein links um), sonst überall einzeilig. Thomas nahm das an (15.11.2026, PR #155) statt
  − und + in die Leiste „Blick“ zu legen; „bei 1024 px einzeilig“ oben gilt deshalb nicht für die
  3D-Tafel in „Kristallformen“ zwischen 1000 und 1084 px. Wird der fokussierte Knopf an der Grenze gesperrt, geht der Fokus auf den anderen.
- **Bildexport** (24.10.; Menü seit crystallography-common#130, Thomas, 12.11.2026): Stereogramm als Kopie (PNG), SVG,
  PNG (2048 px); 3D als Kopie und PNG. Je Tafel ein Knopf „Export ▾“ mit Menü (`exportMenue`, Leitfaden Abschn. 4), statt
  der früheren Regel „kein Formatmenü“: Der Kopf der Tafel soll einzeilig bleiben. In der Vorschau (`STEREO_PREVIEW`) nur
  „Kopieren“. Auf dem Telefon kein Export.
- **Beispielkristalle** sind nur Voreinstellungen; keine frei hinzufügbaren Formen. Eigene Indizes und
  freie Kombinationsformen bewusst zurückgestellt.
- **Startgruppe** mm2. **Erste Schritte je Modus** (4.11.2026, Issue #77): „Kristallformen“ nach Borchardt-Ott
  Abschn. 5.4 (Galenit); „Punktgruppen“ an 4*mm* (allgemeine und spezielle Lage, Händigkeit, Blick entlang [001]).
  Wer die App zum ersten Mal öffnet, sieht also zuerst die Schritte zu „Punktgruppen“. Die Handlungen bleiben
  Aktionen der App, auch für die Hilfeseite (Thomas, 8.11.2026, crystallography-common#24): Sie wählen Flächen und Ansichten,
  die nicht in der Adresse stehen, und zeigen auf dem Telefon die passende Tafel; die Bilder bekommen ihren Zustand
  über `bild`. Über Link-Adressen gäbe es auf der Hilfeseite „In der App zeigen“, dafür ginge das verloren.
- **Experimente, eigener Abschnitt** (7.11.2026, Thomas, crystallography-common#87): Lernexperimente
  (vermuten, ausprobieren, erklären) stehen im Abschnitt „Experimente“; die „Erste Schritte“ bleiben die
  vier Bedienschritte je Modus, mit derselben Mechanik aus `lib/common/js/ablauf.js`. Texte in
  `js/hilfetexte.js`; `tests/ablauf.test.mjs` prüft die Pol- und Flächenzahlen, die Lage der Pole (oben,
  unten, Grundkreis), Formen und Formnamen gegen `pointgroups.js` und `forms.js`. Neue Aussagen dort mitprüfen.
  Ausbau (8.11.2026, Thomas, #115): alle Ideen, die ohne neue Bedienelemente gehen (Ideen aus dem Kursmaterial);
  je Modus in der Reihenfolge der Kapitel. Was neue Bedienelemente bräuchte, steht in #115. **Kapitel und Ausbau**
  (Thomas, 13. und 15.11.2026, crystallography-common#74 Punkt 4a): Jedes Experiment hat ein `kapitel` (das, in dem es vor
  allem übt; „Allgemeine und spezielle Lage“ Kap. 10, „Liegt der Pol von (001) auf der c-Achse?“ Kap. 7, weil dort
  Zonenachse und Flächenpol unterschieden werden); erzeugte Experimente ordnet `hilfe-daten.js` nach dem letzten festen
  ihres Kapitels ein. Wann die Liste gegliedert wird, sagt Leitfaden Abschn. 5.3; seit common v0.21.0
  bleibt „Kristallformen“ (10 in 6 Kapiteln) flach.
  Titel verraten die Antwort nicht (Review PR #149: „Tetragonal trotz c = a“ wurde „Kubisch, wenn c = a?“). Drei neue nach der stärksten Fehlvorstellung aus dem Kursmaterial: Ordnung von 432 (Operationen, nicht
  Achsen zählen), (001) und c-Achse im triklinen Kristall ([uvw] ⊥ (hkl) nicht allgemein), *c*/*a* = 1 bleibt tetragonal
  (System aus der Symmetrie, nicht aus der Metrik; sichtbar an der Flächensymmetrie). Der Test verlangt 8 bis 12 je
  Modus, erzeugte mitgezählt.
- **Erzeugte Experimente** (7.11.2026, Thomas, #114, crystallography-common#92): Code in `js/experimente.js`
  (keine Datendatei, weil die Aufgaben aus Rechnungen entstehen). Die Frage nennt das Element so, wie es die App
  zeigt: Ein Pol auf einer 4̄-, 3̄- oder 6̄-Achse liegt „auf einer 4̄-Achse“, auch wenn ihn nur der Drehanteil
  festhält (die Erklärung sagt das). Polzahl: alle Lagen aller Gruppen ab 4 Operationen, gleicher Wortlaut nur
  einmal (z. B. die drei 2-zähligen Achsen von 222). Flächenzahl: ohne die Formen, die die App unter der Gruppe
  ihrer Eigensymmetrie zeigt (z. B. {111} in 432 als Oktaeder von m3̄m), sonst nennte die App eine andere Gruppe als
  die Frage. Die Lagesymmetrie steht in den
  Wyckoff-Tabellen orientiert („..m“, „4m.m“) und so auch in den Erklärungen; `lage()` liest daraus Achse, Zahl der
  Spiegelebenen und Ordnung. Fallstrick: Der Azimut der App zählt von b zur a-Achse (`generalPole`), also
  `atan2(x, y)`.

- **Kontraste der Abbildungen** (9.11.2026, #119, Leitfaden Abschn. 5.4): Das gedämpfte Symmetriegerüst unter den
  Flächenpolen (`geruest=1`) trägt Information (welcher Pol auf welchem Element liegt, Abb. 4.8), gilt also als nötige
  Grafik mit 3 : 1; Deckkraft `GERUEST_GEDAEMPFT` in `js/stereogram.js` (0,75 statt 0,55). Damit gingen Pole auf
  einem Achsensymbol unter, besonders rote auf Gold und Grün (Thomas, 9.11.2026); deshalb haben die Pole über dem
  Gerüst einen schmalen Hof in der Papierfarbe (Thomas wählte ihn unter vier Varianten: 0,55, 0,75 ohne Hof, mit
  breitem und mit schmalem Hof; der breite deckte kleine Symbole zu sehr ab). Der Hof steht in `buildSVG` direkt über
  dem Gerüst und unter Zonenkreisen und Winkelbogen, nur wenn ein Gerüst gezeichnet ist (Test in
  `tests/scene.test.mjs`); das Kreuz einer Kristallachse (`achsen=1`) unter einem Pol verdeckt er bis auf die Spitzen,
  die Beschriftung bleibt. Erzeugte Zonenfarben ab
  der neunten Zone werden so dunkel bzw. hell gewählt, dass ihre Beschriftung auf Papier und `--surface` (Kenndaten)
  4,5 : 1 hat (`zoneColor` in `js/scene.js`). Deckkraft und Zonenfarben prüft `tests/farben.test.mjs`. Die Tönung der Fläche in Abb. 1.1
  ist 14 %, weil Beschriftungen auf ihr liegen (bei 20 % 4,47 : 1). Als stützend unter 3 : 1 belassen: Tönungen mit
  eigenem Umriss (Abb. 1.1, 8.5, 11.5), Hilfslinien (Abb. 1.4, 2.1, 2.4) und die weisse Füllung des Inversionssymbols.

### Kristallformen
- **Aufstellung B im Formenmodus** (v1.12.0): 312, 31m, 3̄1m, 4̄m2, 6̄2m. Erzeugte Quizfragen bleiben
  auf Aufstellung A.
- **Formauswahl ohne „Flächensymmetrie zeigen“**: je Punktgruppe die allgemeine Form und die Formen mit der
  Punktgruppe als Eigensymmetrie; dazu die Formen, deren Eigensymmetrie zu einem anderen Kristallsystem gehört,
  unter ihrer Gruppe im Katalog (8.11.2026, Thomas, #118). Das betrifft nur das trigonale und das hexagonale
  Prisma im trigonalen System (Eigensymmetrie 6̄2m bzw. 6/mmm); sie erschienen vorher nirgends, und ein Link auf
  sie zeigte die Vorgabe. Pedion und Pinakoid (Eigensymmetrie ∞m, ∞/mm) bleiben bewusst nur mit „Flächensymmetrie
  zeigen“; ein Link ohne `muster=1` zeigt die Vorgabe des Systems (`formListed` in `js/scene.js`).
- **Monoklin** mit eindeutiger Achse b (Aufstellung „monoklin c“ im Formenmodus: Issue #58).
- **Hexagonal** standardmässig (hkl), (hkil) zuschaltbar; [uvtw] nicht.
- **Quarz** nach Kleber S. 70–71 (Abb. 1.70): {101} ist das grosse Rhomboeder. Links/Rechts ist nicht
  einheitlich benannt; das Skript sagt das.

### Skript
- **Kapitelfolge** (28.10.): 1 Indizes, 2 Projektion, 3 Symmetrieoperationen/Punktgruppen,
  4 Symmetriegerüste (mit Symmetriesätzen), 5 Blickrichtungen, 6 Formen, 7 Zonen, 8 Tracht/Habitus,
  9 trigonal/hexagonal; Vertiefungen 10 Lagen, 11 Verzerrungen. Projektion vor Symmetrie, weil Kap. 3
  die Operationen am Stereogramm zeigt.
- **Bezeichnungen:** unmarkierter Text = „Grundstoff“; Kasten in Kap. 10 und 11 = „Voraussetzungen“;
  spätere Themen = „Strukturkristallographie“ mit Lehrbuchverweis.
- Keine Aussage zur Klausur; keine Aufträge „Selbst ausprobieren“.
- **Wachstumsregel** als Tendenz; Ausnahmen allgemein mit „den konkreten Bedingungen, unter denen ein
  Kristall wächst“ begründen (Formulierung Thomas).
- **Pentagondodekaeder:** Kantenlänge hängt von h : k ab; regelmässig nur beim Goldenen Schnitt, also
  kristallographisch ausgeschlossen. Hoffmann S. 271 („eine Seite kürzer“) gilt nur für h : k < 1,618.

### Quiz
- **Räumliche Bilder** als feste SVG-Zeichnungen, nicht drehbar (Moodle, offline, Tests; Lagefragen
  nicht durch Drehen lösbar). Blickrichtung [3, −1, 1,5]: a zum Betrachter, b nach rechts, 25° von oben
  (die 3D-Standardansicht liegt nur 15° neben [111]).
- Kubische Symmetriegerüste ausser 23 nur als Stereogramm (als Zeichnung zu dicht); 23 fällt mangels
  Ablenker weg.
- **Zähligkeit um die Projektionsrichtung** muss in räumlichen Zeichnungen erkennbar sein (z. B.
  Rhombendodekaeder mit `&blick=45,30`). Würfel mit [111] bzw. [110] senkrecht nie zusammen in einer
  Frage (`aehnlich`).
- **Link und Frage passen zusammen:** „In der App öffnen“ zeigt genau, wonach gefragt wird, und
  widerspricht der Antwort nicht.
- **Erklärungen** lassen sich aus dem verlinkten Skriptabschnitt herleiten; was fehlt, kommt ins Skript.
- **Offene Formen** in Bildfragen wie in der App, mit grau ergänzter Form.
- **Prüfung und Rückmeldungen** in der gemeinsamen Fragenliste (`CLAUDE.md` von common, Abschnitt
  „Quiz“); diese App liefert ihre Fragen über `tools/quiz-quelle.mjs`.
- **Vorschau der App** (nicht öffentlich, angelegt 4.11.2026): Artifact
  https://claude.ai/artifact/3zax7EQn7ngSiQtqABDevW; Ablauf in der `CLAUDE.md` von common, Abschnitt
  „Vorschau einer App“.
- **Daten getrennt vom Code** (6.11.2026, #75, Leitfaden Abschn. 9): Datendateien sind `punktgruppen.js`
  (Kenndaten der Punktgruppen, Systeme), `formen.js` (deutsche Namen der 47 Formen, Prismen, Schreibweise der Eigensymmetrie,
  je Punktgruppe Kennungen, Vertreter und Namensvariante der Formen; Flächenzahlen, Eigensymmetrie und Lagen kommen aus
  symcrys),
  `aufstellungen.js`, `examples.js`, `quiz-bank.js`, `hilfetexte.js`, `hilfe-anleitung.js` (Texte der Hilfeseite: Zweck,
  Bedienkonzepte, Bereiche, weitere Anleitungen, Fragen; crystallography-common#114). Die Punktgruppen selbst kommen aus symcrys
  (`lib/kern/`, „Familie“); der Aufbau des Katalogs mit Kennung und Stelle (`forms.js`) ist
  Code; Kennungen und Reihenfolge des Katalogs sind Schnittstelle (Links `f=…`). Je Fall entschieden, bleibt
  im Code: `LATTICE_DEFAULTS`, `FREE_PARAMS`, `STRETCH_DIRS`, `GITTER_BEREICH` in `polyhedra.js`
  (Rechengrundlagen und Voreinstellungen der App, an die Gitterparameter gebunden; `GITTER_BEREICH` folgt aus
  den Streckungen), `SKRIPT_ANCHORS` in `skriptlinks.js`
  (Zuordnung zur Seite, von `tests/skript.test.mjs` geprüft), die Vektoren in `pointgroups.js` und `kern.js`,
  `DEFAULT_ENTRY` in `scene.js` (Startform je System, Voreinstellung der App), die Tabellen
  in `quiz-gen.js` (Wortlisten und Auswahl des Generators, kein Fachinhalt), `BLICK_BEZEICHNUNG` in
  `punktgruppen.js` (Bezeichnung der Blickrichtungen je System; die Richtungen selbst kommen aus symcrys, #111). `PRISMEN` und
  die Schreibweise der Eigensymmetrie (`EIG_SCHREIBWEISE`, vorher zweimal als `EIG_ALIAS` und `EIG_SAME`)
  stehen in `formen.js`. Weitere Texte
  in `main.js` (Kenndaten, Hinweise) gehören zu #104. `hilfe-daten.js` ist Code, keine Datendatei (Wahl beim Umsetzen,
  8.11.2026): Sie stellt Modi, Erste Schritte und Experimente für die Hilfeseite zusammen; App und Hilfeseite nehmen
  die Liste `EXPERIMENTE` von dort.

### Familie
- **symcrys in Rust** (Thomas, 24.12.2026, crystallography-common#171): `lib/kern/` ist seit v0.18.1 das Paket von
  manganite/symcrys (Rust mit WebAssembly), ohne Build-Schritt kopiert; Vite später (crystallography-common#174).
  Versionsangaben bis 0.8.0 und Verweise auf symcrys-ts in den folgenden Punkten nennen die frühere
  TypeScript-Bibliothek, aus der die Entscheidungen stammen. Gegenüber ihr: Die Vertreter der Wyckoff-Lagen wählt
  `js/kern.js` selbst (`PARAMETER`), und die Mindestgrösse einer Zelle rechnet die App aus der Metrik
  (manganite/symcrys#409). Probleme und Ideen zu symcrys werden dort als Issue erfasst.
- **Rechenkern symcrys, Rahmen der App** (Thomas, 18.11.2026, crystallography-common#99): Operationen, Eigenschaften
  und Symmetrieelemente der Punktgruppen kommen aus symcrys (`lib/kern/`), aufgerufen nur über `js/kern.js`;
  `buildPointGroup` in `js/pointgroups.js` stellt sie für die App zusammen. Die App behält ihren kartesischen Rahmen
  (hexagonal b ∥ y, symcrys a ∥ x), damit Link-Adressen (`az` von b gezählt) und Bilder gleich bleiben; die Drehung
  steht an einer Stelle (`js/kern.js`) und folgt aus den beiden Gitterbasen (`latticeBasis` der Aufstellung in symcrys und
  `HEX_A`, `HEX_B`). Die Reihenfolge der Operationen ist die von ITA (Konvention ITC von symcrys; Wahl Thomas): Pole sind
  danach nummeriert, Listen wie die Flächen einer Zone folgen ihr, und in spezieller Lage nennt der Winkelkasten
  unter den gleichwertigen Operationen die zur ersten passende. Achsen und Spiegelnormalen behalten das
  kanonische Vorzeichen der App (`canonicalDir`). Die Blickrichtungen (Positionen des HM-Symbols) kommen aus
  `symbolPositions` von symcrys (`kernBlickrichtungen` in `js/kern.js`, #111, Thomas, 21.11.2026: Vertreter und Vorzeichen
  von symcrys, z. B. kubisch [11̄1̄] statt [11̄1], trigonal/hexagonal ⟨210⟩ als [1̄10] statt [210]); die App behält die Bezeichnungen
  (`BLICK_BEZEICHNUNG`, ⟨210⟩ statt ITA ⟨1̄10⟩), den Rahmen und die Regel der Ansicht (`viewDirections`, `blickklassen`).
  `blick=1–3` und die Links von plane-groups bleiben gleich (Test in `tests/views.test.mjs`). Die frühere Tabelle der App liegt in
  `tests/blickrichtungen-referenz.mjs`. `tests/kern.test.mjs` prüft symcrys gegen die früheren Erzeugenden der App als
  unabhängige Referenz, ausgewertet mit der früheren Analyse der App (`analyseReferenz`); `tests/formen-2006.mjs` hält die
  frühere Übertragung der Formen (ITA 2006) als Referenz für den Katalog.
- **Formen, Bahnen und verzerrte Kristalle aus symcrys** (symcrys 0.7.0, symcrys-ts#24 Punkte 2 und 3; Entscheidungen
  Thomas, 21.11.2026, in der `CLAUDE.md` von symcrys): Die Kristallographie des Formenkatalogs (Wyckoff-Lage,
  Flächensymmetrie, Formtyp, Indexmuster, Flächenzahl, Eigensymmetrie; ITA 2016 Tab. 3.2.3.2 und 3.2.1.3) kommt aus
  `crystalForms` und `CrystalFormType` (`kernGrundformen`, `KERN_FORMTYPEN` in `js/kern.js`); `js/forms.js` legt sie mit
  den Zeilen aus `js/formen.js` zusammen und bricht ab, wenn symcrys eine andere Kennung `f=` oder Reihenfolge gäbe.
  Operationen in der Gitterbasis (`operations` der Aufstellung, rahmenunabhängig), Bahnen von Flächen (`orbit`; unter der
  Restsymmetrie eines verzerrten Kristalls die Flächen, zu denen eine ihrer Operationen führt, `hklOrbit`), zusammenfallende
  Pole (`CartesianGroup.orbit`, `distinctPoles` in `js/sitesym.js`), die Bestimmung der Gruppe beliebiger Operationen (`pointGroup`;
  `identifyGroup` nennt die erste Punktgruppe der App mit dem Schlüssel, also Aufstellung A) und die Elemente beliebiger
  Operationen (`describeOperations`) ebenso. In der App bleibt die Darstellung: in `analyzeGroup` das Achsensymbol
  der Zeichnung je Richtung und das kanonische Vorzeichen (`canonicalDir`), `det` und „Bild und Spiegelbild fallen
  zusammen“ (`mixed`) in `distinctPoles`, die kleinste ganzzahlige Richtung der Hauptachse (`ganzeRichtung`). Noch in der
  App gerechnet: die Benennung einer beliebigen Flächenmenge, auch einer Grenzform, über ihren Stabilisator in der
  Holoedrie, Flächenzahl, Eigensymmetrie und offen/geschlossen (`auxFormName`; symcrys gibt die Formen je Punktgruppe,
  nicht den Typ einer gegebenen Flächenmenge; symcrys-ts#64) und die Polyeder, Zonenauswahl und Tracht (bleiben in der App
  bis zur 3D-App, crystallography-common#9).
  Der Aufbau einer Gruppe in symcrys kostet bei m3̄m rund 2 ms (manganite/symcrys#412); `js/kern.js` merkt sie sich
  deshalb nach den Zahlen der Operationen, weil `analyzeGroup` bei jedem `buildCrystal` läuft.
- **Zelle, Metrik und Indizes aus symcrys** (symcrys 0.8.0, symcrys-ts#24 Punkt 4; Thomas, 21.11.2026): Gitter aus den
  Parametern und zurück (`CellParameters`, `LatticeBasis`), Gültigkeit dreier Winkel (`CellAngles.isCell`; die
  Mindestgrösse `GITTER_MIN` = 0,1 rechnet `kernZelleGueltig` aus der Metrik), reziproke Basis, Winkel zwischen Flächen,
  die Restsymmetrie unter der verzerrten Metrik (`operationsInBravaisGroup`; die Toleranz 10⁻⁶ begrenzt die Einträge von
  RᵀR − 1, ist also relativ; vorher galt sie absolut für die Einträge von G. Bilden die erhaltenen Operationen eines fast
  symmetrischen Gitters keine Gruppe, wird die Toleranz vervierfacht, bis sie eine bilden, weil symcrys sonst abbricht),
  teilerfremde und vier Indizes, Zonenachse und die Umrechnung der Indizes bei einem Achsenwechsel (`CoordinateChange` in
  `hexSettingOf`), alles über `js/kern.js`. symcrys legt eine Zelle nach dem Standard (a ∥ x, b in der xy-Ebene); die App
  behält ihren Rahmen (c ∥ z, b in der yz-Ebene) und dreht in `kernInRahmenDerApp` (Regel Thomas: weicht eine App vom
  ITC-Standard ab, rechnet die App um, nicht symcrys). `kernGitterparameter` rundet auf 12 Stellen, damit Rundungsrauschen
  der Drehung einen Wert an der Grenze eines Reglers (c/a = 6) nicht über die Grenze schiebt. In der App bleiben das
  Runden auf ganze Zahlen vor dem Kürzen (`reduceInt`), die Wahl der rhomboedrischen Achsen in `hexSettingOf`, das Suchen
  des nächsten gültigen Winkels am Regler (`naechsterGueltiger`), die Streckung und die Winkel zwischen kartesischen Polen.
  Die frühere Rechnung liegt in `tests/geometrie-referenz.mjs` und prüft in `tests/kern.test.mjs` die neue. symcrys bricht
  bei Eingaben ab, die früher still ein Ergebnis gaben (Nullvektor oder Bruch in `dirToFour`, `zoneOf`; flaches Gitter in
  `latticeFromParams`); die App übergibt solche nicht, weil Link und Speicher vorher geprüft werden.
- **Gittersymmetrie aus symcrys** (symcrys 0.6.0): die Gittersymmetrie eines Systems (Kandidaten der Restsymmetrie einer Form, `auxFormName`) kommt seit symcrys 0.6.0 aus `LatticeSystem.holohedry` zur Kristallfamilie über `kernGittersymmetrie` in `js/kern.js`, trigonal also `6/mmm`; nur die Kennung `2/mb` für das monokline Gitter setzt die App selbst.
- **Piezoelektrisch aus dem Tensormodul von symcrys** (ab symcrys 0.4.0, crystallography-common#74 Punkt 7; seit 0.6.0
  als benannte Eigenschaft): `allowsProperty('Piezoelectric')`, für die Punktgruppen des Katalogs an der Klasse
  (`kernElemente`), für beliebige Operationen eines verzerrten Kristalls an der Gruppe (`kernPiezoelektrisch`);
  rahmenunabhängig, deshalb ohne Drehung. Die Kenndaten nehmen `piezo` aus `buildPointGroup`. Die frühere
  Charakterformel der App prüft `tests/kern.test.mjs` als unabhängige Referenz, auch im gedrehten Rahmen.
- **Lagesymmetrie und Wyckoff-Lagen aus symcrys** (Thomas, 18. und 19.11.2026, symcrys-ts#24 Punkt 1): Lagesymmetrie,
  Multiplizität, Wyckoff-Buchstabe und orientiertes Symbol kommen aus symcrys (`siteSymmetry`, `wyckoffPositions`,
  `wyckoffPosition`, über `js/kern.js`), auch für die Aufstellungen B und monoklin Achse c; die frühere zweite
  Angabe `ALT_SETTINGS` ist entfallen. In `js/sitesym.js` bleibt, was die App daraus macht: die Toleranz 5·10⁻⁵ für
  „liegt auf dem Element“ (Abstand des Einheitsvektors vom Element; die Link-Adresse rundet auf 4 Stellen, symcrys rechnet
  sonst mit 10⁻⁵; je Spiegelebene und 2-zählige Achse wie früher |Rv − v| < 10⁻⁴), die Wyckoff-Lage des so
  festgelegten Pols mit 10⁻⁹ (symcrys misst die Toleranz dort anders; sonst widersprächen sich Lage und Lagesymmetrie),
  das Einrasten
  beim Ziehen (`snapPole`, Bedienung), Pole aus Miller-Indizes im Rahmen der App (`poleOfHKL`, weil `latticeBasis`
  von symcrys im Rahmen von symcrys steht) und aus den zusammenfallenden Polen von symcrys `det` und `mixed`
  (`distinctPoles`, seit symcrys 0.7.0). Als Vertreter einer Lage nimmt `js/kern.js` den Punkt mit den freien Parametern
  `PARAMETER` = (0,3; 0,17; 0,71); den Startpol der erzeugten Experimente „Polzahl“ nimmt die App aus ihrem Formkatalog (erste Form der Lage, Darstellung).
  Für die Aufstellungen B ist das der Pol ihres eigenen Katalogeintrags statt des gedrehten Pols von Aufstellung A;
  der Startpol liegt damit an einem anderen, gleichwertigen Ort derselben Lage (Thomas, 19.11.2026, unter
  „neue Startpole annehmen“ und „alte behalten“). `siteOf` bekommt heute nur die Operationen einer Gruppe des
  Katalogs (`buildPointGroup`); `kernLagesymmetrie` nähme auch die beliebigen Operationen eines verzerrten Kristalls.
- **`blick=1–3` als allgemeiner Link-Parameter** (31.10.): plane-groups verlinkt damit die 10 polaren
  Punktgruppen, die den 10 ebenen entsprechen (z. B. Pedion mit Flächenmuster von oben ohne Umkugel).
  Diese Link-Form nutzt eine andere App; ändern nur nach Leitfaden Abschn. 8 (PR in plane-groups, Releases abstimmen).

## Konventionen

- **Speicher im Browser** (Namen nur nach Leitfaden Abschn. 7 und 8 ändern): `stereo-state` (Zustandsversion 5; ein
  Stand mit anderer Version wird verworfen), `stereo-intro` (Wert: gesehene Modi, z. B. `pg,poly`), `stereo-sections`, `stereo-explain`; Quiz `stereo-quiz-v1`, `-entwurf`, `-lauf`; Stand der Experimente `stereo-experimente` (bleibt beim Zurücksetzen wie das Quiz). Jeder Eintrag heisst `stereo-…` (Leitfaden Abschn. 5.2, „Alle Einstellungen zurücksetzen“).
- **Cache des Service Workers:** `stereogramm-<Version>`.
- **Kennungen der Formen** (`f=`) ohne Ausnahmen: `<Punktgruppe>:<Wyckoff-Buchstabe><Formtyp>` (Thomas, 11.11.2026,
  crystallography-common#126): Die Sonderkennungen aus v1.0.0 für {112} und {221} in 4̄3m sind entfallen, obwohl die
  beiden Kennungen damit die Bedeutung tauschen; ein so seltener Fall soll keinen Sondercode tragen.
- **Weitere Link-Schlüssel:** `str=<Richtung>,<Faktor>` (immer im Modus „Streckung“, auch bei s = 1,
  ohne Beispiel; fehlt `str`, liest der Parser `br=1` als „Alle Parameter frei“, `js/scene.js`);
  `zonen=u,v,w;…` (nur mit `w=zone`); `pole=0`, `ns=0`, `bsp=`, `ab=`, `hkil=1`, `achsen=1`, `blick=`.
  Im Skript zusätzlich `data-view` (oblique/top/side), `data-dirs`, `data-labels="aus"`.
- **Skript-Anker:** Quiz, Infobox `js/skriptlinks.js` und andere Apps verweisen darauf; ändern nur zusammen mit
  diesen (Leitfaden Abschn. 8).
- **Quizfragen** in `js/quiz-bank.js`, Kennung `kapitel-stufe-nr` (z. B. `zon-1-03`); Felder `stufe`,
  `kapitel`, `lernziel` (wörtlich im Skript, Test), `typ`, `frage`, `bild`, `antworten`, `richtig`,
  `erklaerung`, `skript`, `app`, `quelle`, `status`. Generatoren in `js/quiz-gen.js`.
- **Ansicht entlang einer Blickrichtung** (24.10., von Thomas bestätigt 3.11.): zuerst die Richtung
  ∥ Projektionsrichtung, sonst eine ⊥ dazu, sonst die erste; Betrachter immer oben (`viewDirections` in
  `js/scene.js`). Steckt in `blick=1–3` und ist damit Teil der Schnittstelle.

## Fallstricke

- **Deploy:** `deploy.yml` kopiert ausdrücklich `index.html skript.html quiz.html hilfe.html manifest.webmanifest
  sw.js LICENSE js lib icons hilfe`. Neue Ordner oder Seiten dort und in der Offline-Liste von `sw.js`
  ergänzen (ein Test vergleicht beide; v1.3.0 hatte das Skript zuerst nicht veröffentlicht).
- **WebGL-Kontexte:** Browser erlauben nur wenige. Das Skript hält 3D nur nahe dem sichtbaren Bereich
  offen (`View3D.destroy`, Kamera gemerkt).
- **Safari:** Zwischenablage nur mit `ClipboardItem` und Promise. Natives `title` erscheint auf dem iPad
  nicht (Tooltips deshalb über `help.js`, Erklärungen im ⓘ).
- **Link zur Laufzeit anwenden** (Experimente): Die Bedienelemente halten Verweise auf `state.pg`,
  `state.poly` und `state.view`. `anwenden` in `js/main.js` liest den Link deshalb in eine Kopie und
  überträgt die Felder mit `Object.assign`, statt die Objekte zu ersetzen; dazu `state.blick`. Danach
  Schalter, Regler, Auswahl (auch das Kristallsystem, das `refreshPolyControls` nicht setzt) neu abgleichen.
- **Vergleich berechneter Stile:** verschobene `<link>` im Kopf ausfiltern (weiteres in der
  `CLAUDE.md` von common).

## Literatur mit Fundstellen

Alle in Thomas' Zotero; Quellen je Kapitel auch in `skript.html`.

- **ITA Vol. A (2016, 6. Aufl.; Zotero 7NZ258UB, Kap. 2.1 und 3.2 als PDF):** 3.2.1.2.2, S. 722–723 (Wyckoff-Lage über
  konjugierte Lagesymmetrien; Kristallform, Grund- und Grenzformen); Tab. 3.2.1.3, S. 724–726 (die 47 Formen,
  Eigensymmetrie); Tab. 3.2.3.2, S. 745–769 (Wyckoff-Lagen und Formen der Punktgruppen; Grundlage von symcrys, dort
  übertragen).
- **ITA Vol. A (2006):** 1.4.5 (Symbole); 2.1 (Blickrichtungen); Tab. 2.2.4.1 und 2.2.12 (Reihenfolge im
  orientierten Symbol); 10.1, Tab. 10.1.2.2 (Formen, Wyckoff-Lagen, Lagesymmetrie, Multiplizität,
  Eigensymmetrie, Grenzformen; Lage 6a „2mm..“ in m3̄), Tab. 10.1.2.3 (Eigen-, Flächensymmetrie);
  10.2.1.1, S. 804 (enantiomorph/chiral).
- **Borchardt-Ott & Sowa (2018):** 3.4.2–3.4.3, S. 14–17 (Miller-Indizes); 3.5, S. 18–21 (Zonen);
  Aufg. 3.6; 5.2, S. 35–36 (Zone, Tracht, Habitus); 5.3, S. 36–39; 5.4, S. 40–43 (Projektion);
  5.5–5.7 mit Tab. 5.1 (φ, ρ); 5.7, S. 50 ff. (Indizierung), S. 54–55 (Einheitsfläche); Aufg. 5.9;
  S. 67–69 (Symmetrieoperation und -element); 6.4, S. 75–78 (Kopplung, Drehinversion,
  Drehspiegelung); 7.1, Abb. 7.12, S. 98 (rhomboedrisch); 7.2, S. 102 (Symmetriesätze); 7.2.3–7.2.6,
  S. 104–109 (Blickrichtungen, Tab. 7.3); Aufg. 7.5; Kap. 8 (Kristallsysteme); 9.1, S. 128–129;
  9.2, S. 142–150 (Formen, Flächensymmetrie, orientiertes Symbol S. 143–144, Lagen in 4/mmm S. 144);
  Tab. 9.4 (Beispiele: Nr. 18 Quarz S. 138, Nr. 19 Turmalin, Nr. 29 Pyrit S. 141); Tab. 9.5–9.8
  (Formnamen); 9.2.2, S. 151; S. 164 (polare Achse); 9.5–9.6, S. 169–171 (Enantiomorphie, optische
  Aktivität, Piezo-, Pyroelektrizität); S. 168 (Pyrit); 9.7, S. 175–176 (Pentagondodekaeder);
  Aufg. 9.8; 10.1, S. 203 (Schraubenachsen); 10.4, S. 214–218 (Punktlagen); 11.2 (Gruppe);
  Abb. 15.2 (Formnamen); Lösungen Kap. 16, S. 373 ff.
- **Hoffmann (2016):** 2.2, S. 42–52 (Miller-Indizes), S. 50–51 (Einheitsfläche); 2.8, S. 85–90
  (rhomboedrische Achsen); Abb. 2.22/2.23 (Dipyramiden); 3.1; 3.2.2, S. 101 und 3.3.2, S. 114
  (Symmetriesätze); 3.2.4; 3.3.3; Abb. 3.20–3.28 (Beispielkristalle); S. 36–37 und 271 (Pyrit);
  S. 125–127 (Magnesium); 6.1.5, S. 203–205 (Punktlagen); 6.4 (Gruppe).
- **Schwarzenbach, *Kristallographie*:** 1.3.2, S. 11–12 (rationale Indizes); 2.2.2 (Gruppe); 2.2.3
  (Operationen erster und zweiter Art); 2.5.3, S. 49 (chiral); 2.5.7 (Laue-Klassen); 2.5.8, S. 61–63
  (Kristallsysteme, trigonal/rhomboedrisch); 2.5.9 (Aufstellungen); 2.9, S. 91 (Calcit).
- **Kleber, Bohm, Klimm, Mühlberg, Winkler, 20. Aufl., De Gruyter 2020** (Zotero A4LNCUIS): Kap. 1
  (indizierte Kristalle aller 32 Punktgruppen); 1.1.2, S. 12; 1.6.5, S. 68 (hR, hP); S. 60 und 412
  (chiral); S. 70–71, Abb. 1.70 (Quarz); S. 79–80, Abb. 1.89m, 1.90 (Pentagondodekaeder, Pyrit);
  1.9.4, S. 102–106 (Besetzungsdichte, Quarz P3₁2); 4.3, S. 280–281, Abb. 4.12 (Kaliumalaun).
- **Weitere:** Fu & Itoh, IntechOpen 2015, Fig. 2 (BaTiO₃); Heaney u. a. 1994 (Links-/Rechtsquarz);
  webmineral (Gips, Turmalin).

## Konzepte

In `docs/`, je mit Statuskopf: `spezifikation.md` (Funktionsbeschreibung bis v1.7.0, ausführlichste Beschreibung der Bedienung), `konzept-skript.md` (v1.3.0, weitgehend überholt), `konzept-quiz.md`,
`konzept-kapitel-lagen.md` (heute Kap. 10), `konzept-vertiefung.md` (Einstufung Grundstoff/Vertiefung,
alte Kapitelnummern mit Zuordnung), `konzept-skript-ergaenzungen.md` (Neuordnung v1.9.0). Das Konzept
der Familie liegt in crystallography-common `docs/konzept-familie.md`.
