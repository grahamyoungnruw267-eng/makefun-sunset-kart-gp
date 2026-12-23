// Sunset Kart GP — drawing helpers: karts, roadside sprites, item boxes, HUD.
// Loaded before the main script; everything here draws with the shared
// canvas context and reads the race state the main script owns.

function fmtTime(s) {
  if (s === null || s === undefined) return '--:--.-';
  const m = Math.floor(s / 60);
  const sec = s - m * 60;
  return m + ':' + sec.toFixed(1).padStart(4, '0');
}

function kartWheel(x, y, w, h) {
  rr(x - w / 2, y - h / 2, w, h, w * 0.32, '#14141e');
  rr(x - w * 0.22, y - h * 0.22, w * 0.44, h * 0.44, w * 0.16, '#d7deeb');
  rr(x - w * 0.09, y - h * 0.09, w * 0.18, h * 0.18, w * 0.07, '#8d97ad');
}

function drawKart(x, y, scale, ci, steer, label) {
  const w = 190 * scale;
  const h = 118 * scale;
  if (w < 3) return;
  const c1 = COLORS[ci][0];
  const c2 = COLORS[ci][1];
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(steer * 0.06);
  // ground shadow
  ctx.fillStyle = 'rgba(8,4,24,.38)';
  ctx.beginPath();
  ctx.ellipse(0, h * 0.04, w * 0.54, h * 0.19, 0, 0, 7);
  ctx.fill();
  // wheels, rear pair bigger than the front pair
  kartWheel(-w * 0.47, -h * 0.16, w * 0.17, h * 0.40);
  kartWheel(w * 0.47, -h * 0.16, w * 0.17, h * 0.40);
  kartWheel(-w * 0.44, -h * 0.44, w * 0.15, h * 0.30);
  kartWheel(w * 0.44, -h * 0.44, w * 0.15, h * 0.30);
  // chassis and nose
  rr(-w * 0.43, -h * 0.54, w * 0.86, h * 0.56, w * 0.14, c2);
  rr(-w * 0.37, -h * 0.68, w * 0.74, h * 0.36, w * 0.13, c1);
  rr(-w * 0.30, -h * 0.40, w * 0.60, h * 0.13, w * 0.06, 'rgba(255,255,255,.28)');
  // rear wing on two struts
  rr(-w * 0.31, -h * 0.78, w * 0.09, h * 0.24, 3, '#1d1d2c');
  rr(w * 0.22, -h * 0.78, w * 0.09, h * 0.24, 3, '#1d1d2c');
  rr(-w * 0.50, -h * 0.90, w * 1.00, h * 0.14, w * 0.05, c2);
  rr(-w * 0.50, -h * 0.90, w * 1.00, h * 0.05, w * 0.02, 'rgba(255,255,255,.35)');
  // seat, driver, helmet with visor
  rr(-w * 0.21, -h * 0.74, w * 0.42, h * 0.38, w * 0.10, '#23233a');
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath();
  ctx.arc(0, -h * 0.80, w * 0.145, 0, 7);
  ctx.fill();
  ctx.fillStyle = c1;
  ctx.beginPath();
  ctx.arc(0, -h * 0.84, w * 0.165, Math.PI, 0);
  ctx.fill();
  rr(-w * 0.165, -h * 0.885, w * 0.33, h * 0.095, w * 0.04, '#20203a');
  // arms reaching to the steering wheel
  ctx.strokeStyle = c2;
  ctx.lineWidth = Math.max(2, w * 0.07);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-w * 0.19, -h * 0.64);
  ctx.lineTo(-w * 0.13, -h * 0.45);
  ctx.moveTo(w * 0.19, -h * 0.64);
  ctx.lineTo(w * 0.13, -h * 0.45);
  ctx.stroke();
  ctx.strokeStyle = '#191924';
  ctx.lineWidth = Math.max(2, w * 0.045);
  ctx.beginPath();
  ctx.ellipse(steer * w * 0.03, -h * 0.43, w * 0.16, h * 0.11, 0, 0, 7);
  ctx.stroke();
  // boost flames from both exhausts (player only)
  if (ci === 0 && boostT > 0) {
    for (const fx of [-0.22, 0.22]) {
      const fl = h * (0.38 + Math.random() * 0.32);
      const grad = ctx.createLinearGradient(0, 0, 0, fl);
      grad.addColorStop(0, '#fff3b0');
      grad.addColorStop(0.4, '#ff9f1c');
      grad.addColorStop(1, 'rgba(255,60,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(fx * w - w * 0.07, -h * 0.02);
      ctx.lineTo(fx * w + w * 0.07, -h * 0.02);
      ctx.lineTo(fx * w, fl);
      ctx.closePath();
      ctx.fill();
    }
  }
  // shield bubble (player only)
  if (ci === 0 && shieldT > 0) {
    ctx.strokeStyle = 'rgba(110,220,255,.85)';
    ctx.lineWidth = Math.max(2, w * 0.03);
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.44, w * 0.62, h * 0.64, 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
  if (label && scale > 0.35) {
    text(label, x, y - h * 1.04, Math.max(13, 26 * scale), '#fff', 'center');
  }
}

function drawSprite(kind, x, y, scale) {
  const s = scale;
  if (s < 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'palm') {
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = Math.max(2, 16 * s);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(30 * s, -150 * s, 58 * s, -242 * s);
    ctx.stroke();
    ctx.strokeStyle = '#1fae5f';
    ctx.lineWidth = Math.max(2, 13 * s);
    for (let i = 0; i < 6; i++) {
      const a = -2.6 + i * 0.55;
      ctx.beginPath();
      ctx.moveTo(58 * s, -242 * s);
      ctx.quadraticCurveTo(
        58 * s + Math.cos(a) * 112 * s,
        -242 * s + Math.sin(a) * 70 * s - 32 * s,
        58 * s + Math.cos(a) * 172 * s,
        -242 * s + Math.sin(a) * 72 * s + 56 * s
      );
      ctx.stroke();
    }
  } else if (kind === 'pine') {
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(-9 * s, -72 * s, 18 * s, 72 * s);
    const greens = ['#147a4d', '#189a5f', '#1fb56e'];
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = greens[i];
      const w = (152 - i * 34) * s;
      const yy = (-62 - i * 86) * s;
      ctx.beginPath();
      ctx.moveTo(-w / 2, yy);
      ctx.lineTo(w / 2, yy);
      ctx.lineTo(0, yy - 122 * s);
      ctx.closePath();
      ctx.fill();
    }
  } else if (kind === 'cactus') {
    ctx.strokeStyle = '#1e9e62';
    ctx.lineWidth = Math.max(3, 34 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -192 * s);
    ctx.moveTo(0, -112 * s);
    ctx.quadraticCurveTo(-72 * s, -112 * s, -72 * s, -168 * s);
    ctx.moveTo(0, -142 * s);
    ctx.quadraticCurveTo(72 * s, -142 * s, 72 * s, -202 * s);
    ctx.stroke();
  } else if (kind === 'rock') {
    ctx.fillStyle = '#8d8fa3';
    ctx.beginPath();
    ctx.moveTo(-82 * s, 0);
    ctx.lineTo(-46 * s, -86 * s);
    ctx.lineTo(26 * s, -116 * s);
    ctx.lineTo(86 * s, -40 * s);
    ctx.lineTo(72 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a9abc0';
    ctx.beginPath();
    ctx.moveTo(-46 * s, -86 * s);
    ctx.lineTo(26 * s, -116 * s);
    ctx.lineTo(32 * s, -40 * s);
    ctx.lineTo(-20 * s, -30 * s);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'lamp') {
    ctx.strokeStyle = '#2c2c40';
    ctx.lineWidth = Math.max(2, 10 * s);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -232 * s);
    ctx.lineTo(46 * s, -232 * s);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,233,163,.35)';
    ctx.beginPath();
    ctx.arc(54 * s, -224 * s, 30 * s, 0, 7);
    ctx.fill();
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath();
    ctx.arc(54 * s, -224 * s, 17 * s, 0, 7);
    ctx.fill();
  } else {
    ctx.fillStyle = '#44445e';
    ctx.fillRect(-6 * s, -152 * s, 12 * s, 152 * s);
    rr(-64 * s, -218 * s, 128 * s, 74 * s, 10 * s, '#ffcf3f');
    text('GP', 0, -166 * s, 46 * s, '#7a2d00', 'center');
  }
  ctx.restore();
}

function drawItem(x, y, scale, type, t) {
  const s = scale;
  if (s < 0.03) return;
  const bob = Math.sin(t * 4 + x) * 8 * s;
  const col = type === 'boost' ? '#ff9f1c' : type === 'star' ? '#ffe66d' : '#6bd8ff';
  const glyph = type === 'boost' ? '»' : type === 'star' ? '★' : '◈';
  ctx.save();
  ctx.translate(x, y - 48 * s + bob);
  ctx.shadowColor = col;
  ctx.shadowBlur = 26 * s;
  rr(-35 * s, -35 * s, 70 * s, 70 * s, 14 * s, 'rgba(255,255,255,.94)');
  ctx.shadowBlur = 0;
  ctx.strokeStyle = col;
  ctx.lineWidth = Math.max(2, 7 * s);
  ctx.strokeRect(-30 * s, -30 * s, 60 * s, 60 * s);
  text(glyph, 0, 18 * s, 48 * s, col === '#ffe66d' ? '#c98a00' : col, 'center');
  ctx.restore();
}

function drawHUD(t) {
  // lap and timing panel, top left
  rr(22, 18, 300, 96, 16, 'rgba(18,12,38,.72)');
  text('LAP ' + Math.min(lap, totalLaps) + '/' + totalLaps, 42, 62, 38, '#fff');
  text('TIME ' + fmtTime(raceT) + '   BEST ' + fmtTime(bestLap), 42, 96, 19, '#ffd66b');
  // position and stars panel, top right
  rr(W - 322, 18, 300, 96, 16, 'rgba(18,12,38,.72)');
  text('P' + racePos() + ' / 8', W - 42, 66, 44, racePos() === 1 ? '#ffe66d' : '#fff', 'right');
  text('★ ' + stars, W - 42, 98, 20, '#ffe66d', 'right');
  // title, with a soft sunset underline
  text('SUNSET KART GP', W / 2, 52, 30, '#fff', 'center');
  const titleGrad = ctx.createLinearGradient(W / 2 - 150, 0, W / 2 + 150, 0);
  titleGrad.addColorStop(0, 'rgba(255,122,217,0)');
  titleGrad.addColorStop(0.5, 'rgba(255,207,63,.9)');
  titleGrad.addColorStop(1, 'rgba(255,122,217,0)');
  ctx.fillStyle = titleGrad;
  ctx.fillRect(W / 2 - 150, 60, 300, 3);
  // item slot under the title
  rr(W / 2 - 52, 66, 104, 74, 14, item ? 'rgba(255,207,63,.92)' : 'rgba(18,12,38,.55)');
  text(item ? item.toUpperCase() : 'ITEM', W / 2, 100, 17, item ? '#5b2d00' : '#9a93b8', 'center');
  text(item ? '[SPACE]' : 'drive through a box', W / 2, 126, 13, item ? '#5b2d00' : '#9a93b8', 'center');
  // speedometer, bottom right
  const kmh = Math.round(speed / maxSpeed * 168);
  rr(W - 232, H - 118, 210, 96, 16, 'rgba(18,12,38,.72)');
  text(kmh + '', W - 128, H - 58, 52, '#fff', 'center');
  text('km/h', W - 128, H - 34, 16, '#ffd66b', 'center');
  // controls hint, bottom left
  rr(22, H - 86, 430, 64, 14, 'rgba(18,12,38,.60)');
  text('↑/W gas   ↓/S brake   ←→/AD steer', 40, H - 56, 18, '#fff');
  text('SPACE item   R restart   P pause   M sound', 40, H - 32, 16, '#c9c2e8');
  // oval minimap with a dot per kart
  const mx = 118;
  const my = 232;
  const mrx = 82;
  const mry = 52;
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(mx, my, mrx, mry, 0, 0, 7);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(30,20,60,.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(mx, my, mrx, mry, 0, 0, 7);
  ctx.stroke();
  const dot = (frac, col, r) => {
    const a = -Math.PI / 2 + frac * Math.PI * 2;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(mx + Math.cos(a) * mrx, my + Math.sin(a) * mry, r, 0, 7);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  rivals.forEach(r => dot(r.z / trackLength, COLORS[r.i][0], 6));
  dot(position / trackLength, '#ffcf3f', 9);
  text('TRACK', mx, my - mry - 16, 15, '#fff', 'center');
  // centre messages: countdown, then race messages
  if (state === 'grid') {
    const c = Math.min(3, Math.ceil(countT));
    text('ON THE GRID — 8 KARTS', W / 2, 250, 34, '#fff', 'center');
    text(c > 0 ? String(c) : 'GO!', W / 2, 390, 120, c > 0 ? '#ffd66b' : '#7dff8a', 'center');
    text('ENTER to start now', W / 2, 440, 20, '#fff', 'center');
  } else if (msgT > 0) {
    text(msg, W / 2, 300, 54, '#ffe66d', 'center');
  }
  // finish panel
  if (finished) {
    rr(W / 2 - 330, 190, 660, 300, 24, 'rgba(18,12,38,.88)');
    text('🏁 FINISH — P' + racePos(), W / 2, 275, 58, '#ffe66d', 'center');
    text('Time ' + fmtTime(finishT) + '    Best lap ' + fmtTime(bestLap) + '    ★ ' + stars, W / 2, 335, 26, '#fff', 'center');
    text(racePos() === 1 ? 'You crossed first. Champion!' : 'Press R to race again and take P1.', W / 2, 385, 24, '#c9c2e8', 'center');
    text('[R] restart', W / 2, 440, 22, '#ffd66b', 'center');
  }
}
