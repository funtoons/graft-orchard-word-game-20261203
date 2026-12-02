// Decorative inline SVG ornaments (no external assets).
export function bloomSvg(size = 120) {
  const petals = [0, 60, 120, 180, 240, 300].map((deg) =>
    `<ellipse cx="50" cy="26" rx="15" ry="24" fill="#ff8a5c" opacity="0.92"
      transform="rotate(${deg} 50 50)"/>`).join("");
  return `<svg class="bloom-svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    ${petals}<circle cx="50" cy="50" r="14" fill="#ffc94d"/>
    <circle cx="50" cy="50" r="7" fill="#e8873a"/></svg>`;
}

export function sproutSvg(size = 54) {
  return `<svg class="sprout-svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 92 C50 64 50 46 50 30" stroke="#2e7d4f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M50 52 C34 52 20 40 18 20 C38 22 50 34 50 52Z" fill="#57b877"/>
    <path d="M50 40 C66 40 80 28 82 8 C62 10 50 22 50 40Z" fill="#2e7d4f"/></svg>`;
}
