// Tiny WebAudio synth — no external sound files.
let context = null;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, duration, type = "sine", gain = 0.08) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + duration);
}

export function playGraft(enabled) { if (enabled) { tone(523, 0, 0.16); tone(784, 0.09, 0.2); } }
export function playError(enabled) { if (enabled) tone(196, 0, 0.22, "triangle", 0.07); }
export function playWin(enabled) {
  if (!enabled) return;
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3));
}
export function playClick(enabled) { if (enabled) tone(880, 0, 0.06, "sine", 0.04); }
