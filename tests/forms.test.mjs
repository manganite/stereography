// Formenkatalog und Polyeder: Flächenzahlen nach ITA, geschlossene Körper, reduzierte Formliste.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, formEig, formName } from '../js/forms.js';
import { FORM_TYPES, EIG_SCHREIBWEISE } from '../js/formen.js';
import { POINT_GROUPS, buildPointGroup } from '../js/pointgroups.js';
import { buildCrystal, hklOrbit, LATTICE_DEFAULTS, SYSTEM_OF, habitOf, auxFormName } from '../js/polyhedra.js';
import { KERN_FORMTYPEN } from '../js/kern.js';
import { FORMEN_2006, FORMTYPEN_2006 } from './formen-2006.mjs';
import { formtypReferenz } from './formtyp-referenz.mjs';
import { createState, formListed } from '../js/scene.js';

/** @import { Vec3, Richtung, Normale } from '../lib/common/js/typen.js' */
/** @import { Palette } from '../js/scene.js' */
/** @import { Kristall } from '../js/polyhedra.js' */
/** @import { Punktgruppe } from '../js/pointgroups.js' */
/** @import { Formeintrag } from '../js/forms.js' */

/** @param {string} id */
const groupOf = (id) => /** @type {Punktgruppe} */ (POINT_GROUPS.find((g) => g.id === id));

/** Euler-Charakteristik V − E + F eines konvexen Polyeders aus seinen Flächen. */
/** @param {{ verts: Vec3[] }[]} faces */
function euler(faces) {
  /** @param {Vec3} v */
  const key = (v) => v.map((x) => x.toFixed(5)).join(',');
  const V = new Set(faces.flatMap((f) => f.verts.map(key))).size;
  const E = faces.reduce((s, f) => s + f.verts.length, 0) / 2;
  return V - E + faces.length;
}

test('134 Formen (115 in Aufstellung A, 19 in Aufstellung B), je 47 Formtypen benannt', () => {
  assert.equal(CATALOG.length, 134);
  assert.equal(CATALOG.filter((e) => e.aufst === 'B').length, 19);
  assert.equal(Object.keys(FORM_TYPES).length, 47);
  assert.equal(new Set(CATALOG.map((e) => e.id)).size, 134, 'eindeutige Kennungen');
});

test('Aufstellung B: dieselben Wyckoff-Lagen, Formtypen und Flächenzahlen wie Aufstellung A', () => {
  /** @type {Record<string, string>} */
  const PAARE = { 312: '321', '31m': '3m1', '-31m': '-3m1', '-4m2': '-42m', '-62m': '-6m2' };
  /** @param {string} pg */
  const sig = (pg) => CATALOG.filter((e) => e.pg === pg).map((e) => `${e.wy}:${e.type}:${e.mult}`).join(' ');
  for (const [b, a] of Object.entries(PAARE)) {
    assert.ok(CATALOG.some((e) => e.pg === b), b);
    assert.ok(CATALOG.filter((e) => e.pg === b).every((e) => e.aufst === 'B'), b);
    assert.ok(CATALOG.filter((e) => e.pg === a).every((e) => !e.aufst), a);
    assert.equal(sig(b), sig(a), `${b} wie ${a}`);
  }
});

test('Formenkatalog aus symcrys (ITA 2016) = die frühere Übertragung der App (ITA 2006, Tab. 10.1.2.2 und 10.1.2.3)', () => {
  assert.deepEqual(
    CATALOG.map((e) => [e.pg, e.wy, e.fs, e.type, e.sym, e.mult]),
    FORMEN_2006.flatMap(([pg, rows]) => rows.map((r) => [pg, ...r])),
  );
  assert.deepEqual(
    Object.entries(KERN_FORMTYPEN).map(([t, f]) => [Number(t), f.eig, f.faces]),
    Object.entries(FORMTYPEN_2006).map(([t, [eig, n]]) => [Number(t), eig, n]),
  );
});

test('Name einer Form: beim Katalog wie dort, sonst der Typ der früheren Rechnung der App, wo sie einen fand', () => {
  for (const e of CATALOG) assert.deepEqual(auxFormName(e.pg, e.hkl), { type: e.type, name: formName(e) }, e.id);
  const N = [-2, -1, 0, 1, 2];
  /** @type {Set<string>} */
  const ohne = new Set();
  let formen = 0;
  for (const pg of Object.keys(SYSTEM_OF)) {
    const gesehen = new Set();
    for (const h of N) for (const k of N) for (const l of N) {
      if ((!h && !k && !l) || gesehen.has(String([h, k, l]))) continue;
      const hkls = hklOrbit(pg, /** @type {Normale} */ ([h, k, l]));
      hkls.forEach((x) => gesehen.add(String(x)));
      formen++;
      const { type } = auxFormName(pg, hkls[0]);
      assert.equal(FORMTYPEN_2006[type][1], hkls.length, `${pg} {${[h, k, l]}}: Flächenzahl`);
      const bisher = formtypReferenz(pg, hkls);
      if (bisher === null) ohne.add(pg);
      else assert.equal(type, bisher, `${pg} {${[h, k, l]}}`);
    }
  }
  assert.ok(formen > 1000);
  // Klassen, in denen die frühere Rechnung bei Flächen in allgemeiner Lage keinen Typ fand
  assert.deepEqual([...ohne].sort(), ['-3', '-4', '-43m', '-6', '23', '3', '4', '4/m', '432', '6', '6/m', 'm-3', 'm-3m'].sort());
});

test('Grenzformen in allgemeiner Lage, die die frühere Rechnung nicht benannte (ITA Tab. 3.2.3.2)', () => {
  /** @type {[string, Vec3, string][]} */
  const FAELLE = [
    ['3', [2, 1, 0], 'Trigonales Prisma'], ['-3', [2, 1, 0], 'Hexagonales Prisma'],
    ['4', [2, 1, 0], 'Tetragonales Prisma'], ['-4', [2, 1, 0], 'Tetragonales Prisma'], ['4/m', [2, 1, 0], 'Tetragonales Prisma'],
    ['6', [2, 1, 0], 'Hexagonales Prisma'], ['-6', [2, 1, 0], 'Trigonales Prisma'], ['6/m', [2, 1, 0], 'Hexagonales Prisma'],
    ['23', [2, 1, 0], 'Pentagondodekaeder (Pyritoeder)'], ['m-3', [2, 1, 0], 'Pentagondodekaeder (Pyritoeder)'],
    ['432', [2, 1, 0], 'Tetrakishexaeder (Tetrahexaeder)'], ['-43m', [2, 1, 0], 'Tetrakishexaeder (Tetrahexaeder)'],
  ];
  for (const [pg, hkl, name] of FAELLE) assert.equal(auxFormName(pg, /** @type {Normale} */ (hkl)).name, name, `${pg} {${hkl}}`);
});

test('Sphenoid und Doma: Doma, wo eine Spiegelung die Flächen tauscht (m, mm2), Sphenoid in 2', () => {
  /** @type {[string, Vec3, string][]} */
  const FAELLE = [['2b', [1, 1, 1], 'Sphenoid'], ['2c', [1, 1, 1], 'Sphenoid'], ['mb', [1, 1, 1], 'Doma'], ['mc', [1, 1, 1], 'Doma'],
    ['mm2', [1, 0, 1], 'Doma'], ['mm2', [0, 1, 1], 'Doma'], ['mm2', [4, 0, 1], 'Doma'], ['mm2', [0, 1, -1], 'Doma']];
  for (const [pg, hkl, name] of FAELLE) assert.deepEqual(auxFormName(pg, /** @type {Normale} */ (hkl)), { type: 3, name }, `${pg} {${hkl}}`);
});

test('Flächenzahl jeder Form = Zahl der Flächen in der Bahn ihres Vertreters', () => {
  for (const e of CATALOG) {
    assert.equal(hklOrbit(e.pg, e.hkl).length, e.mult, e.id);
  }
});

test('jede Form ergibt einen geschlossenen Körper (Euler = 2), keine Hauptfläche geht verloren', () => {
  for (const e of CATALOG) {
    const sys = SYSTEM_OF[e.pg];
    const C = buildCrystal({ entryId: e.id, lat: LATTICE_DEFAULTS[sys], broken: false, auxDist: 1, presetId: null });
    assert.equal(C.lostMain, 0, `${e.id}: Flächen verloren`);
    assert.equal(euler(C.faces), 2, `${e.id}: Euler`);
    assert.ok(habitOf(C.faces), `${e.id}: Habitus`);
  }
});

test('reduzierte Formliste ohne Flächensymmetrie: 82 Formen (69 in Aufstellung A)', () => {
  // unabhängig von js/formen.js: dieselbe Punktgruppe in beiden Aufstellungen
  /** @type {Record<string, string>} */
  const gleich = { '-62m': '-6m2', '-4m2': '-42m' };
  /** @param {string} s */
  const norm = (s) => gleich[s] || s;
  // Eigensymmetrie im hexagonalen System, Form im trigonalen: trigonales und hexagonales Prisma (#118)
  const hexagonal = new Set(['6', '-6', '6/m', '622', '6mm', '-6m2', '6/mmm']);
  const listed = CATALOG.filter((e) => {
    const g = groupOf(e.pg);
    return e.mult === buildPointGroup(g.id).order || norm(formEig(e)) === norm(g.hm) || (g.system === 'trigonal' && hexagonal.has(norm(formEig(e))));
  });
  assert.equal(listed.length, 82);
  assert.equal(listed.filter((e) => !e.aufst).length, 69);
  // dieselbe Liste wie in der App
  const st = createState();
  assert.deepEqual(CATALOG.filter((e) => formListed(st, e)).map((e) => e.id), listed.map((e) => e.id));
});

test('Flächenform der kubischen Formen passt zum Namen (Drei- bzw. Vierecke)', () => {
  // Tristetraeder und Trisoktaeder: Dreiecke; Deltoiddodekaeder und Deltoidikositetraeder: Vierecke (Deltoide).
  // Borchardt-Ott & Sowa, Tab. 9.7; in 4̄3m und m3̄m ist die Zuordnung zu {hhl} h<l bzw. h>l vertauscht.
  /** @type {Record<number, number>} */
  const ECKEN = { 33: 3, 34: 4, 35: 3, 38: 4, 39: 3, 40: 4, 42: 3, 43: 4, 45: 3, 46: 3, 47: 3 };
  let checked = 0;
  for (const e of CATALOG.filter((x) => ECKEN[x.type])) {
    const C = buildCrystal({ entryId: e.id, lat: LATTICE_DEFAULTS.kubisch, broken: false, auxDist: 1, presetId: null });
    const main = C.faces.filter((f) => f.role === 'main');
    assert.equal(main.length, e.mult, e.id);
    for (const f of main) assert.equal(f.verts.length, ECKEN[e.type], `${e.id} ${FORM_TYPES[e.type].name}`);
    checked++;
  }
  assert.ok(checked >= 15);
});

test('Kennungen: <Punktgruppe>:<Wyckoff-Buchstabe><Formtyp>, eindeutig, ohne Ausnahmen', () => {
  assert.equal(new Set(CATALOG.map((e) => e.id)).size, CATALOG.length);
  for (const e of CATALOG) assert.equal(e.id, `${e.pg}:${e.wy}${e.type}`);
  // 4̄3m: {112} ist das Tristetraeder, {221} das Deltoiddodekaeder (Borchardt-Ott & Sowa, Tab. 9.7, wie oben)
  /** @param {string} hkl */
  const name = (hkl) => FORM_TYPES[/** @type {Formeintrag} */ (CATALOG.find((e) => e.pg === '-43m' && e.hkl.join('') === hkl)).type].name.split(' ')[0];
  assert.equal(name('112'), 'Tristetraeder');
  assert.equal(name('221'), 'Deltoiddodekaeder');
});

test('Zonen des Kristalls: mindestens drei Flächen, nach Symmetrie gruppiert', async () => {
  const { zonesOf } = await import('../js/polyhedra.js');
  const { EXAMPLES } = await import('../js/examples.js');
  /** @param {Kristall} C */
  const summary = (C) => zonesOf(C).map((c) => `${c.rep.join('')}:${c.zones.length}x${c.faces}`);
  const ex = /** @type {typeof EXAMPLES[number]} */ (EXAMPLES.find((e) => e.id === 'galenit'));
  const galenit = buildCrystal({ groupId: ex.pg, forms: ex.forms, lat: LATTICE_DEFAULTS.kubisch, broken: false, auxDist: 1, presetId: '001' });
  // Borchardt-Ott & Sowa S. 36: (100) liegt in den Zonen [010], [001], [011], [01-1]
  assert.deepEqual(summary(galenit), ['100:3x8', '110:6x8', '111:4x6', '211:12x4']);
  const cube = buildCrystal({ entryId: 'm-3m:a34', lat: LATTICE_DEFAULTS.kubisch, broken: false, auxDist: 1, presetId: null });
  assert.deepEqual(summary(cube), ['100:3x4']);
  const tetra = buildCrystal({ entryId: '-43m:a33', lat: LATTICE_DEFAULTS.kubisch, broken: false, auxDist: 1, presetId: null });
  assert.deepEqual(summary(tetra), [], 'am Tetraeder liegen an jeder Kante nur zwei Flächen');
  // jede Zone enthält nur Flächen mit hu + kv + lw = 0
  for (const c of zonesOf(galenit)) for (const z of c.zones) for (const k of z.inZone) {
    const h = galenit.faces[k].hkl;
    assert.equal(h[0] * z.uvw[0] + h[1] * z.uvw[1] + h[2] * z.uvw[2], 0);
  }
  // Schlüssel der Zonen hängen nicht von der Lage ab (Auswahl bleibt beim Wechsel der Blickrichtung gültig)
  const { zoneByUvw, zoneKey } = await import('../js/polyhedra.js');
  const cube110 = buildCrystal({ entryId: 'm-3m:a34', lat: LATTICE_DEFAULTS.kubisch, broken: false, auxDist: 1, presetId: '110' });
  assert.equal(zoneByUvw(cube, /** @type {Richtung} */ ([0, 0, 1])).key, '0,0,1');
  assert.equal(zoneByUvw(cube110, /** @type {Richtung} */ ([0, 0, 1])).key, '0,0,1');
  assert.equal(zoneKey(/** @type {Richtung} */ ([0, 0, -2])), '0,0,1');
  assert.deepEqual(zonesOf(cube110)[0].zones.map((z) => z.key).sort(), zonesOf(cube)[0].zones.map((z) => z.key).sort());
});

test('Habitus: isometrisch nur bei L₃/L₁ ≥ 2/3; hexagonales Prisma je nach Abstand des Pinakoids', async () => {
  const { createState, applyHashTo, polyCrystal } = await import('../js/scene.js');
  const K = '#000';
  const col = /** @type {Palette} */ (/** @type {unknown} */ (new Proxy(/** @type {Record<string | symbol, unknown>} */ ({ form: Array(8).fill(K), dir: [K, K, K] }), { get: (o, k) => (k in o ? o[k] : K) })));
  /** @param {string} hash */
  const habit = (hash) => {
    const st = createState();
    applyHashTo(st, hash, createState());
    // die Beispiele im Test haben einen Habitus
    return /** @type {NonNullable<ReturnType<typeof habitOf>>} */ (habitOf(polyCrystal(st, col).faces.filter((f) => !f.hidden)));
  };
  // Abb. 5.1–5.3 des Skripts
  assert.equal(habit('#m=form&sys=hexagonal&f=6/mmm:c25&abstand=0.3').type, 'planar');
  assert.equal(habit('#m=form&sys=hexagonal&f=6/mmm:c25&abstand=0.8').type, 'isometrisch');
  assert.equal(habit('#m=form&sys=hexagonal&f=6/mmm:c25&abstand=2.5').type, 'prismatisch');
  assert.equal(habit('#m=form&sys=kubisch&bsp=galenit').type, 'isometrisch');
  // L₂/L₁ und L₃/L₂ je ≥ 2/3, aber L₃/L₁ < 2/3: nicht mehr isometrisch
  const h = habit('#m=form&sys=orthorhombisch&f=mmm:a2');
  assert.ok(h.e >= 2 / 3 && h.p >= 2 / 3 && h.L[2] / h.L[0] < 2 / 3);
  assert.notEqual(h.type, 'isometrisch');
});

test('Schreibweise der Eigensymmetrie: Ziel kommt unter den Eigensymmetrien der 47 Formen (symcrys) vor, Quelle nicht', () => {
  const eig = new Set(Object.values(KERN_FORMTYPEN).map((f) => f.eig));
  const hm = new Set(POINT_GROUPS.map((g) => g.hm));
  for (const [von, zu] of Object.entries(EIG_SCHREIBWEISE)) {
    assert.ok(eig.has(zu), zu); assert.ok(!eig.has(von), von);
    assert.ok(hm.has(von) && hm.has(zu), `${von}, ${zu}: Symbole einer Punktgruppe`);
    assert.ok(!(zu in EIG_SCHREIBWEISE), zu);
  }
});
