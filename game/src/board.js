// Lofty Letters — the letter tray: 8 columns, 5 rows high. Letters rain in one
// at a time and stack from the bottom of their column; the player clicks tiles
// to spell a word, and a valid word clears its tiles so the letters above drop.
// The board knows nothing about the screen: it only holds letters and answers
// what a click or a submit means.

import { RAIN_BAG } from './words.js';
import { pick } from './random.js';

export const COLS = 8;
export const ROWS = 5;

/** One tile: its letter and where it sits (column, index up from the bottom). */
export function makeTile(letter, col, row) {
  return { letter, col, row };
}

/** A fresh empty tray: `columns[c]` is the stack of letters in column c, bottom first. */
export function makeBoard() {
  return { columns: Array.from({ length: COLS }, () => []) };
}

/** How many tiles the tray holds right now. */
export function tileCount(board) {
  return board.columns.reduce((sum, col) => sum + col.length, 0);
}

/** The letter at (col, row from the bottom), or null when the cell is empty. */
export function letterAt(board, col, row) {
  const stack = board.columns[col];
  return row < stack.length ? stack[row] : null;
}

/**
 * Rain one letter into a random column. Returns the letter and where it landed,
 * or null when every column is full (the caller then surges the fog instead).
 */
export function rainLetter(board, rng) {
  const open = [];
  for (let c = 0; c < COLS; c += 1) {
    if (board.columns[c].length < ROWS) open.push(c);
  }
  if (open.length === 0) return null;
  const col = pick(rng, open);
  const letter = pick(rng, RAIN_BAG);
  board.columns[col].push(letter);
  return { letter, col, row: board.columns[col].length - 1 };
}

/**
 * Fill the tray from `columns`: an array of 8 strings, each the letters of one
 * column from the bottom up (e.g. ['CLOUD', 'RAIN', ...]). Used by the screenshot
 * scenes to stage a real board; the game itself never calls it.
 */
export function loadColumns(board, columns) {
  board.columns = columns.map((text) => text.split(''));
}

/** Remove the tiles named by `selection` (each {col, row}), highest row first. */
export function clearTiles(board, selection) {
  const byCol = new Map();
  for (const tile of selection) {
    if (!byCol.has(tile.col)) byCol.set(tile.col, []);
    byCol.get(tile.col).push(tile.row);
  }
  for (const [col, rows] of byCol) {
    rows.sort((a, b) => b - a);
    for (const row of rows) board.columns[col].splice(row, 1);
  }
}
