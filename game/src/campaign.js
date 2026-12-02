// Campaign map: 12 levels across 3 groves, plus Endless Vine entry.
import { LEVELS, GROVES } from "../data/levels-data.js";
import { starRow } from "./utils.js";
import { completedCount, totalStars } from "./storage.js";

export function campaignHtml(app) {
  const save = app.save;
  const groves = GROVES.map((grove, gi) => {
    const cards = LEVELS.filter((l) => l.grove === gi).map((level) => {
      const stars = save.stars[level.id] || 0;
      const unlocked = level.id <= save.unlocked;
      const best = save.bestScores[level.id];
      return `<button type="button" class="level-card${unlocked ? "" : " level-locked"}${stars ? " level-done" : ""}"
        data-action="play-level" data-level="${level.id}" ${unlocked ? "" : "disabled"}
        aria-label="Level ${level.id} ${level.name}, ${level.seed} to ${level.target}${unlocked ? "" : ", locked"}">
        <span class="level-num">${level.id}</span>
        <span class="level-name">${level.name}</span>
        <span class="level-route">${level.seed} → ${level.target}</span>
        <span class="level-meta">Par ${level.par} · Budget ${level.budget}${level.thorn ? ` · Thorn ${level.thorn}` : ""}${unlocked ? "" : " · 🔒 Locked"}</span>
        <span class="level-stars">${starRow(stars)}${best ? ` <small>best ${best}</small>` : ""}</span>
      </button>`;
    }).join("");
    return `<section class="grove">
      <h3>${grove.name}</h3><p class="grove-tag">${grove.tagline}</p>
      <div class="level-grid">${cards}</div></section>`;
  }).join("");

  return `<main class="campaign-screen">
    <div class="campaign-head">
      <div>
        <h2>Campaign Map</h2>
        <p class="campaign-sub">Saved progress: ${completedCount(save)}/12 levels · ${totalStars(save)}/36 stars · Score ${save.totalScore} · Sap ${save.sap}</p>
      </div>
      <div class="campaign-actions">
        <button type="button" class="btn btn-primary" data-action="play-endless">∞ Endless Vine</button>
        <button type="button" class="btn" data-action="back-to-game">Back to Game</button>
        <button type="button" class="btn btn-danger" data-action="reset-save">Reset Save</button>
      </div>
    </div>
    <div class="groves">${groves}</div>
    <p class="endless-note"><strong>Endless Vine:</strong> deterministic rounds from the same curated routes,
      tighter budget (par + 1), rotating thorn letter. Best streak: ${save.endlessBestStreak}.</p>
    <p class="campaign-foot"><strong>One graft = one letter:</strong> add or prune at an end, or swap
      exactly one letter. Finish at par with no hint for ★★★. Sap buys hints and undos;
      progress, stars, and score are saved automatically.</p>
  </main>`;
}
