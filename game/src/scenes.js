// The four scenes: metadata plus where each hidden difference sits.
// Coordinates are inside one picture panel (580 x 520). draw.js paints the
// scene twice; the right-hand panel applies each difference by its id.
export const PANEL = { w: 580, h: 520 };

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    sub: 'Lanterns are lit, the tide is in — seven things have shifted.',
    seconds: 150,
    diffs: [
      { id: 'lighthouse-stripe', x: 498, y: 158, r: 36, label: 'the lighthouse stripe' },
      { id: 'sail-colour', x: 168, y: 322, r: 44, label: 'the big sail' },
      { id: 'missing-bird', x: 168, y: 64, r: 28, label: 'a missing gull' },
      { id: 'lantern-glow', x: 302, y: 212, r: 28, label: 'one lantern’s glow' },
      { id: 'lit-window', x: 92, y: 262, r: 26, label: 'a cottage window' },
      { id: 'buoy-stripes', x: 518, y: 452, r: 30, label: 'the buoy’s stripes' },
      { id: 'dock-cat', x: 392, y: 468, r: 30, label: 'the dock cat' },
    ],
  },
  {
    id: 'market',
    name: 'Market Morning',
    sub: 'Stalls up, bunting out — eight details are not as they were.',
    seconds: 180,
    diffs: [
      { id: 'awning-stripes', x: 148, y: 206, r: 42, label: 'the awning stripes' },
      { id: 'missing-balloon', x: 502, y: 108, r: 32, label: 'a missing balloon' },
      { id: 'clock-hands', x: 428, y: 148, r: 32, label: 'the tower clock' },
      { id: 'apple-pile', x: 118, y: 398, r: 38, label: 'the apple pile' },
      { id: 'bunting-flag', x: 261, y: 104, r: 28, label: 'one bunting flag' },
      { id: 'missing-pigeon', x: 352, y: 468, r: 28, label: 'a missing pigeon' },
      { id: 'stall-sign', x: 375, y: 312, r: 30, label: 'the stall sign' },
      { id: 'jar-lid', x: 482, y: 388, r: 28, label: 'a jar lid' },
    ],
  },
  {
    id: 'garden',
    name: 'The Night Garden',
    sub: 'Fireflies, an owl, and a telescope — nine quiet changes.',
    seconds: 210,
    diffs: [
      { id: 'moon-crescent', x: 96, y: 92, r: 38, label: 'the crescent moon' },
      { id: 'bright-star', x: 300, y: 68, r: 26, label: 'the bright star' },
      { id: 'owl-eyes', x: 472, y: 208, r: 30, label: 'the owl’s eyes' },
      { id: 'flower-patch', x: 122, y: 448, r: 36, label: 'the flower patch' },
      { id: 'telescope-angle', x: 392, y: 278, r: 42, label: 'the telescope' },
      { id: 'fireflies', x: 222, y: 358, r: 32, label: 'the fireflies' },
      { id: 'dome-window', x: 432, y: 330, r: 28, label: 'the dome window' },
      { id: 'ringed-planet', x: 512, y: 92, r: 32, label: 'the ringed planet' },
      { id: 'mushroom-spots', x: 520, y: 468, r: 30, label: 'the mushroom spots' },
    ],
  },
  {
    id: 'winter',
    name: 'Winter Village',
    sub: 'Snowfall, string lights and a snowman — ten frosty changes.',
    seconds: 240,
    diffs: [
      { id: 'snowman-scarf', x: 140, y: 342, r: 30, label: 'the snowman’s scarf' },
      { id: 'cabin-window', x: 420, y: 302, r: 28, label: 'the cabin window' },
      { id: 'pine-star', x: 520, y: 148, r: 28, label: 'the pine-top star' },
      { id: 'chimney-smoke', x: 472, y: 188, r: 30, label: 'the chimney smoke' },
      { id: 'sled-colour', x: 298, y: 468, r: 34, label: 'the sled' },
      { id: 'gift-ribbon', x: 222, y: 458, r: 28, label: 'the gift ribbon' },
      { id: 'snow-rabbit', x: 362, y: 430, r: 28, label: 'the snow rabbit' },
      { id: 'winter-moon', x: 92, y: 82, r: 34, label: 'the winter moon' },
      { id: 'string-light', x: 290, y: 212, r: 26, label: 'one string light' },
      { id: 'pond-fish', x: 472, y: 470, r: 30, label: 'the fish under the ice' },
    ],
  },
];
