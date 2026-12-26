// Frühere Bestimmung des Formtyps einer Flächenmenge (bis symcrys 0.19.0 als auxFormName in js/polyhedra.js): Flächenzahl,
// Punktgruppe des Stabilisators in der Holoedrie, offen oder geschlossen. Sie dient als unabhängige Referenz für den Typ,
// der jetzt aus symcrys kommt (#182). Bei Flächen in allgemeiner Lage ist der Stabilisator in der Holoedrie kleiner als die
// Eigensymmetrie der Form; dann gibt sie null.

import { SYSTEM_OF, LATTICE_DEFAULTS, hklOrbit, identifyGroup, latticeFromParams, latticeOps } from '../js/polyhedra.js';
import { cross, dot, inverse, mul, mulVec, norm, normalize, transpose, vecEq, scale } from '../js/linalg.js';
import { FORMTYPEN_2006 } from './formen-2006.mjs';

/** @import { Normale } from '../lib/common/js/typen.js' */

/** Prismen und Pinakoid (Nummern nach ITA Tab. 3.2.1.3): Flächen parallel zu einer gemeinsamen Richtung. */
const PRISMEN = new Set([2, 6, 10, 15, 18, 22, 25, 30]);
/** Gittersymmetrie je System, trigonal mit hexagonalen Achsen. @type {Record<string, string>} */
const HOLOEDRIE = { orthorhombisch: 'mmm', tetragonal: '4/mmm', trigonal: '6/mmm', hexagonal: '6/mmm', kubisch: 'm-3m' };
/** Schreibweise der Eigensymmetrie in ITA Tab. 3.2.1.3. @type {Record<string, string>} */
const SCHREIBWEISE = { '-6m2': '-62m', '-4m2': '-42m' };

/**
 * @param {string} groupId @param {Normale[]} hkls alle Flächen der Form
 * @returns {number | null} Nummer des Formtyps
 */
export function formtypReferenz(groupId, hkls) {
  const sys = SYSTEM_OF[groupId], n = hkls.length;
  const A = latticeFromParams({ ...LATTICE_DEFAULTS[sys], ba: 1, ca: 1, ...(sys === 'monoklin' || sys === 'triklin' ? { al: 90, be: 90, ga: 90 } : {}) });
  const B = transpose(inverse(A));
  const normals = hkls.map((h) => normalize(mulVec(B, h)));
  if (n === 1) return 1;
  if (n === 2) return vecEq(normals[0], scale(normals[1], -1)) ? 2 : 3;
  // offen (Prisma): alle Normalen senkrecht zu einer gemeinsamen Richtung
  let open = false;
  for (let i = 0; i < n && !open; i++) for (let j = i + 1; j < n && !open; j++) {
    const d = cross(normals[i], normals[j]);
    if (norm(d) < 1e-6) continue;
    const u = normalize(d);
    if (normals.every((v) => Math.abs(dot(v, u)) < 1e-6)) open = true;
  }
  if (sys === 'triklin' || sys === 'monoklin') return n === 4 && open ? 6 : null;
  // Stabilisator der Flächen in der Holoedrie
  const holo = HOLOEDRIE[sys], keys = new Set(hkls.map(String));
  const stab = latticeOps(holo).filter((W, k) => hkls.every((h) => hklOrbit(holo, h, new Set([k])).every((x) => keys.has(String(x)))));
  const eigId = identifyGroup(stab.map((W) => mul(mul(A, W), inverse(A)))).hm;
  const eig = SCHREIBWEISE[eigId] || eigId;
  const cands = Object.entries(FORMTYPEN_2006).filter(([t, [e, f]]) => e === eig && f === n && PRISMEN.has(Number(t)) === open);
  return cands.length === 1 ? Number(cands[0][0]) : null;
}
