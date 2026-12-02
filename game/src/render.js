// Play-screen composition: control panel + vine stage + rules strip.
import { headerHtml, budgetPipsHtml } from "./hud.js";
import { wordTiles, targetFlower, candidateTiles } from "./tiles.js";
import { vineHtml, routeStrip } from "./vine.js";
import { letterTrayHtml } from "./tray.js";
import { campaignHtml } from "./campaign.js";
import { howtoHtml } from "./modal.js";
import { winOverlayHtml, loseOverlayHtml } from "./overlay.js";
import { previewOperation } from "./rules.js";
import { currentWord } from "./state.js";
import { completedCount } from "./storage.js";
import { escapeHtml } from "./utils.js";
import { DICTIONARY_SIZE } from "./dictionary.js";

function playHtml(app) {
  const state = app.play;
  const level = state.level;
  const current = currentWord(state);
  const preview = previewOperation(current, state.candidate);
  const previewText = !state.candidate
    ? "Type the next word — preview shows the operation."
    : preview
      ? `Preview: ${preview.label}${preview.legalShape ? "" : " ✕"}`
      : "Preview: —";
  const groveLabel = state.mode === "endless"
    ? `Endless Vine · streak ${app.endless.streak}`
    : `Level ${level.id} · ${app.groveName(level)}`;
  const overlay = state.status === "won" && app.lastResult
    ? winOverlayHtml(state, app.lastResult)
    : state.status === "lost" ? loseOverlayHtml(state) : "";
  const shakeClass = app.shaking ? " shake" : "";

  return `<main class="play-screen">
    <section class="panel panel-controls${shakeClass}" aria-label="Graft controls">
      <p class="level-kicker">${escapeHtml(groveLabel)}</p>
      <h2 class="level-title">${escapeHtml(level.name)}</h2>
      <div class="seed-target">
        <div><span class="mini-label">SEED</span>${wordTiles(level.seed, "tiles-small")}</div>
        <span class="seed-arrow" aria-hidden="true">→</span>
        <div><span class="mini-label">TARGET</span>${wordTiles(level.target, "tiles-small tiles-target")}</div>
      </div>
      ${budgetPipsHtml(state)}
      ${level.thorn
        ? `<p class="thorn-note">✕ Thorn letter <strong>${level.thorn}</strong> cannot be grafted in.</p>`
        : `<p class="thorn-note thorn-none">No thorn letter on this level.</p>`}
      <p class="feedback feedback-${state.feedback.kind}" role="status">${escapeHtml(state.feedback.text)}</p>
      <label class="candidate-label" for="candidate-input">Next word (current: ${current})</label>
      ${candidateTiles(state.candidate, current)}
      <input id="candidate-input" class="candidate-input" type="text" autocomplete="off"
        autocapitalize="characters" spellcheck="false" maxlength="9"
        value="${escapeHtml(state.candidate)}" placeholder="Type next word…"
        aria-label="Type the next word, then press Enter to graft">
      <p class="preview${preview && !preview.legalShape ? " preview-bad" : ""}">${escapeHtml(previewText)}</p>
      <div class="control-actions">
        <button type="button" class="btn btn-primary btn-big" data-action="graft">🌱 Graft</button>
        <button type="button" class="btn" data-action="hint">Hint (−2 sap)</button>
        <button type="button" class="btn" data-action="undo">Undo (−1 sap)</button>
        <button type="button" class="btn" data-action="restart">Restart</button>
      </div>
      ${letterTrayHtml(level.thorn)}
    </section>
    <section class="panel panel-vine" aria-label="Vine">
      <div class="vine-head">
        <div>
          <span class="mini-label">CURRENT WORD</span>
          ${wordTiles(current, "tiles-current")}
        </div>
        ${targetFlower(level.target)}
      </div>
      <div class="vine-wrap">${vineHtml(state)}${overlay}</div>
      ${routeStrip(state)}
    </section>
  </main>
  <footer class="rules-strip">
    <span><strong>One graft = one letter:</strong> add / prune at an end, or swap 1 letter.</span>
    <span>Dictionary ${DICTIONARY_SIZE} words · no repeats · beat the budget.</span>
    <span>Campaign ${completedCount(app.save)}/12 · ${app.save.savedAt ? "Progress saved ✓" : "Progress saves automatically"}</span>
  </footer>`;
}

export function renderApp(app, root) {
  const body = app.screen === "campaign" ? campaignHtml(app) : playHtml(app);
  root.innerHTML = headerHtml(app) + body + (app.modal === "howto" ? howtoHtml() : "");
  const input = root.querySelector("#candidate-input");
  if (input && app.screen === "play" && !app.modal && app.play.status === "playing") {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
}
