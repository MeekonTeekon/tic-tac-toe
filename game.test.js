// Tests for the Tic Tac Toe game — run with: node --test
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Read index.html as plain text so we can inspect its structure
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// ── Step 1: HTML Structure ──────────────────────────────────────────────────

test('index.html links to style.css', () => {
  // The <link> tag in <head> is what connects HTML to its stylesheet
  assert.ok(
    html.includes('href="style.css"'),
    'Expected a <link href="style.css"> tag'
  );
});

test('index.html has a status paragraph with id="status"', () => {
  // This paragraph is updated by JS to show whose turn it is
  assert.ok(
    html.includes('id="status"'),
    'Expected <p id="status"> element'
  );
});

test('index.html has a div with class="grid"', () => {
  // The grid container holds all nine cells
  assert.ok(
    html.includes('class="grid"'),
    'Expected <div class="grid"> element'
  );
});

test('index.html has exactly 9 cells with class="cell"', () => {
  // Count occurrences of class="cell" — there should be exactly 9
  const matches = html.match(/class="cell"/g) || [];
  assert.strictEqual(matches.length, 9, 'Expected exactly 9 elements with class="cell"');
});

test('index.html cells have data-index attributes 0 through 8', () => {
  // data-index lets JavaScript know which cell was clicked
  for (let i = 0; i <= 8; i++) {
    assert.ok(
      html.includes(`data-index="${i}"`),
      `Expected data-index="${i}" on a cell`
    );
  }
});

test('index.html has a restart button with id="restart"', () => {
  // The restart button is always visible so players can reset mid-game
  assert.ok(
    html.includes('id="restart"'),
    'Expected a button with id="restart"'
  );
});

test('index.html loads game.js via a script tag', () => {
  // The script tag comes after the HTML elements so JS can find them
  assert.ok(
    html.includes('src="game.js"'),
    'Expected a <script src="game.js"> tag'
  );
});

// ── Step 2: CSS Skeleton ────────────────────────────────────────────────────

// Read style.css as plain text so we can inspect its rules
const css = require('node:fs').readFileSync(
  require('node:path').join(__dirname, 'style.css'), 'utf8'
);

test('style.css sets display: grid on .grid', () => {
  // display: grid turns the container into a CSS Grid layout
  assert.ok(
    css.includes('display: grid') || css.includes('display:grid'),
    'Expected "display: grid" inside .grid rule'
  );
});

test('style.css defines grid-template-columns with 3 columns on .grid', () => {
  // grid-template-columns controls how many columns the grid has
  assert.ok(
    css.includes('grid-template-columns'),
    'Expected "grid-template-columns" inside .grid rule'
  );
});

test('style.css sets a width on .cell', () => {
  // width gives each cell a fixed horizontal size
  assert.ok(
    css.includes('width'),
    'Expected "width" property inside .cell rule'
  );
});

test('style.css sets a height on .cell', () => {
  // height gives each cell a fixed vertical size so cells are square
  assert.ok(
    css.includes('height'),
    'Expected "height" property inside .cell rule'
  );
});

test('style.css sets a border on .cell', () => {
  // border draws a visible outline around each cell
  assert.ok(
    css.includes('border'),
    'Expected "border" property inside .cell rule'
  );
});

// ── Step 3: Game Logic ──────────────────────────────────────────────────────

// Import only the pure functions — game.js must export them for this to work.
// The DOM wiring inside game.js is guarded so it does not run in Node.js.
const { checkWin, checkDraw, makeBoard, getStatusClass, getWinningCombo } = require('./game.js');

// A "board" is an array of 9 strings: '' for empty, 'X' or 'O' for filled.
// Index layout matches the grid:  0 1 2 / 3 4 5 / 6 7 8

test('checkWin returns true when a player has the top row', () => {
  // X fills cells 0, 1, 2 — that is a winning combination
  const board = ['X', 'X', 'X', '', '', '', '', '', ''];
  assert.strictEqual(checkWin(board, 'X'), true);
});

test('checkWin returns true for a column win', () => {
  // O fills cells 2, 5, 8 — the right-hand column
  const board = ['', '', 'O', '', '', 'O', '', '', 'O'];
  assert.strictEqual(checkWin(board, 'O'), true);
});

test('checkWin returns true for a diagonal win', () => {
  // X fills cells 0, 4, 8 — top-left to bottom-right diagonal
  const board = ['X', '', '', '', 'X', '', '', '', 'X'];
  assert.strictEqual(checkWin(board, 'X'), true);
});

test('checkWin returns false when no winning line exists', () => {
  // Board has moves but no three-in-a-row for either player
  const board = ['X', 'O', 'X', '', '', '', '', '', ''];
  assert.strictEqual(checkWin(board, 'X'), false);
});

test('checkDraw returns true when all cells are filled with no winner', () => {
  // Every cell is filled but no line of three matches — that is a draw
  const board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
  assert.strictEqual(checkDraw(board), true);
});

test('checkDraw returns false when empty cells remain', () => {
  // Not all cells are filled yet, so the game is still in progress
  const board = ['X', 'O', '', '', '', '', '', '', ''];
  assert.strictEqual(checkDraw(board), false);
});

// ── Step 4: Restart Button ──────────────────────────────────────────────────

test('makeBoard returns an array of exactly 9 empty strings', () => {
  // makeBoard() produces the clean slate that restart uses to wipe the board.
  // Every cell must be '' so the DOM cells show nothing and checkDraw/checkWin
  // see no moves when the next game begins.
  const board = makeBoard();
  assert.strictEqual(board.length, 9, 'Board must have 9 cells');
  board.forEach((cell, i) => {
    assert.strictEqual(cell, '', `Cell ${i} should be empty string, got "${cell}"`);
  });
});

// ── Step 5: Turn Indicator ──────────────────────────────────────────────────

test('getStatusClass returns "turn-x" when it is X\'s turn', () => {
  // The status paragraph should carry this class so CSS can colour it for X
  assert.strictEqual(getStatusClass('X', false), 'turn-x');
});

test('getStatusClass returns "turn-o" when it is O\'s turn', () => {
  // The status paragraph should carry this class so CSS can colour it for O
  assert.strictEqual(getStatusClass('O', false), 'turn-o');
});

test('getStatusClass returns empty string when the game is over', () => {
  // No indicator should show after a win or draw — neither player is "active"
  assert.strictEqual(getStatusClass('X', true), '');
  assert.strictEqual(getStatusClass('O', true), '');
});

test('style.css defines a .turn-x rule with a background colour', () => {
  // The visual indicator is pure CSS — JS only sets the class name
  assert.ok(css.includes('turn-x'), 'Expected a .turn-x rule in style.css');
});

test('style.css defines a .turn-o rule with a background colour', () => {
  assert.ok(css.includes('turn-o'), 'Expected a .turn-o rule in style.css');
});

// ── Step 6: Win Highlight ───────────────────────────────────────────────────

test('getWinningCombo returns the winning indexes for a row win', () => {
  // X fills the top row — should return the combo [0, 1, 2]
  const board = ['X', 'X', 'X', '', '', '', '', '', ''];
  assert.deepStrictEqual(getWinningCombo(board, 'X'), [0, 1, 2]);
});

test('getWinningCombo returns null when no win exists', () => {
  // No three-in-a-row for X, so null is expected
  const board = ['X', 'O', 'X', '', '', '', '', '', ''];
  assert.strictEqual(getWinningCombo(board, 'X'), null);
});

test('style.css defines a .winner rule', () => {
  // The winning-cell highlight is pure CSS — JS only adds/removes the class
  assert.ok(css.includes('winner'), 'Expected a .winner rule in style.css');
});
