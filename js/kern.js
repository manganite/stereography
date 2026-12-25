// Punktgruppen, Lagesymmetrie, Wyckoff-Lagen, Kristallformen, Bahnen und die Bestimmung der Gruppe beliebiger
// Operationen aus dem Rechenkern symcrys (lib/kern/, Rust mit WebAssembly; crystallography-common#99 und #171). Hier steht nur, was die App
// daraus macht: die Zuordnung ihrer Kennungen (Link `g=`) zu Gruppe und Aufstellung in symcrys, die Umrechnung in
// den kartesischen Rahmen der App und die Namen der Symmetrieelemente für die Zeichnung.
//
// Rahmen: symcrys legt bei hexagonalen Achsen a ∥ x, die App b ∥ y (a zeigt im Stereogramm nach links unten). Die
// App behält ihren Rahmen, damit Link-Adressen (Azimut `az`, von b gezählt) und Bilder gleich bleiben; die Drehung
// zwischen beiden folgt aus den beiden Gitterbasen (Thomas, 18.11.2026). Für die Punktgruppen sind die Rahmen sonst gleich;
// eine allgemeine Zelle legt symcrys anders als die App (unten, „Geometrie der Zelle und Indizes“).

import {
  CartesianGroup, CartesianOp, CellAngles, CellParameters, CoordinateChange, CrystalClass, CrystalFormType,
  CrystalSystem, Eigensymmetry, Hkl, LatticeBasis, LatticeSystem, Rational, SymOp, SymcrysError, Uvw,
} from '../lib/kern/index.js';

/** @import { Vec3, Mat3, Richtung, Normale } from '../lib/common/js/typen.js' */
/** @import { Gitterparameter } from './polyhedra.js' */
/** @import { CrystalClassSymbol, Setting, WyckoffPosition } from '../lib/kern/index.js' */

const S3 = Math.sqrt(3);
/** Gitterbasis der App bei hexagonalen Achsen: a (kartesisch). @type {Vec3} */
export const HEX_A = [S3 / 2, -0.5, 0];
/** Gitterbasis der App bei hexagonalen Achsen: b ∥ y. @type {Vec3} */
export const HEX_B = [0, 1, 0];

/** @typedef {{ cls: CrystalClass, st: Setting<CrystalClass>, key: CrystalClassSymbol, setting: number }} Aufstellung */
/** Je Kennung der App einmal gesucht. @type {Map<string, Aufstellung>} */
const AUFSTELLUNGEN = new Map();

/**
 * Klasse und Aufstellung in symcrys zu einer Kennung der App. Monoklin: `2b`, `mc` usw. (eindeutige Achse b bzw. c),
 * sonst das Symbol der Aufstellung (`321`, `-4m2`, …). Angenommen wird alles, was symcrys als Symbol kennt (auch volle
 * Symbole); eine Kennung, die symcrys nicht kennt, ergibt einen Fehler.
 * @param {string} id
 * @returns {Aufstellung}
 */
export function kernAufstellung(id) {
  let a = AUFSTELLUNGEN.get(id);
  if (!a) {
    const mono = /^(2|m|2\/m)([bc])$/.exec(id);
    try {
      const cls = CrystalClass.of(mono ? mono[1] : id);
      const st = mono ? cls.settingWith({ uniqueAxis: mono[2] === 'b' ? 'B' : 'C' }) : cls.settingWith({ symbol: id });
      a = { cls, st, key: cls.symbol(), setting: st.number() };
    } catch (cause) {
      throw new Error(`Punktgruppe ${id} fehlt in symcrys`, { cause });
    }
    AUFSTELLUNGEN.set(id, a);
  }
  return a;
}

/** @param {Mat3} a @param {Mat3} b @returns {Mat3} */
const mal = (a, b) => /** @type {Mat3} */ (a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j])));
/** @param {Mat3} a @returns {Mat3} */
const transponiert = (a) => /** @type {Mat3} */ ([0, 1, 2].map((i) => [0, 1, 2].map((j) => a[j][i])));
/** @param {readonly (readonly number[])[]} m @returns {Mat3} */
const kopie = (m) => /** @type {Mat3} */ (m.map((r) => [...r]));

/**
 * Drehung vom kartesischen Rahmen von symcrys in den der App bei hexagonalen Achsen: R = B_App · B_symcrys⁻¹ mit den
 * Gitterbasen als Spalten. Beide Basen haben c ∥ z, gleich lange a, b mit 120° dazwischen und dieselbe Händigkeit;
 * R ist deshalb eine Drehung um z, und ihre Inverse ist die Transponierte (Test: tests/kern.test.mjs).
 */
const R_HEX = (() => {
  const bk = kopie(CrystalClass.of('6').standardSetting().latticeBasis().basis());
  /** @type {Mat3} */
  const ba = [[HEX_A[0], HEX_B[0], 0], [HEX_A[1], HEX_B[1], 0], [0, 0, 1]];
  // Inverse von bk (Block 2×2 und z)
  const d = bk[0][0] * bk[1][1] - bk[0][1] * bk[1][0];
  /** @type {Mat3} */
  const bkInv = [[bk[1][1] / d, -bk[0][1] / d, 0], [-bk[1][0] / d, bk[0][0] / d, 0], [0, 0, 1]];
  return mal(ba, bkInv);
})();

/** Rahmen der App für eine Klasse: Drehung aus dem Rahmen von symcrys oder keine. @param {CrystalClass} cls */
const rahmen = (cls) => (CrystalSystem.crystalFamily(cls.crystalSystem()) === 'Hexagonal' ? R_HEX : null);

/**
 * Kennung der Gittersymmetrie zu einer Punktgruppe der App: die Holoedrie ihrer Kristallfamilie aus symcrys, im
 * trigonalen System also 6/mmm (hexagonale Achsen, wie die App sie für das Gitter nimmt), nicht 3̄m. Monoklin steht
 * die Kennung der App mit eindeutiger Achse b (`2/mb`), wie das Gitter der App.
 * @param {string} id
 */
export function kernGittersymmetrie(id) {
  const h = LatticeSystem.holohedry(CrystalSystem.crystalFamily(kernAufstellung(id).cls.crystalSystem())).symbol();
  return h === '2/m' ? '2/mb' : h;
}

/** Drehung aus dem Rahmen von symcrys in den der App bei hexagonalen Achsen (für Tests). @returns {Mat3} */
export const drehungHexagonal = () => kopie(R_HEX);

/** @param {Vec3} v */
const einheit = (v) => { const n = Math.hypot(v[0], v[1], v[2]); return /** @type {Vec3} */ (v.map((x) => x / n)); };
/** @param {readonly number[]} v @returns {Vec3} */
const kopieVektor = (v) => /** @type {Vec3} */ ([...v]);
/** Richtung [uvw] bzw. Fläche (hkl) von symcrys als Indizes der App. @param {Uvw} d @returns {Richtung} */
const richtung = (d) => /** @type {Richtung} */ (/** @type {unknown} */ ([...d.indices]));
/** @param {Hkl} h @returns {Normale} */
const normale = (h) => /** @type {Normale} */ (/** @type {unknown} */ ([...h.indices]));
/** Zelle mit a = 1 und den Winkeln der App als Basis von symcrys. @param {number} b @param {number} c @param {Pick<Gitterparameter, 'al' | 'be' | 'ga'>} p */
const zelle = (b, c, p) => new CellParameters({ a: 1, b, c, alpha: p.al, beta: p.be, gamma: p.ga }).latticeBasis();

/** @param {Mat3 | null} r @param {Mat3} m @returns {Mat3} */
const matrixInApp = (r, m) => (r ? mal(mal(r, m), transponiert(r)) : m);
/** @param {Mat3 | null} r @param {readonly number[]} v @returns {Vec3} */
const vektorInApp = (r, v) => /** @type {Vec3} */ (r ? r.map((z) => z[0] * v[0] + z[1] * v[1] + z[2] * v[2]) : [...v]);

/**
 * Die Operationen einer Punktgruppe der App im kartesischen Rahmen der App, in der Reihenfolge von symcrys (wie ITA).
 * @param {string} id
 * @returns {Mat3[]}
 */
export function kernOperationen(id) {
  const { cls, st } = kernAufstellung(id);
  const r = rahmen(cls);
  return st.cartesianOperations().map((o) => matrixInApp(r, kopie(o.matrix())));
}

/**
 * Name eines Symmetrieelements entlang einer Richtung für die Zeichnung: 6 und 4 vor 4̄, 6̄, 3̄, diese vor 3 und 2
 * (die höchste Zähligkeit, die das Symbol der Achse trägt). Null, wenn dort keine Achse liegt.
 * @param {number} rotation höchste Zähligkeit einer Drehung (1: keine) @param {number | undefined} rotoinversion
 */
export function achsensymbol(rotation, rotoinversion) {
  if (rotation === 6 || rotation === 4) return String(rotation);
  if (rotoinversion) return `-${rotoinversion}`;
  return rotation > 1 ? String(rotation) : null;
}

/** Achse mit ihrem Symbol; cls: Position im vollen Symbol. @typedef {{ dir: Vec3, symbol: string, centre: boolean, mirrorPerp: boolean, cls: number }} Kernachse */
/**
 * Symmetrieelemente einer Aufstellung. `klassen`: je Position des vollen Symbols die Richtungen (kartesisch `dirs`, als
 * [uvw] `gitter`, Vorzeichen nach ITA Tab. 2.1.3.1) und ihre Elemente; `axes`, `mirrors`: alle Achsen und
 * Spiegelnormalen, `mirrorCls`: Position je Spiegelnormale.
 * @param {Setting<CrystalClass>} st
 * @param {Mat3 | null} drehung aus dem Rahmen von symcrys in den gewünschten (null: derselbe)
 * @param {boolean} centro
 */
function elementeAus(st, drehung, centro) {
  const basis = st.latticeBasis();
  /** @type {Kernachse[]} */
  const axes = [];
  /** @type {Vec3[]} */
  const mirrors = [];
  /** @type {number[]} */
  const mirrorCls = [];
  const klassen = st.symbolPositions().map((p, k) => {
    /** @type {Kernachse[]} */
    const kAxes = [];
    /** @type {Vec3[]} */
    const kMirrors = [];
    const dirs = p.directions.map((d) => vektorInApp(drehung, einheit(kopieVektor(basis.direction(d.direction())))));
    p.directions.forEach((d, i) => {
      const dir = dirs[i];
      const s = achsensymbol(d.rotation() ?? 1, d.rotoinversion());
      if (s) kAxes.push({ dir, symbol: s, centre: centro && !s.startsWith('-'), mirrorPerp: d.hasMirror(), cls: k });
      if (d.hasMirror()) kMirrors.push(dir);
    });
    axes.push(...kAxes);
    mirrors.push(...kMirrors);
    mirrorCls.push(...kMirrors.map(() => k));
    return {
      pos: k, dirs,
      gitter: p.directions.map((d) => richtung(d.direction())),
      hm: p.symbol ?? null, axes: kAxes, mirrors: kMirrors,
    };
  });
  return { axes, mirrors, mirrorCls, klassen };
}

/**
 * Eigenschaften und Symmetrieelemente (elementeAus) einer Punktgruppe der App, Richtungen im Rahmen der App.
 * @param {string} id
 */
export function kernElemente(id) {
  const { cls, st } = kernAufstellung(id);
  const centro = cls.isCentrosymmetric();
  return {
    centro, chiral: cls.isEnantiomorphic(), polar: cls.isPolar(), piezo: cls.allowsProperty('Piezoelectric'),
    laue: cls.laueClass().symbol(), full: st.fullSymbol(), sf: cls.schoenfliesSymbol(),
    ...elementeAus(st, rahmen(cls), centro),
  };
}

/** Blickrichtungen je Gruppe der App, einmal gelesen (Daten ohne Rahmen). @type {Map<string, { gitter: Richtung[], hm: string | null }[]>} */
const BLICKRICHTUNGEN = new Map();

/**
 * Blickrichtungen einer Punktgruppe der App aus symcrys (`symbolPositions`, ITA Tab. 2.1.3.1): je Position des vollen
 * Symbols die Richtungen als Gitterrichtungen [uvw] mit Vertreter, Vorzeichen und Reihenfolge von symcrys, und das Symbol
 * der Position (null, wenn es keines gibt). Der Rahmen steckt nicht darin: Gitterrichtungen gelten in jeder Gitterbasis.
 * Triklin: keine.
 * @param {string} id
 * @returns {{ gitter: Richtung[], hm: string | null }[]}
 */
export function kernBlickrichtungen(id) {
  let b = BLICKRICHTUNGEN.get(id);
  if (!b) {
    b = kernAufstellung(id).st.symbolPositions().map((p) => ({
      gitter: p.directions.map((d) => richtung(d.direction())), hm: p.symbol ?? null,
    }));
    BLICKRICHTUNGEN.set(id, b);
  }
  return b;
}

/** @param {Mat3 | null} r @param {readonly number[]} v @returns {Vec3} */
const vektorInKern = (r, v) => /** @type {Vec3} */ (r ? [0, 1, 2].map((j) => r[0][j] * v[0] + r[1][j] * v[1] + r[2][j] * v[2]) : [...v]);

/**
 * Operationen der App als Gruppe von symcrys (ohne Zeitumkehr). Der Aufbau prüft die Gruppe und kostet bei m3̄m rund
 * 2 ms (manganite/symcrys#412), deshalb wird er nach den Zahlen der Operationen gemerkt: buildCrystal bildet bei jedem
 * Aufruf neue Felder mit meist denselben Operationen.
 * @type {Map<string, CartesianGroup>}
 */
const gruppen = new Map();
/** @param {readonly Mat3[]} ops */
function gruppe(ops) {
  const kennung = ops.join(';');
  let g = gruppen.get(kennung);
  if (!g) {
    g = new CartesianGroup(ops.map((m) => new CartesianOp(m)));
    if (gruppen.size >= 100) gruppen.clear();
    gruppen.set(kennung, g);
  }
  return g;
}

/**
 * Lagesymmetrie einer Richtung unter beliebigen Operationen (auch denen eines verzerrten Kristalls) aus symcrys: Indizes
 * der Operationen, die sie festhalten, und die Richtung auf deren Fixraum gesetzt. Rahmenunabhängig, weil Operationen
 * und Richtung im selben Rahmen stehen.
 * @param {readonly Mat3[]} ops @param {Vec3} p @param {number} toleranz
 * @returns {{ stab: number[], p: Vec3 }}
 */
export function kernLagesymmetrie(ops, p, toleranz) {
  const s = gruppe(ops).siteSymmetry(p, { tolerance: toleranz });
  return { stab: [...s.operations], p: kopieVektor(s.site) };
}

/** Ob eine Lage der Ursprung ist (kein Parameter, alles null): er ist keine Lage eines Pols. @param {WyckoffPosition} w */
const istUrsprung = (w) => {
  const c = w.coordinates()[0];
  return c.linear.every((z) => z.every((x) => x === 0)) && c.constant.every((x) => x.isZero());
};
/** Werte der freien Parameter x, y, z eines Vertreters: so gewählt, dass er auf keinem weiteren Element liegt. */
const PARAMETER = [0.3, 0.17, 0.71];
/** @param {Mat3 | null} r @param {LatticeBasis} basis @param {WyckoffPosition} w @returns {Vec3} */
function vertreter(r, basis, w) {
  const c = w.coordinates()[0];
  const v = c.linear.map((z, i) => z[0] * PARAMETER[0] + z[1] * PARAMETER[1] + z[2] * PARAMETER[2] + c.constant[i].toNumber());
  return vektorInApp(r, einheit(kopieVektor(basis.direction(v))));
}

/**
 * Wyckoff-Lagen einer Punktgruppe der App aus symcrys (ITA, Konvention ITC) ohne den Ursprung. rep: ein Punkt der Lage
 * (freie Parameter `PARAMETER`, Gitterbasis von symcrys) als Richtung im Rahmen der App. stab: Indizes der
 * Lagesymmetrie in `kernOperationen(id)` (dieselbe Reihenfolge wie in symcrys).
 * @param {string} id
 * @returns {{ wy: string, fs: string, mult: number, rep: Vec3, stab: number[] }[]}
 */
export function kernWyckoffLagen(id) {
  const { cls, st } = kernAufstellung(id);
  const r = rahmen(cls);
  const basis = st.latticeBasis();
  return st.wyckoffPositions().filter((w) => !istUrsprung(w)).map((w) => ({
    wy: w.letter(), fs: w.siteSymmetrySymbol(), mult: w.multiplicity(), rep: vertreter(r, basis, w),
    stab: [...w.siteSymmetryOperations()],
  }));
}

/**
 * Wyckoff-Lage einer Richtung (Rahmen der App) in einer Punktgruppe der App, aus symcrys. Die Toleranz ist der Abstand des
 * Einheitsvektors vom Element, wie bei `kernLagesymmetrie`.
 * @param {string} id @param {Vec3} p @param {number} toleranz
 * @returns {{ wy: string, fs: string }}
 */
export function kernWyckoffLageVon(id, p, toleranz) {
  const { cls, st } = kernAufstellung(id);
  const w = st.cartesianWyckoffPosition(vektorInKern(rahmen(cls), p), { tolerance: toleranz });
  return { wy: w.letter(), fs: w.siteSymmetrySymbol() };
}

/**
 * Grundformen einer Punktgruppe der App aus symcrys (ITA 2016, Tab. 3.2.3.2), in der Reihenfolge von ITA: je Wyckoff-Lage
 * die Grundformen (Grenzformen nimmt der Katalog nicht auf). sym: Indexmuster in der Schreibweise der App (`hhl (h<l)`,
 * `h0-hl`), type: Nummer der Form (ITA Tab. 3.2.1.3, die Reihenfolge von `CrystalFormType.ALL`).
 * @param {string} id
 * @returns {{ wy: string, fs: string, type: number, sym: string, mult: number }[]}
 */
export function kernGrundformen(id) {
  return kernAufstellung(id).st.crystalForms().filter((f) => f.isBasic()).map((f) => {
    const t = f.formType();
    const muster = f.millerIndices().toString().replace(/,/g, '');
    // Die Bedingung |h| < |l| bzw. |h| > |l| hat nur hhl (kubisch); CrystalFormType nennt sie für die Form.
    const bedingung = muster === 'hhl' ? CrystalFormType.hhlCondition(t) : undefined;
    return {
      wy: f.letter(), fs: f.faceSymmetrySymbol(), type: CrystalFormType.ALL.indexOf(t) + 1,
      sym: muster + (bedingung ? (bedingung === 'HSmaller' ? ' (h<l)' : ' (h>l)') : ''), mult: f.multiplicity(),
    };
  });
}

/**
 * Flächenzahl und Eigensymmetrie der 47 Formen (ITA Tab. 3.2.1.3) aus symcrys, nach Nummer. symcrys nennt die
 * Eigensymmetrie als Klasse (`-6m2`), die App die Aufstellung der Tabelle (`-62m`).
 * @type {Record<number, { faces: number, eig: string }>}
 */
export const KERN_FORMTYPEN = Object.fromEntries(CrystalFormType.ALL.map((t, i) => {
  const e = Eigensymmetry.format(CrystalFormType.eigensymmetry(t));
  return [i + 1, { faces: CrystalFormType.faces(t), eig: e === '-6m2' ? '-62m' : e }];
}));

/**
 * Ganzzahlige Operationen einer Punktgruppe der App in der Gitterbasis (Konvention ITC, Reihenfolge wie `kernOperationen`).
 * Rahmenunabhängig: die Gitterbasen von symcrys und der App bezeichnen dasselbe Gitter.
 * @param {string} id
 * @returns {Mat3[]}
 */
export function kernGitterOperationen(id) {
  return kernAufstellung(id).st.operations().map((o) => kopie(o.linearPart()));
}

/**
 * Bahn einer Fläche (hkl) unter einer Punktgruppe der App aus symcrys, exakt: je Fläche die Indizes der Operationen
 * (wie `kernOperationen`), die die gegebene Fläche dorthin bringen.
 * @param {string} id @param {Normale} hkl
 * @returns {{ hkl: Normale, ops: number[] }[]}
 */
export function kernFlaechenbahn(id, hkl) {
  return kernAufstellung(id).st.orbit(new Hkl(...hkl)).map((f) => ({ hkl: normale(f.image), ops: [...f.operations] }));
}

/**
 * Bahn einer Richtung (Pol) unter den Operationen einer Gruppe aus symcrys: zusammenfallende Bilder zusammengefasst (Abstand
 * unter 10⁻⁶), je Pol der Einheitsvektor und die Indizes der Operationen dorthin. Rahmenunabhängig. Die App übergibt nur die
 * exakten Gruppen des Katalogs; bei den Operationen eines fast symmetrischen Gitters kann 10⁻⁶ unter deren Abweichung
 * liegen, dann bricht symcrys ab.
 * @param {readonly Mat3[]} ops @param {Vec3} p
 * @returns {{ p: Vec3, ops: number[] }[]}
 */
export function kernPolbahn(ops, p) {
  return gruppe(ops).orbit(p, { tolerance: 1e-6 }).map((q) => ({ p: kopieVektor(q.image), ops: [...q.operations] }));
}

/**
 * Punktgruppe beliebiger kartesischer Operationen (z. B. eines verzerrten Kristalls) aus symcrys mit ihrer Orientierung.
 * Toleranz die Vorgabe von symcrys (10⁻⁵); die Operationen aus dem Gitter sind auf Rundungsfehler genau orthogonal.
 * Eine Gruppe von Operationen eines Gitters ist immer eine der 32 Klassen; eine andere ergibt einen Fehler.
 * @param {readonly Mat3[]} ops
 */
function klasseVon(ops) {
  const p = gruppe(ops).pointGroup();
  const cls = p?.key();
  if (!p || !(cls instanceof CrystalClass)) throw new Error('Operationen ohne kristallographische Punktgruppe');
  return { cls, orientierung: kopie(p.orientation()) };
}

/** Schlüssel der Punktgruppe beliebiger kartesischer Operationen. @param {readonly Mat3[]} ops @returns {string} */
export const kernGruppeVon = (ops) => klasseVon(ops).cls.symbol();

/**
 * Eigenschaften, Achsen und Spiegelnormalen beliebiger kartesischer Operationen (auch denen eines verzerrten oder gedrehten
 * Kristalls), im Rahmen der Operationen: die Elemente der Standardaufstellung ihrer Punktgruppe (elementeAus), gedreht mit
 * der Orientierung, die symcrys dazu nennt. Wo eine Drehung die Gruppe auf sich abbildet und dabei Positionen des Symbols
 * vertauscht (222, mm2, mmm, 422, 4mm, 4/mmm, 622, 6mm, 6/mmm), ist die Orientierung nicht eindeutig: Die Reihenfolge
 * sagt dann nichts über die Blickrichtung. Die Zuordnung macht `blickklassen` (js/pointgroups.js).
 * @param {readonly Mat3[]} ops
 */
export function kernElementeVon(ops) {
  const g = gruppe(ops);
  const { cls, orientierung } = klasseVon(ops);
  const centro = g.isCentrosymmetric();
  const { axes, mirrors } = elementeAus(cls.standardSetting(), orientierung, centro);
  return {
    centro, chiral: g.isEnantiomorphic(), polar: g.isPolar(), piezo: g.allowsProperty('Piezoelectric'),
    axes: axes.map(({ dir, symbol, centre, mirrorPerp }) => ({ dir, symbol, centre, mirrorPerp })), mirrors,
  };
}

// ---- Geometrie der Zelle und Indizes (symcrys 0.8.0, symcrys-ts#24 Punkt 4) ----
//
// Rahmen einer allgemeinen Zelle: symcrys legt a ∥ x und b in die xy-Ebene (Standard nach ITC), die App c ∥ z und b in
// die yz-Ebene (bei hexagonalen Achsen also b ∥ y wie HEX_B). Die App behält ihren Rahmen (Link-Adressen, Bilder);
// die Drehung folgt aus der Basis selbst: z ∥ c, y in der Ebene von b und c, x = y × z (Thomas, 21.11.2026: weicht eine
// App vom ITC-Standard ab, rechnet die App um, nicht symcrys).

/**
 * Basis einer Zelle (Spalten a, b, c) aus symcrys im Rahmen der App: c ∥ z, b in der yz-Ebene mit y > 0, a mit x > 0.
 * @param {Mat3} A
 * @returns {Mat3}
 */
export function kernInRahmenDerApp(A) {
  /** @type {Vec3[]} */
  const [, b, c] = [0, 1, 2].map((j) => /** @type {Vec3} */ ([A[0][j], A[1][j], A[2][j]]));
  const ez = einheit(c);
  const bz = b[0] * ez[0] + b[1] * ez[1] + b[2] * ez[2];
  const ey = einheit(/** @type {Vec3} */ ([b[0] - bz * ez[0], b[1] - bz * ez[1], b[2] - bz * ez[2]]));
  /** @type {Vec3} */
  const ex = [ey[1] * ez[2] - ey[2] * ez[1], ey[2] * ez[0] - ey[0] * ez[2], ey[0] * ez[1] - ey[1] * ez[0]];
  return /** @type {Mat3} */ (mal([ex, ey, ez], kopie(A)).map((r) => r.map((x) => (Math.abs(x) < 1e-15 ? 0 : x))));
}

/**
 * Gittermatrix (Spalten a, b, c, a = 1) im Rahmen der App aus den Parametern der App (b/a, c/a, α, β, γ in Grad).
 * @param {Gitterparameter} p
 * @returns {Mat3}
 */
export function kernGitter(p) {
  return kernInRahmenDerApp(kopie(zelle(p.ba, p.ca, p).basis()));
}

/** Auf 12 Stellen nach dem Komma gerundet: entfernt Rundungsrauschen der Drehung (sonst läge c/a = 6 knapp über dem Regler). @param {number} x */
const glatt = (x) => Math.round(x * 1e12) / 1e12 + 0;

/** Parameter der App (b/a, c/a, α, β, γ) einer Gittermatrix, auf 12 Stellen gerundet. @param {Mat3} A @returns {Gitterparameter} */
export function kernGitterparameter(A) {
  // Eine 3×3-Basis hat die sechs Parameter einer räumlichen Zelle.
  const q = /** @type {CellParameters} */ (new LatticeBasis(A).parameters());
  return { ba: glatt(q.b / q.a), ca: glatt(q.c / q.a), al: glatt(q.alpha), be: glatt(q.beta), ga: glatt(q.gamma) };
}

/**
 * Ergeben die drei Winkel eine Zelle mit V/(abc) ≥ min?
 * @param {Pick<Gitterparameter, 'al' | 'be' | 'ga'>} p @param {number} min
 */
export function kernZelleGueltig(p, min) {
  if (!new CellAngles({ alpha: p.al, beta: p.be, gamma: p.ga }).isCell()) return false;
  // V/(abc) ist das Volumen der Zelle mit den Kanten 1
  return zelle(1, 1, p).volume() >= min;
}

/** Reziproke Basis B = A⁻ᵀ (Spalten a*, b*, c*). @param {Mat3} A @returns {Mat3} */
export const kernReziprok = (A) => kopie(new LatticeBasis(A).reciprocal());

/**
 * Stellen der Operationen W (Gitterbasis), die die Metrik der Zelle A erhalten (WᵀGW = G), aus symcrys. Die Toleranz
 * begrenzt die Einträge von RᵀR − 1 (R kartesisch), ist also relativ (vorher in der App absolut für die Einträge von G).
 * Liegen die Abweichungen eines fast symmetrischen Gitters um die Toleranz, bilden die erhaltenen Operationen keine
 * Gruppe. Der Fehler `NotClosed` nennt die Abweichung der fehlenden Operation; mit einer Toleranz knapp darüber gehört sie
 * dazu, und so weiter, bis die Operationen eine Gruppe bilden.
 * @param {Mat3[]} Ws @param {Mat3} A @returns {number[]}
 */
export function kernRestoperationen(Ws, A) {
  const ops = Ws.map((W) => new SymOp(W));
  const basis = new LatticeBasis(A);
  for (let tolerance = 1e-6; ;) {
    try {
      return [...basis.operationsInBravaisGroup(ops, { tolerance })];
    } catch (e) {
      if (!(e instanceof SymcrysError && e.kind === 'NotClosed')) throw e;
      tolerance = e.data.deviation * (1 + 1e-9);
    }
  }
}

/** Winkel zwischen den Normalen zweier Flächen (hkl) in Grad. @param {Mat3} A @param {Normale} h1 @param {Normale} h2 */
export const kernFlaechenwinkel = (A, h1, h2) => new LatticeBasis(A).angleBetweenFaces(new Hkl(...h1), new Hkl(...h2));

/** Teilerfremde Indizes aus ganzen Zahlen (sonst Fehler), Vorzeichen bleibt; nur Nullen bleiben Nullen. @template {number[]} T @param {T} v @returns {T} */
export const kernTeilerfremd = (v) => /** @type {T} */ (v.every((x) => x === 0) ? v.map(() => 0) : [...new Hkl(...v).reduced().indices]);

/** Richtung [uvw] als [UVTW]. @param {Richtung} uvw */
export const kernVierIndizes = (uvw) => /** @type {[number, number, number, number]} */ ([...new Uvw(...uvw).toUvtw().indices()]);

/** Zonenachse zweier Flächen (h₁ × h₂, teilerfremd) oder null bei parallelen Flächen. @param {Normale} h1 @param {Normale} h2 */
export function kernZonenachse(h1, h2) {
  const achse = new Hkl(...h1).zoneAxis(new Hkl(...h2));
  return achse ? richtung(achse) : null;
}

/**
 * Indizes einer Fläche in einer neuen Basis (a′, b′, c′) = (a, b, c)·P: (h′ k′ l′) = (h k l)·P.
 * @param {Mat3} P Spalten: die neuen Basisvektoren in der alten Basis
 */
export function kernFlaecheInNeuerBasis(P) {
  const wechsel = CoordinateChange.fromLinear(P.map((z) => z.map((x) => Rational.fromNumber(x))));
  /** @param {Normale} h @returns {Normale} */
  return (h) => /** @type {Normale} */ (wechsel.face(new Hkl(...h)).map((q) => q.toNumber() + 0));
}
