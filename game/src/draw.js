// Paints each scene twice: once as it should be, once with the hidden
// differences applied (alt = true). Pure canvas vector art, no images.
import { PANEL } from './scenes.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke();
}
function sky(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PANEL.h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL.w, PANEL.h);
}
function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 22], [24, -6, 17], [46, 0, 20], [23, 7, 19]]) {
    c.beginPath();
    c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    c.fill();
  }
}
function bird(c, x, y, s, stroke) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke;
  c.lineWidth = 2.4 * s;
  c.lineCap = 'round';
  c.stroke();
}
function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
function lantern(c, x, y, glow) {
  circ(c, x, y, 13, glow);
  rr(c, x - 6, y - 9, 12, 18, 5);
  c.fillStyle = '#fff3c4';
  c.fill();
  c.strokeStyle = '#5b3a1e';
  c.lineWidth = 1.6;
  c.stroke();
  line(c, x, y - 15, x, y - 9, '#3a2a18', 2);
}
function house(c, x, y, w, h, wall, roof, litWindows) {
  c.fillStyle = wall;
  c.fillRect(x, y, w, h);
  tri(c, x - 6, y, x + w + 6, y, x + w / 2, y - h * 0.52, roof);
  c.fillStyle = '#4a3220';
  c.fillRect(x + w / 2 - 8, y + h - 30, 16, 30);
  litWindows.forEach((lit, i) => {
    const wx = x + 10 + i * (w - 34);
    c.fillStyle = lit ? '#ffd98a' : '#2c3550';
    c.fillRect(wx, y + 14, 15, 18);
    c.strokeStyle = 'rgba(0,0,0,.35)';
    c.lineWidth = 1.4;
    c.strokeRect(wx, y + 14, 15, 18);
    line(c, wx + 7.5, y + 14, wx + 7.5, y + 32, 'rgba(0,0,0,.3)', 1.2);
  });
}
function boat(c, x, y, s, sail, hull) {
  line(c, x, y - 92 * s, x, y, '#4a3220', 3.4 * s);
  tri(c, x + 4 * s, y - 90 * s, x + 4 * s, y - 8 * s, x + 52 * s, y - 8 * s, sail);
  tri(c, x - 4 * s, y - 78 * s, x - 4 * s, y - 8 * s, x - 38 * s, y - 8 * s, '#f4ead8');
  tri(c, x, y - 96 * s, x, y - 82 * s, x + 20 * s, y - 89 * s, '#e4572e');
  c.beginPath();
  c.moveTo(x - 46 * s, y);
  c.lineTo(x + 58 * s, y);
  c.lineTo(x + 42 * s, y + 20 * s);
  c.lineTo(x - 30 * s, y + 20 * s);
  c.closePath();
  c.fillStyle = hull;
  c.fill();
}
function tree(c, x, y, s, leaf) {
  c.fillStyle = '#4a3220';
  c.fillRect(x - 5 * s, y - 46 * s, 10 * s, 46 * s);
  circ(c, x, y - 78 * s, 34 * s, leaf);
  circ(c, x - 26 * s, y - 56 * s, 24 * s, leaf);
  circ(c, x + 26 * s, y - 56 * s, 24 * s, leaf);
}
function flower(c, x, y, petal) {
  line(c, x, y, x, y - 14, '#2e7d4f', 2);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circ(c, x + Math.cos(a) * 6, y - 18 + Math.sin(a) * 6, 5, petal);
  }
  circ(c, x, y - 18, 4, '#ffd98a');
}

// ---- Scene 1: Harbor at Dusk -------------------------------------------
function paintHarbor(c, alt, t) {
  sky(c, '#2b2a5e', '#e8836b');
  circ(c, 86, 84, 34, '#ffb37a');
  circ(c, 86, 84, 48, 'rgba(255,179,122,.25)');
  cloud(c, 170, 66, 1, 'rgba(255,205,190,.75)');
  cloud(c, 360, 44, 0.8, 'rgba(255,205,190,.6)');
  cloud(c, 40, 150, 0.7, 'rgba(120,90,140,.55)');
  bird(c, 118, 88, 1.1, '#2c2440');
  if (!alt) bird(c, 168, 64, 0.85, '#2c2440'); // difference: a gull is gone
  bird(c, 250, 104, 0.95, '#2c2440');
  bird(c, 330, 78, 0.8, '#2c2440');
  // distant hills
  c.fillStyle = '#4a3a6e';
  c.beginPath();
  c.moveTo(0, 300);
  c.quadraticCurveTo(120, 238, 250, 292);
  c.quadraticCurveTo(380, 238, 580, 296);
  c.lineTo(580, 340);
  c.lineTo(0, 340);
  c.fill();
  // cottages
  house(c, 52, 238, 82, 74, '#f2d8b8', '#8c3b2e', [!alt, true]); // difference: window dark
  house(c, 150, 252, 70, 60, '#d9e4f2', '#3e5c76', [true, false]);
  house(c, 236, 242, 76, 70, '#f6e7c9', '#6e4a8c', [false, true]);
  // lighthouse
  c.fillStyle = '#5a4a72';
  c.beginPath();
  c.moveTo(438, 340);
  c.quadraticCurveTo(498, 292, 562, 340);
  c.lineTo(562, 360);
  c.lineTo(438, 360);
  c.fill();
  for (let i = 0; i < 5; i++) {
    const y = 128 + i * 36;
    const wTop = 21 - i * 0.8;
    c.beginPath();
    c.moveTo(498 - wTop, y);
    c.lineTo(498 + wTop, y);
    c.lineTo(498 + wTop + 2.4, y + 36);
    c.lineTo(498 - wTop - 2.4, y + 36);
    c.closePath();
    c.fillStyle = i % 2 === 0 ? (alt ? '#2e8c7a' : '#d64541') : '#f6efe2'; // difference: stripe colour
    c.fill();
  }
  rr(c, 478, 104, 40, 26, 4);
  c.fillStyle = '#ffd98a';
  c.fill();
  tri(c, 472, 106, 524, 106, 498, 78, '#33304f');
  c.fillStyle = 'rgba(255,217,138,.20)';
  tri(c, 478, 112, 300, 66, 318, 150, 'rgba(255,217,138,.16)');
  // water
  const wg = c.createLinearGradient(0, 340, 0, 520);
  wg.addColorStop(0, '#31577e');
  wg.addColorStop(1, '#1d3350');
  c.fillStyle = wg;
  c.fillRect(0, 340, 580, 180);
  c.strokeStyle = 'rgba(255,205,170,.5)';
  c.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const y = 356 + i * 6.4;
    const x = ((i * 83) % 520) + 18 + Math.sin(t / 900 + i) * 4;
    line(c, x, y, x + 26 + (i % 4) * 8, y, 'rgba(255,205,170,.42)', 2);
  }
  // string of lanterns over the dock
  c.beginPath();
  c.moveTo(196, 196);
  c.quadraticCurveTo(302, 238, 408, 196);
  c.strokeStyle = 'rgba(40,26,40,.8)';
  c.lineWidth = 2;
  c.stroke();
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const x = 196 + u * 212;
    const y = 196 + Math.sin(u * Math.PI) * 26 + 8;
    const isDiff = i === 3;
    lantern(c, x, y, isDiff && alt ? 'rgba(120,220,255,.55)' : 'rgba(255,190,90,.5)'); // difference: glow
  }
  // boats
  boat(c, 168, 398, 1.05, alt ? '#7a4fd0' : '#f2b33d', '#7a3b2e'); // difference: sail colour
  boat(c, 330, 372, 0.72, '#e4572e', '#2e5c6e');
  boat(c, 452, 408, 0.58, '#f4ead8', '#4a5d23');
  // dock
  c.fillStyle = '#6e4a2f';
  c.fillRect(0, 486, 580, 34);
  c.fillStyle = 'rgba(0,0,0,.22)';
  for (let x = 8; x < 580; x += 44) c.fillRect(x, 486, 3, 34);
  for (const x of [70, 250, 430]) {
    c.fillStyle = '#54371f';
    c.fillRect(x, 452, 12, 52);
    circ(c, x + 6, 452, 8, '#6e4a2f');
  }
  // crates and barrels
  c.fillStyle = '#a97c50';
  c.fillRect(28, 448, 38, 38);
  c.strokeStyle = '#7a5636';
  c.lineWidth = 2.4;
  c.strokeRect(28, 448, 38, 38);
  line(c, 28, 448, 66, 486, '#7a5636', 2.4);
  line(c, 66, 448, 28, 486, '#7a5636', 2.4);
  rr(c, 500, 442, 34, 44, 8);
  c.fillStyle = '#8c6239';
  c.fill();
  line(c, 500, 456, 534, 456, '#5f3f22', 3);
  line(c, 500, 472, 534, 472, '#5f3f22', 3);
  // buoy
  circ(c, 518, 452, 17, '#f6efe2');
  c.save();
  c.beginPath();
  c.arc(518, 452, 17, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = '#d64541';
  if (alt) { // difference: horizontal bands become vertical
    c.fillRect(506, 432, 9, 42);
    c.fillRect(524, 432, 9, 42);
  } else {
    c.fillRect(498, 440, 42, 9);
    c.fillRect(498, 458, 42, 9);
  }
  c.restore();
  // dock cat (difference: present only on the left)
  if (!alt) {
    c.fillStyle = '#241d33';
    c.beginPath();
    c.ellipse(392, 474, 17, 12, 0, 0, Math.PI * 2);
    c.fill();
    circ(c, 406, 460, 10, '#241d33');
    tri(c, 399, 454, 401, 443, 407, 452, '#241d33');
    tri(c, 408, 452, 414, 443, 415, 455, '#241d33');
    c.beginPath();
    c.arc(376, 462, 13, Math.PI * 0.9, Math.PI * 1.9);
    c.strokeStyle = '#241d33';
    c.lineWidth = 5;
    c.stroke();
    circ(c, 403, 459, 1.8, '#ffd98a');
    circ(c, 410, 459, 1.8, '#ffd98a');
  }
}

// ---- Scene 2: Market Morning -------------------------------------------
function stall(c, x, y, w, stripeA, stripeB, signAlt) {
  c.fillStyle = '#8c6239';
  c.fillRect(x, y + 70, w, 86);
  c.fillStyle = '#a97c50';
  c.fillRect(x - 6, y + 62, w + 12, 12);
  for (const px of [x + 4, x + w - 10]) {
    c.fillStyle = '#6e4a2f';
    c.fillRect(px, y, 7, 156);
  }
  // striped awning
  for (let i = 0; i < 8; i++) {
    const sx = x - 12 + i * ((w + 24) / 8);
    c.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    c.beginPath();
    c.moveTo(sx, y + 26);
    c.lineTo(sx + (w + 24) / 8, y + 26);
    c.lineTo(sx + (w + 24) / 8 - 7, y - 16);
    c.lineTo(sx + 7, y - 16);
    c.closePath();
    c.fill();
    circ(c, sx + (w + 24) / 16, y + 26, (w + 24) / 16, i % 2 === 0 ? stripeA : stripeB);
  }
  if (signAlt !== undefined) {
    rr(c, x + w / 2 - 20, y + 86, 40, 40, 6);
    c.fillStyle = '#fdf6e3';
    c.fill();
    c.strokeStyle = '#8c6239';
    c.lineWidth = 2.4;
    c.stroke();
    if (signAlt) {
      // difference: the sun sign becomes a moon
      circ(c, x + w / 2, y + 106, 11, '#3e5c76');
      circ(c, x + w / 2 + 7, y + 101, 9, '#fdf6e3');
    } else {
      circ(c, x + w / 2, y + 106, 9, '#f2b33d');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        line(c, x + w / 2 + Math.cos(a) * 12, y + 106 + Math.sin(a) * 12,
          x + w / 2 + Math.cos(a) * 16, y + 106 + Math.sin(a) * 16, '#e4572e', 2.4);
      }
    }
  }
}
function fruitPile(c, x, y, colour) {
  c.fillStyle = '#a97c50';
  c.fillRect(x - 44, y + 16, 88, 30);
  c.strokeStyle = '#7a5636';
  c.lineWidth = 2.4;
  c.strokeRect(x - 44, y + 16, 88, 30);
  const rows = [5, 4, 3];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      const fx = x - (n - 1) * 11 + i * 22;
      const fy = y + 12 - row * 17;
      circ(c, fx, fy, 11, colour);
      circ(c, fx - 3, fy - 4, 3.4, 'rgba(255,255,255,.55)');
      line(c, fx, fy - 11, fx + 3, fy - 16, '#4a3220', 2);
    }
  });
}
function paintMarket(c, alt, t) {
  sky(c, '#8fd0f2', '#fdf3d8');
  circ(c, 74, 70, 30, '#ffd23d');
  circ(c, 74, 70, 44, 'rgba(255,210,61,.28)');
  cloud(c, 180, 58, 0.95, 'rgba(255,255,255,.92)');
  cloud(c, 330, 92, 0.75, 'rgba(255,255,255,.85)');
  bird(c, 250, 140, 0.8, '#3e5c76');
  bird(c, 310, 160, 0.7, '#3e5c76');
  // rooftops behind
  house(c, 16, 196, 92, 86, '#f6e7c9', '#c95d3b', [false, true]);
  house(c, 470, 206, 96, 76, '#d9e4f2', '#3e5c76', [true, false]);
  // clock tower
  c.fillStyle = '#e8dcc4';
  c.fillRect(402, 108, 54, 174);
  tri(c, 394, 110, 464, 110, 429, 58, '#8c3b2e');
  circ(c, 428, 148, 25, '#fdf6e3');
  c.strokeStyle = '#6e4a2f';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(428, 148, 25, 0, Math.PI * 2);
  c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 428 + Math.cos(a) * 19, 148 + Math.sin(a) * 19, 1.8, '#6e4a2f');
  }
  // difference: the clock tells a different time
  const hourA = alt ? -0.4 : -2.2;
  const minA = alt ? 2.4 : 0.5;
  line(c, 428, 148, 428 + Math.cos(hourA) * 12, 148 + Math.sin(hourA) * 12, '#33304f', 4);
  line(c, 428, 148, 428 + Math.cos(minA) * 18, 148 + Math.sin(minA) * 18, '#33304f', 3);
  circ(c, 428, 148, 3.4, '#d64541');
  rr(c, 416, 226, 26, 56, 12);
  c.fillStyle = '#6e4a2f';
  c.fill();
  // bunting across the square
  const flagColours = ['#e4572e', '#f2b33d', '#2e8c7a', '#7a4fd0', '#d64541'];
  for (const [x1, x2, sag] of [[30, 290, 44], [290, 550, 44]]) {
    c.beginPath();
    c.moveTo(x1, 84);
    c.quadraticCurveTo((x1 + x2) / 2, 84 + sag * 2, x2, 84);
    c.strokeStyle = 'rgba(90,60,40,.75)';
    c.lineWidth = 2;
    c.stroke();
    for (let i = 1; i < 9; i++) {
      const u = i / 9;
      const x = x1 + (x2 - x1) * u;
      const y = 84 + Math.sin(u * Math.PI) * sag + 2;
      const isDiff = x1 === 30 && i === 8;
      tri(c, x - 11, y, x + 11, y, x, y + 24,
        isDiff && alt ? '#2e8c7a' : flagColours[i % flagColours.length]); // difference: flag colour
    }
  }
  // ground
  c.fillStyle = '#e9d9b8';
  c.fillRect(0, 430, 580, 90);
  c.fillStyle = 'rgba(160,120,80,.35)';
  for (let i = 0; i < 14; i++) {
    c.beginPath();
    c.ellipse(30 + i * 42, 462 + (i % 3) * 20, 17, 6, 0, 0, Math.PI * 2);
    c.fill();
  }
  // stalls
  stall(c, 62, 196, 172, alt ? '#2e8c7a' : '#d64541', '#fdf6e3'); // difference: awning stripes
  stall(c, 300, 206, 150, '#3e5c76', '#fdf6e3', alt); // difference: sign sun/moon
  // goods
  fruitPile(c, 118, 382, alt ? '#7ac74f' : '#d64541'); // difference: apples turn green
  fruitPile(c, 196, 382, '#f28c28');
  // jars on the right stall
  [452, 482, 512].forEach((jx, i) => {
    rr(c, jx - 13, 384, 26, 44, 7);
    c.fillStyle = ['#f2b33d', '#c95d8c', '#7ac74f'][i];
    c.fill();
    rr(c, jx - 14, 374, 28, 12, 4);
    c.fillStyle = i === 1 && alt ? '#7a4fd0' : '#8c3b2e'; // difference: jar lid
    c.fill();
    circ(c, jx - 4, 400, 4, 'rgba(255,255,255,.6)');
  });
  // bread loaves
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.ellipse(330 + i * 34, 414, 16, 10, 0, 0, Math.PI * 2);
    c.fillStyle = '#d9a05b';
    c.fill();
    line(c, 322 + i * 34, 408, 330 + i * 34, 404, '#a97c50', 2);
  }
  // balloons (difference: one is missing)
  const balloons = alt
    ? [[478, 84, '#f2b33d'], [530, 128, '#2e8c7a']]
    : [[478, 84, '#f2b33d'], [502, 108, '#d64541'], [530, 128, '#2e8c7a']];
  for (const [bx, by, col] of balloons) {
    c.beginPath();
    c.ellipse(bx, by, 19, 24, 0, 0, Math.PI * 2);
    c.fillStyle = col;
    c.fill();
    circ(c, bx - 6, by - 9, 5, 'rgba(255,255,255,.65)');
    c.beginPath();
    c.moveTo(bx, by + 26);
    c.quadraticCurveTo(bx + 8, by + 62, bx - 4, by + 96);
    c.strokeStyle = 'rgba(90,60,40,.7)';
    c.lineWidth = 1.6;
    c.stroke();
  }
  // pigeons (difference: one is missing)
  const pigeons = alt ? [[300, 478], [408, 492]] : [[300, 478], [352, 468], [408, 492]];
  for (const [px, py] of pigeons) {
    const bob = Math.sin(t / 300 + px) * 1.6;
    c.beginPath();
    c.ellipse(px, py + bob, 15, 10, -0.25, 0, Math.PI * 2);
    c.fillStyle = '#8a93a8';
    c.fill();
    circ(c, px + 13, py - 8 + bob, 7, '#6e7a96');
    tri(c, px + 19, py - 8 + bob, px + 27, py - 6 + bob, px + 19, py - 4 + bob, '#f28c28');
    tri(c, px - 14, py - 2 + bob, px - 27, py - 9 + bob, px - 24, py + 4 + bob, '#6e7a96');
    circ(c, px + 15, py - 10 + bob, 1.7, '#241d33');
    line(c, px - 3, py + 9, px - 3, py + 16, '#c95d3b', 2);
    line(c, px + 4, py + 9, px + 4, py + 16, '#c95d3b', 2);
  }
  // a cat asleep on a crate
  c.fillStyle = '#a97c50';
  c.fillRect(492, 452, 62, 40);
  c.strokeStyle = '#7a5636';
  c.lineWidth = 2.4;
  c.strokeRect(492, 452, 62, 40);
  c.beginPath();
  c.ellipse(523, 444, 24, 12, 0, 0, Math.PI * 2);
  c.fillStyle = '#e8833a';
  c.fill();
  circ(c, 544, 438, 10, '#e8833a');
  tri(c, 537, 432, 539, 422, 545, 430, '#e8833a');
  tri(c, 546, 430, 552, 422, 553, 433, '#e8833a');
  line(c, 540, 439, 545, 439, '#7a3b1e', 2);
}

// ---- Scene 3: The Night Garden -----------------------------------------
function paintGarden(c, alt, t) {
  sky(c, '#141b3d', '#2e4a5e');
  // stars (difference: the bright one is gone)
  const stars = [[60, 180], [150, 60], [210, 130], [380, 52], [440, 150], [540, 190], [260, 200], [90, 260], [500, 260]];
  stars.forEach(([x, y], i) => {
    const tw = 0.65 + 0.35 * Math.sin(t / 500 + i * 1.7);
    circ(c, x, y, 2.2, `rgba(255,246,214,${tw})`);
  });
  if (!alt) star(c, 300, 68, 13, '#ffe9a8');
  // crescent moon (difference: it faces the other way)
  circ(c, 96, 92, 34, '#f6e7b8');
  circ(c, alt ? 78 : 114, 80, 30, '#1a2148');
  // ringed planet (difference: the ring is gone)
  circ(c, 512, 92, 19, '#e8a2c0');
  circ(c, 505, 85, 5, 'rgba(255,255,255,.55)');
  if (!alt) {
    c.beginPath();
    c.ellipse(512, 96, 36, 10, -0.35, 0, Math.PI * 2);
    c.strokeStyle = '#ffd98a';
    c.lineWidth = 5;
    c.stroke();
  }
  // hills and ground
  c.fillStyle = '#1f3d33';
  c.beginPath();
  c.moveTo(0, 380);
  c.quadraticCurveTo(160, 322, 330, 372);
  c.quadraticCurveTo(470, 330, 580, 376);
  c.lineTo(580, 520);
  c.lineTo(0, 520);
  c.fill();
  c.fillStyle = '#26503f';
  c.fillRect(0, 446, 580, 74);
  // observatory dome
  c.fillStyle = '#3d4a6e';
  c.fillRect(376, 330, 128, 116);
  c.beginPath();
  c.arc(440, 330, 64, Math.PI, 0);
  c.fillStyle = '#8a93b8';
  c.fill();
  c.beginPath();
  c.arc(440, 330, 64, Math.PI, 0);
  c.strokeStyle = 'rgba(20,24,48,.5)';
  c.lineWidth = 2.4;
  c.stroke();
  for (let i = 1; i < 4; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    line(c, 440, 330, 440 + Math.cos(a) * 64, 330 + Math.sin(a) * 64, 'rgba(20,24,48,.35)', 2);
  }
  // dome slit and telescope (difference: it points lower)
  c.save();
  c.translate(358, 298);
  c.rotate(alt ? -0.18 : -0.62);
  rr(c, -8, -14, 108, 27, 13);
  c.fillStyle = '#d9b45b';
  c.fill();
  rr(c, 84, -17, 22, 33, 8);
  c.fillStyle = '#8c6239';
  c.fill();
  rr(c, -26, -9, 20, 17, 6);
  c.fillStyle = '#6e4a2f';
  c.fill();
  c.restore();
  line(c, 358, 312, 336, 380, '#54371f', 6);
  line(c, 358, 312, 382, 380, '#54371f', 6);
  line(c, 358, 312, 358, 384, '#54371f', 6);
  // dome window (difference: lit or dark)
  rr(c, 418, 314, 28, 32, 12);
  c.fillStyle = alt ? '#1c2440' : '#ffd98a';
  c.fill();
  c.strokeStyle = '#2c3550';
  c.lineWidth = 2.4;
  c.stroke();
  rr(c, 424, 392, 32, 54, 14);
  c.fillStyle = '#2c3550';
  c.fill();
  circ(c, 448, 420, 3, '#ffd98a');
  // trees and the owl (difference: eyes open or shut)
  tree(c, 472, 330, 1.25, '#1d4a38');
  tree(c, 70, 392, 1.05, '#1d4a38');
  tree(c, 180, 356, 0.8, '#26503f');
  line(c, 440, 238, 508, 224, '#4a3220', 7);
  c.beginPath();
  c.ellipse(472, 208, 17, 22, 0, 0, Math.PI * 2);
  c.fillStyle = '#8c6239';
  c.fill();
  c.beginPath();
  c.ellipse(472, 216, 11, 14, 0, 0, Math.PI * 2);
  c.fillStyle = '#e8dcc4';
  c.fill();
  tri(c, 458, 192, 460, 178, 468, 190, '#8c6239');
  tri(c, 476, 190, 484, 178, 486, 192, '#8c6239');
  if (alt) {
    line(c, 459, 202, 468, 202, '#241d33', 2.6);
    line(c, 476, 202, 485, 202, '#241d33', 2.6);
  } else {
    circ(c, 464, 202, 6, '#fdf6e3');
    circ(c, 480, 202, 6, '#fdf6e3');
    circ(c, 464, 202, 3, '#241d33');
    circ(c, 480, 202, 3, '#241d33');
  }
  tri(c, 468, 210, 476, 210, 472, 216, '#f28c28');
  // fence
  c.fillStyle = '#5f4630';
  for (let x = 12; x < 360; x += 34) {
    c.fillRect(x, 404, 9, 52);
    tri(c, x - 1, 404, x + 10, 404, x + 4.5, 394, '#5f4630');
  }
  c.fillRect(0, 420, 366, 7);
  c.fillRect(0, 442, 366, 7);
  // path lanterns
  for (const [x, y] of [[150, 470], [258, 486], [368, 472]]) {
    line(c, x, y + 26, x, y, '#3a2a18', 4);
    lantern(c, x, y - 6, 'rgba(255,190,90,.45)');
  }
  // fireflies (difference: the cluster thins out)
  const flies = alt
    ? [[206, 344], [240, 372]]
    : [[200, 338], [222, 358], [244, 340], [214, 380], [238, 378], [226, 330]];
  flies.forEach(([x, y], i) => {
    const dx = Math.sin(t / 700 + i * 2.1) * 7;
    const dy = Math.cos(t / 600 + i * 1.6) * 6;
    circ(c, x + dx, y + dy, 7, 'rgba(255,240,150,.30)');
    circ(c, x + dx, y + dy, 2.8, '#fff3a0');
  });
  // flower patches (difference: one patch changes colour)
  const patch = [[92, 462], [116, 474], [140, 460], [104, 486], [132, 488], [152, 478]];
  patch.forEach(([x, y]) => flower(c, x, y, alt ? '#7a4fd0' : '#e4577a'));
  [[300, 478], [326, 490], [52, 496], [540, 420], [24, 430]].forEach(([x, y], i) =>
    flower(c, x, y, ['#f2b33d', '#e8a2c0', '#8fd0f2'][i % 3]));
  // grass tufts
  c.strokeStyle = '#2e7d4f';
  c.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = 16 + i * 26;
    const y = 500 + (i % 3) * 6;
    line(c, x, y, x - 4, y - 13, '#2e7d4f', 2);
    line(c, x + 5, y, x + 8, y - 15, '#2e7d4f', 2);
  }
  // mushrooms (difference: the spots are gone)
  for (const [x, y, s] of [[520, 474, 1], [486, 492, 0.7]]) {
    rr(c, x - 6 * s, y - 16 * s, 12 * s, 18 * s, 5 * s);
    c.fillStyle = '#f2e4c8';
    c.fill();
    c.beginPath();
    c.arc(x, y - 14 * s, 19 * s, Math.PI, 0);
    c.fillStyle = '#d64541';
    c.fill();
    if (!alt) {
      circ(c, x - 8 * s, y - 24 * s, 3.6 * s, '#fdf6e3');
      circ(c, x + 5 * s, y - 29 * s, 3 * s, '#fdf6e3');
      circ(c, x + 11 * s, y - 19 * s, 2.6 * s, '#fdf6e3');
    }
  }
  // a small pond catching the moon
  c.beginPath();
  c.ellipse(238, 502, 66, 13, 0, 0, Math.PI * 2);
  c.fillStyle = '#2e5c7a';
  c.fill();
  c.beginPath();
  c.ellipse(222, 500, 26, 5, 0, 0, Math.PI * 2);
  c.fillStyle = 'rgba(246,231,184,.55)';
  c.fill();
}

// ---- Scene 4: Winter Village -------------------------------------------
function pine(c, x, y, s, withStar) {
  c.fillStyle = '#4a3220';
  c.fillRect(x - 5 * s, y - 26 * s, 10 * s, 26 * s);
  for (let i = 0; i < 3; i++) {
    const w = (58 - i * 13) * s;
    const top = y - (118 - i * 34) * s;
    tri(c, x - w / 2, top + 52 * s, x + w / 2, top + 52 * s, x, top, '#1d5c46');
    tri(c, x - w / 4, top + 26 * s, x + w / 4, top + 26 * s, x, top, 'rgba(255,255,255,.75)');
  }
  for (const [dx, dy, col] of [[-16, -52, '#d64541'], [14, -70, '#f2b33d'], [-8, -92, '#8fd0f2'], [18, -38, '#e8a2c0']]) {
    circ(c, x + dx * s, y + dy * s, 4.6 * s, col);
  }
  if (withStar) star(c, x, y - 126 * s, 13 * s, '#ffd23d');
}
function paintWinter(c, alt, t) {
  sky(c, '#27335e', '#7a86b8');
  // moon (difference: full becomes crescent)
  circ(c, 92, 82, 30, '#f6e7b8');
  if (alt) circ(c, 108, 72, 26, '#2c3866');
  circ(c, 82, 74, 5, 'rgba(200,180,140,.5)');
  circ(c, 102, 94, 4, 'rgba(200,180,140,.45)');
  for (const [x, y] of [[190, 60], [300, 96], [410, 52], [540, 80], [240, 150], [60, 180]]) {
    circ(c, x, y, 2.2, 'rgba(255,246,214,.85)');
  }
  // falling snow
  c.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 46; i++) {
    const x = (i * 97 + Math.floor(t / 28) * (1 + (i % 3))) % 580;
    const y = (i * 61 + Math.floor(t / 16)) % 520;
    c.beginPath();
    c.arc(x, y, 1.6 + (i % 3), 0, Math.PI * 2);
    c.fill();
  }
  // snowy hills and ground
  c.fillStyle = '#dfe9f7';
  c.beginPath();
  c.moveTo(0, 392);
  c.quadraticCurveTo(170, 340, 340, 384);
  c.quadraticCurveTo(470, 348, 580, 388);
  c.lineTo(580, 520);
  c.lineTo(0, 520);
  c.fill();
  c.fillStyle = '#eef4fc';
  c.fillRect(0, 452, 580, 68);
  // cabin
  c.fillStyle = '#8c5a36';
  c.fillRect(356, 286, 140, 108);
  c.fillStyle = 'rgba(0,0,0,.18)';
  for (let y = 302; y < 394; y += 18) c.fillRect(356, y, 140, 3);
  tri(c, 340, 292, 512, 292, 426, 216, '#6e3b2e');
  tri(c, 340, 292, 512, 292, 426, 216, 'rgba(255,255,255,.0)');
  c.beginPath();
  c.moveTo(352, 284);
  c.lineTo(500, 284);
  c.lineTo(426, 216);
  c.closePath();
  c.fillStyle = 'rgba(255,255,255,.85)';
  c.fill();
  c.fillStyle = '#5f4630';
  c.fillRect(458, 218, 26, 48);
  // chimney smoke (difference: the curls are gone)
  if (!alt) {
    for (const [dx, dy, r] of [[0, 0, 11], [14, -24, 14], [34, -48, 17]]) {
      circ(c, 472 + dx, 200 + dy, r, 'rgba(240,244,252,.75)');
    }
  }
  // cabin window (difference: lit or dark) and door
  rr(c, 404, 286, 34, 34, 5);
  c.fillStyle = alt ? '#24304f' : '#ffd98a';
  c.fill();
  c.strokeStyle = '#5f3f22';
  c.lineWidth = 3;
  c.stroke();
  line(c, 421, 286, 421, 320, '#5f3f22', 2.4);
  line(c, 404, 303, 438, 303, '#5f3f22', 2.4);
  rr(c, 452, 326, 34, 68, 14);
  c.fillStyle = '#4a3220';
  c.fill();
  circ(c, 478, 362, 3.4, '#ffd98a');
  // wreath on the door
  c.beginPath();
  c.arc(469, 344, 11, 0, Math.PI * 2);
  c.strokeStyle = '#1d5c46';
  c.lineWidth = 6;
  c.stroke();
  circ(c, 469, 333, 3.4, '#d64541');
  // pines (difference: the tall pine loses its star)
  pine(c, 520, 292, 1.15, !alt);
  pine(c, 56, 360, 0.95, false);
  pine(c, 262, 330, 0.72, false);
  // string lights between cabin and pine (difference: one bulb colour)
  c.beginPath();
  c.moveTo(196, 196);
  c.quadraticCurveTo(290, 246, 384, 196);
  c.strokeStyle = 'rgba(30,26,48,.85)';
  c.lineWidth = 2.2;
  c.stroke();
  const bulbCols = ['#d64541', '#f2b33d', '#37e08b', '#8fd0f2', '#e8a2c0', '#f2b33d', '#d64541'];
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5) / 7;
    const x = 196 + u * 188;
    const y = 196 + Math.sin(u * Math.PI) * 34 + 6;
    const isDiff = i === 3;
    circ(c, x, y, 10, isDiff && alt ? 'rgba(255,120,200,.5)' : 'rgba(255,220,150,.45)');
    circ(c, x, y, 5.4, isDiff && alt ? '#ff78c8' : bulbCols[i]);
  }
  // snowman (difference: scarf colour)
  circ(c, 140, 428, 42, '#ffffff');
  circ(c, 140, 368, 30, '#ffffff');
  circ(c, 140, 322, 21, '#ffffff');
  circ(c, 133, 318, 2.8, '#241d33');
  circ(c, 148, 318, 2.8, '#241d33');
  tri(c, 140, 324, 168, 329, 140, 333, '#f28c28');
  c.beginPath();
  c.arc(140, 330, 10, Math.PI * 0.25, Math.PI * 0.75);
  c.strokeStyle = '#7a86b8';
  c.lineWidth = 2.2;
  c.stroke();
  rr(c, 116, 288, 48, 10, 4);
  c.fillStyle = '#33304f';
  c.fill();
  rr(c, 124, 258, 32, 32, 5);
  c.fillStyle = '#33304f';
  c.fill();
  rr(c, 124, 280, 32, 8, 3);
  c.fillStyle = '#d64541';
  c.fill();
  // scarf
  rr(c, 116, 336, 48, 14, 7);
  c.fillStyle = alt ? '#2e8c7a' : '#d64541';
  c.fill();
  rr(c, 150, 346, 13, 34, 5);
  c.fillStyle = alt ? '#2e8c7a' : '#d64541';
  c.fill();
  line(c, 104, 372, 66, 338, '#6e4a2f', 5);
  line(c, 176, 372, 216, 344, '#6e4a2f', 5);
  circ(c, 140, 378, 4, '#33304f');
  circ(c, 140, 398, 4, '#33304f');
  // gift box (difference: ribbon colour)
  rr(c, 196, 446, 52, 40, 5);
  c.fillStyle = '#7a4fd0';
  c.fill();
  rr(c, 192, 436, 60, 14, 5);
  c.fillStyle = '#5f3aa8';
  c.fill();
  c.fillStyle = alt ? '#37e08b' : '#ffd23d';
  c.fillRect(216, 436, 12, 50);
  circ(c, 214, 430, 8, alt ? '#37e08b' : '#ffd23d');
  circ(c, 232, 430, 8, alt ? '#37e08b' : '#ffd23d');
  // sled (difference: its colour)
  c.beginPath();
  c.moveTo(252, 482);
  c.quadraticCurveTo(344, 482, 352, 458);
  c.strokeStyle = '#8a93a8';
  c.lineWidth = 5;
  c.stroke();
  rr(c, 258, 452, 82, 13, 6);
  c.fillStyle = alt ? '#2e8c7a' : '#d64541';
  c.fill();
  for (const x of [270, 300, 328]) line(c, x, 465, x, 480, '#6e4a2f', 5);
  line(c, 340, 458, 378, 438, '#a97c50', 3);
  // snow rabbit (difference: present only on the left)
  if (!alt) {
    c.beginPath();
    c.ellipse(362, 440, 20, 13, 0, 0, Math.PI * 2);
    c.fillStyle = '#ffffff';
    c.fill();
    circ(c, 380, 430, 10, '#ffffff');
    c.beginPath();
    c.ellipse(376, 408, 4.6, 15, -0.25, 0, Math.PI * 2);
    c.fillStyle = '#ffffff';
    c.fill();
    c.beginPath();
    c.ellipse(386, 408, 4.6, 15, 0.25, 0, Math.PI * 2);
    c.fill();
    circ(c, 383, 429, 2.2, '#241d33');
    circ(c, 389, 434, 2.4, '#e8a2c0');
    circ(c, 344, 434, 7, '#ffffff');
  }
  // frozen pond with a fish under the ice (difference: fish gone)
  c.beginPath();
  c.ellipse(472, 478, 82, 24, 0, 0, Math.PI * 2);
  c.fillStyle = '#b8dcf2';
  c.fill();
  c.beginPath();
  c.ellipse(472, 478, 82, 24, 0, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,255,255,.9)';
  c.lineWidth = 3;
  c.stroke();
  line(c, 420, 466, 462, 478, 'rgba(255,255,255,.75)', 2);
  line(c, 462, 478, 520, 468, 'rgba(255,255,255,.6)', 2);
  if (!alt) {
    c.beginPath();
    c.ellipse(472, 480, 17, 7, 0, 0, Math.PI * 2);
    c.fillStyle = 'rgba(242,140,40,.85)';
    c.fill();
    tri(c, 488, 480, 500, 472, 500, 488, 'rgba(242,140,40,.85)');
    circ(c, 463, 478, 2.2, '#241d33');
  }
  // footprints in the snow
  c.fillStyle = 'rgba(160,180,215,.65)';
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.ellipse(60 + i * 30, 492 + (i % 2) * 10, 7, 4, 0.4, 0, Math.PI * 2);
    c.fill();
  }
}

const PAINTERS = { harbor: paintHarbor, market: paintMarket, garden: paintGarden, winter: paintWinter };

export function paintScene(c, level, alt, t) {
  c.save();
  c.beginPath();
  c.rect(0, 0, PANEL.w, PANEL.h);
  c.clip();
  PAINTERS[level.id](c, alt, t);
  c.restore();
}
