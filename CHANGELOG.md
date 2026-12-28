# Changelog

Alle nennenswerten Änderungen an der App werden hier festgehalten.

Das Format folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionsnummern folgen [Semantic Versioning](https://semver.org/lang/de/).

## [Unreleased]

## [1.22.5] - 2026-12-28

Zwei Korrekturen: Beim Umschalten der Tafel auf dem Telefon geht der Fokus der Tastatur nicht mehr verloren, und „Quiz starten“ wirkt erst, wenn das Quiz geladen ist. Link-Adressen und Speicher bleiben gleich.

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.28.0.

### Behoben

- **Telefon, Bedienung mit der Tastatur:** Wechselt man mit dem Umschalter die Tafel, geht der Fokus auf den Umschalter der neuen Tafel, statt verloren (crystallography-common#185).
- **Quiz:** „Quiz starten“ ist gesperrt, bis das Quiz geladen ist. Ein sehr früher Klick lud bisher nur die Seite neu (crystallography-common#187).

## [1.22.4] - 2026-12-27

Eine gehaltene Eingabetaste wirkt nur noch dort, wo sie gedrückt wurde, und beim Bedienen mit der Tastatur geht der Fokus in „Erste Schritte“ und im Quiz nicht mehr verloren. Link-Adressen und Speicher bleiben gleich.

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.27.1.

### Behoben

- **Gehaltene Eingabetaste:** Sie wirkt nur noch auf den Knopf, auf dem sie gedrückt wurde. Bisher sprang der Zoom der 3D-Ansicht zwischen den beiden Grenzen hin und her, weil der Fokus an der Grenze auf den anderen Knopf geht (#191); im Quiz wurde beim Beantworten die Rückmeldung übersprungen (crystallography-common#179).
- **Tastatur und Screenreader:** Der Fokus geht in diesen Fällen nicht mehr verloren: In „Erste Schritte“ geht er nach einer Handlung wie „4*mm* wählen“ auf „Weiter“ oder „Fertig“ (crystallography-common#182), nach dem Schliessen auf „Experimente“, im Quiz auf die neue Frage, das Ergebnis oder die Überschrift der Auswahl.

## [1.22.3] - 2026-12-26

Die Domen in mm2 heissen jetzt überall „Doma“, auch im Beispielkristall. Der Rechenkern ist auf dem neuesten Stand; Bedienung, Link-Adressen und Speicher bleiben gleich.

### Geändert

- **Rechenkern** auf symcrys v0.20.0: Zellvolumen, Wyckoff-Lage einer Richtung und die Toleranz fast symmetrischer Gitter kommen aus symcrys statt über Umwege (#181). Bedienung, Link-Adressen und Speicher bleiben gleich; nur bei einem von Hand geänderten Link, dessen Gitter um rund 10⁻⁶ von einem symmetrischen abweicht, kann die App eine kleinere, genauere Restsymmetrie nennen.
- **Symmetrieelemente des Gerüsts bei Kristallformen** kommen aus symcrys auf demselben Weg wie bei den Punktgruppen, statt je Richtung gesammelt zu werden (#180). Die Zeichnungen bleiben gleich.
- **Namen der Formen** kommen aus symcrys (#182). Bei gestreckten kubischen Kristallen haben jetzt alle Formen der trigonalen Restgruppe einen Namen; einzelnen fehlte er, zum Beispiel einem der beiden Rhomboeder des entlang [111] gestreckten Pentagondodekaeders.
- **Regeln nach dem Projektstandard** (crystallography-common#172): `AGENTS.md` und `GUIDE.md` statt der bisherigen `CLAUDE.md`, Literatur in `docs/literatur.md`. An der App ändert sich nichts.

### Behoben

- **Doma in mm2:** Formen aus zwei zueinander geneigten Flächen heissen auch im Beispiel und als Ergänzungsformen „Doma“ wie im Formenkatalog, nicht „Sphenoid“: Eine Spiegelung bringt die eine Fläche auf die andere (#182).

## [1.22.2] - 2026-12-24

Die App rechnet mit dem in Rust neu geschriebenen Rechenkern symcrys. Bedienung, Link-Adressen und Speicher bleiben gleich.

### Geändert

- **Rechenkern** auf symcrys v0.18.1: in Rust neu geschrieben, als WebAssembly (crystallography-common#171). Bedienung, Link-Adressen und Speicher bleiben gleich; mit „Flächensymmetrie zeigen“ kann das Muster bei einzelnen Formen an einer anderen Ecke der Fläche sitzen; im Moodle-Export beginnt in einzelnen Bildern ein Vieleck an einer anderen Ecke. Braucht Safari bzw. iPadOS 16.4 oder neuer. Beim ersten Aufruf lädt der Rechenkern rund 1,3 MB (komprimiert) statt rund 60 KB; danach kommt die App wie bisher aus dem Offline-Speicher.
- **Gemeinsame Grundlage** auf crystallography-common v0.26.0: Werkzeuge für das neue Paket von symcrys.
- **README:** „Versionen und Releases“ verweist für die Stelle der Version auf den Leitfaden der Familie, Abschn. 9 (crystallography-common#167).

## [1.22.1] - 2026-11-22

Besser auffindbar: Titel mit den Begriffen, nach denen gesucht wird, dazu kanonische Adresse, Vorschau geteilter Links (Open Graph) und strukturierte Daten im Kopf jeder Seite (gemeinsame Grundlage crystallography-common v0.25.0). Bedienung, Inhalte, Link-Adressen und Speicher bleiben gleich.

### Geändert

- **Auffindbarkeit** (crystallography-common#164; Leitfaden Abschn. 9): Titel mit den Begriffen, nach denen gesucht wird: „Stereographische Projektion – Punktgruppen und Kristallformen interaktiv“, Skript, Quiz und Hilfe mit „– Punktgruppen und Kristallformen“ (Wortlaut Thomas, 22.11.2026); Beschreibungen von Skript und Quiz gekürzt (höchstens 160 Zeichen); im Kopf jeder Seite kanonische Adresse, Open Graph für die Vorschau geteilter Links (Bild `icons/vorschau.png`, das Vorschaubild des Repositorys, in der Offline-Liste) und strukturierte Daten (JSON-LD, schema.org `LearningResource`), geprüft in `tests/common.test.mjs`. Link-Adressen und Speicher bleiben gültig.
- **Gemeinsame Grundlage** auf crystallography-common v0.25.0: Prüfung des Kopfs (`tools/common/kopf-pruefen.mjs`); `sync.mjs --kern` nimmt auch einen Checkout von symcrys ab v0.5.0.

## [1.22.0] - 2026-11-21

Die Rechnungen kommen aus dem gemeinsamen Rechenkern symcrys v0.8.0: Lagesymmetrie und Wyckoff-Lagen, „piezoelektrisch“, Gittersymmetrie, Formen, Bahnen, Restgruppe, Blickrichtungen, Zelle, Metrik und Indizes. In der App bleiben Darstellung, Polyeder, Zonenauswahl, Tracht und die Benennung von Ergänzungsformen. Sichtbar sind nur die Vertreter einiger Blickrichtungen in der 3D-Ansicht (auch bei `blick=2` und `blick=3`) und Startpole der Experimente „Polzahl“ in den Aufstellungen B; die Hauptachse gestreckter Kristalle und die Angabe zu „piezoelektrisch“ sind korrigiert. Link-Adressen und Speicher bleiben gültig.

### Geändert

- **Rechenkern** auf symcrys v0.8.0 (symcrys-ts#24, Punkt 4): Gitter aus den Parametern und zurück, die Prüfung dreier Winkel, die reziproke Basis, Winkel zwischen Flächen, die Restsymmetrie unter der verzerrten Metrik (vorher `preservesMetric`), teilerfremde und vier Indizes, die Zonenachse zweier Flächen und die Indizes in hexagonalen Achsen einer gestreckten kubischen Form kommen aus symcrys. Die App behält ihren Rahmen (c ∥ z, b in der yz-Ebene) und dreht die Zelle von symcrys hinein (`js/kern.js`). Unverändert: Gitter (bis 10⁻¹²), Gültigkeit der Winkel, Restgruppen, Zonen, Stereogramme, 3D-Ansichten, Beispielkristalle, Skript-Abbildungen und Quiz; in 9 von 2351 verglichenen Ausgaben liegt eine Beschriftung um 0,01 px anders (Rundung an der Grenze), im Moodle-Export beginnen einige Polygone der räumlichen Bilder an einer anderen Ecke (gleiches Bild, nicht mehr bytegleich). Die frühere Rechnung dient in `tests/geometrie-referenz.mjs` als unabhängige Referenz. Ungültige Eingaben (Nullvektor oder Bruch als Richtung, flaches Gitter) ergeben jetzt einen Fehler statt eines stillen Ergebnisses; die App erzeugt sie nicht.
- **Blickrichtungen aus symcrys** (stereography#111): Die Richtungen der Positionen des Hermann-Mauguin-Symbols kommen aus `symmetryDirections` von symcrys (über `js/kern.js`); `directionPositions`, `symmetryDirections` in `pointgroups.js` und `VIEW_FAMILIES` in `scene.js` sind entfallen. Die App behält die Bezeichnungen (⟨210⟩ statt ITA ⟨1̄10⟩, `BLICK_BEZEICHNUNG`), den Rahmen und die Regel der Ansicht (zuerst ∥ Projektionsrichtung, sonst ⊥, sonst die erste). Eine unbekannte Gruppenkennung bricht jetzt laut ab (vorher Rückfall auf Triklin; `groupId` ist immer gesetzt). Unverändert: Stereogramme, Symmetrieelemente je Position, Szenen, Quiz und Moodle-Export (bytegleich) und die Blickrichtung `blick=1–3` der Links aus plane-groups. Sichtbar: Die 3D-Ansicht zeigt als Vertreter einer Familie das Mitglied von symcrys (Entscheidung Thomas, 21.11.2026): bei tetragonal ⟨110⟩ [1̄10] statt [110], bei trigonal und hexagonal ⟨210⟩ [1̄10] statt [210], bei einigen kubischen Lagen ein anderes Mitglied von ⟨111⟩ und ⟨110⟩; Beschriftung der Knöpfe und Kamera dieser Ansichten ändern sich entsprechend. Die frühere Tabelle dient in `tests/blickrichtungen-referenz.mjs` als unabhängige Referenz.
- **Rechenkern** auf symcrys v0.7.0 (symcrys-ts#24, Punkte 2 und 3): Die Kristallformen kommen aus symcrys (`crystalForms`, `CRYSTAL_FORM_TYPES`, nach ITA 2016 Tab. 3.2.3.2 und 3.2.1.3): Wyckoff-Lage, Flächensymmetrie, Indexmuster, Flächenzahl und Eigensymmetrie jeder Form. `js/formen.js` hält nur noch, was der App gehört: die deutschen Namen, die Kennungen `f=` mit ihrer Reihenfolge, die Vertreter (hkl) und die Namensvariante Doma; weicht symcrys von einer Kennung ab, bricht der Katalog laut ab. Operationen in der Gitterbasis (`latticeOperations`), Bahnen von Flächen (`orbit`, auch unter der Restsymmetrie eines verzerrten Kristalls) und zusammenfallende Pole (`orbitOf`, vorher eigene Rechnung in `distinctPoles`), die Bestimmung der Restgruppe (`pointGroupOf`, vorher Vergleich von Kennzahlen) und die Elemente beliebiger Operationen (`describeOperationsOf`, vorher eigene Drehachsen und Ordnungen in `analyzeGroup`) ebenso. Unverändert: der Katalog (134 Formen in 40 Punktgruppen und Aufstellungen) mit Formen, Flächenzahlen und Eigensymmetrie, Pole und Bahnen der 40 Punktgruppen, die Kristalle mit Restgruppe, Teil- und Ergänzungsformen für 3836 Fälle (davon 3341 verzerrt oder gestreckt), die Beispielkristalle, Quiz und Moodle-Export (bytegleich) und der Text des Skript-PDF; geändert hat sich nur die Hauptachse unter „Behoben“.
- **Rechenkern** auf symcrys v0.6.0: „piezoelektrisch“ kommt jetzt über die benannte Eigenschaft `'piezoelectric'` (`allowsProperty`, für verzerrte Kristalle `allowsPropertyOf`), die Gittersymmetrie des Systems für die Restsymmetrie einer Form aus `holohedry(crystalFamily(system))`; die Tabelle `HOLOHEDRY` in `js/polyhedra.js` ist entfallen (die App behält nur die Kennung `2/mb` für das monokline Gitter). Zentrosymmetrisch, polar und chiral der Katalogeinträge lesen die Felder von `pointGroup()`. Für alle 40 Einträge, ihre Aufstellungen und alle verzerrten Kristalle (1331) unverändert; die Gittersymmetrie ist für alle 40 Kennungen dieselbe wie zuvor, auch trigonal (`6/mmm`).
- **Rechenkern** auf symcrys v0.4.0: „piezoelektrisch“ in den Kenndaten kommt jetzt aus dem Tensormodul von symcrys, für die Punktgruppen des Katalogs (`isPiezoelectric`) wie für verzerrte Kristalle (`tensorFormOf`); die eigene Rechnung der App ist entfallen und dient nur noch im Test als unabhängige Referenz. Für alle 40 Einträge, ihre Aufstellungen und gedrehte Operationen unverändert (crystallography-common#74, Punkt 7).
- **Rechenkern** auf symcrys v0.3.1: Lagesymmetrie, Multiplizität und Wyckoff-Lage eines Pols kommen jetzt aus symcrys (symcrys-ts#24, Punkt 1), auch für die Aufstellungen B und monoklin Achse c; die eigene zweite Lagentabelle der App (`ALT_SETTINGS`) ist entfallen. Lage, Buchstabe, Symbol und Multiplizität sind für alle Gruppen und Aufstellungen unverändert, Quizfragen ebenso. Sichtbar ist nur: In den erzeugten Experimenten „Polzahl“ der Aufstellungen B (312, 31m, 3̄1m, 4̄m2, 6̄2m) liegt der Startpol an einem anderen, gleichwertigen Ort derselben Wyckoff-Lage, dem Pol der Form, die der Formenmodus für diese Aufstellung zeigt; Frage, Antwort und gespeicherter Stand bleiben gleich.

### Behoben

- **Hauptachse eines gestreckten Kristalls** („Symmetrie erniedrigt“): Die Gitterrichtung der Achse wurde durch ihre grösste Komponente geteilt und gerundet; bei einer Zweifachachse entlang [120] oder [210] hing die Rundung von 0,5 vom Rundungsfehler ab, und die App nannte [110] oder [010] statt [120] (312, 3̄1m bei Streckung entlang ⟨100⟩ und ⟨210⟩, 6̄m2 entlang ⟨100⟩, bei jedem Streckfaktor). Jetzt die kleinste ganzzahlige Richtung entlang der Achse.
- **„Piezoelektrisch“ eindeutig** in Tooltip und Skript (Abschn. Eigenschaften): „in allen Punktgruppen ohne Inversionszentrum ausser 432“ mit „20 Punktgruppen“ bzw. „also in 20 der 32“ statt „alle 21 … ausser 432“, das sich als 21 lesen liess (#165).

## [1.21.0] - 2026-11-18

Punktgruppen aus dem gemeinsamen Rechenkern symcrys v0.2.0 (gemeinsame Grundlage crystallography-common v0.24.0); sichtbar ist nur die Reihenfolge der Operationen, jetzt die von ITA. Link-Adressen und Speicher bleiben gültig.

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.24.0: `sync.mjs --kern` zum Übernehmen des Rechenkerns.
- **Rechenkern** auf symcrys v0.2.0: neu eingebunden (`lib/kern/`, offline vorgehalten) mit `js/kern.js`, das die Punktgruppen aus symcrys in den Rahmen der App umrechnet. Operationen, Eigenschaften und Symmetrieelemente der Punktgruppen kommen jetzt aus symcrys; die eigenen Erzeugenden der App sind entfallen und dienen nur noch im Test als unabhängige Referenz (für alle 40 Einträge gleiche Operationen, Eigenschaften, Achsen, Spiegelebenen und Blickrichtungen, dazu die Lage des Rahmens mit Vorzeichen). Sichtbar ist nur die Reihenfolge der Operationen, jetzt die von ITA: Pole und ihre Beschriftungen stehen in anderer Reihenfolge (bei übereinanderliegenden Polen wird u. U. ein anderer zuerst gewählt), Listen wie die Flächen einer Zone stehen in anderer Reihenfolge, und in spezieller Lage nennt „Winkel“ unter den gleichwertigen Operationen, die zwei Pole ineinander überführen, unter Umständen eine andere; Zeichnungen, Skript und Quiz sind sonst unverändert (crystallography-common#99).

## [1.20.0] - 2026-11-15

Zoom der 3D-Konstruktion mit − und + im Kopf der Tafel; Tooltips gestrafft, „wählen“ statt „antippen“; Skript mit Abschnittsnummern und Verweisen als Links (gemeinsame Grundlage crystallography-common v0.23.0); Touch-Ziele nach dem zuletzt benutzten Gerät; Browserlauf der App in der CI; auf dem Telefon kein waagrechtes Scrollen mehr mit Beispielkristallen.

### Hinzugefügt

- **Zoom der 3D-Konstruktion mit − und +** im Kopf der Tafel, für die Tastatur wie Mausrad und zwei Finger; an den Grenzen gesperrt, auf dem Telefon ausgeblendet. Tooltips, ⓘ und Hilfeseite nachgeführt (#144).
- **Browserlauf der App** (`tools/app-pruefen.mjs`, CI-Job `pdf`, #142): beide Modi, alle Beispielkristalle, Telefon, Werkzeuge, Zoom und Export im Kopf der Tafeln, Tooltips aller sichtbaren Bedienelemente je Modus (`fehlendeTooltips`), Fehler in der Konsole.

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.23.0: Abschnittsnummern und Verweise im Skript als Links mit Titel (Verweise mit Titel oder „nächster Abschnitt“ jetzt mit Nummer: 3.3, 3.4, 5.1, 6.4, 9.4), Touch-Ziele und Trefferkreise im Stereogramm nach dem zuletzt benutzten Gerät (auch auf Laptops mit Touchscreen), breiter Einzug der Experimente nur bei zweistelligen Nummern (in „Punktgruppen“ wieder schmal), Tooltips im Browserlauf je Modus geprüft, Bilder der Hilfeseite mit Nummern links neben den Bausteinen; im README der Ablauf, wenn der Deploy beim Laden des Artefakts scheitert.
- **Tooltips** nach Leitfaden 5.3 gestrafft (Funktion und nötige Angaben bleiben, Zusätze und Gründe stehen im ⓘ; höchstens 120 Zeichen, „Symmetrie brechen“ als Ausnahme etwas länger). Der Test `pruefeTooltips` läuft jetzt auch hier; „Skript“ und „?“ haben als Links keinen Tooltip mehr, „Link kopieren“ kein zusätzliches `title` (#138).
- **„wählen“ statt „antippen“** in Legenden, Kenndaten und Hinweisen, die auch mit der Maus zu sehen sind (#147).

### Entfernt

- Ungenutzte Bilder `polzahl.png` und `flaechenzahl-form.png` im Wurzelverzeichnis (#142).

### Behoben

- **Telefon:** Auf schmalen Telefonen scrollte die Seite mit einem Beispielkristall waagrecht (bei 390 px mit Galenit und Pyrit, bei 320 px fast mit allen), weil die Tabelle der Formen zu breit war. Sie hat auf dem Telefon eine kleinere Schrift, trennt Wörter und scrollt notfalls in ihrem Rahmen (#142).

## [1.19.0] - 2026-11-15

Hilfeseite als Anleitung zur Bedienung: Überblick, Bedienkonzepte, je Modus Seitenleiste, Stereogramm, 3D-Konstruktion und Kenndaten mit nummerierten Bildern, Anleitungen, Experimente, typische Fragen; jedes ⓘ verweist an die passende Stelle. README mit Bildern zu den Funktionen; gemeinsame Grundlage v0.22.0. Link-Adressen und Speicher bleiben gültig.

### Hinzugefügt

- **Hilfeseite als Anleitung** (crystallography-common#114, Entscheidungen Thomas 15.11.2026): Überblick (Zweck, Teile, Modi, Aufbau der App), Bedienkonzepte, je Modus Seitenleiste, Stereogramm, 3D-Konstruktion und Kenndaten zum Nachschlagen mit nummerierten Bildern, die Erste Schritte und vier weitere Anleitungen (Winkel und Operation zwischen zwei Polen, Zone bestimmen, Winkel zwischen zwei Flächen, Symmetrie brechen), die Experimente, sechs typische Fragen und zuletzt Link, Speicher, offline, Export, Geräte und Tastatur. Texte in `js/hilfe-anleitung.js`.
- **Verweis aus dem ⓘ:** Jede ⓘ-Erklärung endet mit „Mehr in der Hilfe“ an der passenden Stelle des Modus.
- **Experiment von der Hilfeseite:** startet im richtigen Modus und ohne die Karte „Erste Schritte“ daneben.
- **Tooltips der Umschalter** Stereogramm / 3D auf dem Telefon.

### Geändert

- **README:** neues Bildschirmfoto, die Funktionen nach Modi gegliedert, je mit drei Bildern aus der App, dazu Skript, Quiz und Hilfeseite im Bild. Die Bilder erzeugt `tools/readme-bilder.mjs` aus Ansichten der App (neu).
- **Gemeinsame Grundlage** auf crystallography-common v0.22.0: Hilfeseite als Anleitung, gemeinsame Texte, Verweise aus dem ⓘ.

## [1.18.0] - 2026-11-15

Drei neue Experimente; Experimente nach Kapiteln gegliedert, wo im Schnitt mindestens 2 auf ein Kapitel kommen („Kristallformen“ bleibt flach); gemeinsame Grundlage v0.21.0. Link-Adressen und Speicher bleiben gültig.

### Hinzugefügt

- **Drei neue Experimente** (#115, Thomas, 13. und 15.11.2026): „Wie viele Operationen hat 432?“ (Ordnung zählt Operationen, nicht Achsen), „Liegt der Pol von (001) auf der *c*-Achse?“ (trikliner Kristall: Achse und gleich indizierter Flächenpol fallen nicht zusammen) und „Kubisch, wenn *c* = *a*?“ (die Flächensymmetrie unterscheidet die Dipyramide vom Oktaeder).

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.21.0: Experimente gliedern nach Kapiteln nur, wenn im Schnitt mindestens 2 auf ein Kapitel kommen; „Kristallformen“ bleibt damit flach (10 Experimente in 6 Kapiteln), „Punktgruppen“ ist gegliedert, in der App und auf der Hilfeseite gleich.
- **Experimente nach Kapiteln** (crystallography-common#107): Jedes Experiment nennt sein Kapitel; die Liste gliedert danach, sobald ein Modus 6 Experimente hat und im Schnitt mindestens 2 auf ein Kapitel kommen (gemeinsame Grundlage v0.21.0, oben). Erzeugte Experimente stehen in ihrem Kapitel statt am Ende. Die Hilfeseite gliedert gleich.

## [1.17.0] - 2026-11-13

Das ⓘ an den Überschriften erscheint jetzt auch mit der Maus und bricht nie allein um; gemeinsame Grundlage v0.20.0. Link-Adressen und Speicher bleiben gültig.

### Geändert

- **Texte für Maus und Touch:** Tooltips von „Zone“ und „Winkel“ sagen „wählen“ statt „antippen“, der Schritt „Fläche antippen“ der Ersten Schritte heisst „Fläche wählen“ (das ⓘ zeigt die Tooltips seit crystallography-common v0.20.0 auch mit der Maus).
- **Gemeinsame Grundlage** auf crystallography-common v0.20.0: Das ⓘ an den Überschriften erscheint auf allen Geräten, auch mit der Maus (crystallography-common#140), und bricht nie allein in eine neue Zeile (vorher unter „Symmetrie und allgemeine Lage“); mit der Maus ist seine Trefferfläche 28 px. Leitfaden 5.1 (Erklärabläufe, Zoom und Übergänge zwischen Modi gehören in die Tafel) und 5.2 (Grund unter einem gesperrten Element in einem Halbsatz). Texte der ⓘ-Erklärungen und der Karte „Erste Schritte“ passen jetzt für Maus und Touch, die Bilder der Hilfeseite zeigen das ⓘ. Die Knöpfe + / − für den Zoom im 3D-Fenster nach Leitfaden 5.1 fehlen noch (#144).

## [1.16.0] - 2026-11-12

Seitenleiste und Tafel neu geordnet: Werkzeuge „Zone“ und „Winkel“ als Symbol im Kopf der Tafeln, Anleitungstexte im ⓘ, in Tooltip und Legende, „Kristallformen“ passt am Laptop auf einen Bildschirm; Export als Knopf mit Menü; gemeinsame Grundlage v0.19.0. Link-Adressen und Speicher bleiben gültig.

### Geändert

- **Seitenleiste und Tafel** (crystallography-common#130, #140, Entscheidung Thomas, 12.11.2026): Die Werkzeuge „Zone“ und „Winkel“ stehen als Symbol im Kopf der Tafeln statt oben links in der Zeichnung; der Kopf bleibt einzeilig (bei schmalen Tafeln bricht der Untertitel um). Anleitungstexte aus der Seitenleiste stehen im ⓘ bzw. in Tooltip und Legende: Zählweise von ρ und φ, Ziehen des Ausgangspols, Auswahl der Formen, Streckung, Gestalt. Am Laptop (1440 × 900) ist die Seitenleiste in „Punktgruppen“ 899 statt 1127 px hoch (zusammen mit der schmaleren Gruppenwahl aus v0.19.0 1194 → 899 px), in „Kristallformen“ 866 statt 982 px; „Kristallformen“ passt damit auf einen Bildschirm. Tooltips von „Zone“, „Winkel“ und der Formauswahl kürzer; die Regel der Formauswahl steht im Tooltip.
- **Export als ein Knopf mit Menü** (crystallography-common#130, Entscheidung Thomas, 12.11.2026): Über dem Stereogramm und der 3D-Konstruktion je ein Knopf „Export ▾“ statt der Knöpfe „Kopieren“, „SVG“, „PNG“; das Menü nennt „Kopieren (PNG)“, „SVG-Datei speichern“ (nur Stereogramm) und „PNG-Datei speichern“, mit Tastatur bedienbar.
- **Gemeinsame Grundlage** auf crystallography-common v0.19.0: Leitfaden 5.3 zu Tooltips und Experimenten; in der Gruppenwahl ist die Spalte der Kristallsysteme schmaler (78 statt 86 px), „Tetragonal“ und „Hexagonal“ brauchen zwei statt drei Zeilen, die Seitenleiste in „Punktgruppen“ wird am Laptop und auf dem iPad 67 px kürzer.
- **Gemeinsame Grundlage** auf crystallography-common v0.18.0: Export-Menü als gemeinsamer Baustein, Leitfaden „Seitenleiste und Tafel“ (#130), Knöpfe als Symbol.
- **Gemeinsame Grundlage** auf crystallography-common v0.17.0: Der Pfad eines vorhandenen Chromium für die Werkzeuge heisst `CHROMIUM_PFAD` statt `KONTRASTE_CHROME` und gilt jetzt auch für das Skript-PDF (`tools/skript-pdf.mjs`; crystallography-common#125).

## [1.15.0] - 2026-11-11

Alte Links und Speicherstände werden nicht mehr umgerechnet (die App ist in Entwicklung): `phi=` entfällt, `rho=` über 90° wird auf 90° begrenzt, gespeicherte Einstellungen älterer Versionen werden verworfen, zwei Formen in 4̄3m haben neue Kennungen. Dazu: Kontraste der Abbildungen, Symbole und Indizes für Screenreader, leerer Wert im Link gilt als fehlend; gemeinsame Grundlage v0.16.0.

### Geändert

- **Alte Links und Speicherstände werden nicht mehr umgerechnet** (crystallography-common#126, Leitfaden der Familie Abschn. 8): Solange die App in Entwicklung ist, hat sauberer Code Vorrang. Entfernt sind `phi=` (Azimut in der Zählung bis v1.0.0), `rho=` über 90° (jetzt auf 90° begrenzt), gespeicherte Stände vor Version 4 und der Wert `zu` der Ersten Schritte sowie die Sonderkennungen aus v1.0.0 für zwei Formen in 4̄3m: Alle Formen haben jetzt Kennungen nach demselben Muster, {112} heisst `-43m:c39`, {221} `-43m:c38` (vorher umgekehrt; Entscheidung Thomas, 11.11.2026). **Alte Links mit `phi=` oder `rho=` über 90° zeigen nicht mehr dieselbe Ansicht, Links mit `f=-43m:c38` bzw. `f=-43m:c39` zeigen jetzt die jeweils andere Form ({221} statt {112} und umgekehrt); die Zustandsversion steigt auf 5, ein gespeicherter Stand einer älteren Version wird verworfen (Einstellungen, nicht der Lernstand); so wird auch ein Stand aus v1.1.0 bis v1.4.0 nicht umgedeutet, in dem „Symmetrie brechen“ noch „alle Parameter frei“ hiess.**
- **Kontraste in den Abbildungen** (#119, crystallography-common#65): Das Symmetriegerüst unter den Flächenpolen („Symmetriegerüst“ im Modus „Kristallformen“, z. B. Abb. 4.8) ist weniger stark gedämpft und erreicht 3 : 1 (vorher 2,3–2,5 : 1); die Pole darüber haben einen schmalen Hof, damit sie auf den Achsensymbolen erkennbar bleiben. Zonen ab der neunten bekommen Farben, deren Beschriftung 4,5 : 1 hat (Abb. 7.4: vorher 3,3 : 1). Die Tönung der Fläche in Abb. 1.1 ist heller, damit die Beschriftung darauf 4,5 : 1 hat.
- **Symbole und Indizes für Screenreader** (#121, crystallography-common#82): Weitere Stellen laufen über `format.js` und werden Zeichen für Zeichen angesagt (Querstrich „quer“): Richtungen und Zonenachsen in der Infobox und der Zonenliste, auch [*uvtw*] (`dirHTML` in `js/main.js`), Formen und Drehinversionsachsen in erzeugten Quizfragen (`js/quiz-gen.js`) und in den erzeugten Experimenten (`js/experimente.js`). Das volle Symbol in den Kenndaten ist jetzt eine Grafik mit einem Ansagetext („4 über m, 3 quer, 2 über m“) statt einer je Position; die Farben der Positionen bleiben. Tests prüfen, dass erzeugte Fragen und Experimente keine von Hand gezeichneten Querstriche mehr enthalten.
- **Gemeinsame Grundlage** auf crystallography-common v0.16.0: Hinweise für Maus oder Touch richten sich nach dem zuletzt benutzten Gerät, das ⓘ erscheint ab dem ersten Tippen (crystallography-common#114); ab zehn Experimenten wird die Nummer in der Liste nicht mehr abgeschnitten. Die Gliederung der Experimente nach Kapiteln (crystallography-common#107) und die Prüfung der Tooltips stehen bereit, sind hier aber noch nicht eingeschaltet.

### Behoben

- **CI, Deploy und Release ohne apt** (crystallography-common#128): Der Browser für das Skript-PDF wird ohne `--with-deps` installiert, also ohne Systempakete über `apt`; am 11.11.2026 scheiterten die Jobs mehrfach, weil der Runner die Paketquellen von Ubuntu nicht erreichte. Alle Zeichen des Skripts ausserhalb der eigenen Schriften deckt die Schrift DejaVu des Runners ab (geprüft in der CI).
- **Gemeinsame Grundlage** auf crystallography-common v0.15.1: Tooltips erscheinen auch auf Laptops mit Touchscreen, wenn mit Maus oder Tastatur gearbeitet wird (vorher blieben sie aus, wenn der Browser den Touchscreen als primäres Zeigegerät meldete; crystallography-common#114).
- **Leerer Wert im Link** (#123): Ein Schlüssel ohne Wert (z. B. `ba=` oder `rho=`) galt als 0 und setzte b/a auf die untere Grenze bzw. den Pol auf die Achse. Er gilt jetzt wie ein fehlender Schlüssel, also als Startwert (Leitfaden 5.2); ebenso ein leerer Faktor in `ab=` und ein leerer Schalter (z. B. `pole=` schaltete die Pole aus). Ein Schalter mit unbekanntem Wert (weder `1`/`ja`/`true` noch `0`/`nein`/`false`) behält ebenfalls seinen Startwert, statt auszuschalten.

## [1.14.0] - 2026-11-08

Hilfeseite mit den Erste Schritten als bebilderte Anleitungen und der Liste der Experimente; Abschnitt „Experimente“ mit festen und erzeugten Lernexperimenten, Stand wie im Quiz; Moduswahl mit der Tastatur; eine Prüfung für Link und Speicher; behoben: Gitterregler nach einer Streckung, Prismen im trigonalen System, Gitterwinkel, die zusammen kein Gitter ergeben; Ansage von Symbolen für Screenreader und Kontraste nach WCAG 2.2; gemeinsame Grundlage v0.15.0.

### Hinzugefügt

- **Hilfeseite** (crystallography-common#24, #77): „?“ in der Kopfzeile führt jetzt zur Seite `hilfe.html`, aufgebaut wie das Skript. Je Modus die Erste Schritte als Anleitung, jeder Schritt mit einem Bild der Bedienung (Ausschnitt, das Bedienelement umrahmt); danach die Experimente als Liste mit ihrer Frage und „In der App ausprobieren“, das die App öffnet und das Experiment startet. Die Erste Schritte erscheinen in der App weiter beim ersten Aufruf eines Modus, „?“ öffnet sie nicht mehr. Ihre Handlungen bleiben Aktionen der App (sie wählen auch Flächen und zeigen auf dem Telefon die passende Tafel); deshalb gibt es auf der Hilfeseite bei ihnen kein „In der App zeigen“, sondern je Modus „App im Modus … öffnen“. Bilder erzeugt `tools/common/hilfe-bilder.mjs`; ein Test prüft, dass Bilder und abgebildete Bedienelemente da sind.

- **Mehr Experimente** (#115): 11 neue Lernexperimente, je eines zu einer typischen Fehlvorstellung, nun 10 im Modus „Punktgruppen“ und 8 in „Kristallformen“ (je mit dem erzeugten). „Punktgruppen“: 2/*m* und die Inversion, Untergruppe oder nicht (32 und 6*mm*), oben oder unten in 222, 3̄ und die Spiegelebenen, die 3 im Symbol 432, chiral trotz viel Symmetrie (422, 432 und 4/*mmm*). „Kristallformen“: Würfel mit [111] senkrecht, gleiche Form mit anderer Flächensymmetrie (Würfel in 23 und *m*3̄*m*), Zone und Zonenachse am Galenit, Quarz sieht hexagonal aus, Strecken ändert die Symmetrie (*c*/*a*, Streckung entlang [100], Würfel entlang [111]). Je Modus in der Reihenfolge des Skripts. Ein Test prüft jede Aussage gegen die App. Die Texte sind von Thomas freigegeben (#124).
- **Erzeugte Experimente** (#114, crystallography-common#92): Zwei Experimente stellen immer neue Aufgaben derselben Art, wie die Generatoren im Quiz; am Ende steht „Neue Aufgabe“, in der Liste ↻. „Wie viele Pole?“ (Punktgruppen): jede Gruppe ab 4 Operationen mit jeder Lage des Ausgangspols, allgemein, auf einer Spiegelebene, auf einer Drehachse oder Drehinversionsachse, auch mit Spiegelebenen (104 verschiedene Aufgaben); Auflösung über Pole mal Ordnung der Lagesymmetrie. „Flächenzahl einer Form“ (Kristallformen): Formen ab 3 Flächen in Gruppen ab 4 Operationen, alle Kristallsysteme (62 Aufgaben); Auflösung über die Flächensymmetrie. Die Ablenker sind typische Fehler, nie grösser als die Ordnung der Gruppe. Code in `js/experimente.js`; ein Test prüft jede Aufgabe gegen die Darstellung der App (Lage, Zahl der Pole, Form an der Adresse, Bahn der Normalen).
- **Stand der Experimente wie im Quiz** (crystallography-common#91): Die Liste merkt sich je Experiment, ob zuletzt alle Vermutungen zutrafen (✓) oder es nur durchgespielt wurde (○), auch nach dem Neuladen, mit Übersicht und „Stand löschen“. „Alle Einstellungen zurücksetzen“ lässt den Stand stehen wie das Quiz. Speicher `stereo-experimente`.
- **Experimente; Erste Schritte mit gemeinsamer Mechanik** (#77, crystallography-common#87): Neuer Abschnitt „Experimente“ mit kleinen Lernexperimenten: erst eine Vermutung wählen, dann per Knopf ausprobieren, dann Beobachtung und kurze Erklärung mit Link ins Skript, dazu „Vorher/Nachher“. „Punktgruppen“: allgemeine und spezielle Lage in 4*mm* (8, 4 oder 1 Pol), Drehinversion 4̄ gegen 4/*m* (4 oder 8 Pole), Laue-Klasse von 4̄. „Kristallformen“: Lage der Pole bei Prisma, Pyramide und Dipyramide (tetragonal), Flächenzahl von {110} in *m*3̄*m* (12) und von {111} in 4̄3*m* (4 statt 8 in *m*3̄*m*). Die „Erste Schritte“ sind die bisherigen Bedienschritte mit derselben Mechanik (je Knopf, überspringbar); der letzte nennt die Experimente. Texte in `js/hilfetexte.js`, ein Test prüft Adressen, Anker und Aussagen gegen die App. Gemeinsame Mechanik aus `lib/common/js/ablauf.js`. Der Abschnitt hat eine eigene Hilfe (ⓘ).

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.15.0: Mechanik der Hilfeseite (`hilfe-seite.js`, `hilfe.css`, `tools/common/hilfe-bilder.mjs`); „?“ auf Touch-Geräten 40 px gross.
- **Gemeinsame Grundlage** auf crystallography-common v0.14.0: Screenreader lesen HM-Symbole und Indizes Zeichen für Zeichen, den Querstrich „quer“ und den Bruchstrich „über“ (4̄2*m* „4 quer, 2, m“; crystallography-common#82), auch in der Ansage der Experimente, die Querstriche bisher wegliess (crystallography-common#90). Farben (hell) für Kontrast nach WCAG 2.2 leicht dunkler (2-zählige Drehachsen, Blickrichtungen, Formfarben, Akzent 2), Auswahlfelder mit deutlicherem Rand (crystallography-common#65); dazu das Werkzeug `tools/common/kontraste.mjs`. Befunde in den Abbildungen: #119; Stellen, die Indizes noch von Hand schreiben: #121. Die Bildkopie und das PNG der 3D-Ansicht zeichnen die Querstriche der Beschriftungen auch in der neuen Auszeichnung (`drawLabels` in `js/view3d.js`).
- **Gemeinsame Grundlage** auf crystallography-common v0.13.0 (mit v0.12.0): Stand der Experimente (`ablauf.js`), den „Alle Einstellungen zurücksetzen“ verschont (Tooltip nachgeführt), und der Mechanismus für erzeugte Experimente; ein gespeicherter Quiz-Fortschritt mit `fragen` als Liste gilt jetzt als unbrauchbar (bisher wurde danach nichts mehr gespeichert).
- **Gemeinsame Grundlage** auf crystallography-common v0.11.0: geführte Abläufe (`ablauf.js`) für Experimente und Erste Schritte; die Klasse `.sr` steht jetzt in `base.css`.
- **Moduswahl mit der Tastatur** (crystallography-common#68, Leitfaden Abschn. 5.4): Die Knöpfe „Punktgruppen“ und „Kristallformen“ verhalten sich jetzt wie Tabs. Pfeiltasten links und rechts, Pos1 und Ende wechseln den Modus. Nur der gewählte Modus liegt im Fokus-Ablauf, die Bedienung darunter ist mit ihm verbunden (`aria-controls`). Das `<main>` bleibt Hauptlandmarke.
- **Gemeinsame Grundlage** auf crystallography-common v0.10.0: `modusTabs` und der gemeinsame Helfer `esc`, der jetzt die eigenen `attr()` in `js/main.js` und `js/skriptlinks.js` ersetzt (Tooltips und Titel unverändert). Die Stellen mit `innerHTML` sind durchgesehen (crystallography-common#64). Werte aus dem Link gelangen nicht roh hinein; sie werden in den Tabellen der App nachgeschlagen, sind Schalter oder Zahlen in Bereichen, Zonen nach Muster. Gespeicherte Werte werden ebenfalls nicht roh eingesetzt. Ihre vollständige Prüfung folgt mit #96.
- **Gemeinsame Grundlage** auf crystallography-common v0.9.0 (von v0.7.0, mit v0.8.0 und v0.8.1): Im Quiz gelten die Grenzen für erzeugte Fragen (30 % je Generator, 50 % insgesamt) streng, solange die gewählte Länge erreichbar ist; sonst nie mehr erzeugte als handgeschriebene Fragen. Querstriche (Millersche Indizes, Drehinversionen) werden von Screenreadern als „−“ vorgelesen; die Legende bricht auf dem Telefon um statt unsichtbar zu scrollen. Gemeinsame Regeln für gewählte und gesperrte Knöpfe (v0.8.0) betreffen diese App nicht (Zone und Winkel stehen in `.stereo-tools`, #93).
- **Streckfaktor im Link** (Leitfaden 5.2, Entscheidung Thomas 6.11.2026): Ein Faktor ausserhalb 0,5 … 2 (z. B. `str=111,3`) wird auf den nächsten gültigen Wert gesetzt, statt die Streckung zu verwerfen; ebenso im Speicher. Fehlt der Faktor oder ist er keine Zahl, bleibt es bei keiner Streckung.
- **Werkzeuge Zone und Winkel** (#93, Leitfaden Abschn. 5.2): Die beiden Leisten tragen die gemeinsame Klasse `.tools`. Gewählt und Hover kommen aus `lib/common/css/app.css` statt aus eigenen Regeln. Ein gesperrter Knopf wird jetzt sichtbar blass dargestellt; das kommt heute nicht vor. Sonst unverändert: Die berechneten Stile aller Zustände (normal, gewählt, Hover, hell, dunkel, Desktop, Telefon) sind vorher und nachher gleich, ausser im gesperrten Zustand.
- **Daten getrennt vom Code, dritter Schritt** (#75): Die Formtypen der Prismen und des Pinakoids und die Schreibweise der Eigensymmetrie in der zweiten Aufstellung (4̄m2 wie 4̄2m, 6̄m2 wie 6̄2m) stehen in `js/formen.js`. Die Schreibweise stand vorher zweimal im Code (`polyhedra.js` und `scene.js`, teils in entgegengesetzter Richtung); jetzt gibt es eine Quelle. Sichtbar ändert sich nichts. Was bewusst im Code bleibt, steht in `CLAUDE.md`; die doppelten Symmetrierichtungen in `pointgroups.js` und `scene.js` folgen mit #111.
- **Daten getrennt vom Code, zweiter Schritt** (#75, Leitfaden Abschn. 9): Die Kenndaten der Punktgruppen (Symbole, Schoenflies, volles Symbol, Laue-Klasse) und die Kristallsysteme stehen in der neuen Datendatei `js/punktgruppen.js`; die Erzeugenden und alle Rechnungen bleiben in `js/pointgroups.js`. Der Formenkatalog (Formtypen, Flächenzahlen der 47 Formen, Formen je Punktgruppe) steht als reine Tabelle in `js/formen.js`; `js/forms.js` bildet daraus die Einträge mit Kennung und Stelle. Sichtbar ändert sich nichts: Gruppenliste (mit den Operationen der Erzeugenden) und Katalog sind vorher und nachher gleich (verglichen). Welche Tabellen bewusst im Code bleiben und welche in #75 noch offen sind, steht in `CLAUDE.md`.
- **Daten getrennt vom Code, erster Schritt** (#75, Leitfaden Abschn. 9): Die Punktgruppen mit zwei Aufstellungen stehen in der neuen Datendatei `js/aufstellungen.js`, mit Familien, Tooltips (auch für die eindeutige Achse b oder c) und der Bezeichnung A/B im Formenkatalog. Bisher standen sie in `js/main.js`. Die Namen der Kristallsysteme stehen jetzt neben der Liste der Systeme in `js/pointgroups.js`. Sichtbar ändert sich nichts: Auswahl, Tooltips und Kenndaten sind vorher und nachher gleich (verglichen). Ein Test prüft die Daten gegen die Liste der Punktgruppen.

### Behoben

- **Gitter nach Streckung ausserhalb der Regler** (#100, #106): „Alle Parameter frei“ übernimmt das gestreckte Gitter; das lag oft ausserhalb der Gitterregler (z. B. kubisch, Streckung ⟨110⟩ mit Faktor 2: γ ≈ 53°, der Regler stand auf 60°), und der Link machte daraus ein anderes Gitter. Mit Symmetriebruch reichen die Regler jetzt so weit, wie eine Streckung kommt: *c*/*a* 0,125–6, Winkel 50–150° (ohne Symmetriebruch wie bisher 0,25–3 und 60–150°). Link und Speicher behalten das Gitter. *b*/*a* und *c*/*a* haben einen logarithmischen Regler, damit der übliche Bereich fein einstellbar bleibt. Im Link gilt für *b*/*a* jetzt wie am Regler 0,4–3 (bisher 0,25–3).
- **Prismen im trigonalen System** (#118): Das trigonale Prisma (in 32) und das hexagonale Prisma (in 3̄*m*) erschienen ohne „Flächensymmetrie zeigen“ nirgends in der Formauswahl, weil ihre Eigensymmetrie (6̄2*m* bzw. 6/*mmm*) hexagonal ist; ein Link auf sie (z. B. `f=321:b18`) zeigte stillschweigend das Rhomboeder. Formen, deren Eigensymmetrie zu einem anderen Kristallsystem gehört, stehen jetzt unter ihrer Gruppe im Katalog (82 statt 78 Formen in der Auswahl). Das Experiment „Flächenzahl einer Form“ fragt sie mit ab (62 statt 60 Aufgaben).
- **Regler Poldistanz ρ** zeigte 1° statt 0°, wenn der Pol auf der Achse im Zentrum lag (z. B. Link mit `rho=0` oder nach dem Einrasten); er reicht jetzt bis 0°.
- **Eine Prüfung für Link und Speicher** (#96, crystallography-common#63): Laden und Übernehmen gespeicherter Stände (v2–v4) stehen jetzt in `js/zustand.js` (`ausSpeicher`, `speicherStand`). `zustandPruefen()` prüft alle Felder mit ihren Abhängigkeiten, für den Speicher und nach dem Lesen eines Links; Ungültiges wird zum Startwert, Zahlen werden wie im Link in ihre Bereiche gesetzt. Neu geprüft sind unter anderem die Gitterparameter als Zahlen (ein ungültiger Wert liess die App hängen), Aufstellung der monoklinen Gruppen, Lage des Pols, Projektionsrichtung, Abstände der Formen, Zonen und das Netz. Aus dem Speicher kommen nur die Felder des Zustands. Gültige Stände und Links verhalten sich wie bisher (verglichen). Rundlauf-Tests (`tests/rundlauf.test.mjs`): Zustand → Link → Zustand, Zustand → Speicher → Zustand, alte Stände v2–v4, verdorbene Stände, Zurücksetzen vor und nach dem Neuladen.
- **Gitterparameter** (#95): Winkel, die zusammen kein Gitter ergeben (z. B. α = β = 60°, γ = 150° bei „Alle Parameter frei“ oder triklin), erzeugten stillschweigend ein Gitter mit anderen Parametern. Jetzt bleibt der Regler beim letzten gültigen Wert stehen, und ein Hinweis nennt den Grund; fast flache Zellen sind ebenfalls ausgeschlossen. Links mit solchen Winkeln erhalten die Winkel der Vorgabe, gespeicherte Stände das Gitter der Vorgabe.

## [1.13.0] - 2026-11-05

Erste Schritte je Modus, neu auch für „Punktgruppen“; „Alle Einstellungen zurücksetzen“ über die gemeinsame Funktion; Typprüfung und ESLint für den ganzen Code; gemeinsame Grundlage v0.7.0. Für Nutzer: Erste Schritte erscheinen beim ersten Aufruf jedes Modus, und Abb. 7.1 im Skript zeigt die Zone [001] wieder vollständig.

### Hinzugefügt

- **ESLint** als CI-Job `lint` mit den gemeinsamen Regeln (`eslint.config.mjs`, `tools/common/eslint-basis.mjs`; LEITFADEN Abschn. 9). Die Pakete installiert auch der Job `typen`.
- **Erste Schritte für „Punktgruppen“** (#77): vier Schritte an 4mm: Symmetriegerüst, Ausgangspol in allgemeiner und spezieller Lage, Pole gleicher Händigkeit und Spiegelbilder, Blick entlang [001].
- **Typprüfung mit TypeScript** über JSDoc-Typen (`tsconfig.json`, CI-Job `typen`; crystallography-common#19, Schritt 1): Die Rechenkerne (`linalg.js`, `pointgroups.js`, `forms.js`, `sitesym.js`, `polyhedra.js`, `stereogram.js`, `examples.js`) sind strikt typisiert, mit Vektoren und Matrizen fester Länge und getrennten Typen für Richtung [uvw] und Normale (hkl) sowie Grad und Bogenmass, wo beide vorkommen. Am Verhalten ändert sich nichts (Rechenergebnisse, Moodle-Export, App, Skript und Quiz vorher und nachher gleich, nachgeprüft).
- **Typprüfung für alle Dateien** (Schritt 2, #73): Oberfläche (`main.js`, `scene.js`, `view3d.js`, `bild3d.js`, `skript.js`), Quiz (`quiz-gen.js`, `quiz-bank.js`, `quiz.js`), Werkzeuge und Tests sind strikt typisiert, ohne Ausnahmen. three.js bekommt seine Typen aus `@types/three` in der Version des Bundles (r186; `lib/three.bundle.d.ts`, CI-Job `typen`). Am Verhalten ändert sich nichts (Moodle-Export bytegleich; App über Link-Adressen und Bedienung, Telefon, dunkles Farbschema, Skript und Quiz im Browser vorher und nachher gleich; nachgeprüft).

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.7.0: „Alle Einstellungen zurücksetzen“ über `alleEinstellungenZuruecksetzen` (`lib/common/js/seite.js`), Knopf mit der gemeinsamen ID `reset-alles` (crystallography-common#48). Am Verhalten ändert sich nichts; der Tooltip nennt jetzt, dass der Fortschritt im Quiz bleibt.
- **Gemeinsame Grundlage** auf crystallography-common v0.6.0: Die Anordnung der Tafeln kommt jetzt aus `lib/common/css/app.css`; die eigenen Regeln dafür entfallen. Die Tafeln heissen dafür `.p-a` (Stereogramm) und `.p-b` (3D), der Umschalter auf dem Telefon setzt `data-fig="a"`/`"b"`, und `<body>` startet mit `data-fig="a"` (vorher waren auf dem Telefon bis zum Start von JavaScript beide Tafeln sichtbar). Weil die 3D-Tafel auf dem Telefon damit von Anfang an verborgen ist, bekommt sie ihre Grösse erst beim ersten Umschalten; kurz danach ist sie wie bisher. Sonst ändert sich nichts (Lage aller Elemente vorher und nachher gleich, nachgeprüft).
- **Gemeinsame Grundlage** auf crystallography-common v0.5.0: geprüfte Helfer für Elemente der Seite (`lib/common/js/seite.js`). Die App nutzt sie statt eigener Umwandlungen (`$`, `eingabe`, `auswahl`, `abschnitt`, `grafik` für das Stereogramm, `elemente` für Listen); fehlt ein Element oder hat es eine andere Art, meldet die Seite das beim ersten Zugriff mit der ID. Sonst ändert sich nichts (App in beiden Modi, Skript und Quiz im Browser durchgeklickt, Desktop und Telefon).
- **Gemeinsame Grundlage** auf crystallography-common v0.4.0: Regeln für ESLint (`tools/common/eslint-basis.mjs`). Am Verhalten ändert sich nichts.
- **Typen bereinigt** (#87), ohne Änderung am Verhalten: `Schalter` nur noch in `scene.js`; `Raumoptionen` in `bild3d.js` baut auf `BildOptionen` der Familie auf; `dirHTML` nimmt eine Richtung, die Beispielkristalle führen ihre Indizes als Flächennormalen (eine Typangabe in `examples.js` statt einer Umwandlung in `exForms`). Beispielkristalle und Moodle-Export vorher und nachher gleich (nachgeprüft).
- **Befunde von ESLint behoben**, ohne Änderung am Verhalten: ungenutzte Importe und Konstanten in `main.js`, `pointgroups.js`, `polyhedra.js`, `stereogram.js` und `tests/quiz.test.mjs`; `unten` in `bild3d.js` ohne unnötigen Startwert.
- **Erste Schritte je Modus:** Die Karte erscheint beim ersten Aufruf eines Modus, nicht für den Modus, in dem ein Link die App öffnet; Schliessen mit × oder „?“ gilt als gesehen. Die Schritte zum Galenit gehören jetzt zu „Kristallformen“; wer sie geschlossen hat, sieht nur die neuen.
- **Gemeinsame Grundlage** auf crystallography-common v0.3.1: im Typ der Quizfragen ist `pruefung.art` freiwillig; dazu Leitfaden-Änderungen. Am Verhalten ändert sich nichts (Moodle-Export bytegleich).
- **Gemeinsame Grundlage** auf crystallography-common v0.3.0: Typen für die Typprüfung mit TypeScript (JSDoc; `lib/common/js/typen.js`, Typen des Quiz in `quiz-core.js`), neu in der Offline-Liste. Am Verhalten ändert sich nichts (Moodle-Export bytegleich, Quiz, Skript und Hilfen im Browser gleich, nachgeprüft).
- **README:** Abschnitt „Links auf Ansichten“ heisst „Link-Adressen“, wie im Leitfaden der App-Familie.

### Behoben

- **Link-Adresse:** Ein Wert für `w`, der dem Namen einer Eigenschaft entspricht, die jedes JavaScript-Objekt erbt (z. B. `#m=form&w=toString`), galt als Werkzeug: Die 3D-Ansicht zeigte einen Hinweis zum Werkzeug „Winkel“, und der nächste Link enthielt `w=undefined` (#86). Solche Werte gelten jetzt wie andere unbekannte Werte als kein Werkzeug.
- **Skript, Abb. 7.1** (Galenit mit der Zone [001] in 3D): Zonenkreis, Zonenachse und die Flächen der Zone fehlten, weil die Optionen in `js/skript.js` hinter einem Kommentar standen (#80). Die Abbildung zeigt jetzt, was die Bildunterschrift beschreibt, wie die App unter derselben Link-Adresse.

## [1.12.1] - 2026-11-04

Korrekturen an Link-Adresse und Infobox, gemeinsame Grundlage v0.2.0, README mit allen Link-Adressen und gemeinsamer GitHub-Auftritt der App-Familie. Für Nutzer ändert sich nur, dass Links in den Modus „Kristallformen“ keine ungültige Lage mehr enthalten.

### Hinzugefügt

- **README:** alle Schlüssel der Link-Adressen als Tabelle (Abschnitt „Links auf Ansichten“), Hinweis auf die App-Familie, Abschnitte „Entstehung“ (mit Hilfe von Claude Code, fachliche Freigabe durch den Autor) und „Rückmeldungen“.
- **`SECURITY.md`** und Vorlagen für Issues (Fehler, fachlicher Hinweis zu Skript oder Quiz, Vorschlag), wie in allen Repositories der Familie.
- **Test:** Links bis v1.0.0 (`phi=` und `rho=` über 90°) werden umgerechnet.
- **CodeQL** als Workflow (erweiterte Einrichtung nach `crystallography-common/vorlagen`): ohne Tests, die Kopie der gemeinsamen Dateien und three.js.

### Geändert

- **Gemeinsame Grundlage** auf crystallography-common v0.2.0: ⓘ-Erklärungen maskieren den Text der Bedienelemente, der Moodle-Export maskiert Anführungszeichen in Alternativtexten (beides Befunde von CodeQL; Anzeige und Moodle-Export sind unverändert, nachgeprüft).
- **README:** Release-Ablauf über einen Release-PR, Tag auf `origin/main`.

### Behoben

- **Indexmuster in der Infobox:** Spitze Klammern in der Bedingung (z. B. „hhl (h<l)“) wurden nur beim ersten Vorkommen maskiert; jetzt alle (Befund von CodeQL; die heutigen Formen enthalten je höchstens eine, die Anzeige ändert sich nicht).
- **Link-Adresse:** Ein Link in den Modus „Kristallformen“ mit einem anderen System als kubisch und ohne `lage` wurde in Skript und Quiz mit `lage=001` zurückgeschrieben, einer Lage, die es nur im kubischen System gibt. Eine Lage, die es im System nicht gibt, gilt jetzt als die erste des Systems und erscheint nicht im Link (Issue #67). Die Darstellung war nicht betroffen.

## [1.12.0] - 2026-10-31

Kristallformen in beiden Aufstellungen, Blick der 3D-Konstruktion im Link und im Skript mehr zu enantiomorphen und polaren Punktgruppen samt Pedion.

### Hinzugefügt

- **Kristallformen in beiden Aufstellungen:** Der Modus „Kristallformen“ bietet jetzt auch die Aufstellung B an: 312, 31m, 3̄1m, 4̄m2 und 6̄2m mit ihren 19 Formen nach ITA Tab. 10.1.2.2 (gleiche Wyckoff-Lagen und Formtypen wie in Aufstellung A, Indizes gedreht, z. B. trigonales Prisma {100} in 312, trigonale Pyramide {hh2̄hl} und Pedion in 31m). Formauswahl, Infobox und Verzerrungshinweise nennen bei diesen Punktgruppen das vollständige Symbol, Formauswahl und Infobox auch die Aufstellung (z. B. „Punktgruppe 312 (D3), Aufstellung B“). So lassen sich etwa 3m1 und 31m auch an ihren Formen vergleichen. Der Katalog umfasst damit 134 Formen (ohne Flächensymmetrie 78 in der Auswahl). Die aus dem Katalog erzeugten Quizfragen bleiben auf die Aufstellung A beschränkt; Quiz und Moodle-Export sind unverändert.
- **Skript, Kapitel 5 („Was die Punktgruppe über den Kristall verrät“):** die 11 enantiomorphen Punktgruppen ausdrücklich genannt; ein Absatz zu den Überschneidungen (zentrosymmetrisch schliesst enantiomorph und polar aus; 1, 2, 3, 4, 6 sind beides; 4̄, 4̄2m, 6̄, 6̄m2, 4̄3m keines von beiden); das Pedion als Kennzeichen der polaren Punktgruppen (nur dort möglich, Flächensymmetrie gleich der Punktgruppe) mit Abb. 5.9 (Pedion in 4 und 4mm mit Flächenmuster). Zusammenfassung, App-Kasten und Quellen (Borchardt-Ott Abschn. 9.2.1, 9.5, 9.6.1.2; ITA Tab. 10.1.2.2) ergänzt.
- **Blick der 3D-Konstruktion im Link:** Die Knöpfe unter der 3D-Konstruktion schreiben die gewählte Blickrichtung als `blick=1`, `2` oder `3` in die Adresse, „Link kopieren“ nimmt sie mit, und ein Link mit `blick=…` öffnet die 3D-Konstruktion in dieser Ansicht (auf dem Telefon die 3D-Tafel). „Schräg“ oder Drehen der Kamera entfernen den Eintrag. Gedacht u. a. für Verweise aus der geplanten 2D-App: Mit `blick=1` und ausgeblendeter Umkugel zeigt z. B. das Pedion einer polaren Punktgruppe mit Flächenmuster von oben die Symmetrie der zugehörigen 2D-Punktgruppe.

### Geändert

- **Skript, Kapitel 5 („Zwei Aufstellungen derselben Punktgruppe“):** Der App-Kasten beschreibt die Wahl der Aufstellung im Modus „Kristallformen“, mit Link auf das trigonale Prisma {100} in 312.

## [1.11.0] - 2026-10-30

Die App steht jetzt auf einer gemeinsamen Grundlage mit den geplanten Geschwister-Apps; für Studierende sieht alles aus wie bisher.

### Geändert

- **Gemeinsame Grundlage:** Stile, Schriften, Hilfen, Quiz-Ablauf, Bausteine des Skripts, Formatierung der Symbole und die Werkzeuge für PDF und Moodle stammen jetzt aus [crystallography-common](https://github.com/manganite/crystallography-common) v0.1.1, der gemeinsamen Grundlage der geplanten Geschwister-Apps. Die App enthält davon eine Kopie mit fester Version in `lib/common/` und `tools/common/`; `tests/common.test.mjs` prüft sie. Für Studierende ändert sich nichts: App, Skript und Quiz sehen genau so aus wie vorher (berechnete Stile und Lage aller Elemente in 51 Ansichten vor und nach dem Umbau verglichen, das Skript-PDF hat denselben Text), der Moodle-Export ist byte-gleich, und der gespeicherte Stand im Quiz bleibt erhalten.

## [1.10.0] - 2026-10-29

Das Skript gibt es jetzt auch als PDF: auf der Seite (Link „PDF“ im Kopf des Skripts) und als Anhang jedes Releases.

### Hinzugefügt

- **Skript als PDF:** `tools/skript-pdf.mjs` erzeugt eine PDF-Fassung (A4) mit Inhaltsverzeichnis, Lesezeichen, Kopf- und Fusszeile; 3D-Ansichten als Bilder, interaktive Abbildungen in einem festen Zustand mit Hinweis auf die Online-Version, Links in App und Quiz zeigen auf die veröffentlichte Seite. Bei jedem Release legt `deploy.yml` sie als `skript.pdf` auf die Seite (Link „PDF“ im Kopf des Skripts) und `release.yml` an das Release; die CI erzeugt es bei jedem Pull Request zur Kontrolle (Artefakt `skript-pdf`).

### Behoben

- **Offline-Speicher:** Aufrufe von Dateien wie `skript.pdf` lieferten die Startseite der App statt der Datei.

## [1.9.1] - 2026-10-29

Quiz und Skript besser aufeinander abgestimmt: Abbildungsverweise im Quiz korrigiert, Projektionsformel und Symbollegende im Skript, Stufe 3 als Stoffstufe erklärt.

### Hinzugefügt

- **Skript, Kapitel 2:** die Formel *r* = *R* · tan(ρ/2) für den Abstand eines Bildpunkts vom Mittelpunkt, begründet am Strahl zum Südpol in Abb. 2.1, mit Beispiel (ρ = 45° → *r* ≈ 0,41 *R*). Bisher stand sie nur in der Erklärung einer Quizfrage.
- **Skript, Kapitel 4:** Übersicht aller Symbole im Stereogramm (Drehachsen, Drehachsen mit Inversionszentrum, Drehinversionsachsen 3̄, 4̄, 6̄, Inversionszentrum, Spiegelebene, Pole oben, unten und übereinander), gezeichnet mit demselben Code wie die App.
- **Test:** Verweise der Quizfragen auf Abbildungen des Skripts müssen existieren und im Kapitel der Frage liegen, ausser die Angabe nennt ausdrücklich ein anderes Kapitel.

### Geändert

- **Quiz, Startseite und README:** Ein Satz erklärt, dass Stufe 3 mehr Stoff bedeutet (die Vertiefungen des Skripts), nicht unbedingt schwierigere Fragen.

### Behoben

- **Quiz, Abbildungsverweise:** 17 Verweise in 16 Fragen zeigten noch auf die Abbildungsnummern vor der Neuordnung der Kapitel (z. B. `zon-2-05` „Abb. 4.4“ statt 7.4, `sym-1-03` „Abb. 3.1e“ statt 4.1e, `form-1-08` „Abb. 2.5–2.7“ statt 6.5–6.7). Hinweis aus einer externen Durchsicht mit ChatGPT.

## [1.9.0] - 2026-10-29

Skript neu geordnet und erweitert (elf Kapitel, darunter neu Symmetrieoperationen und Punktgruppen, Symmetriesätze, Pyrit, Quarz, rhomboedrische Achsen und die interaktive Abb. 8.5 zum Wachstum), ohne Verweise auf die Vorlesung verständlich; Infobox der App verlinkt jeden Begriff ins Skript; alle Quizfragen durchgesehen und geprüft, mit Lernziel in der Rückmeldung.

### Hinzugefügt

- **Skript, Kapitel 3 „Symmetrieoperationen und Punktgruppen“:** Symmetrieoperation und Symmetrieelement, die Punktsymmetrieoperationen, Kopplung und Kombination am Beispiel 4̄ und 4/*m*, die fünf Drehinversionsachsen mit Stereogrammen und ihren Regeln, Punktgruppen mit den Kästen „Grundlagen · Gruppe“ und „Grundlagen · Untergruppe“ (Bahnen in 3*m*, *mmm*, *mm*2, 222), die 7 Kristallsysteme und 32 Kristallklassen in einer Tabelle; als Vertiefungen „Operationen erster und zweiter Art“ (Farben der Pole) sowie Drehspiegelachsen und Schoenflies-Symbole.
- **Skript, Kapitel 1:** Kasten „Grundlagen · Miller'sche Indizes“ mit eigener Zeichnung der Achsenabschnitte von (362) und dem Gesetz der rationalen Indizes und neuer Abschnitt „Indizes und Gitter: Was sich ändert und was nicht“: Die Fläche (111) behält ihre Indizes bei jedem Achsenverhältnis, ihre Neigung ändert sich (tetragonale Dipyramide bei *c*/*a* = 0,64, 1 und 2); Einheitsfläche und Achsenverhältnis am Kristall aus zwei Dipyramiden.
- **Skript, Kapitel 4, Abschnitt „Die Symmetriesätze“:** Symmetriesatz I und II, jeweils Schritt für Schritt am Stereogramm hergeleitet (2/*m* und *mm*2, Pole nach Händigkeit gefärbt), mit den Umkehrungen und den Folgen für die Symbole. Kapitel 5 und 11 verweisen darauf.
- **Skript, Kapitel 5, zwei Vertiefungen:** „Zwei Aufstellungen derselben Punktgruppe“ (321 und 312, 3*m*1 und 31*m*, 3̄*m*1 und 3̄1*m*, 4̄2*m* und 4̄*m*2, 6̄*m*2 und 6̄2*m*, monoklin *b* oder *c*; {100} in 321 und 312 als hexagonales bzw. trigonales Prisma) und „Was die Punktgruppe über den Kristall verrät“ (zentrosymmetrisch, Laue-Klasse, enantiomorph, polar, piezoelektrisch, mit Tabelle der 11 Laue-Klassen). Kapitel 11 verweist darauf.
- **Skript, Kapitel 6:** Multiplizität (Würfel 6, Oktaeder 8, Rhombendodekaeder 12, Hexakisoktaeder 48; Würfel gegenüber Quader) und neuer Abschnitt „Gleicher Würfel, andere Symmetrie: Pyrit und Galenit“ (*m*3̄ als Untergruppe von *m*3̄*m*, Pentagondodekaeder {210} mit 12 statt 24 Flächen); als Vertiefung die Flächensymmetrie der Würfelfläche des Pyrits und ihre Streifung.
- **Skript, Kapitel 9, Abschnitt „Ein Beispiel: Quarz“:** hexagonales Prisma mit positivem und negativem Rhomboeder in 32, warum das Stereogramm hexagonal aussieht; als Vertiefung Links- und Rechtsquarz.
- **Skript, Kapitel 11:** ein Absatz zu „Alle Parameter frei“; **Kapitel 2:** Hinweis auf das Werkzeug „Winkel“.
- **Skript, Kapitel 9, Vertiefung „Rhomboedrische Achsen“:** die Kanten des gestreckten Würfels als Achsen (*a* = *b* = *c*, α = β = γ ≠ 90°), Abbildung mit den Achsen in 3D und im Stereogramm, Tabelle der Indizes von Würfel, Oktaeder und Rhombendodekaeder in rhomboedrischen und hexagonalen Achsen, und warum man trigonale Kristalle trotzdem hexagonal beschreibt (Calcit und Quarz). Dazu eine Quizfrage als Entwurf.
- **Enantiomorph = chiral:** Skript (Kap. 5) und Tooltip der Infobox nennen beide Begriffe (nach International Tables Vol. A, 10.2.1.1); das Skript ergänzt, dass optische Aktivität auch in *m*, *mm*2, 4̄ und 4̄2*m* möglich ist.
- **Infobox: Begriffe verlinken ins Skript.** Jede Bezeichnung in der Infobox (Volles Symbol, Ordnung, Laue-Klasse, …, Tracht, Habitus, Gitter, Projektionsrichtung), dazu „Aufstellung“, „Schoenflies“ und „Symmetrie erniedrigt“, führt zum Abschnitt im Skript, der sie erklärt; ein Test prüft, dass jeder Begriff einen Verweis hat und jeder Anker im genannten Kapitel liegt. Die bisherigen Links „Skript →“ sind in diese Verweise aufgegangen.
- **Quiz: 31 neue Fragen als Entwurf** zu den neuen Themen: Miller'sche Indizes und Indizes und Gitter (Kap. 1), Symmetrieoperationen, Drehinversionsachsen, Gruppe, Untergruppe, Kristallsysteme, Operationen erster und zweiter Art, Drehspiegelachsen (Kap. 3), Symmetriesätze (Kap. 4), Aufstellungen und Eigenschaften der Punktgruppen (Kap. 5), Multiplizität und Pyrit (Kap. 6), Quarz (Kap. 9), alle Gitterparameter frei (Kap. 11). Kapitel 3 und 9 haben dazu Links „Lernziele prüfen“. Die Fragen zu Kapitel 3 und 9 sind durchgesehen und erscheinen im Quiz; die übrigen erscheinen erst nach der Durchsicht ohne den Schalter „Auch ungeprüfte Fragen zeigen“.
- **Skript, neuer Kastentyp „Grundlagen“** für Grundwissen, auf dem der Text aufbaut; er gehört zum Haupttext und steht in der Legende „So ist das Skript aufgebaut“.

- **Skript, Kapitel 6, Flächenzahl bestimmen:** am Stereogramm durch Abzählen der Bilder eines Pols und in *m*3̄*m* über die Indizes (Zahl der Reihenfolgen mal 2 je Index ungleich 0), mit Tabelle von {100} bis {321} und dem Hinweis, dass die Regel nur in *m*3̄*m* gilt; neues Lernziel und neue Quizfrage `form-2-08` (Entwurf).
- **Quiz, zwei Fragen zur Eigensymmetrie (Stufe 3):** Polmuster der trigonalen Pyramide in 3 (3*m*, mehr Symmetrie als die Punktgruppe) und des Tetraeders in 4̄3*m* (Muster und Punktgruppe stimmen überein), nach dem Muster von `sym-3-01`; die Symmetrie des Musters prüft ein Test nach (`musterGruppe`).
- **Quiz, Durchsicht der Entwürfe (erster Teil):** 30 Fragen von Thomas geprüft. Überarbeitet nach seinen Anmerkungen: `ind-1-02` (Ablenker (101) statt (11∞)), `sym-2-05` (jetzt {112} wie im Link, Erklärung über die Spiegelung, die zwei gleiche Indizes vertauscht, und die Zählung aus Kap. 6), `sym-3-03` (Tetraeder in seiner Eigensymmetrie 4̄3*m*), Generator `gen-geruest3d` (Ablenker mit ähnlich vielen Symmetrieelementen wie das gezeigte Gerüst, mindestens einer mit demselben Symbol in der Mitte und einer mit derselben Lage der Spiegelebene ⊥ c).
- **Quiz, Durchsicht der Entwürfe (zweiter Teil):** weitere Fragen und die Generatoren `gen-koerper` und `gen-geruest3d` geprüft; `form-1-11` → Stufe 2 (`form-2-09`), `form-2-07` → Stufe 3 (`form-3-04`); `form-2-04` spricht von „einer allgemeinen Form“; `sym-3-03` fragt nach dem Polmuster des Tetraeders ohne Punktgruppe. Skript Kap. 6: Es gibt in einer Punktgruppe viele allgemeine Formen; „die allgemeine Form“ meint den Typ.
- **Quiz, räumliche Zeichnungen:** Das Rhombendodekaeder mit [001] bzw. [111] senkrecht wird steiler von oben gezeichnet (45°, 30° gedreht), damit die 4 bzw. 3 Flächen um die Projektionsrichtung zu sehen sind; Bildangaben können dafür `&blick=Höhe,Drehung` tragen. Der Würfel mit [111] und mit [110] senkrecht sieht in der Zeichnung ähnlich aus; die beiden stehen deshalb nie zusammen in einer Frage (`gen-lage`), statt der zweiten Lage kommt das Rhombendodekaeder in derselben Lage.
- **Skript, Kap. 6 (Pyrit):** erklärt das orientierte Symbol 2*mm*.. (Stellen je Blickrichtung, Punkte für „kein Element“), ebenso 4*m*.*m*; die Quizfrage `form-3-03` nennt die Bedeutung der Punkte.
- **Skript, Kapitel 8, interaktive Abbildung 8.5 „Wachstum“:** Galenit aus Würfel und Oktaeder, anfangs gleich weit vom Mittelpunkt; ein Regler lässt eine der beiden Formen doppelt so schnell wachsen, bis sie verschwindet. Kristall (räumliche Zeichnung) und Stereogramm daneben; die Pole der verschwundenen Form fehlen dann auch im Stereogramm (Anregung Thomas zu `hab-2-01`). Eigener Abschnitt „Wenn eine Form verschwindet“ (`#form-verschwindet`) mit den Grenzen √3 und 1/√3; `hab-2-01` verweist dorthin.
- **Skript, unabhängige Durchsicht aller Kapitel:** fachlich präzisiert: Pole bei schiefwinkligen Achsen (nur einzelne weichen ab), Netzebenendichte „in der Regel“, Definition des Symmetrieelements passend zur Drehinversion, Blickrichtungen hängen auch von der Achsenwahl ab, Schoenflies *T*/*O* als Drehgruppen 23/432 mit *T*ₕ, *T*_d, *O*ₕ, *C*ᵢ, *C*ₛ, *C*₃ᵢ, Begründung, warum 6̄ kein Inversionszentrum hat, Streifung des Pyrits schliesst *m*3̄*m*, 432 und 4̄3*m* aus (passt zu *m*3̄ und 23), Domänenzahl der reinen Streckung (3, 6 bzw. 4), Wachstum beim Alaun (kubisch primitives Gitter, {100} am dichtesten). Ergänzt: alle gekürzten Symbole in Kap. 5, „Pol in allgemeiner Lage“ beim ersten Auftreten erklärt, Vorverweise auf (*hkil*). Abb. 9.3a zeigt jetzt wirklich gleich grosse Rhomboeder; Abb. 8.5 hat einen Starttext. Kleinere Korrekturen (Kapitelverweise, Bildunterschrift Abb. 4.3a, Tabellenköpfe „Aufstellung A/B“, Überschrift „Ein reales Beispiel: Bariumtitanat“, 394 K, Raumgruppe *P*3₁21, Querstriche). App: Hinweis zum Pyrit nennt die Flächensymmetrie 2*mm*.. wie das Skript.
- **Skript, Kapitel 10, orientiertes Symbol:** erklärt, in welcher Reihenfolge mehrere Zeichen innerhalb einer Position stehen (Reihenfolge der Richtungen nach International Tables, Tab. 2.2.4.1 und Abschn. 2.2.12): darum 2*mm*.. und *m*.*m*2. Die Angaben zu Borchardt-Ott (Kreuz für Pole der oberen Halbkugel, „1. und 2. Aufstellung“) sind am Buch geprüft und mit Fundstelle versehen.
- **Quiz, Durchsicht abgeschlossen:** alle Fragen und Generatoren von Thomas geprüft. Zuletzt überarbeitet: `gen-flaechensym` erklärt, wie man die Flächensymmetrie am Stereogramm abliest (Achsensymbol und Spiegellinien durch den Pol, je Blickrichtung); `hab-2-03` begründet, warum hoch indizierte Flächen meist schnell wachsen (Besetzungsdichte, Kaliumalaun nach Kleber); `lag-3-03` beginnt mit „Die Form {111}“; `lag-3-07` argumentiert mit (210) statt {0kl}; `verz-3-01` → `hex-2-06` (Kap. 9, Stufe 2), `verz-3-03` → `form-2-10`, `verz-3-09` → `form-2-11` (Kap. 6, Stufe 2). Skript Kap. 6: gestreckter Würfel entlang [001] (Pinakoid und tetragonales Prisma); Kap. 8: Wachstumsgeschwindigkeit und Besetzungsdichte als Regel mit dem Beispiel Kaliumalaun; Kap. 6 und 10: warum im orientierten Symbol gleichwertige Spiegelebenen nur einmal stehen (4*m*.*m* gegenüber 2*mm*..). Nach einer unabhängigen Prüfung präzisiert.
- **Quiz, Hinweise zu Symmetriegerüsten:** Spiegelebenen werden nach Lage verglichen (⊥ c, ∥ c, schräg) statt nur gezählt. Vorher hiess es z. B. bei 4*mm* gegenüber *mmm* „zusätzlich eine Spiegelebene“, obwohl zwei Ebenen ∥ c dazukommen und die Ebene ⊥ c fehlt (betrifft `gen-geruest` und `gen-geruest3d`).
- **Quiz, Lernziel in der Rückmeldung:** Nach jeder Antwort nennt die Rückmeldung in kleiner Schrift das Lernziel der Frage mit Kapitel (wörtlich aus dem Skript), damit sich die Frage einordnen lässt; ebenso das allgemeine Feedback im Moodle-Export.

### Geändert

- **Skript, neue Kapitelfolge:** Das Skript beginnt mit den Indizes und führt die Symmetrie ein, bevor Formen und HM-Symbole sie brauchen: 1 Kristallflächen und Indizes, 2 Die stereographische Projektion, 3 Symmetrieoperationen und Punktgruppen (neu), 4 Symmetriegerüste, 5 Blickrichtungen, 6 Kristallformen, 7 Zonen, 8 Tracht und Habitus, 9 Trigonale und hexagonale Kristalle, als Vertiefungen 10 Lagen und 11 Verzerrungen. „Aufstellung und Indizes“ und das hexagonale Achsensystem stehen jetzt in Kapitel 1; Kapitel 9 erklärt das Rhomboeder als entlang [111] gestreckten Würfel (3̄*m*, hexagonale Achsen) im Haupttext, Kapitel 11 verweist dorthin. Anker und Links aus App und Quiz bleiben gültig; Kapitel- und Abbildungsnummern, Quiz-Kapitel und Links „Lernziele prüfen“ sind angepasst.
- **Ohne Vorlesung verständlich:** Skript, App und Quiz verweisen nicht mehr auf Vorlesung, Übungen oder Folien. Im Skript heisst der unmarkierte Text jetzt Grundstoff, der Kasten am Anfang der Kapitel 10 und 11 „Voraussetzungen“; Hinweise auf spätere Vorlesungsteile verweisen auf die Strukturkristallographie bei Borchardt-Ott & Sowa (enantiomorphe Schraubenachsen, Abschn. 10.1; rhomboedrisches Gitter, Abschn. 7.1). Die Quellen der Quizfragen nennen keine Folien mehr; jede hatte schon eine Lehrbuch- oder Skriptquelle. Die Herkunft aus der Vorlesung Kristallographie an der ETH Zürich nennen Skript („So ist das Skript aufgebaut“), App (Fusszeile) und README. Ein Test prüft das.

### Behoben

- **Quiz, Quellenangaben:** Verweise auf Kapitel und Abbildungen des Skripts folgen der neuen Kapitelfolge.
- **Quiz, Frage zu vier Indizes (Kap. 9):** fragt jetzt nach (112), damit die Ansicht „In der App öffnen“ genau diese Fläche zeigt.
- **Quiz, Links „In der App öffnen“:** Alle Fragen auf Übereinstimmung von Frage und Ansicht geprüft; 18 Links zeigen jetzt das Gefragte: Zonen [11̄0] mit {112}, [1̄01] und [101] tetragonal, ⟨110⟩ in *m*3̄*m*, sechs Domänenrichtungen von BaTiO₃, verzerrter Würfel mit Restgruppe *mmm* (2 Fragen), Galenit nur aus Würfel und Oktaeder in gleichem Abstand, Pinakoid {001}, Pole auf dem Grundkreis in 4, {210} statt {221}, Achsen *a*₁, *a*₂, *a*₃ bei den hexagonalen Richtungsfragen (7 Fragen).
- **Skript, Layout:** Mehr Abstand zwischen den Quellen eines Kapitels und der Überschrift des nächsten.
- **Beispielkristalle Links- und Rechtsquarz, Quelle:** Formen, Indizes und Händigkeit sind jetzt mit Kleber u. a. (2020), Abb. 1.70, belegt statt mit Wikipedia; die Indizes waren bereits dieselben.
- **Skript, Querstriche:** Negative Indizes und Drehinversionen (1̄, 3̄, (h̄k̄l̄) …) haben ihren Querstrich jetzt genau über der Ziffer wie in der App, auch in den gezeichneten Abbildungen; vorher sass er bei manchen Schriften daneben. Ebenso in „Erste Schritte“ der App.

## [1.8.1] - 2026-10-26

Quiz-Startseite übersichtlicher: Kapitel mit Namen, Schalter für ungeprüfte Fragen unter der Auswahl, Stand passend zur gewählten Stufe.

### Geändert

- **Quiz, Startseite:** Die Kapitelknöpfe nennen das Thema (z. B. „3 Symmetriegerüste“ statt „Kap. 3“). Der Schalter „Auch ungeprüfte Fragen zeigen“ steht schlicht unter der Auswahl statt als Karte ganz oben. „Ihr Stand“ zählt jetzt wie die Auswahl darüber nur die Fragen der gewählten Stufe und der Stufen darunter; die Überschrift nennt die Stufe (bisher zählte er alle Stufen, und die Zahlen passten nicht zur Auswahl).

## [1.8.0] - 2026-10-26

Quiz zu den Lernzielen des Skripts: Multiple-Choice-Fragen in drei Stufen mit sofortiger Rückmeldung, darunter Bildfragen mit räumlichen Zeichnungen und Stereogrammen; ungeprüfte Fragen lassen sich auf der Startseite zuschalten. Dazu Moodle-Export und Links „Lernziele prüfen“ im Skript.

### Hinzugefügt

- **Quiz (`quiz.html`, erste Fragen):** Multiple-Choice-Fragen zu den Lernzielen des Skripts in drei Stufen (Grundlagen, Anwendung, Vertiefung), nach Kapitel und Anzahl wählbar. Nach jeder Antwort: richtig oder falsch, ein Hinweis, warum die gewählte Antwort falsch ist, die Erklärung mit Quelle, „Im Skript nachlesen“ und „In der App öffnen“. Fragetypen: Einfach- und Mehrfachauswahl, Frage mit Stereogramm, Stereogramme als Antworten, Bild mit Bildern als Antworten. Höchstens die Hälfte eines Quiz sind erzeugte Fragen, aus demselben Generator höchstens 30 %; reichen die handgeschriebenen Fragen nicht, wird das Quiz kürzer. Zuerst kommen Fragen, die noch nie oder zuletzt falsch beantwortet wurden; der Stand je Kapitel wird nur lokal im Browser gespeichert. Die Links ins Skript und in die App öffnen einen neuen Tab, damit das Quiz offen bleibt; ein laufendes Quiz übersteht ausserdem Neuladen und den Zurück-Knopf. Erste Fragen: Stufe 1 zu Kapitel 1 (Projektion) und Kapitel 4 (Zonen), dazu erzeugte Fragen „Symmetriegerüst → Punktgruppe“ für alle 32 Punktgruppen (Stufe 1: Gerüste aus Vorlesung und Skript, Stufe 2: die übrigen). Alle Fragen sind fachlich durchgesehen und freigegeben; neue Fragen erscheinen erst nach der Durchsicht (Vorschau mit `quiz.html?entwurf`). Link „Quiz“ im Kopf von App und Skript.
- **Quiz, Stufe 1 für die Kapitel 2, 3, 5, 6 und 7:** Fragen zu Kristallformen im Stereogramm (Zuordnung Stereogramm ↔ Körper, allgemeine und spezielle Form, andere Projektionsrichtung), Symmetriegerüsten (Darstellung der Symmetrieelemente, Bild eines Pols, 4 und 4̄), Tracht und Habitus, Blickrichtungen und Hermann-Mauguin-Symbolen sowie zum hexagonalen Achsensystem; dazu eine erste Frage der Stufe 2 (Pol von (100) in Richtung [210]). Die Tests rechnen die überprüfbaren Antworten nach (Flächenzahlen aus dem Formenkatalog, Bild eines Pols und Bahnen aus den Gruppenoperationen, Blickrichtungen, Winkel im hexagonalen Achsensystem).
- **Quiz, Stufe 2 für die Kapitel 1 und 4:** mehrschrittige Fragen mit typischen Fehlern als falschen Antworten, z. B. Winkelkoordinaten und Pol einer Fläche, Gegenfläche, Abstand eines Bildpunkts von der Mitte (nicht längentreu), Winkel zwischen zwei Polen, Zonenachse mit Probe, Grundkreis bei Projektion entlang [111], Fläche im Schnittpunkt zweier Zonen, Zonenpol und Flächenpol ausserhalb des kubischen Systems, Zonengleichung bei nichtkubischer Metrik. Die Tests rechnen auch diese Antworten mit der Projektion und den Gittern der App nach. Bei Fragen mit Stereogrammen als Antworten gilt die Option „Zonenachse ausblenden“ jetzt auch für die Antwortbilder.
- **Quiz, Stufe 2 für die Kapitel 2, 3, 5, 6 und 7:** z. B. Flächenzahl derselben Indizes in verschiedenen Punktgruppen ({110} in 4/*mmm*, {111} allgemein in 4/*m*, {211} in *m*3̄*m*), Ordnung und allgemeine Form, Bahn eines Pols unter einer Drehung des Kristalls, offene Formen am Stereogramm; Bahnen in 2/*m* (eindeutige Achse b), 4̄ und *mmm* als Bildauswahl, 2 ⊥ *m* erzeugt 1̄; Wachstum und Tracht; volles und gekürztes Symbol (*m*3̄*m*, *m*3̄), Positionen in 4*mm* am Symmetriegerüst und in *mm*2; Familie ⟨100⟩, Winkel und Flächenpole im hexagonalen Achsensystem. Neue Prüfungen in den Tests rechnen Flächenzahlen über die Lagesymmetrie, Gruppenordnungen, Bahnen und Symbole nach.
- **Quiz, Stufe 3 (Vertiefungen):** Fragen zu Kapitel 8 (Lagesymmetrie eines Pols, Flächenzahl bei gleicher Flächensymmetrie in kleinerer Gruppe, Richtungen und Geraden, Wyckoff-Lagen, erzeugende Symmetrie und Eigensymmetrie) und Kapitel 9 (Restgruppe des gestreckten Würfels, Zerfall von Würfel und Oktaeder, Polarisation und polare Gruppen, Domänen in BaTiO₃) sowie zu den Vertiefungen der Kapitel 1–4, 6 und 7 (Normalen- und Flächenwinkel, Winkel nur auf Grosskreisen, Reflexionsgoniometer, Grenzform, asymmetrische Flächeneinheit, Polmuster und Eigensymmetrie, Zonenpol, Komplikationsregel, Platzhalter 1, Schreibweise der International Tables, (hkil)). Zwei erzeugte Fragen zu Kapitel 8 aus dem Formenkatalog: Flächenzahl aus Ordnung und Flächensymmetrie, Flächensymmetrie einer Form am Symmetriegerüst. Die Tests rechnen Lagesymmetrien, Restgruppen, Zerfall und Domänenzahl mit den Gruppenoperationen der App nach.
- **Quiz, räumliche Zeichnungen:** neuer Fragetyp „Bild → Bilder“ mit festen räumlichen Zeichnungen (SVG aus den Daten der App, `js/bild3d.js`): Kristall leicht von oben, *a* zum Betrachter, *b* nach rechts, die Projektionsrichtung senkrecht mit Pfeil und Äquatorebene; Symmetriegerüst in der Umkugel mit Spiegelebenen als Scheiben und Achsensymbolen an beiden Enden. Die Zeichnungen funktionieren offline und im Moodle-Export. Drei erzeugte Fragengruppen, je in beide Richtungen: Kristall ↔ Stereogramm (Kap. 2; Stufe 1: Würfel, Oktaeder, Rhombendodekaeder, Tetraeder, tetragonales und hexagonales Prisma, tetragonale und hexagonale Dipyramide; Stufe 2: Rhomboeder, trigonales Prisma, rhombische Dipyramide, Oktaeder neben tetragonaler Dipyramide), Lage eines Kristalls ↔ Stereogramm (Kap. 2, Stufe 2: Würfel, Oktaeder und Rhombendodekaeder mit [001], [111] und [110] als Projektionsrichtung) und räumliches Symmetriegerüst ↔ Stereogramm (Kap. 3, 27 Punktgruppen; die kubischen ausser 23 sind als Zeichnung zu dicht, 23 hat ohne sie keine Ablenker). Die Tests zählen die Pole der beschriebenen Stereogramme nach und prüfen ρ.
- **Quiz, Schalter „Auch ungeprüfte Fragen zeigen“:** Auf der Startseite kann jede Nutzerin und jeder Nutzer die noch nicht durchgesehenen Fragen einschalten; sie erscheinen gekennzeichnet mit „Entwurf“. Die Wahl wird im Browser gemerkt, `quiz.html?entwurf` schaltet sie weiterhin ein. Ohne Schalter zeigt das Quiz nur geprüfte Fragen.
- **Skript → Quiz:** Am Ende jedes Kapitels führt „Lernziele prüfen im Quiz“ mit Kapitel und Stufe vorgewählt ins Quiz (`quiz.html?kap=4&stufe=1`, neuer Tab). Fehlen in der gewählten Stufe noch Fragen, wählt das Quiz die nächste Stufe bzw. alle Kapitel mit Fragen.
- **Moodle-Export der Quizfragen:** `node tools/moodle-export.mjs quiz.xml` schreibt die geprüften Fragen als Moodle-XML (Multiple Choice, Kategorien nach Kapitel und Stufe, Stereogramme als eingebettete SVG mit eingebetteter Schrift, damit die Querstriche über negativen Indizes stimmen).

### Geändert

- **Monokline Aufstellung einheitlich in App, Skript und Quiz:** Standard ist *b* als eindeutige Achse (*unique axis* der International Tables), gebräuchlich ist auch *c*. Der Begriff „eindeutige Achse“ der App gilt jetzt auch in Skript und Quiz. Das Skript (Kap. 6, Blickrichtungen) nennt beide Aufstellungen statt nur *b* und warnt vor den mehrdeutigen Bezeichnungen „1./2. Aufstellung“; die Quizfrage zur monoklinen Blickrichtung und die Erklärungen der erzeugten Fragen „Symmetriegerüst → Punktgruppe“ sagen dasselbe.
- **Hinweise der Fragen „Symmetriegerüst → Punktgruppe“:** Achsen werden nach ihrer Richtung verglichen. Liegt im Ablenker an derselben Stelle eine Achse anderen Charakters, heisst es jetzt „an derselben Stelle eine 3-zählige Drehachse statt der 3-zähligen Drehinversionsachse“ statt „zusätzlich eine 3-zählige Drehachse; dafür fehlt ihm eine 3-zählige Drehinversionsachse“; dieselbe Achse in anderer Richtung heisst „in anderer Richtung“.
- **Abbildungen aus Link-Adressen** werden jetzt in `js/scene.js` erzeugt (`stereoForHash`), gemeinsam für Skript und Quiz. Das Stereogramm kennt zwei neue Optionen: grössere Polsymbole (für kleine Bilder) und Zonen ohne Markierung der Zonenachse.

## [1.7.0] - 2026-10-25

Lagen und Multiplizität: Ausgangspol rastet in spezieller Lage ein, Wyckoff-Lage mit Multiplizität in der Infobox, neues Skriptkapitel 8; im Skript sind Vertiefungen jetzt vom Vorlesungsstoff unterschieden.

### Hinzugefügt

- **Ausgangspol in spezieller Lage (Punktgruppen):** Nahe an einer Achse (4°) oder Spiegelebene (3°) rastet der Ausgangspol beim Ziehen ein; weiter weg bleibt er frei. Die Infobox zeigt unter „Lage des Ausgangspols“, ob die Lage allgemein oder speziell ist, mit Wyckoff-Lage und Lagesymmetrie nach ITA Tab. 10.1.2.2 (z. B. „speziell (24*e*, Lagesymmetrie ..*m*)“ in *m*3̄*m*), und erklärt die Polzahl: Ordnung der Gruppe geteilt durch die Zahl der Operationen, die den Pol festhalten. Zusammenfallende Pole werden einmal gezeichnet; fallen Bild und Spiegelbild zusammen, ist der Pol bei „Pole nach Händigkeit färben“ grau, in der 3D-Konstruktion liegen die Objekte übereinander. Auch Werte von ρ und φ aus Reglern oder Links, die auf einem Symmetrieelement liegen, gelten als spezielle Lage. Die Wyckoff-Lagen der Aufstellungen ohne eigenen Formkatalog (monoklin Achse *c*, 312, 31*m*, 3̄1*m*, 4̄*m*2, 6̄2*m*) stammen aus ITA Tab. 10.1.2.2.
- **Skript, neues Kapitel 8 „Lagen, Flächensymmetrie und Multiplizität“:** allgemeine und spezielle Lage, Lagesymmetrie, die sieben Lagen eines Pols in 4/*mmm*, Wyckoff-Lagen, orientiertes Symbol der Flächensymmetrie, Flächenzahl = Ordnung der Punktgruppe / Ordnung der Flächensymmetrie (mit Tabelle für *m*3̄*m*), Richtungen und Punktformen, Lage und Flächenform, erzeugende Symmetrie und Eigensymmetrie, Ausblick auf die Punktlagen der Raumgruppen. Quellen: Borchardt-Ott & Sowa Abschn. 9.2 und 10.4, ITA Abschn. 10.1.2.2–10.1.2.3, Hoffmann Abschn. 6.1.5. Das Kapitel „Symmetrieändernde Verzerrungen“ ist jetzt Kapitel 9.
- **Links aus der Infobox ins Skript:** hinter „Wyckoff-Lage, Flächensymmetrie“, „Eigensymmetrie der Form“ und „Lage des Ausgangspols“ führt „Skript →“ zum passenden Abschnitt von Kapitel 8.

### Geändert

- **„Lage“ heisst jetzt „Projektionsrichtung“:** Die Auswahl in der Karte „Kristallform“ und die Zeile in der Infobox heissen „Projektionsrichtung“, wie seit 1.3.0 im Skript und in den Erklärtexten. Die Auswahlpunkte nennen nur noch die Richtung ([001], [111], [110] bzw. c, a, b). So bleibt „Lage“ frei für die allgemeine und spezielle Lage von Flächen und Richtungen (Wyckoff-Lage in der Infobox).
- **Skript: Vorlesungsstoff und Vertiefung unterscheidbar.** Der Text ohne Kennzeichnung behandelt, was in Vorlesung und Übungen vorkommt. Was darüber hinausgeht, steht in Kästen „Vertiefung“ mit Thema und einem ersten Satz dazu, woran die Vertiefung anknüpft und wozu man sie braucht; ganze Abschnitte und Kapitel (vierstellige Indizes, Kap. 8 und 9) tragen das Etikett „Vertiefung“, auch im Inhaltsverzeichnis. Der Abschnitt zu den vierstelligen Indizes ist als Ganzes wie ein Vertiefungskasten abgesetzt. Vor Kap. 8 steht ein Trenner „Vertiefungen“ (auch als Zwischenüberschrift im Inhaltsverzeichnis), Kap. 8 und 9 tragen eine durchgehende Randlinie und beginnen mit einem Kasten „Bezug zur Vorlesung“. Bedienhinweise stehen in Kästen „In der App“. Lernziele und Zusammenfassungen nennen zuerst den Vorlesungsstoff, darunter „Zur Vertiefung“; Merke-Kästen in Vertiefungen sind gekennzeichnet. Eine kurze Einleitung vor Kapitel 1 erklärt die Kennzeichnung. Kein Inhalt ist weggefallen; Absätze wurden nur innerhalb ihres Abschnitts umgestellt.
- **Wyckoff-Lage mit Multiplizität:** Die Infobox schreibt die Wyckoff-Lage wie die International Tables, mit der Multiplizität vor dem Buchstaben, z. B. „6*a*, 4*m*.*m*“ für den Würfel in *m*3̄*m* (vorher „a“).

## [1.6.0] - 2026-10-24

3D-Konstruktion: Ansichten entlang der Blickrichtungen, Bildexport immer hell und durchsichtig, Flächenpole abschaltbar; Seitenleiste nach dem Prinzip „weniger auf einmal“.

### Hinzugefügt

- **Ansichten der 3D-Konstruktion entlang der Blickrichtungen:** Unter der 3D-Ansicht stehen neben „Schräg“ drei Knöpfe, je einer für die drei Blickrichtungen des Kristallsystems (Positionen im vollen Hermann-Mauguin-Symbol), mit deren Farbe: kubisch [001], [111], [110]; tetragonal [001], [100], [110]; trigonal und hexagonal [001], [100], [210]; orthorhombisch und monoklin [100], [010], [001]. Triklin, ohne Blickrichtung im Symbol, blickt entlang der Kristallachsen *a*, *b*, *c*. Aus jeder Richtungsfamilie wird die Richtung parallel zur Projektionsrichtung gewählt (Bild wie im Stereogramm), sonst eine senkrecht dazu (seitlicher Blick, Äquatorebene von der Kante); bei Kristallformen folgt die Wahl der Lage, z. B. kubisch mit [111] ∥ Projektionsrichtung: [100], [111], [11̄0]. Die Knöpfe ersetzen „Von oben“ und „Seitlich“.
- **3D-Konstruktion kopieren und speichern:** „Kopieren“ und „PNG“ im Kopf der 3D-Ansicht liefern die gezeigte Ansicht als PNG (etwa 2000 Pixel breit) mit allen Beschriftungen (Indizes, N und S, Achsen, Winkel).
- **Stereogramm auch als PNG:** Im Kopf des Stereogramms „Kopieren“, „SVG“ und „PNG“ (2048 × 2048 Pixel).
- **Flächenpole abschaltbar** (unter „Darstellung“), bei Punktgruppen und bei Kristallformen: Die Pole verschwinden aus Stereogramm und 3D-Konstruktion, die Objekte bzw. der Kristall bleiben. So lässt sich das Stereogramm zu einem Körper selbst vorhersagen oder als leere Vorlage exportieren. Ohne Pole entfallen auch Indizes, Projektionsstrahlen, Pole der unteren Halbkugel und die Färbung nach Händigkeit; ihre Schalter sind dann gesperrt und behalten ihre Einstellung. Im Link: `pole=0`.
- **Nord- und Südpol und Äquator der Umkugel abschaltbar** (unter „Darstellung“). Im Link: `ns=0`.

### Geändert

- **Bildexport immer hell und mit durchsichtigem Hintergrund,** auch wenn die App im Dunkelmodus läuft; beim Stereogramm bleibt die Kreisfläche weiss. So passen die Bilder auf Folien mit beliebigem Hintergrund. Die 3D-Konstruktion wird dafür unsichtbar ein zweites Mal gezeichnet; die Anzeige ändert sich nicht. Die Exporte sind auf dem Telefon ausgeblendet.
- **Seitenleiste nach dem Prinzip „weniger auf einmal“ geordnet:** Sichtbar ist, was man aus Vorlesung und Lehrbuch von einem Stereogramm erwartet; alle weiteren Anzeigeoptionen stehen unter **Darstellung**, gegliedert nach Tafel: „Stereogramm und 3D-Konstruktion“ (Flächenpole, Farben nach Blickrichtung, Kristallachsen), „Stereogramm“ (Pole nach Händigkeit bzw. der unteren Halbkugel, Wulffsches Netz), „3D-Konstruktion“ (Umkugel, Nord- und Südpol mit Äquator, Äquatorebene, Projektionsstrahlen, Flächennormalen). In der Karte „Kristallform“ trennt die Überschrift „Anzeigen“ die Auswahl von Indizes und Symmetriegerüst; das Gerüst heisst dort „(im Stereogramm)“, weil es in 3D nicht erscheint. Eingeklappte Abschnitte nennen unter ihrer Überschrift, was man in ihnen findet. Ein gesperrter Schalter sagt darunter, warum (z. B. „nur mit Flächenpolen“); Poldistanz und Azimut sind ohne „Objekt in allgemeiner Lage“ gesperrt. Weicht unter „Darstellung“ etwas vom Standard ab (z. B. über einen Link), öffnet sich der Abschnitt beim Laden.
- **Kopieren legt beim Stereogramm ein Bild (PNG) in die Zwischenablage** statt des SVG-Quelltexts; es lässt sich so direkt in Folien und Dokumente einfügen. Das SVG gibt es weiterhin über „SVG“ als Datei.

## [1.5.0] - 2026-10-20

Seitenleiste neu geordnet: „Gitter“ und „Gestalt“ getrennt; „Symmetrie brechen“ als einziger Weg zur Symmetrieänderung, mit Streckung oder allen Parametern frei.

### Geändert

- **„Gitter und Gestalt“ aufgeteilt** in zwei Abschnitte: **Gitter** (alles, was das Gitter und damit das Stereogramm ändert) und darunter **Gestalt** (Grösse, Abstände der Formen, offene Form und Ergänzungsformen; ändert nur den Körper, nicht das Stereogramm).
- **Symmetrie brechen** ist der einzige Weg zu einer Symmetrieänderung: Ohne den Schalter bleibt die Symmetrie immer erhalten. Mit ihm wählt man **Streckung** (entlang einer Blickrichtung, bezogen auf das unverzerrte Gitter) oder **Alle Parameter frei**. Bei der Streckung zeigen die Gitterregler das gestreckte Gitter und sind gesperrt; der Wechsel zu „Alle Parameter frei“ übernimmt das gezeigte Gitter.
- **Streckung nur noch entlang symmetrieändernder Richtungen:** tetragonal ⟨100⟩, ⟨110⟩; trigonal und hexagonal ⟨100⟩, ⟨210⟩; kubisch ⟨100⟩, ⟨111⟩, ⟨110⟩. Entlang *c* sowie im orthorhombischen und monoklinen System entfällt sie, weil sie dort nur Gitterparameter ändert, die das System ohnehin freilässt.
- Links: `str=` schaltet „Symmetrie brechen“ mit Streckung ein (auch Faktor 1); `br=1` ohne `str` bedeutet wie bisher alle Gitterparameter frei. Links und gespeicherter Zustand aus früheren Versionen gelten weiter (Streckung entlang *c* oder in orthorhombischen und monoklinen Kristallen wird ignoriert).

## [1.4.0] - 2026-10-20

Streckung entlang einer Blickrichtung (Würfel → Rhomboeder) und Skript-Kapitel 8 „Symmetrieändernde Verzerrungen“.

### Hinzugefügt

- **Skript, Kapitel 8 „Symmetrieändernde Verzerrungen“:** Streckung des Würfels entlang ⟨100⟩, ⟨111⟩ und ⟨110⟩ mit Restgruppen 4/*mmm*, 3̄*m*, *mmm* (je Körper und Stereogramm über dem verbleibenden Symmetriegerüst), Unterschied zwischen Streckung und Polarisation (polare Gruppen 4*mm*, *mm*2, 3*m*) und als Beispiel aus der Natur die drei ferroelektrischen Phasen von BaTiO₃ mit Eigenschaften und Domänen. Ein Ausblick über den Stoff der Vorlesung hinaus, als Motivation gedacht.
- **Streckung entlang einer Blickrichtung** (unter „Gitter und Gestalt“): Richtung aus jeder Blickrichtung des Kristallsystems (kubisch [001], [111], [110]; tetragonal [001], [100], [110]; trigonal und hexagonal [001], [100], [210]; orthorhombisch a, b, c; monoklin b) und ein Faktor von 0,5 bis 2. Gitter und Kristall werden affin gestreckt oder gestaucht; die Infobox zeigt die verbleibende Punktgruppe und den Zerfall der Form, z. B. Würfel entlang [111]: m3̄m → 3̄m, Rhomboeder. Streckungen, die die Symmetrie erhalten (z. B. tetragonal entlang c), werden als solche benannt: Sie ändern nur Gitterparameter, die das System ohnehin freilässt. Ist die Restgruppe eines kubischen Kristalls trigonal, nennt die Infobox die hexagonalen Achsen (c ∥ [111], a₁ ∥ [11̄0], a₂ ∥ [011̄]), c/a und die Formen mit Namen und Indizes in hexagonalen Achsen (z. B. Würfel {100} → Rhomboeder {101} = {101̄1}; Oktaeder → Pinakoid {0001} + Rhomboeder {022̄1}). Die Streckung steht im Link (`str=111,1.3`); bei Beispielkristallen ist sie wie „Symmetrie brechen“ nicht verfügbar.

### Behoben

- „Flächensymmetrie zeigen“ bei erniedrigter Symmetrie: Zerfällt eine Form, erhält jetzt jede Teilform ihr Flächenmuster (bisher nur eine, auch bei „Symmetrie brechen“).

## [1.3.0] - 2026-10-19

Skript zur Vorlesung als eigene Seite mit sieben Kapiteln; Habitus-Regel verschärft; Begriffe wie in der Vorlesung.

### Hinzugefügt

- **Skript zur Vorlesung** als eigene Seite (`skript.html`, Link „Skript“ in der Kopfzeile der App): Text in der Reihenfolge der Vorlesung, Begriffe nach Borchardt-Ott & Sowa, Abbildungen mit dem Code der App erzeugt und jeweils mit „In der App öffnen“. Sieben Kapitel: 1 Die stereographische Projektion (mit interaktiver Schnittskizze), 2 Kristallformen im Stereogramm, 3 Symmetriegerüste im Stereogramm, 4 Zonen (Zonengleichung, Kreuzschema, Zonenachse und Flächennormale), 5 Tracht und Habitus, 6 Blickrichtungen (Hermann-Mauguin-Symbol, volles und gekürztes Symbol), 7 Hexagonale Achsen und vierstellige Indizes. Kapitel 2 zeigt zu jedem Stereogramm den Körper in derselben Lage in 3D, Kapitel 3 das Symmetriegerüst von *mmm* auch in 3D. Jedes Kapitel mit Lernzielen, Merksätzen, Zusammenfassung und Quellen; fachlich gegen Borchardt-Ott & Sowa gegengeprüft. Offline verfügbar wie die App.

### Geändert

- Habitus: isometrisch nur noch, wenn auch L₃/L₁ ≥ 2/3 (bisher genügten L₂/L₁ ≥ 2/3 und L₃/L₂ ≥ 2/3, womit L₃/L₁ bis 0,44 sinken konnte). Dadurch gelten z. B. die orthorhombischen Formen mit Standardgitter (1,24 : 1 : 0,80) und die triklinen Formen nicht mehr als isometrisch.
- Auf Laptops ohne Untertitel in der Kopfzeile, damit sie auf eine Zeile passt.
- Intern: Szenenberechnung und Link-Adresse in `js/scene.js`, gemeinsame Farben und Kopfzeile in `css/base.css` (von App und Skript genutzt; die App zeigt unverändert dasselbe).
- Begriffe wie in der Vorlesung: Die Lage heisst „[001] ∥ Projektionsrichtung“ (statt „Blickrichtung“, das für die Symmetrierichtungen des Hermann-Mauguin-Symbols reserviert bleibt), die Kugel der 3D-Ansicht „Umkugel“, und die dritte hexagonale Blickrichtung wird als ⟨210⟩ bezeichnet (Borchardt-Ott; dieselbe Richtungsfamilie wie ⟨11̄0⟩ in ITA).

## [1.2.0] - 2026-10-18

Zonen direkt wählen: alle Zonen des Kristalls in der Infobox, auch mehrere zugleich, jede in eigener Farbe.

### Hinzugefügt

- **Zonen direkt wählen:** Mit dem Werkzeug „Zone“ listet die Infobox alle Zonen des dargestellten Kristalls mit mindestens drei Flächen, gruppiert nach symmetrisch gleichwertigen Zonenachsen ⟨uvw⟩ (z. B. Galenit: ⟨100⟩, ⟨110⟩, ⟨111⟩, ⟨211⟩). Antippen einer Gruppe wählt alle ihre Zonen, Antippen einer Richtung nur diese; mehrere Zonen sind zugleich wählbar. Jede gewählte Zone erscheint in eigener Farbe mit Zonenkreis, Zonenachse, Flächen und Polen im Stereogramm und in 3D. Zwei angetippte Pole fügen ihre Zone der Auswahl hinzu. Die Auswahl steht im Link (`zonen=`).

## [1.1.0] - 2026-10-18

Hilfen für den Einstieg: Tooltips, ⓘ-Erklärungen auf Touch-Geräten, Karte „Erste Schritte“ und weniger gleichzeitig sichtbare Optionen.

### Hinzugefügt

- **Tooltips:** Am Laptop erklären Tooltips (Maus oder Tastaturfokus) jedes Bedienelement, die Punktgruppen-Buttons (Symbol, Schoenflies, System, Ordnung) und die Aufstellungen. Über einem Flächenpol zeigt ein Tooltip (hkl), ρ und φ, bei zusammenfallenden Polen beide.
- **ⓘ auf Touch-Geräten:** Auf iPad und Telefon klappt ein ⓘ an den Abschnittsüberschriften die Erklärungen des Abschnitts auf.
- **Erste Schritte:** Beim ersten Besuch ohne Link eine Karte mit vier Schritten (Galenit, Fläche und Pol, Projektion, Symmetriegerüst), wegklickbar und über „?“ wieder zu öffnen.

### Geändert

- „Gitter und Gestalt“ und „Darstellung“ starten zugeklappt; offen/zu wird je Abschnitt gemerkt. Vier Indizes (hkil) und „Flächensymmetrie zeigen“ liegen unter „Weitere Optionen“.
- Die längeren Erläuterungen der Infobox sind einklappbar; der Zustand wird gemerkt.

## [1.0.1] - 2026-10-18

Korrekturen nach dem Abgleich der Erklärtexte mit Borchardt-Ott & Sowa, Hoffmann und ITA; Zeile „Piezoelektrisch“ in der Infobox der Punktgruppen.

### Hinzugefügt

- **Piezoelektrisch:** Die Infobox der Punktgruppen zeigt neben „Polar“ (10 Gruppen, spontane Polarisation) auch „Piezoelektrisch“ (20 Gruppen: ohne Inversionszentrum, ausser 432), berechnet aus den Invarianten des Piezotensors. Bei Quarz (32): polar nein, piezoelektrisch ja.

### Geändert

- **Azimut φ nach Borchardt-Ott & Sowa (Tab. 5.1):** ab dem rechten Rand (→, bei orthogonalen Achsen b) im Uhrzeigersinn, (100) bei 90°; bisher ab ↓ im Gegenuhrzeigersinn. Die Adresse verwendet `az=`; alte Links mit `phi=` und gespeicherte Einstellungen werden umgerechnet, der Pol bleibt an derselben Stelle.
- **Poldistanz ρ nach Borchardt-Ott & Sowa (Abschn. 5.6):** Pole der unteren Halbkugel zählen vom Südpol mit negativem Vorzeichen (bisher ρ > 90°), in Anzeige und Adresse; alte Links mit `rho=` über 90° gelten weiter.
- **Begriffe nach Borchardt-Ott & Sowa:** Poldistanz ρ, Normalenwinkel n und Flächenwinkel f, Zonengleichung, erzeugende Symmetrie; kubische Formnamen (Tetraedrisches Pentagondodekaeder, Tristetraeder, Trisoktaeder, Diploid, Gyroid), abweichende ITA-Namen in Klammern.
- Quarz: Hinweis zu linken und rechten Formen präzisiert; Habitus: Fall mit zwei Verhältnissen unter 2/3 erklärt.

### Korrigiert

- **Formnamen in 4̄3m:** {112} heisst jetzt Tristetraeder (Dreiecksflächen), {221} Deltoiddodekaeder (Deltoide); die Namen waren vertauscht. Die Kennungen in Links (`f=-43m:c38` = {112}, `c39` = {221}) bleiben wie in v1.0.0. Ein Test prüft die Flächenform der kubischen Formen.
- **Quellenangabe der Beispielkristalle:** Der Satz „Die Formen und das Gitter sind belegt“ entfällt; rekonstruierte Formen und frei gewählte Gitter stehen bei der jeweiligen Quelle. Magnesium: Seitenangabe Hoffmann S. 125–127.
- **Turmalin:** Begründung der Hemimorphie vervollständigt (keine Operation von 3m führt c in −c über).
- **Zone mit vier Indizes:** Zonenachse zuerst dreiindiziert berechnet, vierindiziert angegeben; Zonengleichung hu + kv + it + lw = 0.

## [1.0.0] - 2026-10-18

Erste Version mit Versionsnummer. Sie fasst den Stand nach den Pull Requests #1 bis #5 zusammen.

### Hinzugefügt

- **Punktgruppen:** Stereogramme aller 32 kristallographischen Punktgruppen nach ITA Vol. A, mit den Aufstellungen 321/312, 3m1/31m, 3̄m1/3̄1m, 4̄2m/4̄m2, 6̄m2/6̄2m und monoklin Achse b/c. Objekt in allgemeiner Lage (Pol ziehen, Antippen wechselt die Halbkugel), Pole wahlweise nach Händigkeit gefärbt.
- **Blickrichtungen:** Symmetrieelemente den Positionen des vollen Hermann-Mauguin-Symbols zugeordnet und auf Wunsch farbig in Stereogramm, 3D, Legende und Infobox; Blickrichtungen in 3D einzeln ausblendbar.
- **Kristallformen:** 115 Formen nach ITA Tab. 10.1.2.2 mit Wyckoff-Lage, Flächen- und Eigensymmetrie. Ohne „Flächensymmetrie zeigen“ je Punktgruppe die allgemeine Form und die Formen mit der Punktgruppe als Eigensymmetrie (67 Formen); mit der Option alle Formen und ein Flächenmuster, das die Flächensymmetrie zeigt.
- **Beispielkristalle:** Galenit, Pyrit, zwei tetragonale Dipyramiden, Rutil, rhombisch-pyramidaler Kristall, Topas, Gips, triklin-pinakoidaler Kristall, Magnesium, Links- und Rechtsquarz, Turmalin, mit Quellenangabe.
- **Tracht und Habitus** nach Borchardt-Ott & Sowa in der Infobox.
- **Werkzeuge „Zone“ und „Winkel“** in Stereogramm und 3D-Ansicht; „Winkel“ auch im Punktgruppenmodus mit Name der verbindenden Symmetrieoperation.
- **Gitter und Gestalt:** Gitterparameter im Rahmen des Kristallsystems oder frei („Symmetrie brechen“, mit Restpunktgruppe und Zerfall der Form), Abstände der Formen, offene Formen mit Ergänzungsformen.
- **3D-Konstruktion** gekoppelt an das Stereogramm: Projektionskugel, Flächennormalen, Projektionsstrahlen, Stereogramm in der Äquatorebene.
- **Links auf Ansichten:** Zustand lesbar in der Adresse, Button „Link kopieren“ für Folien.
- **Oberfläche** für Laptop, iPad und Telefon: Seitenleiste, Telefon-Ansicht mit Umschalter, grosse Touch-Ziele, helles und dunkles Farbschema, selbst gehostete Schriften.
- **Offline-Betrieb:** Service Worker hält alle Dateien vor; die App läuft nach dem ersten Aufruf auch ohne Netz, auch als Web-App auf dem Homescreen.
- Versionsnummer im Fuss der App, automatische Tests (GitHub Actions) und Veröffentlichung über Release-Tags.

[Unreleased]: https://github.com/manganite/stereography/compare/v1.22.5...HEAD
[1.22.5]: https://github.com/manganite/stereography/compare/v1.22.4...v1.22.5
[1.22.4]: https://github.com/manganite/stereography/compare/v1.22.3...v1.22.4
[1.22.3]: https://github.com/manganite/stereography/compare/v1.22.2...v1.22.3
[1.22.2]: https://github.com/manganite/stereography/compare/v1.22.1...v1.22.2
[1.22.1]: https://github.com/manganite/stereography/compare/v1.22.0...v1.22.1
[1.22.0]: https://github.com/manganite/stereography/compare/v1.21.0...v1.22.0
[1.21.0]: https://github.com/manganite/stereography/compare/v1.20.0...v1.21.0
[1.20.0]: https://github.com/manganite/stereography/compare/v1.19.0...v1.20.0
[1.19.0]: https://github.com/manganite/stereography/compare/v1.18.0...v1.19.0
[1.18.0]: https://github.com/manganite/stereography/compare/v1.17.0...v1.18.0
[1.17.0]: https://github.com/manganite/stereography/compare/v1.16.0...v1.17.0
[1.16.0]: https://github.com/manganite/stereography/compare/v1.15.0...v1.16.0
[1.15.0]: https://github.com/manganite/stereography/compare/v1.14.0...v1.15.0
[1.14.0]: https://github.com/manganite/stereography/compare/v1.13.0...v1.14.0
[1.13.0]: https://github.com/manganite/stereography/compare/v1.12.1...v1.13.0
[1.12.1]: https://github.com/manganite/stereography/compare/v1.12.0...v1.12.1
[1.12.0]: https://github.com/manganite/stereography/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/manganite/stereography/compare/v1.10.0...v1.11.0
[1.10.0]: https://github.com/manganite/stereography/compare/v1.9.1...v1.10.0
[1.9.1]: https://github.com/manganite/stereography/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/manganite/stereography/compare/v1.8.1...v1.9.0
[1.8.1]: https://github.com/manganite/stereography/compare/v1.8.0...v1.8.1
[1.8.0]: https://github.com/manganite/stereography/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/manganite/stereography/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/manganite/stereography/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/manganite/stereography/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/manganite/stereography/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/manganite/stereography/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/manganite/stereography/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/manganite/stereography/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/manganite/stereography/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/manganite/stereography/releases/tag/v1.0.0
