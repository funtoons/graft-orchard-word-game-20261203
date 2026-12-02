// The curved vine: every grafted word hangs as a fruit along the stem.
import { escapeHtml } from "./utils.js";

// Fruit anchor points along a gentle S-curve (percent coordinates).
const ANCHORS = [
  { x: 8, y: 78 }, { x: 24, y: 52 }, { x: 40, y: 74 }, { x: 56, y: 44 },
  { x: 70, y: 66 }, { x: 83, y: 38 }, { x: 92, y: 58 }
];

export function vineHtml(state) {
  const words = state.vine;
  const fruits = words.map((word, i) => {
    const anchor = ANCHORS[Math.min(i, ANCHORS.length - 1)];
    const isCurrent = i === words.length - 1;
    const isSeed = i === 0;
    const cls = isCurrent ? "fruit fruit-current" : "fruit";
    const tag = isSeed ? "SEED" : isCurrent ? "NOW" : `GRAFT ${i}`;
    return `<button type="button" class="${cls}" style="left:${anchor.x}%;top:${anchor.y}%"
      data-action="undo-to" data-index="${i}" title="Prune back to ${escapeHtml(word)}">
      <span class="fruit-tag">${tag}</span><span class="fruit-word">${escapeHtml(word)}</span>
    </button>`;
  }).join("");
  const targetAnchor = ANCHORS[Math.min(words.length, ANCHORS.length - 1)];
  const targetFruit = state.status === "won" ? "" :
    `<div class="fruit fruit-target" style="left:${targetAnchor.x}%;top:${targetAnchor.y}%">
       <span class="fruit-tag">TARGET</span><span class="fruit-word">${escapeHtml(state.level.target)}</span>
     </div>`;
  return `<div class="vine-stage" aria-label="Vine route: ${escapeHtml(words.join(" to "))}">
    <svg class="vine-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4,86 C20,40 34,92 50,52 C64,18 80,84 96,44" fill="none"
        stroke="#2e7d4f" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M4,86 C20,40 34,92 50,52 C64,18 80,84 96,44" fill="none"
        stroke="#57b877" stroke-width="0.7" stroke-linecap="round" stroke-dasharray="2.5 2"/>
    </svg>
    <span class="vine-leaf leaf-a" aria-hidden="true"></span>
    <span class="vine-leaf leaf-b" aria-hidden="true"></span>
    <span class="vine-leaf leaf-c" aria-hidden="true"></span>
    ${fruits}${targetFruit}
  </div>`;
}

export function routeStrip(state) {
  const reached = state.vine[state.vine.length - 1] === state.level.target;
  return `<div class="route-strip" aria-label="Route so far">` +
    state.vine.map((w, i) => `<span class="route-word${reached && i === state.vine.length - 1 ? " route-goal" : ""}">${escapeHtml(w)}</span>`).join('<span class="route-arrow">→</span>') +
    (reached ? "" : `<span class="route-arrow">→</span><span class="route-word route-goal">${escapeHtml(state.level.target)}</span>`) +
    `</div>`;
}
