// Lofty Letters — the screen. Reads the game state and paints it into the page:
// the sky (balloon height against the fog), the letter tray, the word in progress,
// the score and the overlays. The renderer never changes the rules; it only shows
// what the game already decided.

import { COLS, ROWS } from './board.js';
import { balloonGap, currentWord } from './game.js';

const $ = (id) => document.getElementById(id);

/** Build the tray's 40 cells once; the renderer only fills them afterwards. */
export function buildTray() {
  const tray = $('tray');
  tray.innerHTML = '';
  for (let row = ROWS - 1; row >= 0; row -= 1) {
    for (let col = 0; col < COLS; col += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell-empty';
      cell.dataset.col = String(col);
      cell.dataset.row = String(row);
      tray.appendChild(cell);
    }
  }
}

/** Paint the whole screen from `game`. Call after every state change. */
export function render(game) {
  $('score').textContent = String(game.score);
  $('wordcount').textContent = String(game.words.length);
  const time = $('time');
  time.textContent = String(Math.ceil(game.timeLeft));
  time.classList.toggle('low', game.timeLeft <= 15 && game.screen === 'playing');

  // The sky: the balloon rides on the gap between balloon and fog; the fog band
  // grows with the fog. Both move smoothly (CSS transition). The balloon is 110px
  // tall in a 150px sky, so its bottom stays between 6% and 26%: high enough to
  // read the gap, low enough that its top never clips out of the sky.
  const gap = balloonGap(game);
  $('balloon').style.bottom = `${6 + (gap / 30) * 20}%`;
  $('fog').style.height = `${8 + (game.fog / 30) * 70}%`;
  $('skyline').textContent = `Balloon ${game.balloon} · Fog ${game.fog} · gap ${gap}`;

  // The tray: one cell per (column, row from the top); a letter cell is a tile.
  const picked = new Set(game.selection.map((tile) => `${tile.col}:${tile.row}`));
  for (const cell of $('tray').children) {
    const col = Number(cell.dataset.col);
    const row = Number(cell.dataset.row);
    const stack = game.board.columns[col];
    const letter = row < stack.length ? stack[row] : null;
    if (letter === null) {
      cell.className = 'cell-empty';
      cell.textContent = '';
    } else {
      cell.className = 'tile' + (picked.has(`${col}:${row}`) ? ' selected' : '');
      cell.textContent = letter;
    }
  }

  // The word in progress and the feedback line.
  const word = currentWord(game);
  $('word').innerHTML = word === ''
    ? '<span class="hint">click letters to spell a word</span>'
    : word.split('').map((ch) => `<span>${ch}</span>`).join('');
  const feedback = $('feedback');
  feedback.textContent = game.feedback;
  feedback.className = game.feedbackKind;

  // The words found so far, most recent last.
  $('found-list').innerHTML = game.words.length === 0
    ? 'none yet — your first word lifts the balloon!'
    : game.words.map((w) => `<span class="word-chip">${w}</span>`).join('');

  // The overlays: title at the start, the end card when the flight is over.
  $('title-overlay').classList.toggle('hidden', game.screen !== 'title');
  const end = $('end-overlay');
  end.classList.toggle('hidden', game.screen !== 'over');
  if (game.screen === 'over') {
    $('end-title').textContent = game.won ? 'You outran the fog!' : 'The fog caught you!';
    $('end-reason').textContent = game.overReason;
    $('end-score').textContent = String(game.score);
    $('end-words').textContent = String(game.words.length);
    $('end-longest').textContent = game.longest === '' ? '—' : game.longest;
    $('end-height').textContent = String(game.balloon);
  }
}
