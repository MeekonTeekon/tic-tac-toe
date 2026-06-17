## Spec

### Step 1 — Foundation & Palette
- [x] Import the "Orbitron" Google Font and define all design tokens as CSS custom properties on `:root`, then apply the deep navy background and base font to the entire page.
The custom properties should cover the full palette: `--bg` (deep navy, e.g. `#0a0e1a`), `--grid-glow` (muted white-blue, e.g. `#7ecfff`), `--cyan` and `--cyan-glow` for X, `--magenta` and `--magenta-glow` for O, and `--text` (off-white). Centralising everything here means later steps only reference variables, making it trivial to tweak individual values without hunting through the file.

### Step 2 — Board & Grid
- [x] Restyle the `.grid` container and `.cell` elements to fill the viewport centred, replace the plain black borders with neon grid lines, and remove borders from the outer edges so only the internal dividers are visible.
The grid lines should use `box-shadow` and `border-color` set to `var(--grid-glow)` with a soft `text-shadow`-style glow effect. Cell size should increase to ~120–140 px to give the marks room to breathe. The `.cell` cursor should become `pointer` and a subtle brightness lift on `:hover` (for empty cells only) will hint interactivity without disrupting the aesthetic.

### Step 3 — Pieces, Status & Button
- [x] Style the X and O marks with their respective cyan and magenta colours and neon `text-shadow` glows, update the `.turn-x` / `.turn-o` and `.winner` classes to use glowing text rather than background tints, and fully restyle the `#restart` button with a dark body, neon border, glow, and a brightening `transform: scale(1.05)` hover state.
The status paragraph (`#status`) should inherit `Orbitron`, render in the active player's colour via the `.turn-x` / `.turn-o` classes, and display a strong glow when showing a win message. The restart button text, border colour, and glow should all use `var(--cyan)` as a neutral default, consistent with X going first. Remove the placeholder pastel colours introduced in the original CSS entirely.

### Step 4 — Animations
- [x] Add four keyframe animations — a board fade-in on load, a scale-pop for newly placed pieces, a pulse for winning cells, and a smooth hover transition on the restart button — then wire each one to the correct selector.
The fade-in (`@keyframes fadeIn`) runs once on `.grid` at page load (~400 ms, `ease-out`). The scale-pop (`@keyframes popIn`) triggers on `.cell` text appearing and runs under 200 ms. The win pulse (`@keyframes winPulse`) applies to `.winner` cells and loops, alternating between the winner's full-strength glow and a dimmed state. All interaction animations (pop, hover) must complete in under 300 ms to stay snappy. The JS already adds/removes the `winner` class, so no JavaScript changes are needed for this step.
