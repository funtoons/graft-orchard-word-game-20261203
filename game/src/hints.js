// Hint engine: next step on the guaranteed route when the player is on it,
// otherwise any valid graft that moves toward the target.
import { validateGraft } from "./rules.js";
import { DICTIONARY } from "./dictionary.js";

export function nextHint(state) {
  const current = state.vine[state.vine.length - 1];
  const route = state.level.route || [];
  const idx = route.indexOf(current);
  if (idx >= 0 && idx < route.length - 1) {
    const word = route[idx + 1];
    const check = validateGraft(current, word, state.vine, state.level.thorn);
    if (check.ok) return { word, op: check.op, source: "route" };
  }
  // Off-route: scan the dictionary for a legal graft closer to the target.
  const target = state.level.target;
  let best = null;
  for (const word of DICTIONARY) {
    if (Math.abs(word.length - current.length) > 1) continue;
    const check = validateGraft(current, word, state.vine, state.level.thorn);
    if (!check.ok) continue;
    const distance = editDistance(word, target);
    if (!best || distance < best.distance) best = { word, op: check.op, distance, source: "search" };
    if (distance === 0) break;
  }
  return best;
}

export function editDistance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return rows[a.length][b.length];
}
