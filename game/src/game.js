// Lofty Letters — the rules. One round: letters rain into the tray, the player
// spells words from them, each valid word lifts the balloon and scores, and the
// fog rises on its own clock. The flight ends when the fog reaches the balloon,
// or wins when the 90-second timer runs out with the balloon still above the fog.

import { COLS, ROWS, makeBoard, rainLetter, clearTiles, tileCount } from './board.js';
import { isWord } from './words.js';

export const ROUND_SECONDS = 90;
export const FOG_STEP_MS = 5000;
export const RAIN_STEP_MS = 1400;
export const BALLOON_START = 12;
export const BALLOON_MAX = 30;

/** A fresh game, waiting on the title screen. */
export function makeGame(rng) {
  return {
    rng,
    screen: 'title', // 'title' | 'playing' | 'over'
    board: makeBoard(),
    selection: [], // tiles picked for the word in progress, in click order
    score: 0,
    words: [], // words found, most recent last
    longest: '',
    balloon: BALLOON_START,
    fog: 0,
    timeLeft: ROUND_SECONDS,
    rainIn: 0,
    fogIn: FOG_STEP_MS,
    feedback: '',
    feedbackKind: '', // 'good' | 'bad' | ''
    won: false,
    overReason: '',
  };
}

/** The word the player has picked so far, in click order. */
export function currentWord(game) {
  return game.selection.map((tile) => tile.letter).join('');
}

/** Start a round: empty tray, balloon back at its start, fog at the ground. */
export function startGame(game) {
  game.screen = 'playing';
  game.board = makeBoard();
  game.selection = [];
  game.score = 0;
  game.words = [];
  game.longest = '';
  game.balloon = BALLOON_START;
  game.fog = 0;
  game.timeLeft = ROUND_SECONDS;
  game.rainIn = 600;
  game.fogIn = FOG_STEP_MS;
  game.feedback = 'Spell a word — click the letters!';
  game.feedbackKind = '';
  game.won = false;
  game.overReason = '';
}

/** Click a tile: pick it, or unpick it when it is already picked. */
export function clickTile(game, col, row) {
  if (game.screen !== 'playing') return;
  const at = game.selection.findIndex((tile) => tile.col === col && tile.row === row);
  if (at >= 0) {
    game.selection.splice(at, 1);
    return 'deselect';
  }
  const stack = game.board.columns[col];
  if (row >= stack.length) return null;
  game.selection.push({ letter: stack[row], col, row });
  return 'select';
}

/** Pick the first unpicked tile holding `letter` (keyboard play), if there is one. */
export function typeLetter(game, letter) {
  if (game.screen !== 'playing') return null;
  for (let col = 0; col < COLS; col += 1) {
    const stack = game.board.columns[col];
    for (let row = 0; row < stack.length; row += 1) {
      const picked = game.selection.some((tile) => tile.col === col && tile.row === row);
      if (!picked && stack[row] === letter) {
        game.selection.push({ letter, col, row });
        return 'select';
      }
    }
  }
  return null;
}

/** Drop the last picked letter (Backspace). */
export function unpickLast(game) {
  game.selection.pop();
}

/** Clear the word in progress. */
export function clearSelection(game) {
  game.selection = [];
}

/** Submit the word in progress. Returns 'word' | 'bad' | 'short' | null. */
export function submitWord(game) {
  if (game.screen !== 'playing') return null;
  const word = currentWord(game);
  if (word.length < 3) {
    game.feedback = word.length === 0 ? 'Pick some letters first!' : `"${word}" is too short — words need 3+ letters.`;
    game.feedbackKind = 'bad';
    return 'short';
  }
  if (!isWord(word)) {
    game.feedback = `"${word}" is not a word I know — the fog rises!`;
    game.feedbackKind = 'bad';
    game.fog += 1;
    game.selection = [];
    return 'bad';
  }
  const points = word.length * word.length * 10;
  game.score += points;
  game.balloon = Math.min(BALLOON_MAX, game.balloon + word.length);
  game.words.push(word);
  if (word.length > game.longest.length) game.longest = word;
  game.feedback = `+${points} — "${word}" lifts the balloon!`;
  game.feedbackKind = 'good';
  clearTiles(game.board, game.selection);
  game.selection = [];
  checkFog(game);
  return 'word';
}

/** The fog has caught the balloon: the flight is over. */
function endFlight(game, won, reason) {
  game.screen = 'over';
  game.won = won;
  game.overReason = reason;
  if (won) game.score += Math.max(0, game.balloon - game.fog) * 20;
}

/** Step the clocks forward `ms`: rain, fog and the round timer. */
export function stepGame(game, ms) {
  if (game.screen !== 'playing') return null;
  game.timeLeft -= ms / 1000;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    endFlight(game, true, 'You outran the fog — 90 seconds in the sky!');
    return 'win';
  }
  game.rainIn -= ms;
  if (game.rainIn <= 0) {
    game.rainIn += RAIN_STEP_MS;
    const landed = rainLetter(game.board, game.rng);
    if (!landed) {
      game.fog += 2;
      game.feedback = 'The tray is full — a letter is lost and the fog surges!';
      game.feedbackKind = 'bad';
    }
  }
  game.fogIn -= ms;
  if (game.fogIn <= 0) {
    game.fogIn += FOG_STEP_MS;
    game.fog += 1;
  }
  return checkFog(game);
}

/** True when the fog has reached the balloon; ends the flight when it has. */
function checkFog(game) {
  if (game.screen === 'playing' && game.fog >= game.balloon) {
    endFlight(game, false, 'The fog caught your balloon.');
    return 'lose';
  }
  return null;
}

/** How high the balloon flies above the fog, 0 when the fog has caught it. */
export function balloonGap(game) {
  return Math.max(0, game.balloon - game.fog);
}

/** Tiles on the tray right now, for the renderer. */
export function trayTiles(game) {
  const tiles = [];
  for (let col = 0; col < COLS; col += 1) {
    const stack = game.board.columns[col];
    for (let row = 0; row < stack.length; row += 1) {
      tiles.push({ letter: stack[row], col, row });
    }
  }
  return tiles;
}

export { ROWS, tileCount };
