// Mutable game state for one play session (campaign level or endless round).
export function createPlayState(level, mode) {
  return {
    mode, // "campaign" | "endless"
    level,
    vine: [level.seed],
    candidate: "",
    graftsUsed: 0,
    hintsUsed: 0,
    undosUsed: 0,
    score: 0,
    status: "playing", // playing | won | lost
    feedback: { kind: "info", text: `Grow ${level.seed} into ${level.target}. One graft = one letter.` },
    lastOp: null,
    shakeNonce: 0
  };
}

export function currentWord(state) {
  return state.vine[state.vine.length - 1];
}

export function graftsLeft(state) {
  return state.level.budget - state.graftsUsed;
}
