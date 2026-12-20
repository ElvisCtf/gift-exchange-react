let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Crisp wooden/brass peg click for the prize wheel */
export function playPegTick(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(310, now + 0.032);

  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.04);
}

/** Playful holiday game-show chime when a recipient is revealed */
export function playRevealChime(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.07;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.3);
  });
}

/**
 * Synthesized stiff paper sticker / perforated reward-ticket peel (~0.4s):
 * 1. Crisp, subtle "zip" & perforated tearing friction (0.00s - 0.35s)
 * 2. Soft cardstock paper snap as the tab pops free (0.35s - 0.41s)
 */
export function playPeelSound(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const sampleRate = ctx.sampleRate;
  const peelDuration = 0.36;
  const peelFrames = Math.floor(sampleRate * peelDuration);

  // Layer 1: Perforated paper tearing / "zip" friction
  const tearBuffer = ctx.createBuffer(1, peelFrames, sampleRate);
  const tearData = tearBuffer.getChannelData(0);
  let prev = 0;
  for (let i = 0; i < peelFrames; i++) {
    const t = i / peelFrames;
    const white = Math.random() * 2 - 1;
    // Differentiated noise for crisp paper grain
    const crisp = white - 0.55 * prev;
    prev = white;

    // Fine perforation "zip" micro-pulses (~42 ticks/sec) that accelerate slightly
    const zipPhase = Math.sin(2 * Math.PI * (34 * t + 14 * t * t));
    const perforation = 0.48 + 0.52 * Math.pow(Math.max(0, zipPhase), 1.6);

    // Subtle initial catch at the start, steady friction across the pull
    const contour = t < 0.08 ? t / 0.08 : t > 0.88 ? (1 - t) / 0.12 : 1;
    tearData[i] = crisp * perforation * contour * 0.55;
  }

  const tearSource = ctx.createBufferSource();
  tearSource.buffer = tearBuffer;

  const tearBandpass = ctx.createBiquadFilter();
  tearBandpass.type = 'bandpass';
  tearBandpass.Q.setValueAtTime(1.6, now);
  tearBandpass.frequency.setValueAtTime(1600, now);
  tearBandpass.frequency.exponentialRampToValueAtTime(3800, now + peelDuration);

  const tearHighpass = ctx.createBiquadFilter();
  tearHighpass.type = 'highpass';
  tearHighpass.frequency.setValueAtTime(950, now);

  const tearGain = ctx.createGain();
  tearGain.gain.setValueAtTime(0.001, now);
  tearGain.gain.linearRampToValueAtTime(0.22, now + 0.025);
  tearGain.gain.setValueAtTime(0.18, now + peelDuration * 0.82);
  tearGain.gain.exponentialRampToValueAtTime(0.001, now + peelDuration);

  tearSource.connect(tearBandpass);
  tearBandpass.connect(tearHighpass);
  tearHighpass.connect(tearGain);
  tearGain.connect(ctx.destination);

  tearSource.start(now);
  tearSource.stop(now + peelDuration + 0.01);

  // Layer 2: Soft cardstock paper snap at the end (~0.35s - 0.41s)
  const snapTime = now + 0.345;

  // Damped paper-body flex thump
  const bodyOsc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  bodyOsc.type = 'triangle';
  bodyOsc.frequency.setValueAtTime(240, snapTime);
  bodyOsc.frequency.exponentialRampToValueAtTime(95, snapTime + 0.045);
  bodyGain.gain.setValueAtTime(0.001, snapTime);
  bodyGain.gain.linearRampToValueAtTime(0.16, snapTime + 0.004);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, snapTime + 0.055);
  bodyOsc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  bodyOsc.start(snapTime);
  bodyOsc.stop(snapTime + 0.06);

  // Short crisp paper flick burst
  const flickDuration = 0.045;
  const flickFrames = Math.floor(sampleRate * flickDuration);
  const flickBuffer = ctx.createBuffer(1, flickFrames, sampleRate);
  const flickData = flickBuffer.getChannelData(0);
  for (let i = 0; i < flickFrames; i++) {
    const env = Math.pow(1 - i / flickFrames, 2.8);
    flickData[i] = (Math.random() * 2 - 1) * env;
  }

  const flickSource = ctx.createBufferSource();
  flickSource.buffer = flickBuffer;

  const flickFilter = ctx.createBiquadFilter();
  flickFilter.type = 'bandpass';
  flickFilter.frequency.setValueAtTime(2200, snapTime);
  flickFilter.Q.setValueAtTime(1.1, snapTime);

  const flickGain = ctx.createGain();
  flickGain.gain.setValueAtTime(0.24, snapTime);
  flickGain.gain.exponentialRampToValueAtTime(0.001, snapTime + flickDuration);

  flickSource.connect(flickFilter);
  flickFilter.connect(flickGain);
  flickGain.connect(ctx.destination);

  flickSource.start(snapTime);
  flickSource.stop(snapTime + flickDuration + 0.01);
}
