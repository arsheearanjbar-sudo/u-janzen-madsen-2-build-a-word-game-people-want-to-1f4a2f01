// Lofty Letters — the wiring: one game, a clock, mouse and keyboard input, and
// the screenshot scenes behind ?shot=title|play|word|end. The loop only steps the
// rules forward; everything the player sees comes from render.js.

import { makeRng } from './random.js';
import { makeGame, startGame, clickTile, typeLetter, unpickLast, clearSelection, submitWord, stepGame } from './game.js';
import { buildTray, render } from './render.js';
import { unlockAudio, sfx } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const game = makeGame(makeRng(20261203));

buildTray();

if (shot) {
  stageShot(shot, game);
} else {
  game.feedback = 'Press START FLYING when you are ready.';
}
render(game);

// ---- input: mouse on the tray, buttons, keyboard ----

document.getElementById('tray').addEventListener('click', (event) => {
  const cell = event.target.closest('.tile');
  if (!cell) return;
  unlockAudio();
  const result = clickTile(game, Number(cell.dataset.col), Number(cell.dataset.row));
  if (result === 'select') sfx.select();
  if (result === 'deselect') sfx.deselect();
  render(game);
});

document.getElementById('submit').addEventListener('click', () => {
  unlockAudio();
  const result = submitWord(game);
  if (result === 'word') sfx.word();
  if (result === 'bad' || result === 'short') sfx.bad();
  render(game);
});

document.getElementById('clear').addEventListener('click', () => {
  unlockAudio();
  clearSelection(game);
  sfx.deselect();
  render(game);
});

document.getElementById('start').addEventListener('click', () => {
  unlockAudio();
  startGame(game);
  render(game);
});

document.getElementById('again').addEventListener('click', () => {
  unlockAudio();
  startGame(game);
  render(game);
});

window.addEventListener('keydown', (event) => {
  if (game.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    unlockAudio();
    startGame(game);
    render(game);
    return;
  }
  if (game.screen === 'over' && event.key === 'Enter') {
    startGame(game);
    render(game);
    return;
  }
  if (game.screen !== 'playing') return;
  if (event.key === 'Enter') {
    const result = submitWord(game);
    if (result === 'word') sfx.word();
    if (result === 'bad' || result === 'short') sfx.bad();
  } else if (event.key === 'Backspace') {
    unpickLast(game);
    sfx.deselect();
  } else if (event.key === 'Escape') {
    clearSelection(game);
    sfx.deselect();
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    unlockAudio();
    if (typeLetter(game, event.key.toUpperCase()) === 'select') sfx.select();
  }
  render(game);
});

// ---- the clock: 100 ms steps drive the rain, the fog and the timer. A staged
// screenshot scene holds still: its frame is the state, not a moving game. ----

let last = performance.now();
function tick(now) {
  const ms = Math.min(500, now - last);
  last = now;
  const result = stepGame(game, ms);
  if (result === 'win') sfx.win();
  if (result === 'lose') sfx.lose();
  render(game);
  requestAnimationFrame(tick);
}
if (!shot) requestAnimationFrame(tick);
