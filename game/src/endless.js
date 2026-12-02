// Endless Vine: deterministic rounds drawn from the curated level routes,
// with a tighter budget and a rotating thorn letter.
import { LEVELS } from "../data/levels-data.js";

const THORN_ROTATION = ["Z", "Q", "X", "J", "V", "K", "Y", "U"];

// Small deterministic PRNG (mulberry32) so the same seed gives the same vine.
export function seededRandom(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function endlessRound(seed, roundIndex) {
  const rand = seededRandom(seed * 100003 + roundIndex * 9176 + 17);
  const level = LEVELS[Math.floor(rand() * LEVELS.length)];
  let thorn = THORN_ROTATION[Math.floor(rand() * THORN_ROTATION.length)];
  // Never pick a thorn that the guaranteed route itself needs to graft in.
  const routeLetters = new Set(level.route.join("").split(""));
  if (routeLetters.has(thorn) && level.route.some((w, i) => i > 0 && w.includes(thorn) && !level.route[i - 1].includes(thorn))) {
    thorn = THORN_ROTATION.find((t) => !routeLetters.has(t)) || "Z";
  }
  return {
    id: `endless-${seed}-${roundIndex}`,
    name: `Endless Vine · Round ${roundIndex + 1}`,
    groveName: "Endless Vine",
    seed: level.seed,
    target: level.target,
    par: level.par,
    budget: level.par + 1,
    thorn,
    route: level.route,
    tip: "Tighter budget, rotating thorn. Keep the streak alive."
  };
}
