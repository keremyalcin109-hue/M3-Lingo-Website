let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.14,
  delaySec = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

export function playTapSfx(enabled = true) {
  if (!enabled) return;
  playTone(540, 0.06, 'triangle', 0.08);
}

export function playCorrectSfx(streak = 1, enabled = true) {
  if (!enabled) return;
  const boost = Math.min(streak - 1, 5) * 32;
  playTone(523.25 + boost, 0.11, 'triangle', 0.13, 0);
  playTone(659.25 + boost, 0.15, 'triangle', 0.14, 0.08);
}

export function playWrongSfx(enabled = true) {
  if (!enabled) return;
  playTone(230, 0.12, 'sawtooth', 0.08, 0);
  playTone(175, 0.18, 'sawtooth', 0.08, 0.1);
}

export function playPopSfx(enabled = true) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(360, start);
  osc.frequency.exponentialRampToValueAtTime(880, start + 0.07);
  gain.gain.setValueAtTime(0.16, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + 0.1);
}

export function playFanfareSfx(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.11, 'triangle', 0.13, 0);
  playTone(659.25, 0.11, 'triangle', 0.13, 0.09);
  playTone(783.99, 0.12, 'triangle', 0.14, 0.18);
  playTone(1046.5, 0.28, 'triangle', 0.16, 0.27);
}

export function playTickSfx(urgent = false, enabled = true) {
  if (!enabled) return;
  playTone(urgent ? 880 : 620, 0.045, 'square', urgent ? 0.09 : 0.045);
}
