// How-to-play modal: rules, controls, and the twist.
import { sproutSvg } from "./animations.js";

export function howtoHtml() {
  return `<div class="modal-backdrop" data-action="close-modal">
    <section class="modal" role="dialog" aria-modal="true" aria-labelledby="howto-title"
      onclick="event.stopPropagation()">
      <div class="modal-head">${sproutSvg(46)}<h2 id="howto-title">How to Play</h2></div>
      <p class="twist">The twist: <strong>one graft = one letter.</strong>
        Your word grows along a vine, fruit by fruit, until it blooms into the target.</p>
      <h3>Each graft changes exactly one letter</h3>
      <ul class="rules-list">
        <li><strong>Add</strong> 1 letter at the front or end — <em>EAR → PEAR → PEARS</em></li>
        <li><strong>Prune</strong> 1 letter from the front or end — <em>BLOOM → LOOM</em></li>
        <li><strong>Swap</strong> exactly 1 letter — <em>CAT → BAT</em>, <em>HEAR → BEAR</em></li>
      </ul>
      <h3>Rules of the orchard</h3>
      <ul class="rules-list">
        <li>Every word must be in the orchard dictionary (950+ common words).</li>
        <li>No word may repeat on the same vine.</li>
        <li>Reach the target before your graft budget runs out.</li>
        <li>A <strong>thorn letter</strong> (✕) can never be grafted in on that level.</li>
        <li>Stars reward efficiency: finish at par with no hint for ★★★.</li>
        <li>Sap pays for hints (2) and undos (1). Winning earns sap back.</li>
      </ul>
      <h3>Controls</h3>
      <ul class="rules-list">
        <li>Type a word and press <strong>Enter</strong>, or click <strong>Graft</strong>.</li>
        <li>Click letters in the tray to append; <strong>Shift+click</strong> prepends.</li>
        <li><strong>Backspace</strong> deletes. Click an old fruit to prune back to it.</li>
      </ul>
      <button type="button" class="btn btn-primary btn-big" data-action="close-modal">Start Grafting</button>
    </section>
  </div>`;
}
