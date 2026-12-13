// Synthesized Tactical Airsoft Audio Engine via Web Audio API (zero-latency, no external assets)

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export type ReplicaSystem = 'AEG' | 'GBBR' | 'HPA' | 'SPRING' | 'GBB';

/**
 * Plays a realistic airsoft firing sound tailored to the weapon system (AEG, HPA, GBBR, GBB).
 */
export function playWeaponShot(system: ReplicaSystem, muted = false): void {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.72;
  master.connect(ctx.destination);

  // 1. Air/Piston Noise Burst
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  const noiseGain = ctx.createGain();

  if (system === 'HPA') {
    // Suppressed HPA air-pop
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.Q.setValueAtTime(1.4, now);
    noiseGain.gain.setValueAtTime(0.65, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  } else if (system === 'GBBR' || system === 'GBB') {
    // Crisp gas blowback crack
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(system === 'GBB' ? 1900 : 1450, now);
    filter.Q.setValueAtTime(0.8, now);
    noiseGain.gain.setValueAtTime(0.9, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
  } else {
    // AEG compressed piston snap
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1250, now);
    filter.Q.setValueAtTime(1.0, now);
    noiseGain.gain.setValueAtTime(0.7, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  }

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(now);
  noise.stop(now + 0.09);

  // 2. Low-End Chamber / Piston Thump
  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = 'triangle';

  if (system === 'HPA') {
    thump.frequency.setValueAtTime(120, now);
    thump.frequency.exponentialRampToValueAtTime(38, now + 0.05);
    thumpGain.gain.setValueAtTime(0.55, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  } else {
    thump.frequency.setValueAtTime(system === 'GBB' ? 210 : 165, now);
    thump.frequency.exponentialRampToValueAtTime(45, now + 0.065);
    thumpGain.gain.setValueAtTime(0.65, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  }

  thump.connect(thumpGain);
  thumpGain.connect(master);
  thump.start(now);
  thump.stop(now + 0.08);

  // 3. System-specific mechanical layer (AEG brushless motor whine OR GBBR/GBB bolt clack)
  if (system === 'AEG') {
    const motor = ctx.createOscillator();
    const motorGain = ctx.createGain();
    motor.type = 'sawtooth';
    motor.frequency.setValueAtTime(650, now);
    motor.frequency.exponentialRampToValueAtTime(2100, now + 0.028);
    motorGain.gain.setValueAtTime(0.08, now);
    motorGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    motor.connect(motorGain);
    motorGain.connect(master);
    motor.start(now);
    motor.stop(now + 0.04);
  } else if (system === 'GBBR' || system === 'GBB') {
    // Metallic bolt/slide return clack ~26ms after shot
    const clack = ctx.createOscillator();
    const clackGain = ctx.createGain();
    clack.type = 'square';
    clack.frequency.setValueAtTime(system === 'GBB' ? 2600 : 1950, now + 0.024);
    clack.frequency.exponentialRampToValueAtTime(750, now + 0.052);
    clackGain.gain.setValueAtTime(0.0001, now);
    clackGain.gain.setValueAtTime(0.14, now + 0.024);
    clackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.058);
    clack.connect(clackGain);
    clackGain.connect(master);
    clack.start(now + 0.022);
    clack.stop(now + 0.065);
  }
}

/**
 * Plays a crisp mechanical fire-selector detent click.
 */
export function playSelectorClick(muted = false): void {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'square';
  osc.frequency.setValueAtTime(1400, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.018);

  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.025);
}

/**
 * Plays a dry trigger click when SAFE or magazine is empty.
 */
export function playEmptyClick(muted = false): void {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(2200, now);
  osc.frequency.exponentialRampToValueAtTime(600, now + 0.015);

  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.024);
}

/**
 * Plays a 2-step magazine lock + bolt rack reload sound.
 */
export function playReloadSound(muted = false): void {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const steps = [
    { time: 0, freqStart: 900, freqEnd: 320, dur: 0.03, vol: 0.16 },
    { time: 0.14, freqStart: 1500, freqEnd: 520, dur: 0.035, vol: 0.22 },
    { time: 0.29, freqStart: 2200, freqEnd: 820, dur: 0.045, vol: 0.18 },
  ];

  for (const s of steps) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(s.freqStart, now + s.time);
    osc.frequency.exponentialRampToValueAtTime(s.freqEnd, now + s.time + s.dur);
    gain.gain.setValueAtTime(s.vol, now + s.time);
    gain.gain.exponentialRampToValueAtTime(0.001, now + s.time + s.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + s.time);
    osc.stop(now + s.time + s.dur + 0.005);
  }
}
