// Big letter tiles for the current word and the target flower.
import { escapeHtml } from "./utils.js";

export function wordTiles(word, className = "") {
  return `<div class="tiles ${className}" aria-label="Word ${escapeHtml(word)}">` +
    word.split("").map((letter) => `<span class="tile">${letter}</span>`).join("") +
    `</div>`;
}

export function targetFlower(target) {
  return `<div class="target-flower">
    <div class="flower-bloom" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><i></i></div>
    <div class="target-label">TARGET</div>
    ${wordTiles(target, "tiles-target")}
  </div>`;
}

export function candidateTiles(candidate, current) {
  const shown = candidate || current;
  const ghost = candidate ? "" : " tiles-ghost";
  return `<div class="tiles tiles-candidate${ghost}" aria-label="Candidate word">` +
    shown.split("").map((letter) => `<span class="tile tile-candidate">${letter}</span>`).join("") +
    `</div>`;
}
