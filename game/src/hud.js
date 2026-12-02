// Top header: title, score/sap/stars pills, and global buttons.
import { totalStars, completedCount } from "./storage.js";

export function headerHtml(app) {
  const save = app.save;
  return `<header class="topbar">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">❀</span>
      <div>
        <h1>Graft Orchard</h1>
        <p>Grow one word into another</p>
      </div>
    </div>
    <div class="hud-pills" aria-label="Progress">
      <span class="pill pill-score">Score <strong>${save.totalScore}</strong></span>
      <span class="pill pill-sap">Sap <strong>${save.sap}</strong></span>
      <span class="pill pill-stars">★ <strong>${totalStars(save)}/36</strong></span>
      <span class="pill pill-progress">Campaign <strong>${completedCount(save)}/12</strong></span>
    </div>
    <nav class="top-actions" aria-label="Game menu">
      <button type="button" data-action="show-campaign">Campaign Map</button>
      <button type="button" data-action="show-howto">How to Play</button>
      <button type="button" data-action="toggle-sound" aria-pressed="${save.soundOn}">${save.soundOn ? "Sound: On" : "Sound: Off"}</button>
    </nav>
  </header>`;
}

export function budgetPipsHtml(state) {
  const left = state.level.budget - state.graftsUsed;
  let pips = "";
  for (let i = 0; i < state.level.budget; i++) {
    pips += `<span class="pip${i < left ? " pip-full" : " pip-spent"}"></span>`;
  }
  return `<div class="budget" aria-label="${left} grafts left of ${state.level.budget}">
    <span class="budget-label">Grafts left ${left}/${state.level.budget}</span>
    <span class="pips">${pips}</span>
    <span class="par-label">Par ${state.level.par}</span>
  </div>`;
}
