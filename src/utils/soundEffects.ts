export type UiSoundType = 'tap' | 'select' | 'open' | 'success' | 'soft' | 'back';

let audioCtx: AudioContext | null = null;
let isSoundMuted = false;
let lastCustomSoundAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setUiSoundMuted(muted: boolean) {
  isSoundMuted = muted;
}

function playTone(
  ctx: AudioContext,
  freqStart: number,
  freqEnd: number,
  startOffsetSec: number,
  durationSec: number,
  gainPeak: number,
  wave: OscillatorType = 'triangle'
) {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playUiSound(type: UiSoundType = 'tap') {
  if (isSoundMuted) return;

  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (type === 'tap' && nowMs - lastCustomSoundAt < 90) {
    return;
  }
  if (type !== 'tap') {
    lastCustomSoundAt = nowMs;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (type) {
      case 'tap':
        // Warm soft wooden/marimba tap
        playTone(ctx, 540, 680, 0, 0.065, 0.075, 'triangle');
        playTone(ctx, 1080, 1240, 0, 0.045, 0.028, 'sine');
        break;

      case 'select':
        // Pleasant two-note kalimba chime when moving a topic into the center circle
        playTone(ctx, 587.33, 587.33, 0, 0.11, 0.085, 'triangle');
        playTone(ctx, 880, 880, 0.055, 0.15, 0.095, 'sine');
        break;

      case 'open':
        // Bright ascending triad chime when opening a full material or starting
        playTone(ctx, 523.25, 523.25, 0, 0.11, 0.075, 'triangle');
        playTone(ctx, 659.25, 659.25, 0.05, 0.13, 0.08, 'sine');
        playTone(ctx, 783.99, 783.99, 0.1, 0.18, 0.09, 'sine');
        break;

      case 'success':
        // Uplifting 4-note completion / correct-answer chime
        playTone(ctx, 523.25, 523.25, 0, 0.1, 0.08, 'triangle');
        playTone(ctx, 659.25, 659.25, 0.05, 0.12, 0.085, 'sine');
        playTone(ctx, 783.99, 783.99, 0.1, 0.14, 0.09, 'sine');
        playTone(ctx, 1046.5, 1046.5, 0.16, 0.24, 0.1, 'sine');
        break;

      case 'soft':
        // Gentle low feedback for wrong quiz choice or reset
        playTone(ctx, 349.23, 293.66, 0, 0.11, 0.07, 'sine');
        playTone(ctx, 261.63, 240, 0.07, 0.14, 0.06, 'triangle');
        break;

      case 'back':
        // Crisp descending navigation pluck
        playTone(ctx, 698.46, 523.25, 0, 0.09, 0.065, 'triangle');
        break;
    }
  } catch {
    // Ignore audio context errors on restricted environments
  }
}
