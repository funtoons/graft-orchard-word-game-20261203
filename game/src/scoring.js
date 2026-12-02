// Points, stars, and sap economy.
export function graftPoints(op, word) {
  const base = { "add-front": 30, "add-end": 25, "prune-front": 20, "prune-end": 20, "swap": 35 }[op.kind] || 20;
  return base + word.length * 2;
}

export function levelScore({ graftsUsed, par, budget, hintsUsed, undosUsed }) {
  const efficiency = Math.max(0, (budget - graftsUsed) * 40);
  const parBonus = graftsUsed <= par ? 150 : graftsUsed === par + 1 ? 60 : 0;
  return Math.max(50, 300 + efficiency + parBonus - hintsUsed * 40 - undosUsed * 15);
}

// 3 stars: at or under par with no hint. 2 stars: par+1 or one hint. Else 1.
export function starsFor({ graftsUsed, par, hintsUsed }) {
  if (graftsUsed <= par && hintsUsed === 0) return 3;
  if (graftsUsed <= par + 1 && hintsUsed <= 1) return 2;
  return 1;
}

export const HINT_SAP_COST = 2;
export const UNDO_SAP_COST = 1;
export const WIN_SAP_REWARD = 3;
