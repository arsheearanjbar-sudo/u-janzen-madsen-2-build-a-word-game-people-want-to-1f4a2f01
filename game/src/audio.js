// Lofty Letters — the game's sounds: short oscillator blips, made in the browser,
// no audio files. Everything is guarded: no sound plays before the player's first
// click (browsers block audio until then), and a failure never breaks the game.

let ctx = null;

/** Start the audio context on the player's first gesture, if the browser allows. */
export function unlockAudio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    ctx = null;
  }
}

/** One blip: `freq` Hz for `ms` milliseconds, at `gain` volume. */
function blip(freq, ms, gain = 0.06, type = 'sine') {
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + ms / 1000);
  } catch {
    // A sound that cannot play is never a reason to stop the game.
  }
}

export const sfx = {
  select() { blip(660, 60); },
  deselect() { blip(440, 50); },
  word() { blip(523, 90); blip(784, 140); },
  bad() { blip(180, 180, 0.07, 'sawtooth'); },
  rain() { blip(980, 40, 0.02); },
  win() { blip(523, 120); blip(659, 120); blip(784, 220); },
  lose() { blip(392, 200, 0.07, 'triangle'); blip(262, 320, 0.07, 'triangle'); },
};
