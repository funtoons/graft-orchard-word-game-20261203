// Small shared helpers.
export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

export function starRow(count, max = 3) {
  let out = "";
  for (let i = 0; i < max; i++) out += i < count ? "★" : "☆";
  return out;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
