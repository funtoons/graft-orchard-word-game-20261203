// Graft Orchard — entry point. Wires state, rendering, and player actions.
import { LEVELS, GROVES } from "../data/levels-data.js";
import { validateGraft } from "./rules.js";
import { graftPoints, levelScore, starsFor, HINT_SAP_COST, UNDO_SAP_COST, WIN_SAP_REWARD } from "./scoring.js";
import { loadSave, persistSave, resetSave } from "./storage.js";
import { createPlayState, currentWord } from "./state.js";
import { nextHint } from "./hints.js";
import { successFeedback, failureFeedback, hintFeedback, undoFeedback, loseFeedback } from "./feedback.js";
import { endlessRound } from "./endless.js";
import { renderApp } from "./render.js";
import { attachKeyboard } from "./input.js";
import { parseShot } from "./router.js";
import { playGraft, playError, playWin, playClick } from "./audio.js";

const root = document.getElementById("app");

const app = {
  save: loadSave(),
  screen: "play",
  modal: null,
  play: null,
  lastResult: null,
  shaking: false,
  endless: { seed: 20261203, round: 0, streak: 0 },
  groveName(level) { return GROVES[level.grove].name; }
};

function startLevel(levelId) {
  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
  app.play = createPlayState(level, "campaign");
  app.screen = "play";
  app.lastResult = null;
  render();
}

function startEndless() {
  const level = endlessRound(app.endless.seed, app.endless.round);
  app.play = createPlayState(level, "endless");
  app.screen = "play";
  app.lastResult = null;
  render();
}

function render() { renderApp(app, root); }

function shake() {
  app.shaking = true;
  render();
  setTimeout(() => { app.shaking = false; render(); }, 450);
}

function doGraft() {
  const state = app.play;
  if (!state || state.status !== "playing") return;
  const candidate = state.candidate.toUpperCase().trim();
  const result = validateGraft(currentWord(state), candidate, state.vine, state.level.thorn);
  if (!result.ok) {
    state.feedback = failureFeedback(result);
    playError(app.save.soundOn);
    shake();
    return;
  }
  const points = graftPoints(result.op, result.word);
  state.vine.push(result.word);
  state.graftsUsed += 1;
  state.score += points;
  state.candidate = "";
  state.lastOp = result.op;
  const isTarget = result.word === state.level.target;
  state.feedback = successFeedback(result.op, result.word, points, isTarget);
  if (isTarget) {
    finishWin();
  } else if (state.graftsUsed >= state.level.budget) {
    state.status = "lost";
    state.feedback = loseFeedback(state.level.target);
    if (state.mode === "endless") app.endless.streak = 0;
    playError(app.save.soundOn);
  } else {
    playGraft(app.save.soundOn);
  }
  render();
}

function finishWin() {
  const state = app.play;
  state.status = "won";
  const score = levelScore({
    graftsUsed: state.graftsUsed, par: state.level.par, budget: state.level.budget,
    hintsUsed: state.hintsUsed, undosUsed: state.undosUsed
  }) + state.score;
  const stars = starsFor({ graftsUsed: state.graftsUsed, par: state.level.par, hintsUsed: state.hintsUsed });
  app.lastResult = { score, stars, sapEarned: WIN_SAP_REWARD };
  app.save.sap += WIN_SAP_REWARD;
  app.save.totalScore += score;
  if (state.mode === "campaign") {
    const id = state.level.id;
    app.save.stars[id] = Math.max(app.save.stars[id] || 0, stars);
    app.save.bestScores[id] = Math.max(app.save.bestScores[id] || 0, score);
    app.save.unlocked = Math.max(app.save.unlocked, Math.min(12, id + 1));
  } else {
    app.endless.streak += 1;
    app.save.endlessBestStreak = Math.max(app.save.endlessBestStreak, app.endless.streak);
  }
  persistSave(app.save);
  playWin(app.save.soundOn);
}

function doHint() {
  const state = app.play;
  if (!state || state.status !== "playing") return;
  if (app.save.sap < HINT_SAP_COST) {
    state.feedback = { kind: "error", text: `Not enough sap for a hint (need ${HINT_SAP_COST}, have ${app.save.sap}). Win levels to earn sap.` };
    render();
    return;
  }
  const hint = nextHint(state);
  if (!hint) {
    state.feedback = { kind: "error", text: "No valid graft from here — undo or restart." };
    render();
    return;
  }
  app.save.sap -= HINT_SAP_COST;
  state.hintsUsed += 1;
  state.candidate = hint.word;
  state.feedback = hintFeedback(hint, HINT_SAP_COST);
  persistSave(app.save);
  playClick(app.save.soundOn);
  render();
}

function doUndo(toIndex) {
  const state = app.play;
  if (!state || state.vine.length <= 1) return;
  // A won level has already banked score/sap/stars; undoing it would double-count.
  if (state.status === "won") return;
  const targetIndex = typeof toIndex === "number" ? toIndex : state.vine.length - 2;
  if (targetIndex < 0 || targetIndex >= state.vine.length - 1) return;
  if (app.save.sap < UNDO_SAP_COST) {
    state.feedback = { kind: "error", text: `Not enough sap to undo (need ${UNDO_SAP_COST}).` };
    render();
    return;
  }
  app.save.sap -= UNDO_SAP_COST;
  state.undosUsed += 1;
  state.graftsUsed = Math.max(0, state.graftsUsed - (state.vine.length - 1 - targetIndex));
  state.vine = state.vine.slice(0, targetIndex + 1);
  state.candidate = "";
  state.status = "playing";
  app.lastResult = null;
  state.feedback = undoFeedback(currentWord(state), UNDO_SAP_COST);
  persistSave(app.save);
  playClick(app.save.soundOn);
  render();
}

function handleAction(action, el, event) {
  const state = app.play;
  switch (action) {
    case "graft": doGraft(); break;
    case "hint": doHint(); break;
    case "hint-retry": startLevel(state.level.id); doHint(); break;
    case "undo": doUndo(); break;
    case "undo-to": doUndo(Number(el.dataset.index)); break;
    case "restart":
      if (state.mode === "endless") startEndless(); else startLevel(state.level.id);
      break;
    case "next-level":
      if (state.mode === "endless") { app.endless.round += 1; startEndless(); }
      else startLevel(Math.min(12, state.level.id + 1));
      break;
    case "play-level": startLevel(Number(el.dataset.level)); break;
    case "play-endless": app.endless.round = 0; app.endless.streak = 0; startEndless(); break;
    case "show-campaign": app.screen = "campaign"; render(); break;
    case "back-to-game": app.screen = "play"; render(); break;
    case "show-howto": app.modal = "howto"; render(); break;
    case "close-modal": app.modal = null; render(); break;
    case "toggle-sound":
      app.save.soundOn = !app.save.soundOn;
      persistSave(app.save);
      render();
      break;
    case "reset-save":
      app.save = resetSave();
      startLevel(1);
      break;
    case "tray": {
      if (!state || state.status !== "playing") break;
      const letter = el.dataset.letter;
      state.candidate = event.shiftKey ? letter + state.candidate : state.candidate + letter;
      state.candidate = state.candidate.slice(0, 9);
      playClick(app.save.soundOn);
      render();
      break;
    }
    default: break;
  }
}

root.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  handleAction(el.dataset.action, el, event);
});

root.addEventListener("input", (event) => {
  if (event.target.id !== "candidate-input") return;
  app.play.candidate = event.target.value.toUpperCase().replace(/[^A-Z]/g, "");
  const cursor = event.target.selectionStart;
  render();
  const input = root.querySelector("#candidate-input");
  if (input) { input.focus(); input.setSelectionRange(cursor, cursor); }
});

attachKeyboard({
  onEnter: () => { if (!app.modal) doGraft(); },
  onBackspace: () => {
    if (app.play && document.activeElement?.id !== "candidate-input") {
      app.play.candidate = app.play.candidate.slice(0, -1);
      render();
    }
  },
  onEscape: () => { app.modal = null; render(); },
  onLetter: (letter, shift) => {
    if (!app.play || app.modal || app.screen !== "play") return;
    if (document.activeElement?.id === "candidate-input") return;
    app.play.candidate = (shift ? letter + app.play.candidate : app.play.candidate + letter).slice(0, 9);
    render();
  }
});

// --- Deterministic screenshot presets (real game rendering, preset state) ---
function applyShot(shot) {
  const demoSave = {
    unlocked: 8,
    stars: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 2, 6: 2 },
    bestScores: { 1: 520, 2: 540, 3: 430, 4: 510, 5: 460, 6: 440 },
    totalScore: 1840, sap: 9, endlessBestStreak: 4, soundOn: true,
    savedAt: "2026-12-03T00:00:00.000Z"
  };
  app.save = demoSave;
  const level7 = LEVELS[6];
  if (shot === "campaign") {
    app.play = createPlayState(level7, "campaign");
    app.screen = "campaign";
  } else if (shot === "complete") {
    app.save.stars[7] = 3;
    app.save.bestScores[7] = 690;
    app.save.totalScore = 2530;
    app.play = createPlayState(level7, "campaign");
    app.play.vine = [...level7.route];
    app.play.graftsUsed = 4;
    app.play.status = "won";
    app.play.feedback = { kind: "win", text: "+S at the end → BEARS blooms! Target reached." };
    app.lastResult = { score: 690, stars: 3, sapEarned: WIN_SAP_REWARD };
  } else {
    app.play = createPlayState(level7, "campaign");
    app.play.vine = ["HEART", "HEARD", "HEAR", "BEAR"];
    app.play.graftsUsed = 3;
    app.play.score = 128;
    app.play.candidate = "BEARS";
    app.play.feedback = { kind: "success", text: "H→B at position 1 → BEAR grafted. +43 pts." };
    if (shot === "howto") app.modal = "howto";
  }
  render();
}

const shot = parseShot(window.location.search);
if (shot) {
  applyShot(shot);
} else {
  const firstUnfinished = LEVELS.find((l) => l.id <= app.save.unlocked && !app.save.stars[l.id]);
  startLevel(firstUnfinished ? firstUnfinished.id : Math.min(12, app.save.unlocked));
}
