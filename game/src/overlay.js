// Win / lose overlays shown over the vine stage.
import { bloomSvg } from "./animations.js";
import { starRow, escapeHtml } from "./utils.js";
import { routeStrip } from "./vine.js";

export function winOverlayHtml(state, result) {
  const isEndless = state.mode === "endless";
  return `<div class="overlay overlay-win" role="dialog" aria-label="Level complete">
    ${bloomSvg(110)}
    <h2>${isEndless ? "Round Complete!" : "Level Complete!"}</h2>
    <div class="win-stars" aria-label="${result.stars} of 3 stars">${starRow(result.stars)}</div>
    <p class="win-line">Score <strong>${result.score}</strong> · Grafts ${state.graftsUsed} vs par ${state.level.par}
      · Hints ${state.hintsUsed} · +${result.sapEarned} sap</p>
    ${routeStrip(state)}
    <div class="overlay-actions">
      <button type="button" class="btn btn-primary btn-big" data-action="next-level">${isEndless ? "Next Round →" : "Next Level →"}</button>
      <button type="button" class="btn" data-action="restart">Replay</button>
      <button type="button" class="btn" data-action="show-campaign">Campaign Map</button>
    </div>
  </div>`;
}

export function loseOverlayHtml(state) {
  return `<div class="overlay overlay-lose" role="dialog" aria-label="Out of grafts">
    <h2>The Vine Withered</h2>
    <p class="win-line">Budget spent (${state.graftsUsed}/${state.level.budget}) before reaching
      <strong>${escapeHtml(state.level.target)}</strong>. Your route:</p>
    ${routeStrip(state)}
    <div class="overlay-actions">
      <button type="button" class="btn btn-primary btn-big" data-action="restart">Retry</button>
      <button type="button" class="btn" data-action="hint-retry">Hint &amp; Retry</button>
      <button type="button" class="btn" data-action="show-campaign">Campaign Map</button>
    </div>
  </div>`;
}
