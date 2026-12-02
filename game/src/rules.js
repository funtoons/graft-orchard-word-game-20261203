// Core graft rules: exactly one operation per graft.
// Allowed: add 1 letter at front, add 1 letter at end,
// prune 1 letter from front/end, or swap exactly 1 letter.
import { isOrchardWord } from "./dictionary.js";

export function describeOperation(from, to) {
  if (to.length === from.length + 1) {
    if (to.slice(1) === from) return { kind: "add-front", letter: to[0], label: `+${to[0]} at the front` };
    if (to.slice(0, -1) === from) return { kind: "add-end", letter: to[to.length - 1], label: `+${to[to.length - 1]} at the end` };
    return null;
  }
  if (to.length === from.length - 1) {
    if (from.slice(1) === to) return { kind: "prune-front", letter: from[0], label: `prune ${from[0]} from the front` };
    if (from.slice(0, -1) === to) return { kind: "prune-end", letter: from[from.length - 1], label: `prune ${from[from.length - 1]} from the end` };
    return null;
  }
  if (to.length === from.length) {
    const diffs = [];
    for (let i = 0; i < from.length; i++) if (from[i] !== to[i]) diffs.push(i);
    if (diffs.length === 1) {
      const i = diffs[0];
      return { kind: "swap", letter: to[i], fromLetter: from[i], position: i + 1,
        label: `${from[i]}→${to[i]} at position ${i + 1}` };
    }
    return { kind: "multi", diffs: diffs.length };
  }
  return null;
}

// Validate a candidate graft. Returns { ok, op } or { ok:false, reason, detail }.
export function validateGraft(current, candidate, history, thorn) {
  const from = String(current || "").toUpperCase();
  const to = String(candidate || "").toUpperCase().trim();
  if (!to) return { ok: false, reason: "empty", detail: "Type a word first, then graft." };
  if (!/^[A-Z]+$/.test(to)) return { ok: false, reason: "letters", detail: "Letters only — no spaces or symbols." };
  if (to === from) return { ok: false, reason: "same", detail: `${to} is already the current word. Change one letter.` };
  if (history.includes(to)) return { ok: false, reason: "repeat", detail: `${to} already grew on this vine. Words cannot repeat.` };
  const op = describeOperation(from, to);
  if (!op || op.kind === "multi") {
    const changed = op && op.kind === "multi" ? op.diffs : Math.abs(to.length - from.length) + 1;
    return { ok: false, reason: "two-changes",
      detail: `That changes ${changed} letters. One graft = exactly one letter.` };
  }
  if (thorn && (op.kind === "add-front" || op.kind === "add-end" || op.kind === "swap") && op.letter === thorn) {
    return { ok: false, reason: "thorn",
      detail: `Thorn letter ${thorn} cannot be grafted in on this level.` };
  }
  if (!isOrchardWord(to)) {
    return { ok: false, reason: "dictionary",
      detail: `${to} is not in the orchard dictionary (${op.label} is legal, the word is not).` };
  }
  return { ok: true, op, word: to };
}

// Preview helper: what operation would this candidate be, before submitting?
export function previewOperation(current, candidate) {
  const from = String(current || "").toUpperCase();
  const to = String(candidate || "").toUpperCase().trim();
  if (!to || to === from) return null;
  const op = describeOperation(from, to);
  if (!op) return { label: "more than one letter changed", legalShape: false };
  if (op.kind === "multi") return { label: `${op.diffs} letters changed — too many`, legalShape: false };
  return { label: op.label, legalShape: true, op };
}
