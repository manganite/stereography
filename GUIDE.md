# Regeln der App „Stereographische Projektion“

Verbindlich, zusätzlich zum Leitfaden der Familie (`../crystallography-common/LEITFADEN.md`). Nennt, was gilt;
Gründe stehen in Issues und Pull Requests (bis 24.12.2026: `docs/entscheidungen-bis-2026-12.md`).

## Ausrichtung

- Ohne die Vorlesung verständlich.
- Das Skript deckt die App vollständig ab: jeden Fachbegriff aus Infobox, Tooltips, Optionen und Beispielen,
  notfalls als Vertiefung.
- Didaktik vor Aufwand: Kapitelfolge und Nummern dürfen sich ändern; das Quiz wird nachgezogen.
- Vertiefung statt Haupttext für Themen, die vor allem die App betreffen, eine Nebenrolle spielen (z. B.
  Schoenflies) oder erst später kommen (rhomboedrische Achsen). Ergänzungen passen sich in Stil, Niveau und Tiefe
  dem Skript an. Grundstoff steht im Quiz auf Stufe 2, nicht 3.

## Begriffe

- **Titel der Seiten:** „Stereographische Projektion – Punktgruppen und Kristallformen interaktiv“, Skript, Quiz
  und Hilfe mit „– Punktgruppen und Kristallformen“. Der Name der App (Kopfzeile, Manifest, Moodle, Skript-PDF)
  ist „Stereographische Projektion“.
- **Projektionsrichtung** für die Lage des Kristalls; **Blickrichtung** nur für die Symmetrierichtungen des
  HM-Symbols („Lage“ bleibt frei für allgemeine und spezielle Lagen).
- **Umkugel.**
- Dritte hexagonale Blickrichtung **⟨210⟩** statt ITA ⟨1̄10⟩; das Skript nennt die ITA-Schreibweise.
- **Enantiomorph = chiral**, in Skript und Tooltip beide Begriffe.
- **Formnamen** nach Borchardt-Ott (Abb. 15.2, Tab. 9.5–9.8), abweichende ITA-Namen in Klammern.
- Kleber mit Kleber als erstem Autor zitieren, die vier Bearbeiter als weitere Autoren.

## Bedienung

- Die Köpfe der Tafeln bleiben einzeilig, auch bei 1024 px (einzige Ausnahme beim Zoom der 3D-Konstruktion).
- Kein globaler Einfach/Erweitert-Modus.
- **Verzerrung zweistufig:** „Symmetrie brechen“ ist der einzige Weg zur Symmetrieänderung, darin „Streckung“
  oder „Alle Parameter frei“.
- **Streckung** nur entlang symmetrieändernder Blickrichtungen: kubisch [001], [111], [110]; tetragonal [100],
  [110]; trigonal/hexagonal [100], [210]. Die Projektionsrichtung folgt der Streckung nicht. Bei Beispielkristallen
  ausgeblendet. Kein Umschalten in die trigonale Form im Katalog.
- **Winkel des Gitters gemeinsam geprüft:** Ergeben die drei Winkel kein Gitter, bleibt der Regler beim letzten
  gültigen Wert, der Grund steht darunter. Ein Link mit solchen Winkeln ergibt die Winkel der Vorgabe, ein
  gespeicherter Zustand das Gitter der Vorgabe. Fast flache Zellen sind ausgeschlossen (`GITTER_MIN` in
  `js/polyhedra.js`: V/(abc) ≥ 0,1).
- **Eine Prüfung für Link und Speicher:** `zustandPruefen()` in `js/zustand.js` prüft jedes Feld, für den Speicher
  (`ausSpeicher`, nur Stände der aktuellen Version) und nach dem Lesen eines Links. Neue Felder dorthin und in
  `tests/rundlauf.test.mjs`. Zahlen werden auf den nächsten gültigen Wert gesetzt (Leitfaden 5.2).
- **Bereiche der Gitterregler** (eine Quelle: `GITTER_BEREICH` in `js/polyhedra.js`, für Regler, Link und
  Speicher): unverzerrt c/a 0,25–3 und Winkel 60–150°; mit Symmetriebruch c/a 0,125–6 und Winkel 50–150°; b/a
  0,4–3 überall. Der Speicher setzt auch das freie Gitter in seine Bereiche. b/a und c/a haben logarithmische
  Regler (Wert ln x, `aria-valuetext` nennt den Wert).
  Fallstrick: Die Schritte des Reglers zählen ab ln(Minimum) und treffen 1 nicht; der Wert wird deshalb auf 0,01
  gerundet wie im Link, und der bewegte Regler wird danach nicht neu gesetzt (`reglerWert`, `syncLatSliders` in
  `js/main.js`).
- **Einrasten** des Ausgangspols immer (Achse 4°, Spiegelebene 3°), kein Schalter.
- **Seitenleiste und Tafel** (Leitfaden 5.1): Zone und Winkel stehen im Kopf der Tafel als Symbol mit Name im
  `aria-label`; der Untertitel bricht unter den Titel um. Anleitungstexte (Zählweise von ρ und φ, Ziehen des
  Ausgangspols, Formauswahl, Streckung, Gestalt) stehen im ⓘ, in Tooltip oder Legende. Texte, die auch mit der
  Maus zu sehen sind, sagen „wählen“ statt „antippen“. Tooltips straffen statt Angaben zur Funktion streichen;
  längere nur als Ausnahme, die `tests/common.test.mjs` nennt (`laenger`). In der Seitenleiste nur Hinweise zum
  Zustand (kubisches Gitter ohne freie Parameter, ungültige Winkel, gesperrte Regler).
- **Zoom der 3D-Konstruktion:** − und + im Kopf der Tafel als Symbol, an den Grenzen von Rad und zwei Fingern
  gesperrt; auf dem Telefon gibt es diese Knöpfe nicht (zwei Finger). Werkzeuge, Zoom und Export bilden eine Gruppe (`.kopfknoepfe`), die als Ganzes
  rechtsbündig umbricht; der Titel bricht nicht. In „Kristallformen“ darf der Kopf der 3D-Tafel zwischen 1000 und
  1084 px zweizeilig sein. Wird der fokussierte Knopf gesperrt, geht der Fokus auf den anderen.
- **Bildexport:** Menü „Export“ je Tafel (Leitfaden Abschn. 4): Stereogramm als Kopie (PNG), SVG, PNG (2048 px);
  3D als Kopie und PNG. In der Vorschau (`STEREO_PREVIEW`) nur „Kopieren“. Auf dem Telefon kein Export.
- **Beispielkristalle** sind nur Voreinstellungen; keine frei hinzufügbaren Formen; eigene Indizes und freie
  Kombinationsformen sind bewusst zurückgestellt.
- **Startgruppe** mm2. **Erste Schritte je Modus:** „Kristallformen“ nach Borchardt-Ott Abschn. 5.4 (Galenit),
  „Punktgruppen“ an 4*mm*. Die Handlungen sind Aktionen der App, auch für die Hilfeseite; die Bilder bekommen ihren
  Zustand über `bild`.

## Experimente

- Eigener Abschnitt „Experimente“; die „Erste Schritte“ bleiben die vier Bedienschritte je Modus.
- Texte in `js/hilfetexte.js`. `tests/ablauf.test.mjs` prüft Pol- und Flächenzahlen, Lage der Pole, Formen und
  Formnamen gegen `pointgroups.js` und `forms.js`; neue Aussagen dort mitprüfen.
- Je Modus 8 bis 12 (erzeugte mitgezählt, Test), in der Reihenfolge der Kapitel. `kapitel` ist das, in dem vor
  allem geübt wird („Allgemeine und spezielle Lage“ Kap. 10, „Liegt der Pol von (001) auf der c-Achse?“ Kap. 7);
  erzeugte ordnet `hilfe-daten.js` nach dem letzten festen ihres Kapitels ein. Titel verraten die Antwort nicht.
  Ideen, die neue Bedienelemente brauchen: #115.
- **Erzeugte Experimente** (`js/experimente.js`): Die Frage nennt das Element so, wie die App es zeigt (ein Pol auf
  einer 4̄-, 3̄- oder 6̄-Achse liegt „auf einer 4̄-Achse“; die Erklärung sagt, dass ihn nur der Drehanteil festhält).
  Polzahl: alle Lagen aller Gruppen ab 4 Operationen, gleicher Wortlaut nur einmal. Flächenzahl: ohne die Formen,
  die die App unter der Gruppe ihrer Eigensymmetrie zeigt (z. B. {111} in 432). Die Lagesymmetrie steht orientiert
  wie in den Wyckoff-Tabellen („..m“, „4m.m“); `lage()` liest daraus Achse, Zahl der Spiegelebenen und Ordnung.
  Fallstrick: Der Azimut der App zählt von b zur a-Achse (`generalPole`), also `atan2(x, y)`.

## Kontraste der Abbildungen

- Das gedämpfte Symmetriegerüst unter den Flächenpolen (`geruest=1`) trägt Information und hat 3 : 1
  (`GERUEST_GEDAEMPFT` in `js/stereogram.js`). Die Pole darüber haben einen schmalen Hof in der Papierfarbe, in
  `buildSVG` direkt über dem Gerüst und unter Zonenkreisen und Winkelbogen, nur wenn ein Gerüst gezeichnet ist
  (`tests/scene.test.mjs`).
- Erzeugte Zonenfarben ab der neunten Zone haben als Beschriftung 4,5 : 1 auf Papier und `--surface` (`zoneColor`
  in `js/scene.js`). Deckkraft und Zonenfarben prüft `tests/farben.test.mjs`.
- Die Tönung der Fläche in Abb. 1.1 ist 14 % (Beschriftungen liegen darauf). Unter 3 : 1 bleiben als stützend:
  Tönungen mit eigenem Umriss (Abb. 1.1, 8.5, 11.5), Hilfslinien (Abb. 1.4, 2.1, 2.4), weisse Füllung des
  Inversionssymbols.

## Kristallformen

- **Aufstellung B im Formenmodus:** 312, 31m, 3̄1m, 4̄m2, 6̄2m. Erzeugte Quizfragen bleiben auf Aufstellung A.
- **Formauswahl ohne „Flächensymmetrie zeigen“:** je Punktgruppe die allgemeine Form und die Formen mit der
  Punktgruppe als Eigensymmetrie; dazu die Formen, deren Eigensymmetrie zu einem anderen Kristallsystem gehört,
  unter ihrer Gruppe im Katalog (trigonales und hexagonales Prisma im trigonalen System). Pedion und Pinakoid nur
  mit „Flächensymmetrie zeigen“; ein Link ohne `muster=1` zeigt die Vorgabe des Systems (`formListed` in
  `js/scene.js`).
- **Monoklin** mit eindeutiger Achse b („monoklin c“ im Formenmodus: #58).
- **Hexagonal** standardmässig (hkl), (hkil) zuschaltbar; [uvtw] nicht.
- **Quarz** nach Kleber S. 70–71 (Abb. 1.70): {101} ist das grosse Rhomboeder. Links/Rechts ist nicht einheitlich
  benannt; das Skript sagt das.

## Skript

- **Kapitelfolge:** 1 Indizes, 2 Projektion, 3 Symmetrieoperationen/Punktgruppen, 4 Symmetriegerüste (mit
  Symmetriesätzen), 5 Blickrichtungen, 6 Formen, 7 Zonen, 8 Tracht/Habitus, 9 trigonal/hexagonal; Vertiefungen
  10 Lagen, 11 Verzerrungen.
- Unmarkierter Text = Grundstoff; Kasten in Kap. 10 und 11 = „Voraussetzungen“; spätere Themen =
  „Strukturkristallographie“ mit Lehrbuchverweis.
- Keine Aussage zur Klausur; keine Aufträge „Selbst ausprobieren“.
- **Wachstumsregel** als Tendenz; Ausnahmen allgemein mit „den konkreten Bedingungen, unter denen ein Kristall
  wächst“ begründen.
- **Pentagondodekaeder:** Kantenlänge hängt von h : k ab; regelmässig nur beim Goldenen Schnitt, also
  kristallographisch ausgeschlossen. Hoffmann S. 271 („eine Seite kürzer“) gilt nur für h : k < 1,618.

## Quiz

- Räumliche Bilder als feste SVG-Zeichnungen, nicht drehbar; Blickrichtung [3, −1, 1,5] (a zum Betrachter, b nach
  rechts, 25° von oben).
- Kubische Symmetriegerüste ausser 23 nur als Stereogramm; 23 fällt mangels Ablenker weg.
- Die Zähligkeit um die Projektionsrichtung muss in räumlichen Zeichnungen erkennbar sein (z. B.
  Rhombendodekaeder mit `&blick=45,30`). Würfel mit [111] bzw. [110] senkrecht nie zusammen in einer Frage
  (`aehnlich`).
- „In der App öffnen“ zeigt genau, wonach gefragt wird, und widerspricht der Antwort nicht.
- Erklärungen lassen sich aus dem verlinkten Skriptabschnitt herleiten; was fehlt, kommt ins Skript.
- Offene Formen in Bildfragen wie in der App, mit grau ergänzter Form.
- Prüfung und Rückmeldungen in der gemeinsamen Fragenliste (`../crystallography-common/docs/quiz-vorschau.md`);
  diese App liefert ihre Fragen über `tools/quiz-quelle.mjs`.
- **Vorschau der App** (nicht öffentlich): Artifact https://claude.ai/artifact/3zax7EQn7ngSiQtqABDevW; Ablauf in
  `../crystallography-common/docs/quiz-vorschau.md`.

## Daten getrennt vom Code (Leitfaden Abschn. 9)

- Datendateien: `punktgruppen.js` (Kenndaten, Systeme), `formen.js` (Namen der 47 Formen, Schreibweise der
  Eigensymmetrie `EIG_SCHREIBWEISE`, je Punktgruppe Kennungen, Vertreter und Namensvariante),
  `aufstellungen.js`, `examples.js`, `quiz-bank.js`, `hilfetexte.js`, `hilfe-anleitung.js`. Flächenzahlen,
  Eigensymmetrie und Lagen kommen aus symcrys.
- Im Code bleiben: `LATTICE_DEFAULTS`, `FREE_PARAMS`, `STRETCH_DIRS`, `GITTER_BEREICH` (`polyhedra.js`),
  `SKRIPT_ANCHORS` (`skriptlinks.js`, von `tests/skript.test.mjs` geprüft), die Vektoren in `pointgroups.js` und
  `kern.js`, `DEFAULT_ENTRY` (`scene.js`), die Tabellen in `quiz-gen.js`, `BLICK_BEZEICHNUNG` (`punktgruppen.js`).
- Weitere Texte in `main.js` (Kenndaten, Hinweise) gehören zu #104 (offen).
- `forms.js` baut den Katalog mit Kennung und Stelle; Kennungen und Reihenfolge sind Schnittstelle (`f=…`).
- `hilfe-daten.js` ist Code: Sie stellt Modi, Erste Schritte und Experimente zusammen; App und Hilfeseite nehmen
  die Liste `EXPERIMENTE` von dort.

## Rechenkern symcrys

`lib/kern/` ist das npm-Paket von manganite/symcrys (Rust mit WebAssembly), ohne Build-Schritt kopiert (Vite:
crystallography-common#174). Aufgerufen nur über `js/kern.js`; `buildPointGroup` in `js/pointgroups.js` stellt
die Gruppen für die App zusammen. Probleme und Ideen zu symcrys werden dort als Issue erfasst.

- **Rahmen der App:** Die App hat ihren kartesischen Rahmen (hexagonal b ∥ y, symcrys a ∥ x), damit Link-Adressen
  (`az` von b gezählt) und Bilder gleich bleiben. Die Drehung steht an einer Stelle (`js/kern.js`) und folgt aus
  den Gitterbasen (`latticeBasis` in symcrys, `HEX_A`, `HEX_B`). Weicht die App vom ITC-Standard ab, rechnet die
  App um, nicht symcrys.
- **Operationen** in der Reihenfolge von ITA (Konvention ITC): Pole sind danach nummeriert, Listen wie die Flächen
  einer Zone folgen ihr, in spezieller Lage nennt der Winkelkasten die zur ersten passende Operation. Achsen und
  Spiegelnormalen behalten das kanonische Vorzeichen der App (`canonicalDir`).
- **Blickrichtungen** aus `symbolPositions` (`kernBlickrichtungen`), mit Vertretern und Vorzeichen von symcrys;
  Bezeichnungen (`BLICK_BEZEICHNUNG`), Rahmen
  und Regel der Ansicht (`viewDirections`, `blickklassen`) sind die der App.
- **Formen:** `crystalForms`, `CrystalFormType` (`kernGrundformen`, `KERN_FORMTYPEN`), der Typ der Form zu einer
  Fläche, auch bei Grenzformen, aus `crystalForm` (`kernFormtyp`); `auxFormName` wählt dazu nur den deutschen Namen und
  unterscheidet Sphenoid und Doma, die in ITA ein Typ sind (Doma in m und mm2). `forms.js` legt sie mit
  `formen.js` zusammen und bricht ab, wenn symcrys eine andere Kennung `f=` oder Reihenfolge gäbe. Operationen in
  der Gitterbasis, Bahnen (`orbit`, `hklOrbit`, `CartesianGroup.orbit`), Gruppe und Elemente beliebiger
  Operationen (`pointGroup` mit `orientation`, `identifyGroup` nennt Aufstellung A) ebenso aus symcrys. Die Elemente
  einer Gruppe der App und beliebiger Operationen kommen auf demselben Weg aus `symbolPositions` (`elementeAus` in
  `kern.js`). Bei beliebigen Operationen sagt ihre Reihenfolge nichts über die Blickrichtung (die Orientierung ist nicht
  immer eindeutig); die Zuordnung macht `blickklassen`.
  In der App: Wahl des Achsensymbols (`achsensymbol`) und `canonicalDir`, `det` und `mixed` (`distinctPoles`),
  `ganzeRichtung`, Polyeder,
  Zonenauswahl und Tracht (bis zur 3D-App, crystallography-common#9).
  `js/kern.js` merkt sich aufgebaute Gruppen, weil `analyzeGroup` bei jedem `buildCrystal` läuft
  (manganite/symcrys#412).
- **Zelle, Metrik, Indizes:** `CellParameters`, `LatticeBasis`, `CellAngles.isCell` (dazu `GITTER_MIN` aus dem
  Volumen, `kernZelleGueltig`), reziproke Basis, Winkel zwischen Flächen, `operationsInBravaisGroup` (Toleranz 10⁻⁶,
  relativ; bilden die erhaltenen Operationen keine Gruppe, knapp über der Abweichung, die symcrys mit `NotClosed`
  nennt), teilerfremde und vier Indizes,
  Zonenachse, `CoordinateChange`. `kernInRahmenDerApp` dreht (c ∥ z, b in der yz-Ebene);
  `kernGitterparameter` rundet auf 12 Stellen. In der App: `reduceInt`, Wahl der rhomboedrischen Achsen
  (`hexSettingOf`), `naechsterGueltiger`, Streckung, Winkel zwischen kartesischen Polen. symcrys bricht bei
  Nullvektor, Bruch oder flachem Gitter ab: Die App prüft Link und Speicher vorher.
- **Piezoelektrisch:** `allowsProperty('Piezoelectric')` (`kernElemente`, `kernElementeVon`).
- **Lagesymmetrie, Wyckoff:** `siteSymmetry`, `wyckoffPositions`, `cartesianWyckoffPosition`, auch für die Aufstellungen B
  und monoklin Achse c. In `js/sitesym.js`: Toleranz 5·10⁻⁵ für „liegt auf dem Element“ (nicht kleiner: die Link-Adresse rundet auf 4 Stellen; je Spiegelebene und
  2-zählige Achse |Rv − v| < 10⁻⁴), Wyckoff-Lage des so festgelegten Pols mit 10⁻⁹, Einrasten (`snapPole`), Pole
  aus Miller-Indizes im Rahmen der App (`poleOfHKL`), `det` und `mixed` (`distinctPoles`). Vertreter einer Lage
  mit den Parametern `PARAMETER` = (0,3; 0,17; 0,71); den Startpol der erzeugten Experimente „Polzahl“ nimmt die
  App aus ihrem Formkatalog, auch für die Aufstellungen B.
- **Unabhängige Referenzen der Tests:** `tests/kern.test.mjs` prüft symcrys gegen die früheren Erzeugenden und die
  Analyse der App (`analyseReferenz`); `tests/blickrichtungen-referenz.mjs`, `tests/formen-2006.mjs`,
  `tests/geometrie-referenz.mjs`, `tests/formtyp-referenz.mjs`, die frühere Charakterformel der Piezoelektrizität in `tests/kern.test.mjs`.
- `blick=1–3` ist ein allgemeiner Link-Parameter; plane-groups verlinkt damit die 10 polaren Punktgruppen. Ändern
  nur nach Leitfaden Abschn. 8 (PR in plane-groups, Releases abstimmen); `tests/views.test.mjs` sichert ihn.

## Konventionen

- **Speicher im Browser** (Namen nur nach Leitfaden Abschn. 7 und 8 ändern): `stereo-state` (Zustandsversion 5;
  andere Version wird verworfen), `stereo-intro` (gesehene Modi, z. B. `pg,poly`), `stereo-sections`,
  `stereo-explain`; Quiz `stereo-quiz-v1`, `-entwurf`, `-lauf`; Stand der Experimente `stereo-experimente` (bleibt
  beim Zurücksetzen wie das Quiz). Jeder Eintrag heisst `stereo-…`.
- **Cache des Service Workers:** `stereogramm-<Version>`.
- **Kennungen der Formen** (`f=`) ohne Ausnahmen: `<Punktgruppe>:<Wyckoff-Buchstabe><Formtyp>`.
- **Weitere Link-Schlüssel:** `str=<Richtung>,<Faktor>` (immer im Modus „Streckung“, auch bei s = 1, ohne Beispiel;
  fehlt `str`, liest der Parser `br=1` als „Alle Parameter frei“, `js/scene.js`); `zonen=u,v,w;…` (nur mit
  `w=zone`); `pole=0`, `ns=0`, `bsp=`, `ab=`, `hkil=1`, `achsen=1`, `blick=`. Im Skript zusätzlich `data-view`
  (oblique/top/side), `data-dirs`, `data-labels="aus"`.
- **Skript-Anker:** Quiz, Infobox (`js/skriptlinks.js`) und andere Apps verweisen darauf; nur zusammen mit diesen
  ändern (Leitfaden Abschn. 8).
- **Quizfragen** in `js/quiz-bank.js`, Kennung `kapitel-stufe-nr` (z. B. `zon-1-03`); Felder `stufe`, `kapitel`,
  `lernziel` (wörtlich im Skript, Test), `typ`, `frage`, `bild`, `antworten`, `richtig`, `erklaerung`, `skript`,
  `app`, `quelle`, `status`. Generatoren in `js/quiz-gen.js`.
- **Ansicht entlang einer Blickrichtung** (`blick=1–3`, Teil der Schnittstelle): zuerst die Richtung
  ∥ Projektionsrichtung, sonst eine ⊥ dazu, sonst die erste; Betrachter immer oben (`viewDirections` in
  `js/scene.js`).

## Fallstricke

- **Deploy:** `deploy.yml` kopiert ausdrücklich `index.html skript.html quiz.html hilfe.html manifest.webmanifest
  sw.js LICENSE js lib icons hilfe`. Neue Ordner oder Seiten dort und in der Offline-Liste von `sw.js` ergänzen
  (ein Test vergleicht beide).
- **WebGL-Kontexte:** Browser erlauben nur wenige. Das Skript hält 3D nur nahe dem sichtbaren Bereich offen
  (`View3D.destroy`, Kamera gemerkt).
- **Safari:** Zwischenablage nur mit `ClipboardItem` und Promise. Natives `title` erscheint auf dem iPad nicht
  (Tooltips deshalb über `help.js`, Erklärungen im ⓘ).
- **Link zur Laufzeit anwenden** (Experimente): Die Bedienelemente halten Verweise auf `state.pg`, `state.poly` und
  `state.view`. `anwenden` in `js/main.js` liest den Link deshalb in eine Kopie und überträgt die Felder mit
  `Object.assign`, statt die Objekte zu ersetzen; dazu `state.blick`. Danach Schalter, Regler, Auswahl (auch das
  Kristallsystem, das `refreshPolyControls` nicht setzt) neu abgleichen.
- **Vergleich berechneter Stile:** verschobene `<link>` im Kopf ausfiltern (weiteres in
  `../crystallography-common/docs/gemeinsamer-code.md`).

## Konzepte

In `docs/`, je mit Statuskopf, nicht nachgeführt: `spezifikation.md` (Funktionsbeschreibung bis v1.7.0,
ausführlichste Beschreibung der Bedienung), `konzept-skript.md` (weitgehend überholt), `konzept-quiz.md`,
`konzept-kapitel-lagen.md` (heute Kap. 10), `konzept-vertiefung.md` (Einstufung Grundstoff/Vertiefung, alte
Kapitelnummern), `konzept-skript-ergaenzungen.md` (Neuordnung v1.9.0). Konzept der Familie:
crystallography-common `docs/konzept-familie.md`.
