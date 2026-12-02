// Human-readable feedback lines for every graft outcome.
export function successFeedback(op, word, points, isTarget) {
  if (isTarget) return { kind: "win", text: `${op.label} → ${word} blooms! +${points} pts. Target reached.` };
  return { kind: "success", text: `${op.label} → ${word} grafted. +${points} pts.` };
}

export function failureFeedback(result) {
  return { kind: "error", text: result.detail };
}

export function hintFeedback(hint, cost) {
  return { kind: "hint", text: `Hint (−${cost} sap): try ${hint.word} — ${hint.op.label}.` };
}

export function undoFeedback(word, cost) {
  return { kind: "info", text: `Pruned back to ${word} (−${cost} sap).` };
}

export function loseFeedback(target) {
  return { kind: "error", text: `Out of grafts — the vine never reached ${target}. Retry or take a hint.` };
}
