# Stereographische Projektion

Lern-App: Stereogramme der Symmetriegerüste der 32 Punktgruppen und einfacher Polyeder, mit Skript und Quiz.
Live: https://manganite.github.io/stereography/ (wird genutzt, ist aber **in Entwicklung**: Link-Adressen und
Speicher noch nicht stabil, Leitfaden Abschn. 8). Aufbau und Link-Adressen: [README.md](README.md).

**Zuerst lesen:** `../crystallography-common/AGENTS.md` (Arbeitsweise, Regeln und Review aller Apps). Fehlt der
Ordner: `https://github.com/manganite/crystallography-common` daneben klonen.

## Befehle

- Tests: `node --test tests/*.test.mjs`
- Typen und Lint: `npx tsc -p .`, `npx eslint .` (Pakete wie in `.github/workflows/ci.yml`)

## Regeln, die immer gelten

- Gespräch und Repository auf Deutsch (Schweizer Schreibung).
- Nie auf `main` committen; Mergen, Releases und Tags nur auf Thomas' OK. Die Live-Seite ändert sich nur durch
  einen Release-Tag.
- `lib/common/`, `tools/common/` und `lib/kern/` nie von Hand ändern. symcrys wird nur über `js/kern.js`
  aufgerufen.
- Link-Adressen, Kennungen der Formen (`f=`), Skript-Anker und Speichernamen sind Schnittstellen (`GUIDE.md`,
  „Konventionen“); `blick=1–3` nutzt auch plane-groups.
- Jedes neue Feld des Zustands kommt in `zustandPruefen()` (`js/zustand.js`) und `tests/rundlauf.test.mjs`.
- Neue Ordner oder Seiten kommen in die Kopierliste von `.github/workflows/deploy.yml` und in die Offline-Liste
  von `sw.js`.
- Quizfragen und Skript gibt Thomas fachlich frei.

## Bei Bedarf lesen

| Vor | Lesen |
|---|---|
| jeder Änderung an der App, am Skript oder Quiz | [`GUIDE.md`](GUIDE.md) und `../crystallography-common/LEITFADEN.md` |
| dem Zitieren einer Quelle, Fachfragen | [`docs/literatur.md`](docs/literatur.md) |
| Release | README, „Versionen und Releases“ |

## Review

Stufen wie in `../crystallography-common/AGENTS.md`. Gründlich ist hier: Rechnungen und ihre Anbindung an
symcrys (`js/kern.js`, `js/pointgroups.js`, `js/forms.js`, `js/sitesym.js`, `js/polyhedra.js`, `js/scene.js`),
Link und Speicher (`js/zustand.js`, `js/scene.js`), fachliche Aussagen in Skript, Quiz und Hilfe, die Regeldateien,
`sw.js` und die Workflows.
