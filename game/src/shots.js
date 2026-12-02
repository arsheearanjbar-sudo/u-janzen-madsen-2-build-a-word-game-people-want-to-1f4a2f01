// Lofty Letters — the screenshot scenes behind ?shot=title|play|word|end. Each one
// stages a real game state through the game's own API (loadColumns, the fields a
// round actually holds), so the frame is what the game really looks like at that
// moment: the title screen with its rules, a round in progress, the moment just
// after a word lifts the balloon, and the end of a round.

import { loadColumns } from './board.js';

/** Set `game` to the named scene. The caller renders once afterwards. */
export function stageShot(name, game) {
  if (name === 'title') {
    // The title screen, exactly as a player first sees it.
    game.feedback = 'Press START FLYING when you are ready.';
    return;
  }

  if (name === 'play') {
    // Mid-round: two words already found, a third spelled out in the tray.
    game.screen = 'playing';
    loadColumns(game.board, ['SUN', 'TEA', 'ANT', 'RAT', 'DOG', 'LEAF', 'BEE', 'FOX']);
    game.selection = [
      { letter: 'S', col: 0, row: 0 },
      { letter: 'T', col: 1, row: 0 },
      { letter: 'A', col: 2, row: 0 },
      { letter: 'R', col: 3, row: 0 },
    ];
    game.words = ['RAIN', 'STAR'];
    game.score = 320;
    game.longest = 'RAIN';
    game.balloon = 20;
    game.fog = 3;
    game.timeLeft = 62;
    game.feedback = 'Spell a word — click the letters!';
    game.feedbackKind = '';
    return;
  }

  if (name === 'word') {
    // The moment just after SPRING cleared and lifted the balloon.
    game.screen = 'playing';
    loadColumns(game.board, ['MOON', 'LEAF', 'STAR', 'WIND', 'FIRE', 'GOLD', 'CAKE', 'BOOK']);
    game.selection = [];
    game.words = ['RAIN', 'STAR', 'SPRING'];
    game.score = 680;
    game.longest = 'SPRING';
    game.balloon = 26;
    game.fog = 4;
    game.timeLeft = 48;
    game.feedback = '+360 — "SPRING" lifts the balloon!';
    game.feedbackKind = 'good';
    return;
  }

  if (name === 'end') {
    // The end of a round: the full 90 seconds survived, bonus counted.
    game.screen = 'over';
    loadColumns(game.board, ['MOON', 'LEAF', 'STAR', 'WIND', 'FIRE', 'GOLD', 'CAKE', 'BOOK']);
    game.selection = [];
    game.words = ['RAIN', 'STAR', 'SPRING', 'MOON', 'LEAF', 'WIND'];
    game.score = 1640;
    game.longest = 'SPRING';
    game.balloon = 30;
    game.fog = 6;
    game.timeLeft = 0;
    game.won = true;
    game.overReason = 'You outran the fog — 90 seconds in the sky!';
    game.feedback = '';
    game.feedbackKind = '';
  }
}
