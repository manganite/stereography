// Rechenkern symcrys (lib/kern/, js/kern.js) gegen eine unabhängige Herleitung: die Erzeugenden, mit denen die App bis
// v1.20 ihre Punktgruppen erzeugte, hier als Referenz, abgeschlossen und mit der Analyse ausgewertet, die die App bis
// symcrys 0.6.0 selbst rechnete (analyseReferenz: Drehachsen und Ordnungen aus den Matrizen; seither kommt analyzeGroup
// aus symcrys und wird hier ebenfalls gegen die Referenz geprüft). Für alle 40 Einträge müssen symcrys bzw. buildPointGroup dieselben Operationen (als Menge),
// Eigenschaften, Achsen, Spiegelebenen und Blickrichtungen ergeben (crystallography-common#99). Die Reihenfolge der
// Operationen folgt in symcrys ITA (Thomas, 18.11.2026) und ist nicht Teil des Vergleichs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  HEX_A, HEX_B, POINT_GROUPS, analyzeGroup, buildPointGroup, canonicalDir, latticeToCart,
} from '../js/pointgroups.js';
import { symmetryDirectionsReferenz } from './blickrichtungen-referenz.mjs';
import { drehungHexagonal, kernAufstellung, kernElemente, kernGittersymmetrie, kernOperationen } from '../js/kern.js';
import { SYSTEM_OF } from '../js/polyhedra.js';
import { I3, add, det, inversion, matEq, mirror, mul, neg, normalize, rot, rotInv, rotation, scale, trace, transpose } from '../js/linalg.js';

/** @import { Vec3, Mat3 } from '../lib/common/js/typen.js' */

/** @type {Vec3} */ const X = [1, 0, 0];
/** @type {Vec3} */ const Y = [0, 1, 0];
/** @type {Vec3} */ const Z = [0, 0, 1];
/** @type {Vec3} */ const D111 = [1, 1, 1];
const HEX_A_MINUS_B = normalize(add(HEX_A, scale(HEX_B, -1))); // [1-10]
const inv = inversion;
/** Erzeugende je Eintrag (kartesisch, Rahmen der App), wie bis v1.20 in js/pointgroups.js. @type {Record<string, Mat3[]>} */
const ERZEUGENDE = {
  '1': [], '-1': [inv()],
  '2b': [rot(Y, 2)], '2c': [rot(Z, 2)], 'mb': [mirror(Y)], 'mc': [mirror(Z)], '2/mb': [rot(Y, 2), inv()], '2/mc': [rot(Z, 2), inv()],
  '222': [rot(X, 2), rot(Y, 2)], 'mm2': [mirror(X), mirror(Y)], 'mmm': [rot(X, 2), rot(Y, 2), inv()],
  '4': [rot(Z, 4)], '-4': [rotInv(Z, 4)], '4/m': [rot(Z, 4), inv()], '422': [rot(Z, 4), rot(X, 2)], '4mm': [rot(Z, 4), mirror(X)],
  '-42m': [rotInv(Z, 4), rot(X, 2)], '-4m2': [rotInv(Z, 4), mirror(X)], '4/mmm': [rot(Z, 4), rot(X, 2), inv()],
  '3': [rot(Z, 3)], '-3': [rot(Z, 3), inv()], '321': [rot(Z, 3), rot(HEX_A, 2)], '312': [rot(Z, 3), rot(HEX_A_MINUS_B, 2)],
  '3m1': [rot(Z, 3), mirror(HEX_A)], '31m': [rot(Z, 3), mirror(HEX_A_MINUS_B)], '-3m1': [rot(Z, 3), mirror(HEX_A), inv()],
  '-31m': [rot(Z, 3), mirror(HEX_A_MINUS_B), inv()],
  '6': [rot(Z, 6)], '-6': [rotInv(Z, 6)], '6/m': [rot(Z, 6), inv()], '622': [rot(Z, 6), rot(HEX_A, 2)], '6mm': [rot(Z, 6), mirror(HEX_A)],
  '-6m2': [rotInv(Z, 6), mirror(HEX_A)], '-62m': [rotInv(Z, 6), rot(HEX_A, 2)], '6/mmm': [rot(Z, 6), rot(HEX_A, 2), inv()],
  '23': [rot(Z, 2), rot(X, 2), rot(D111, 3)], 'm-3': [rot(Z, 2), rot(X, 2), rot(D111, 3), inv()], '432': [rot(Z, 4), rot(D111, 3)],
  '-43m': [rotInv(Z, 4), rot(D111, 3)], 'm-3m': [rot(Z, 4), rot(D111, 3), inv()],
};
/** Abschluss der Erzeugenden. @param {Mat3[]} gens */
function erzeuge(gens) {
  const els = [I3()];
  for (let neu = [I3()]; neu.length; ) {
    /** @type {Mat3[]} */
    const next = [];
    for (const a of neu) for (const g of gens) { const p = mul(g, a); if (!els.some((e) => matEq(e, p))) { els.push(p); next.push(p); } }
    neu = next;
  }
  return els;
}

/** Ordnung einer eigentlichen Drehung aus der Spur (bis symcrys 0.6.0 in js/pointgroups.js). @param {Mat3} R */
function drehordnung(R) {
  const ang = Math.acos(Math.max(-1, Math.min(1, (trace(R) - 1) / 2)));
  return ang < 1e-6 ? 1 : Math.round((2 * Math.PI) / ang);
}
/** Drehachse einer eigentlichen Drehung (Vorzeichen beliebig; bis symcrys 0.6.0 in js/pointgroups.js). @param {Mat3} R @returns {Vec3} */
function drehachse(R) {
  if (drehordnung(R) === 2) {
    // R + I hat Rang 1, Spalten ∥ Achse
    const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => R[i][j] + (i === j ? 1 : 0)));
    /** @type {Vec3} */
    let best = [0, 0, 0];
    for (let j = 0; j < 3; j++) {
      /** @type {Vec3} */
      const col = [M[0][j], M[1][j], M[2][j]];
      if (Math.hypot(...col) > Math.hypot(...best)) best = col;
    }
    return normalize(best);
  }
  return normalize([R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]]);
}
/**
 * Unabhängige Referenz für die Analyse einer Gruppe (bis symcrys 0.6.0 analyzeGroup in js/pointgroups.js): zentrosymmetrisch,
 * chiral, polar (Mittel der Matrizen ≠ 0), Achsen mit Symbol und Spiegelnormalen aus den Matrizen.
 * @param {Mat3[]} ops
 */
function analyseReferenz(ops) {
  const centro = ops.some((m) => matEq(m, neg(I3())));
  const chiral = ops.every((m) => det(m) > 0);
  const P = [0, 1, 2].map((i) => [0, 1, 2].map((j) => ops.reduce((x, m) => x + m[i][j], 0) / ops.length));
  const polar = P.some((r) => r.some((x) => Math.abs(x) > 1e-6));
  /** @type {{ dir: Vec3, rot: Set<number>, rotinv: Set<number>, mirror: boolean }[]} */
  const richtungen = [];
  /** @param {Vec3} d */
  const finde = (d) => {
    const c = canonicalDir(d);
    let e = richtungen.find((a) => Math.abs(Math.abs(a.dir[0] * c[0] + a.dir[1] * c[1] + a.dir[2] * c[2]) - 1) < 1e-6);
    if (!e) { e = { dir: c, rot: new Set([1]), rotinv: new Set(), mirror: false }; richtungen.push(e); }
    return e;
  };
  for (const m of ops) {
    if (det(m) > 0) {
      const n = drehordnung(m);
      if (n > 1) finde(drehachse(m)).rot.add(n);
    } else {
      const n = drehordnung(neg(m));
      if (n === 1) continue; // Inversion
      const e = finde(drehachse(neg(m)));
      if (n === 2) e.mirror = true; else e.rotinv.add(n);
    }
  }
  /** @type {{ dir: Vec3, symbol: string, centre: boolean, mirrorPerp: boolean }[]} */
  const axes = [];
  /** @type {Vec3[]} */
  const mirrors = [];
  for (const e of richtungen) {
    if (e.mirror) mirrors.push(e.dir);
    const maxRot = Math.max(...e.rot);
    const symbol = maxRot === 6 || maxRot === 4 ? String(maxRot) : e.rotinv.has(4) ? '-4' : e.rotinv.has(6) ? '-6' : e.rotinv.has(3) ? '-3' : maxRot > 1 ? String(maxRot) : null;
    if (symbol) axes.push({ dir: e.dir, symbol, centre: centro && !symbol.startsWith('-'), mirrorPerp: e.mirror });
  }
  // mirrorCls setzt symmetryDirectionsReferenz() beim Auswerten der Blickrichtungen
  return { ops, order: ops.length, centro, chiral, polar, axes, mirrors, mirrorCls: /** @type {number[] | undefined} */ (undefined) };
}

/**
 * analyzeGroup (aus symcrys) gibt dasselbe wie die Referenz: Achsen und Spiegelnormalen mit kanonischem Vorzeichen, jede
 * einmal (ihre Reihenfolge ist nicht festgelegt, die Anzeige hängt nicht davon ab), zentrosymmetrisch, chiral, polar.
 * @param {Mat3[]} ops @param {string} text
 */
function wieReferenz(ops, text) {
  const ref = analyseReferenz(ops);
  const neu = analyzeGroup(ops);
  /** @param {Vec3} a @param {Vec3} b */
  const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
  assert.deepEqual([neu.order, neu.centro, neu.chiral, neu.polar], [ref.order, ref.centro, ref.chiral, ref.polar], `${text}: Eigenschaften`);
  assert.equal(neu.axes.length, ref.axes.length, `${text}: Zahl der Achsen`);
  assert.ok(gleicheMenge(neu.axes, ref.axes, (x, y) => gleich(x.dir, y.dir) && x.symbol === y.symbol && x.centre === y.centre && x.mirrorPerp === y.mirrorPerp), `${text}: Achsen`);
  assert.equal(neu.mirrors.length, ref.mirrors.length, `${text}: Zahl der Spiegelebenen`);
  assert.ok(gleicheMenge(neu.mirrors, ref.mirrors, gleich), `${text}: Spiegelebenen`);
}

test('jede der 32 Klassen von symcrys hat einen Eintrag in der Gruppenliste (identifyGroup)', async () => {
  const { CrystalClass } = await import('../lib/kern/index.js');
  const da = new Set(POINT_GROUPS.map((g) => kernAufstellung(g.id).key));
  assert.equal(CrystalClass.ALL.length, 32);
  for (const c of CrystalClass.ALL) assert.ok(da.has(c.symbol()), c.symbol());
});

test('die Referenz deckt alle 40 Einträge ab', () => {
  assert.deepEqual(Object.keys(ERZEUGENDE).sort(), POINT_GROUPS.map((g) => g.id).sort());
});

/** @param {Mat3} a @param {Mat3} b */
const gleicheMatrix = (a, b) => a.every((r, i) => r.every((x, j) => Math.abs(x - b[i][j]) < 1e-9));
/** Gleiche Gerade (Vorzeichen frei). @param {Vec3} a @param {Vec3} b */
const parallel = (a, b) => Math.abs(Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) - 1) < 1e-9;
/**
 * Zwei Listen enthalten dieselben Elemente, jedes genau einmal zugeordnet.
 * @template T @param {T[]} a @param {T[]} b @param {(x: T, y: T) => boolean} gleich
 */
function gleicheMenge(a, b, gleich) {
  if (a.length !== b.length) return false;
  const frei = b.slice();
  return a.every((x) => {
    const i = frei.findIndex((y) => gleich(x, y));
    if (i < 0) return false;
    frei.splice(i, 1);
    return true;
  });
}

/**
 * Unabhängige Referenz für „piezoelektrisch“ (früher der Code der App, jetzt aus symcrys): Anzahl der invarianten
 * Komponenten des Piezotensors d_ijk (symmetrisch in j, k) als Mittel des Charakters χ(R)·(χ(R)² + χ(R²))/2 über die
 * Gruppe, mit χ(R) = Spur von R. Ergibt die 20 Gruppen ohne Inversionszentrum ausser 432 (Borchardt-Ott & Sowa,
 * Abschn. 9.6.2).
 * @param {Mat3[]} ops
 */
function piezoReferenz(ops) {
  /** @param {Mat3} m */
  const spur = (m) => m[0][0] + m[1][1] + m[2][2];
  /** @param {Mat3} m */
  const quadrat = (m) => /** @type {Mat3} */ (m.map((r) => [0, 1, 2].map((j) => r[0] * m[0][j] + r[1] * m[1][j] + r[2] * m[2][j])));
  let n = 0;
  for (const m of ops) { const t = spur(m); n += (t * (t * t + spur(quadrat(m)))) / 2; }
  return Math.round(n / ops.length) > 0;
}

for (const g of POINT_GROUPS) {
  test(`${g.id}: symcrys gibt dieselben Operationen, Eigenschaften und Elemente wie die Referenz`, () => {
    const alt = { ...g, ...analyseReferenz(erzeuge(ERZEUGENDE[g.id])) };
    const neu = kernElemente(g.id);
    const app = buildPointGroup(g.id);
    assert.ok(gleicheMenge(alt.ops, kernOperationen(g.id), gleicheMatrix), 'Operationen');
    assert.deepEqual([neu.centro, neu.chiral, neu.polar], [alt.centro, alt.chiral, alt.polar]);
    assert.deepEqual([neu.full, neu.sf, neu.laue], [g.full, g.sf, g.laue]);
    /** @param {{ dir: Vec3, symbol: string, centre: boolean, mirrorPerp: boolean }} x @param {typeof x} y */
    const gleicheAchse = (x, y) => parallel(x.dir, y.dir) && x.symbol === y.symbol && x.centre === y.centre && x.mirrorPerp === y.mirrorPerp;
    assert.ok(gleicheMenge(alt.axes, neu.axes, gleicheAchse), 'Achsen');
    assert.ok(gleicheMenge(alt.mirrors, neu.mirrors, parallel), 'Spiegelebenen');
    // buildPointGroup (was die App nutzt) gibt dasselbe, mit kanonischem Vorzeichen wie analyzeGroup
    assert.ok(gleicheMenge(alt.ops, app.ops, gleicheMatrix), 'buildPointGroup: Operationen');
    // Die Identität steht zuerst (Ausgangspol: scene.js `gen`, view3d.js, hklOrbit in polyhedra.js)
    assert.ok(gleicheMatrix(app.ops[0], I3()), 'Identität zuerst');
    assert.deepEqual([app.centro, app.chiral, app.polar, app.piezo], [alt.centro, alt.chiral, alt.polar, piezoReferenz(alt.ops)]);
    // piezoelektrisch aus symcrys (allowsProperty an Klasse bzw. Gruppe) gegen die Charakterformel
    assert.equal(neu.piezo, piezoReferenz(alt.ops), 'piezoelektrisch (allowsProperty)');
    assert.equal(analyzeGroup(alt.ops).piezo, piezoReferenz(alt.ops), 'piezoelektrisch (analyzeGroup, allowsProperty)');
    // analyzeGroup (Elemente aus symcrys symbolPositions und orientation, polar aus isPolar) wie die Referenz, auch gedreht
    wieReferenz(alt.ops, 'analyzeGroup');
    wieReferenz(app.ops, 'analyzeGroup (Operationen aus symcrys)');
    // auch in einem beliebig gedrehten Rahmen (wie die Operationen in Bildschirmkoordinaten, polyhedra.js)
    const R = rotation([1, 2, 3], (37 * Math.PI) / 180);
    const gedreht = alt.ops.map((m) => mul(mul(R, m), transpose(R)));
    assert.equal(analyzeGroup(gedreht).piezo, piezoReferenz(alt.ops), 'piezoelektrisch (gedrehter Rahmen)');
    wieReferenz(gedreht, 'analyzeGroup (gedrehter Rahmen)');
    /** @param {Vec3} a @param {Vec3} b */
    const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
    assert.ok(gleicheMenge(alt.axes, app.axes, (x, y) => gleich(x.dir, y.dir) && x.symbol === y.symbol && x.centre === y.centre && x.mirrorPerp === y.mirrorPerp), 'buildPointGroup: Achsen');
    assert.ok(gleicheMenge(alt.mirrors, app.mirrors, gleich), 'buildPointGroup: Spiegelebenen');
    // Rahmen mit Vorzeichen: jede Richtung aus symcrys, in den Rahmen der App gedreht, ist [uvw] mit der Gitterbasis der App
    const zuKart = latticeToCart(g.hex ? 'hexagonal' : 'andere');
    neu.klassen.forEach((k) => k.gitter.forEach((uvw, j) => {
      const v = zuKart(uvw);
      const n = Math.hypot(...v);
      assert.ok(k.dirs[j].every((x, i) => Math.abs(x - v[i] / n) < 1e-9), `[${uvw}] im Rahmen der App`);
    }));

    // Blickrichtungen: je Position dieselben Richtungen, dasselbe Symbol, dieselben Elemente
    const klassen = symmetryDirectionsReferenz(alt);
    // die Referenz setzt dabei alt.mirrorCls
    /** @param {{ m: Vec3, k: number }} x @param {typeof x} y */
    const gleicherSpiegel = (x, y) => parallel(x.m, y.m) && x.k === y.k;
    const paare = (/** @type {Vec3[]} */ ms, /** @type {number[]} */ ks) => ms.map((m, i) => ({ m, k: ks[i] }));
    assert.ok(gleicheMenge(paare(alt.mirrors, alt.mirrorCls ?? []), paare(neu.mirrors, neu.mirrorCls), gleicherSpiegel), 'Spiegelebenen je Position');

    assert.equal(neu.klassen.length, klassen.length);
    klassen.forEach((k, i) => {
      const n = neu.klassen[i];
      assert.equal(n.hm, k.hm, `Position ${i + 1}: Symbol`);
      assert.ok(gleicheMenge(k.dirs, n.dirs, parallel), `Position ${i + 1}: Richtungen`);
      assert.ok(gleicheMenge(k.axes, n.axes, gleicheAchse), `Position ${i + 1}: Achsen`);
      assert.ok(gleicheMenge(k.mirrors, n.mirrors, parallel), `Position ${i + 1}: Spiegelebenen`);
    });
  });
}

test('Rahmen: die Drehung aus symcrys in die App ist eine Drehung um z (orthogonal, det = 1, c fest)', () => {
  const r = drehungHexagonal();
  const rrt = r.map((z) => [0, 1, 2].map((j) => z[0] * r[j][0] + z[1] * r[j][1] + z[2] * r[j][2]));
  assert.ok(rrt.every((z, i) => z.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < 1e-12)), 'R·Rᵀ = 1');
  const det = r[0][0] * (r[1][1] * r[2][2] - r[1][2] * r[2][1]) - r[0][1] * (r[1][0] * r[2][2] - r[1][2] * r[2][0])
    + r[0][2] * (r[1][0] * r[2][1] - r[1][1] * r[2][0]);
  assert.ok(Math.abs(det - 1) < 1e-12, 'det R = 1');
  assert.deepEqual(r[2], [0, 0, 1]);
});

test('Rahmen gegen ITA: in P321 führt (2) 3⁺ a in b über, (5) 2 x,0,0 hält a fest (ITA 5. Aufl., S. 506)', () => {
  // ITA: (2) -y, x-y, z bildet a = [100] auf [010] = b ab; (5) x-y, -y, -z hält [100] fest. Im Rahmen der App
  // sind a und b HEX_A und HEX_B.
  const ops = kernOperationen('321');
  /** @param {Mat3} m @param {Vec3} v */
  const mal = (m, v) => m.map((z) => z[0] * v[0] + z[1] * v[1] + z[2] * v[2]);
  /** @param {number[]} a @param {readonly number[]} b */
  const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
  assert.ok(gleich(mal(ops[1], HEX_A), HEX_B), '(2) a → b');
  assert.ok(gleich(mal(ops[4], HEX_A), HEX_A), '(5) a fest');
});

test('kernAufstellung: unbekannte Kennungen ergeben einen Fehler', () => {
  for (const id of ['2a', 'xyz', 'R3', '5']) assert.throws(() => kernAufstellung(id), /fehlt in symcrys/);
});

test('Gittersymmetrie je Eintrag (holohedry von symcrys) gleich der früheren Tabelle der App', () => {
  // Unabhängige Referenz: die Tabelle HOLOHEDRY, die bis v1.21 in js/polyhedra.js stand (Gittersymmetrie je System,
  // trigonal mit hexagonalen Achsen, monoklin mit der Kennung 2/mb der App).
  /** @type {Record<string, string>} */
  const referenz = { triklin: '-1', monoklin: '2/mb', orthorhombisch: 'mmm', tetragonal: '4/mmm', trigonal: '6/mmm', hexagonal: '6/mmm', kubisch: 'm-3m' };
  for (const id of Object.keys(SYSTEM_OF)) assert.equal(kernGittersymmetrie(id), referenz[SYSTEM_OF[id]], id);
});

// ---- Geometrie der Zelle aus symcrys 0.8.0 gegen die frühere Rechnung der App (tests/geometrie-referenz.mjs) ----

test('Gitter, Gitterparameter und Gültigkeit aus symcrys gleich der früheren Rechnung (Rahmen der App)', async () => {
  const P = await import('../js/polyhedra.js');
  const R = await import('./geometrie-referenz.mjs');
  const winkel = [50, 55, 60, 75, 90, 100, 110, 120, 130, 140, 150];
  let gitter = 0;
  for (const al of winkel) for (const be of winkel) for (const ga of winkel) for (const [ba, ca] of [[1, 1], [1.3, 0.8], [0.4, 6], [3, 0.125]]) {
    const p = { ba, ca, al, be, ga };
    assert.equal(P.gitterGueltig(p), R.gitterGueltigAlt(p, P.GITTER_MIN), JSON.stringify(p));
    if (!P.gitterGueltig(p)) continue;
    gitter++;
    const A = P.latticeFromParams(p), B = R.latticeFromParamsAlt(p);
    assert.ok(matEq(A, B, 1e-12), `Gitter ${JSON.stringify(p)}`);
    const q = P.paramsOfLattice(A), r = R.paramsOfLatticeAlt(B);
    for (const k of /** @type {const} */ (['ba', 'ca', 'al', 'be', 'ga'])) assert.ok(Math.abs(q[k] - r[k]) < 1e-9, `${k} ${JSON.stringify(p)}`);
  }
  assert.ok(gitter > 1000, `nur ${gitter} gültige Gitter`);
});

test('Restsymmetrie (operationsInBravaisGroup) gleich der früheren Prüfung WᵀMW = M für gestreckte und freie Gitter', async () => {
  const P = await import('../js/polyhedra.js');
  const R = await import('./geometrie-referenz.mjs');
  const { kernRestoperationen } = await import('../js/kern.js');
  let faelle = 0;
  for (const [id, sys] of Object.entries(SYSTEM_OF)) {
    const Ws = P.latticeOps(id);
    const lat0 = P.LATTICE_DEFAULTS[sys];
    const gitter = [P.latticeFromParams(lat0)];
    for (const d of P.STRETCH_DIRS[sys]) for (const s of [0.5, 0.99, 1.01, 1.5]) gitter.push(P.stretchLattice(P.latticeFromParams(lat0), d.uvw, s));
    for (const g of [{ ga: 95 }, { ba: 1.2 }, { al: 85, be: 100 }]) gitter.push(P.latticeFromParams({ ...lat0, ...g }));
    for (const A of gitter) {
      const alt = Ws.map((W, i) => i).filter((i) => R.preservesMetricAlt(Ws[i], A));
      assert.deepEqual(kernRestoperationen(Ws, A), alt, id);
      faelle++;
    }
  }
  assert.ok(faelle > 300);
});

test('Fast symmetrisches freies Gitter (von Hand geänderter Link) bricht nicht ab', async () => {
  const P = await import('../js/polyhedra.js');
  for (const [be, ga] of [[90.00004, 90], [90.00005, 90.00002], [90.00005, 89.99991]]) {
    const c = P.buildCrystal({ entryId: 'm-3m:a34', lat: { al: 90, be, ga, ba: 1, ca: 1 }, broken: true });
    assert.equal(c.faces.length, 6, `β ${be}, γ ${ga}`);
  }
});

test('Fast symmetrisches Gitter: die Restoperationen bilden eine Gruppe und erhalten die Metrik so gut wie die fehlenden nicht', async () => {
  const P = await import('../js/polyhedra.js');
  const { kernRestoperationen } = await import('../js/kern.js');
  const Ws = P.latticeOps('m-3m');
  /** @param {number[][]} a @param {number[][]} b */
  const mal = (a, b) => a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));
  const stelle = new Map(Ws.map((W, i) => [String(W), i]));
  let kleiner = 0;
  for (const e of [2e-7, 6e-7, 1e-6, 2e-6, 4e-6, 1e-5]) for (let k = 0; k < 20; k++) {
    // sechs feste, unregelmässige Störungen der Grösse e
    const s = [1, 2, 3, 4, 5, 6].map((j) => e * Math.sin(12.9898 * (k + 1) * j + 78.233 * j));
    /** @type {Mat3} */
    const A = [[1 + s[0], s[3], s[4]], [0, 1 + s[1], s[5]], [0, 0, 1 + s[2]]];
    const rest = kernRestoperationen(Ws, A);
    const drin = new Set(rest);
    for (const i of rest) for (const j of rest) assert.ok(drin.has(/** @type {number} */ (stelle.get(String(mal(Ws[i], Ws[j]))))), `${e}, ${k}: keine Gruppe`);
    // Verzerrung max |WᵀGW − G|, hier bei a ≈ b ≈ c ≈ 1 bis auf Glieder zweiter Ordnung das Mass von symcrys
    const G = [0, 1, 2].map((i) => [0, 1, 2].map((j) => A[0][i] * A[0][j] + A[1][i] * A[1][j] + A[2][i] * A[2][j]));
    const verzerrung = Ws.map((W) => Math.max(...mal(mal([0, 1, 2].map((i) => [0, 1, 2].map((j) => W[j][i])), G), W).flatMap((r, i) => r.map((x, j) => Math.abs(x - G[i][j])))));
    const innen = Math.max(...rest.map((i) => verzerrung[i])), aussen = Math.min(...verzerrung.filter((_, i) => !drin.has(i)));
    assert.ok(innen < aussen + 1e-9, `${e}, ${k}: ${innen} drin, ${aussen} draussen`);
    if (rest.length > 1 && rest.length < 48) kleiner++;
  }
  assert.ok(kleiner > 10, `nur ${kleiner} Fälle mit einer Gruppe dazwischen`);
});

test('Restoperationen: Toleranz 10⁻⁶ und danach die kleinste, die eine Gruppe ergibt', async () => {
  const P = await import('../js/polyhedra.js');
  const { kernRestoperationen } = await import('../js/kern.js');
  const Ws = P.latticeOps('m-3m');
  /** @param {Partial<import('../js/polyhedra.js').Gitterparameter>} g */
  const zahl = (g) => kernRestoperationen(Ws, P.latticeFromParams({ ba: 1, ca: 1, al: 90, be: 90, ga: 90, ...g })).length;
  // c/a weicht ab: Die Verzerrung der Operationen, die c mit a oder b tauschen, ist rund das Doppelte
  assert.equal(zahl({ ca: 1 + 0.45e-6 }), 48, 'unter der Toleranz');
  assert.equal(zahl({ ca: 1 + 0.55e-6 }), 16, 'über der Toleranz');
  // Bei 10⁻⁶ keine Gruppe; mit der vierfachen Toleranz wären es alle 48
  assert.equal(zahl({ ba: 1.0000014, al: 89.99996 }), 16, 'kleinste Gruppe');
});

test('Wyckoff-Lage und Lagesymmetrie eines Pols passen nahe an einem Element und bei gleichem Abstand zu zweien zusammen', async () => {
  const { siteOf, wyckoffPositions } = await import('../js/sitesym.js');
  const { generalPole, stateForHash } = await import('../js/scene.js');
  let speziell = 0, allgemein = 0;
  /** @param {string} id @param {ReturnType<typeof buildPointGroup>} info @param {Vec3} p @param {string} text */
  const pruefe = (id, info, p, text) => {
    const s = siteOf(id, info, p);
    const lage = wyckoffPositions(id).find((x) => x.wy === s.wy && x.fs === s.fs);
    assert.ok(lage && lage.mult === s.mult, `${text}: Zähligkeit`);
    // die Lagesymmetrie des Pols ist die der Lage, bis auf eine Operation der Gruppe: g·H·g⁻¹
    const stab = s.stab.map((i) => info.ops[i]), H = lage.stab.map((i) => info.ops[i]);
    assert.ok(info.ops.some((g) => H.every((h) => { const k = mul(mul(g, h), transpose(g)); return stab.some((x) => matEq(x, k, 1e-6)); })), `${text}: ${s.wy} ${s.fs} zu ${s.stab}`);
    if (s.special) speziell++; else allgemein++;
  };
  for (const g of POINT_GROUPS) {
    const info = buildPointGroup(g.id);
    for (const w of wyckoffPositions(g.id)) for (let k = 1; k <= 12; k++) {
      // Abstände bis zum Dreifachen der Toleranz 5·10⁻⁵
      pruefe(g.id, info, normalize(/** @type {Vec3} */ (w.rep.map((x, i) => x + 1.5e-4 * (k / 12) * Math.sin(k * (i + 1) * 2.7)))), `${g.id} ${w.wy}, ${k}`);
    }
    // nahe an der Hauptachse in der Mitte zwischen zwei Ebenen, über den Link
    for (const rho of ['0.003', '0.004', '0.005', '0.006']) for (let az = 0; az < 360; az += 15) {
      pruefe(g.id, info, generalPole(stateForHash(`#m=pg&g=${encodeURIComponent(g.id)}&rho=${rho}&az=${az}`)), `${g.id}, ρ ${rho}, az ${az}`);
    }
  }
  assert.ok(speziell > 1000 && allgemein > 1000, `${speziell} spezielle, ${allgemein} allgemeine`);
});

test('vier Indizes und teilerfremde Indizes aus symcrys gleich der früheren Rechnung', async () => {
  const P = await import('../js/polyhedra.js');
  const R = await import('./geometrie-referenz.mjs');
  for (let u = -4; u <= 4; u++) for (let v = -4; v <= 4; v++) for (let w = -4; w <= 4; w++) {
    const x = /** @type {import('../lib/common/js/typen.js').Richtung} */ ([u, v, w]);
    assert.deepEqual(P.reduceInt(x), R.reduceIntAlt(x));
    if (u || v || w) assert.deepEqual(P.dirToFour(x), R.dirToFourAlt(x));
  }
});

test('hexagonale Achsen (CoordinateChange) und Zonenwinkel gleich der früheren Rechnung', async () => {
  const P = await import('../js/polyhedra.js');
  const R = await import('./geometrie-referenz.mjs');
  /** @param {number[]} u @param {number[]} v */
  const skalar = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  for (const s of [[1, 1, 1], [-1, 1, 1], [1, -1, 1], [1, 1, -1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1], [-1, -1, -1]]) {
    const hs = /** @type {NonNullable<ReturnType<typeof P.hexSettingOf>>} */ (P.hexSettingOf(/** @type {import('../lib/common/js/typen.js').Richtung} */ (s)));
    for (let h = -3; h <= 3; h++) for (let k = -3; k <= 3; k++) for (let l = -3; l <= 3; l++) {
      if (!h && !k && !l) continue;
      const hkl = /** @type {import('../lib/common/js/typen.js').Normale} */ ([h, k, l]);
      assert.deepEqual(hs.toHex(hkl), R.reduceIntAlt([skalar(hkl, hs.a1), skalar(hkl, hs.a2), skalar(hkl, hs.c)]), `${s} ${hkl}`);
    }
  }
  // Zonenwinkel: früher aus den kartesischen Flächennormalen
  const C = P.buildCrystal({ entryId: 'm-3m:b35', lat: P.LATTICE_DEFAULTS.kubisch, broken: true, stretch: { uvw: /** @type {import("../lib/common/js/typen.js").Richtung} */ ([1, 1, 1]), s: 0.7 } });
  for (let i = 0; i < C.faces.length; i++) for (let j = i + 1; j < C.faces.length; j++) {
    const z = P.zoneOf(C, i, j);
    if (!z) continue;
    const alt = Math.acos(Math.max(-1, Math.min(1, skalar(C.faces[i].normal, C.faces[j].normal)))) * 180 / Math.PI;
    assert.ok(Math.abs(/** @type {number} */ (z.angle) - alt) < 1e-9, `${i}, ${j}`);
  }
});
