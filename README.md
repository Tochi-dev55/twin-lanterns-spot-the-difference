# Twin Lanterns — Spot the Difference

An original spot-the-difference game for the make.fun bounty
"Make the best spot the difference game".

Four hand-drawn canvas scenes — a harbor at dusk, a morning market, a
night garden observatory, and a winter village — each shown as a pair of near-identical pictures.
Click a difference in either picture to ring it in both. Wrong clicks cost
five seconds, hints ring one hiding difference, and every scene is against
the clock. Keyboard play: arrows move the marker, Enter marks, Tab switches
picture, H hints, R restarts, M mutes. All art and sound are generated in
code; the game runs offline from static files with no network requests.

- Play: serve `game/` with any static server and open `index.html`.
- Hand in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies the game and
  screenshots to `out/` and writes `out/dossier.json`.

Source layout: `game/src/scenes.js` (scene and difference data),
`game/src/draw.js` (the painter), `game/src/main.js` (rules, input, HUD),
`game/src/audio.js` (synthesized chimes).
