# Tic Tac Toe

A simple browser-based Tic Tac Toe game built in plain HTML, CSS, and JavaScript.

## Step 1 — HTML Structure

`index.html` defines the skeleton of the page: a status paragraph that shows whose turn it is, a 3×3 grid of nine cell `<div>` elements (each labelled with a `data-index` from 0 to 8 so JavaScript can identify which was clicked), a restart button, and `<script>` and `<link>` tags that pull in the game logic and styles. No visual styling or behaviour lives in this file — it is purely structure.

## Step 2 — CSS Skeleton

`style.css` makes the board visible and clickable with the minimum possible rules. The `.grid` container uses `display: grid` with `grid-template-columns: repeat(3, 100px)` to create three equal columns — the nine cells then fill in automatically left-to-right, top-to-bottom. Each `.cell` is fixed at 100×100 pixels with a solid border so the squares are clearly visible. No colours, fonts, or decorative styles are added at this stage.

## Step 3 — Game Logic

`game.js` contains two layers. The first is pure logic: `checkWin(board, player)` scans all eight winning combinations and returns true if the given player owns all three cells in any of them, and `checkDraw(board)` returns true when every cell is filled. The second layer is DOM wiring, guarded by `typeof document !== 'undefined'` so it only runs in a browser — it listens for cell clicks, writes X or O into the clicked cell, calls the pure functions to decide the outcome, and updates the status paragraph accordingly. Separating the two layers makes the logic testable in Node.js without a browser.

## Step 4 — Restart Button

The restart button is always visible on the page so players can reset at any point — mid-game or after it ends. Clicking it calls `makeBoard()` to produce a fresh array of 9 empty strings, writes those values back into the DOM cells, resets the current player to X, clears the `gameOver` flag, and updates the status line to "Player X's turn". No page reload occurs — everything is reset in JavaScript.

## Step 6 — Win Highlight

When a win is detected, `getWinningCombo(board, player)` scans the eight winning combinations and returns the first matching array of three cell indexes (e.g. `[0, 1, 2]`) — or `null` if no win exists. The DOM layer calls this function immediately after a win is confirmed and adds the CSS class `winner` to each of the three matching cells. CSS applies a light-green background to `.winner` so the winning line stands out at a glance. Clicking restart removes the class from every cell so the board is completely clean before the next game begins.

## Win Streak Counter

A scoreboard above the board tracks cumulative wins for X and O across multiple games. The counters are declared outside the `restart()` function in `game.js`, so restarting the board never touches them — only a full page reload resets the scores to zero. The display is styled in Orbitron with cyan neon glow for X and magenta neon glow for O, using the same CSS colour variables as the marks on the board.

## Step 5 — Turn Indicator

After every move and after a restart, JavaScript calls `getStatusClass(player, gameOver)` and assigns the result to `statusEl.className`. That pure function returns `'turn-x'` for X's turn, `'turn-o'` for O's turn, and `''` when the game is over so no player appears active. CSS then applies a distinct background colour to each class — light blue for X, light red for O — making the current player immediately obvious without reading the text. Clicking it calls `makeBoard()` to produce a fresh array of 9 empty strings, writes those values back into the DOM cells, resets the current player to X, clears the `gameOver` flag, and updates the status line to "Player X's turn". No page reload occurs — everything is reset in JavaScript.
