// Clickable A–Z letter tray. Click appends, Shift+click prepends.
export function letterTrayHtml(thorn) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  return `<div class="tray" aria-label="Letter tray. Click to append, shift-click to prepend.">` +
    letters.map((letter) => {
      const isThorn = letter === thorn;
      return `<button type="button" class="tray-key${isThorn ? " tray-thorn" : ""}"
        data-action="tray" data-letter="${letter}"
        title="${isThorn ? `Thorn letter ${letter} — cannot be grafted in` : `Add ${letter}`}"
        aria-label="Add letter ${letter}${isThorn ? " (thorn, blocked)" : ""}">${letter}${isThorn ? '<span class="thorn-mark">✕</span>' : ""}</button>`;
    }).join("") + `</div>
    <p class="tray-hint">Click a letter to append · Shift+click to prepend · Backspace deletes</p>`;
}
