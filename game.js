// Step 3: Game logic — turn tracking, click handling, win/draw detection

// The eight combinations of cell indexes that count as a win
const WIN_COMBOS = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left → bottom-right
  [2, 4, 6], // diagonal top-right → bottom-left
];

// board is an array of 9 strings: '' for empty, 'X' or 'O' for filled.
// These pure functions take the board as a plain array so they work in
// both the browser and Node.js (where there is no DOM).

// Returns true if the given player has three in a row anywhere on the board
function checkWin(board, player) {
  return WIN_COMBOS.some(([a, b, c]) =>
    board[a] === player &&
    board[b] === player &&
    board[c] === player
  );
}

// Returns true when every cell is filled (used to detect a draw)
function checkDraw(board) {
  return board.every(cell => cell !== '');
}

// Returns a fresh board of 9 empty strings — used by restart to wipe state
function makeBoard() {
  return ['', '', '', '', '', '', '', '', ''];
}

// Returns the CSS class name for the status paragraph based on whose turn it is.
// Returns '' when the game is over so neither player appears active.
function getStatusClass(player, gameOver) {
  if (gameOver) return '';
  return player === 'X' ? 'turn-x' : 'turn-o';
}

// Returns the winning combination array (e.g. [0, 1, 2]) if the given player
// has won, or null if no winning line exists.
function getWinningCombo(board, player) {
  return WIN_COMBOS.find(([a, b, c]) =>
    board[a] === player && board[b] === player && board[c] === player
  ) || null;
}

// Export the pure functions so game.test.js can import and test them
if (typeof module !== 'undefined') {
  module.exports = { checkWin, checkDraw, makeBoard, getStatusClass, getWinningCombo };
}

// ── DOM wiring ──────────────────────────────────────────────────────────────
// Everything below touches the browser DOM and must not run in Node.js.
// The typeof check acts as a gate: document exists in a browser, not in Node.

if (typeof document !== 'undefined') {

  // Grab the elements we need from the HTML
  const cells = document.querySelectorAll('.cell');   // all 9 cell divs
  const statusEl = document.getElementById('status'); // the status paragraph

  // Scoreboard elements — the spans whose text content shows the win count
  const winsXEl = document.getElementById('wins-x');
  const winsOEl = document.getElementById('wins-o');

  // Win counters — these are declared outside restart() so they survive
  // across games. Restart only resets the board, not the scores.
  let winsX = 0;
  let winsO = 0;

  // Track whose turn it is and whether the game is still going
  let currentPlayer = 'X';
  let gameOver = false;

  // Build the board array from the current text content of each cell
  function getBoard() {
    return [...cells].map(cell => cell.textContent);
  }

  // Handle a click on any cell
  function handleClick(event) {
    const cell = event.target;

    // Ignore the click if the game is over or the cell is already filled
    if (gameOver || cell.textContent !== '') return;

    // Write the current player's mark into the clicked cell,
    // and add a CSS class so Step 3 can colour X and O differently.
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === 'X' ? 'mark-x' : 'mark-o');

    // Read the updated board and check for win or draw
    const board = getBoard();

    if (checkWin(board, currentPlayer)) {
      statusEl.textContent = `Player ${currentPlayer} wins!`;
      gameOver = true;
      // Highlight the three winning cells
      const combo = getWinningCombo(board, currentPlayer);
      combo.forEach(i => cells[i].classList.add('winner'));
      // Increment the winner's score and update the scoreboard display
      if (currentPlayer === 'X') {
        winsX++;
        winsXEl.textContent = winsX;
      } else {
        winsO++;
        winsOEl.textContent = winsO;
      }
    } else if (checkDraw(board)) {
      statusEl.textContent = "It's a draw!";
      gameOver = true;
    } else {
      // Flip the current player and update the status line
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      statusEl.textContent = `Player ${currentPlayer}'s turn`;
    }

    // Update the visual indicator — getStatusClass returns '' when game is over
    statusEl.className = getStatusClass(currentPlayer, gameOver);
  }

  // Attach the click handler to every cell
  cells.forEach(cell => cell.addEventListener('click', handleClick));

  // Step 4: Restart button — resets board state without reloading the page
  const restartBtn = document.getElementById('restart');

  function restart() {
    // Use makeBoard() to get the clean state, then write it back into the DOM
    const fresh = makeBoard();
    cells.forEach((cell, i) => {
      cell.textContent = fresh[i];
      cell.classList.remove('winner', 'mark-x', 'mark-o'); // clear all visual state
    });

    // Reset state variables back to the start of a new game
    currentPlayer = 'X';
    gameOver = false;

    // Put the status line back to the opening message
    statusEl.textContent = "Player X's turn";

    // Reset the visual indicator to X's colour
    statusEl.className = getStatusClass('X', false);
  }

  restartBtn.addEventListener('click', restart);
}
