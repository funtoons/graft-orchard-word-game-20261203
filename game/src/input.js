// Keyboard handling: typing builds the candidate, Enter grafts.
export function attachKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = (event.target && event.target.tagName) || "";
    if (event.key === "Enter") {
      if (tag !== "BUTTON") { event.preventDefault(); handlers.onEnter(); }
      return;
    }
    if (event.key === "Backspace") { event.preventDefault(); handlers.onBackspace(); return; }
    if (event.key === "Escape") { handlers.onEscape(); return; }
    if (/^[a-zA-Z]$/.test(event.key) && tag !== "INPUT" && tag !== "TEXTAREA") {
      handlers.onLetter(event.key.toUpperCase(), event.shiftKey);
    }
  });
}
