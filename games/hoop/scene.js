// 場景美術：傍晚的學校體育館，用版畫的分層套色與刀痕。靜態圖層先畫好存起來，每一格只疊圖。
window.Scene = (() => {
  const TAU = Math.PI * 2, { sin, max, min, abs, floor, ceil, hypot, PI } = Math;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = t => { t = clamp(t); return t * t * (3 - 2 * t) };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, w | 0); c.height = max(1, h | 0); return c };
  const INK = '#0b1f2b', LINE = '#eef3f0', LAMPS = [3, 15, 27, 39], AISLE = [11.4, 25, 38.6], ROWS = 5, ROW0 = 1.3, ROW = 1.4;
  let C, X, W = 0, H = 0, D = 1, q = 1, V = {}, L = {}, seats = [], time = 0, still = false, drawn = -1;
  const cam = { trauma: 0, punch: 0, fx: .5, fy: .6, push: 0, pushTo: 0 };

  // ---- 版面：V.S 是一格幾個像素，(V.ox,V.oy) 是原點在畫面上的位置，V.E 讓小螢幕上的人和機器畫大一點 ----
  function layout(w, h, dpr, view) {
    W = w; H = h; D = min(dpr, 1.6) * q; C.width = W * D | 0; C.height = H * D | 0; C.style.width = W + 'px'; C.style.height = H + 'px';
    const oy = h - view.bottom, S = min(W / view.w, (oy - view.top) / view.up);
    V = { S, ox: view.left * S + max(0, (W - view.w * S) * .3), oy, E: clamp(18 / S, 1, 1.7), f: min(1.45, max(1, S / 24)), wall: view.wall }; build();
  }
  const sx = x => V.ox + x * V.S, sy = y => V.oy - y * V.S, toWorld = (px, py) => ({ x: (px - V.ox) / V.S, y: (V.oy - py) / V.S }), wallX = () => V.wall;

  // ---- 靜態圖層 ----
  function build() {
    const cw = W * D | 0, ch = H * D | 0; for (const k of ['back', 'crowd']) { if (L[k]?.width !== cw || L[k]?.height !== ch) L[k] = mk(cw, ch); const g = L['g' + k] = L[k].getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H) } drawn = -1;
    const g = L.gback, far = (W - V.ox) / V.S + 1, near = -V.ox / V.S; wall(g); windows(g, near, far); truss(g, near, far); stands(g, near, far); lightCones(g); gridLines(g, far); floorBoards(g); ruler(g);
    if (!L.glow) { L.glow = glow('255,214,140'); L.puff = glow('244,232,214') } if (!L.grain || L.grain.width !== cw || L.grain.height !== ch) L.grain = grain(cw, ch);
  }
  function wall(g) {
    const G = g.createLinearGradient(0, 0, 0, V.oy), r = rng(7), S = V.S; [[0, '#0e2735'], [.35, '#1d4356'], [.7, '#2f5c6e'], [1, '#3f7080']].forEach(s => G.addColorStop(...s)); g.fillStyle = G; g.fillRect(0, 0, W, V.oy);
    g.lineCap = 'round'; for (let i = 0; i < W * V.oy / 520; i++) { const x = r() * W, y = r() * V.oy, l = (.4 + r() * 1.6) * S, up = y < V.oy * .4; g.strokeStyle = r() < .46 ? '#a9ccd2' : '#071822'; g.globalAlpha = .05 + r() * .12; g.lineWidth = .7 + r() * 1.2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .5, y + (r() - .5) * 3, x + l, y + (up ? .1 : .02) * l * (r() - .3)); g.stroke() }
    g.globalAlpha = .3; g.strokeStyle = '#071822'; g.lineWidth = 1; for (let y = 7.6; y < 26; y += 2.6) { g.beginPath(); g.moveTo(0, sy(y)); g.lineTo(W, sy(y)); g.stroke() } g.globalAlpha = 1;
  }
  function windows(g, near, far) { // 高窗：外面是下過雨的傍晚和遠山
    const S = V.S, r = rng(19), y1 = sy(19.7), w = 5.4 * S, h = 3.3 * S; for (let x = floor(near / 8) * 8 + 5.4; x < far; x += 8) {
      const X0 = sx(x), K = g.createLinearGradient(0, y1, 0, y1 + h); K.addColorStop(0, '#3c6980'); K.addColorStop(.62, '#a98a78'); K.addColorStop(1, '#d9a06b'); g.fillStyle = K; g.fillRect(X0, y1, w, h);
      g.fillStyle = '#33566a'; g.beginPath(); g.moveTo(X0, y1 + h); for (let k = 0; k <= 10; k++) g.lineTo(X0 + w * k / 10, y1 + h * (.72 - .16 * sin(k * .9 + x) - r() * .06)); g.lineTo(X0 + w, y1 + h); g.fill();
      g.strokeStyle = '#f2d9bd'; g.globalAlpha = .2; g.lineWidth = 1; for (let k = 0; k < 16; k++) { const a = X0 + r() * w * .9, b = y1 + r() * h; g.beginPath(); g.moveTo(a, b); g.lineTo(a + r() * .9 * S, b); g.stroke() } g.globalAlpha = 1;
      g.strokeStyle = INK; g.lineWidth = max(2, .2 * S); g.strokeRect(X0, y1, w, h); g.lineWidth = max(1, .1 * S); g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(X0 + w * i / 4, y1); g.lineTo(X0 + w * i / 4, y1 + h) } g.moveTo(X0, y1 + h * .5); g.lineTo(X0 + w, y1 + h * .5); g.stroke(); g.fillStyle = '#6f98a4'; g.fillRect(X0 - .15 * S, y1 + h, w + .3 * S, max(2, .16 * S));
    }
  }
  function truss(g, near, far) { const S = V.S, y = sy(20.5), t = y - 1.5 * S; g.lineCap = 'round'; for (const [w, c] of [[.3, INK], [.1, '#456b7b']]) { g.strokeStyle = c; g.lineWidth = max(c === INK ? 3 : 1, w * S); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.moveTo(0, t); g.lineTo(W, t); for (let x = floor(near); x < far; x += 3) { g.moveTo(sx(x), y); g.lineTo(sx(x + 1.5), t); g.lineTo(sx(x + 3), y) } g.stroke() } g.strokeStyle = INK; g.lineWidth = max(1.2, .1 * S); for (const x of LAMPS) { g.beginPath(); g.moveTo(sx(x), y); g.lineTo(sx(x), sy(19.9)); g.stroke(); g.fillStyle = '#18384a'; g.beginPath(); g.moveTo(sx(x - .5), sy(19.95)); g.lineTo(sx(x + .5), sy(19.95)); g.lineTo(sx(x + 1.25), sy(19.2)); g.lineTo(sx(x - 1.25), sy(19.2)); g.closePath(); g.fill(); g.stroke() } }
  const BOARD = { x: 12, y: 12.7, w: 6, h: 3.2 }; // 計分板的位置
  function stands(g, near, far) {
    const S = V.S, r = rng(31), top = ROW0 + (ROWS - 1) * ROW; seats = []; g.fillStyle = 'rgba(8,26,37,.5)'; g.fillRect(0, sy(top + 1.15), W, 1.2 * S); g.lineCap = 'butt'; for (const [w, c] of [[.2, INK], [.09, '#7f9fab']]) { g.strokeStyle = c; g.lineWidth = max(c === INK ? 2.6 : 1.2, w * S); g.beginPath(); g.moveTo(0, sy(top + 1.15)); g.lineTo(W, sy(top + 1.15)); for (let x = floor(near / 2.5) * 2.5; x < far; x += 2.5) { g.moveTo(sx(x), sy(top + 1.15)); g.lineTo(sx(x), sy(top)) } g.stroke() } // 最後一排後面的欄杆
    for (let j = ROWS - 1; j >= 0; j--) {
      const y = sy(ROW0 + j * ROW), t = j / (ROWS - 1); g.fillStyle = ['#1b3f51', '#1f4658', '#244e60', '#295668', '#2f5f71'][j]; g.fillRect(0, y, W, (ROW + .1) * S); g.fillStyle = '#86abb4'; g.globalAlpha = .5; g.fillRect(0, y, W, max(1.5, .09 * S)); g.globalAlpha = 1;
      g.strokeStyle = '#0a1f2b'; g.lineWidth = 1; for (let i = 0; i < W / 9; i++) { const x = r() * W, yy = y + (.3 + r() * 1) * S; g.globalAlpha = .1 + r() * .2; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + (.3 + r()) * S, yy); g.stroke() } g.globalAlpha = 1;
      for (let x = ceil(near) + (j % 2) * .85; x < far; x += 1.7) if (AISLE.every(a => abs(a - x) > 1.5) && abs(wallX() - .9 - x) > 1.5) { g.fillStyle = '#12303f'; g.fillRect(sx(x) - .46 * S, y - .3 * S, .92 * S, .3 * S); seats.push({ x: sx(x), y, k: r(), c: r(), hair: r(), size: 1 - t * .06 }) }
    }
    for (const x of AISLE) { const X0 = sx(x - .85), w = 1.7 * S; g.fillStyle = '#163647'; g.fillRect(X0, sy(top), w, (top - 1.3) * S); g.strokeStyle = '#86abb4'; g.lineWidth = 1; for (let k = 0; k <= (ROWS - 1) * 2; k++) { g.globalAlpha = .18 + k * .03; g.beginPath(); g.moveTo(X0, sy(ROW0 + k * ROW / 2)); g.lineTo(X0 + w, sy(ROW0 + k * ROW / 2)); g.stroke() } g.globalAlpha = 1 }
    for (const s of seats) { const x = (s.x - V.ox) / S; if (x > -7.6 && x < -3 || x > 1 && x < 5) s.k += 1 } seats.sort((a, b) => a.k - b.k); /* 站了人、插了旗的地方最後才坐滿 */ g.fillStyle = '#112c3a'; g.fillRect(0, sy(1.3), W, 1.3 * S); g.fillStyle = '#d98f2b'; g.fillRect(0, sy(1.3), W, max(2, .11 * S)); g.strokeStyle = '#0a1f2b'; g.globalAlpha = .7; g.lineWidth = 1; for (let x = floor(near / 4) * 4; x < far; x += 4) { g.beginPath(); g.moveTo(sx(x), sy(1.2)); g.lineTo(sx(x), V.oy); g.stroke() } g.globalAlpha = 1;
  }
  function lightCones(g) { g.globalCompositeOperation = 'lighter'; for (const x of LAMPS) { const G = g.createLinearGradient(0, sy(19), 0, V.oy); G.addColorStop(0, 'rgba(255,220,160,.16)'); G.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = G; g.beginPath(); g.moveTo(sx(x - 1.1), sy(19.2)); g.lineTo(sx(x + 1.1), sy(19.2)); g.lineTo(sx(x + 6.5), V.oy); g.lineTo(sx(x - 6.5), V.oy); g.fill() } g.globalCompositeOperation = 'source-over' }
  function gridLines(g, far) { g.strokeStyle = LINE; g.lineWidth = 1; g.globalAlpha = .12; g.beginPath(); for (let x = 0; x < far; x += 5) { g.moveTo(sx(x) + .5, sy(20)); g.lineTo(sx(x) + .5, V.oy) } for (let y = 5; y <= 20; y += 5) { g.moveTo(sx(wallX()), sy(y) + .5); g.lineTo(W, sy(y) + .5) } g.stroke(); g.globalAlpha = 1 } // 每 5 格一條，方便讀位置
  function floorBoards(g) {
    const oy = V.oy, r = rng(5), h = H - oy, F = g.createLinearGradient(0, oy, 0, H), vx = W * .5, k = u => .62 + u * .38; [[0, '#d39a58'], [.35, '#b87a3f'], [1, '#6d3f1e']].forEach(s => F.addColorStop(...s)); g.fillStyle = F; g.fillRect(0, oy, W, h);
    g.strokeStyle = '#4b2911'; g.lineWidth = 1; for (let i = -44; i <= 44; i++) { const x = i * W / 40; g.globalAlpha = .3; g.beginPath(); g.moveTo(vx + x * k(0), oy); g.lineTo(vx + x * k(1), H); g.stroke() }
    for (let i = 0; i < W / 4; i++) { const u = Math.pow(r(), 1.4), y = oy + u * h, x = r() * W, l = (.5 + r() * 2.4) * V.S * k(u); g.strokeStyle = r() < .5 ? '#f3c995' : '#4b2911'; g.globalAlpha = .09 + r() * .18; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - .5) * 1.5); g.stroke() }
    g.save(); g.beginPath(); g.rect(0, oy, W, h); g.clip(); g.globalCompositeOperation = 'lighter'; for (const x of LAMPS) { const G = g.createLinearGradient(0, oy, 0, oy + h * .8); G.addColorStop(0, 'rgba(255,226,170,.3)'); G.addColorStop(1, 'rgba(255,226,170,0)'); g.fillStyle = G; g.beginPath(); g.ellipse(sx(x), oy + h * .22, 2.6 * V.S, h * .5, 0, 0, TAU); g.fill() } g.restore();
    g.strokeStyle = '#f5e6cf'; g.globalAlpha = .5; g.lineWidth = max(2, .14 * V.S); g.beginPath(); g.moveTo(0, oy + h * .3); g.lineTo(W, oy + h * .3); g.stroke(); g.globalAlpha = 1; g.fillStyle = 'rgba(8,24,34,.35)'; g.fillRect(0, oy, W, max(2, .12 * V.S));
  }
  function ruler(g) { // 左邊的高度標尺
    const S = V.S, x = sx(wallX()); g.strokeStyle = g.fillStyle = LINE; g.lineWidth = 2; g.beginPath(); g.moveTo(x, V.oy); g.lineTo(x, sy(20)); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = `${Math.round(16 * V.f)}px Gauge`; for (let y = 1; y <= 20; y++) { const big = y % 5 === 0; g.globalAlpha = big ? 1 : .55; g.lineWidth = big ? 2 : 1; g.beginPath(); g.moveTo(x, sy(y)); g.lineTo(x - (big ? .55 : .28) * S, sy(y)); g.stroke(); if (big) g.fillText(y, x - .75 * S, sy(y)) } g.globalAlpha = 1;
  }
  function glow(c) { const k = mk(128, 128), g = k.getContext('2d'), G = g.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, .8], [.2, .32], [.55, .09], [1, 0]].forEach(([t, a]) => G.addColorStop(t, `rgba(${c},${a})`)); g.fillStyle = G; g.fillRect(0, 0, 128, 128); return k }
  function grain(w, h) { // 紙的纖維，蓋在整張畫上
    const c = mk(w, h), g = c.getContext('2d'), t = mk(256, 256), tg = t.getContext('2d'), im = tg.createImageData(256, 256), r = rng(2); for (let i = 0; i < im.data.length; i += 4) { const v = r() < .5 ? 0 : 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = r() * 15 } tg.putImageData(im, 0, 0); g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, w, h);
    const G = g.createRadialGradient(w / 2, h * .46, min(w, h) * .42, w / 2, h * .5, hypot(w, h) * .6); G.addColorStop(0, 'rgba(3,12,20,0)'); G.addColorStop(1, 'rgba(3,12,20,.42)'); g.fillStyle = G; g.fillRect(0, 0, w, h); return c;
  }

  // ---- 看台上的人：每進一球就多坐幾個 ----
  const SHIRT = ['#d9e4e2', '#d98f2b', '#7fb0b8', '#e8c08d', '#5a8896', '#b9cfd0'], SKIN = ['#e2b48c', '#c98f63', '#f0cda8'], HAIR = ['#0b1f2b', '#2b1a12', '#3a2a22'];
  function fan(g, s, cheer) {
    const S = V.S * s.size, hop = cheer ? max(0, sin(time * 9 + s.k * 20)) * .25 * S : 0, x = s.x, y = s.y - hop, col = SHIRT[s.c * SHIRT.length | 0], skin = SKIN[s.k * 97 % 3 | 0]; g.lineCap = 'round';
    if (cheer) for (const d of [-1, 1]) for (const [c, w] of [[INK, .28], [skin, .17]]) { g.strokeStyle = c; g.lineWidth = max(1.3, w * S); g.beginPath(); g.moveTo(x + d * .34 * S, y - .6 * S); g.lineTo(x + d * .6 * S, y - (1.35 + .1 * sin(time * 11 + s.k * 9)) * S); g.stroke() }
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = max(1, .06 * S); g.beginPath(); g.moveTo(x - .5 * S, y); g.quadraticCurveTo(x - .5 * S, y - .74 * S, x - .14 * S, y - .8 * S); g.lineTo(x + .14 * S, y - .8 * S); g.quadraticCurveTo(x + .5 * S, y - .74 * S, x + .5 * S, y); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = skin; g.beginPath(); g.arc(x, y - 1.06 * S, .3 * S, 0, TAU); g.fill(); g.stroke(); g.fillStyle = HAIR[s.hair * 3 | 0]; g.beginPath(); if (s.hair < .45) { g.arc(x, y - 1.1 * S, .32 * S, PI * .96, TAU * 1.02) } else { g.arc(x, y - 1.08 * S, .34 * S, PI * .8, TAU * 1.1); g.lineTo(x + .33 * S, y - .8 * S); g.lineTo(x + .2 * S, y - 1.12 * S); g.lineTo(x - .2 * S, y - 1.12 * S); g.lineTo(x - .33 * S, y - .8 * S) } g.fill();
    if (S > 15) { g.fillStyle = INK; g.fillRect(x - .13 * S, y - 1.05 * S, .06 * S, .07 * S); g.fillRect(x + .07 * S, y - 1.05 * S, .06 * S, .07 * S) }
  }
  function crowd(n, cheer) { if (abs(n - drawn) > .02 || cheer) { drawn = cheer ? -1 : n; const g = L.gcrowd; g.clearRect(0, 0, W, H); const list = []; seats.forEach((s, i) => { const a = clamp(n - i); if (a) list.push([s, a]) }); list.sort((a, b) => a[0].y - b[0].y); for (const [s, a] of list) { g.globalAlpha = a; fan(g, s, cheer) } g.globalAlpha = 1 } X.drawImage(L.crowd, 0, 0, W, H) }

  // ---- 每一格 ----
  function begin(dt, o) {
    time += dt; cam.trauma = max(0, cam.trauma - dt * 1.5); cam.punch = max(0, cam.punch - dt * 2.6); cam.push = lerp(cam.push, cam.pushTo, 1 - Math.exp(-dt * .9));
    const sh = still ? 0 : cam.trauma * cam.trauma, pz = 1 + (still ? 0 : cam.punch * cam.punch * .025) + cam.push, fx = cam.fx * W, fy = cam.fy * V.oy; X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.fillStyle = INK; X.fillRect(0, 0, C.width, C.height); X.setTransform(D * pz, 0, 0, D * pz, D * (fx * (1 - pz) + sh * 9 * sin(time * 51)), D * (fy * (1 - pz) + sh * 7 * sin(time * 69)));
    X.drawImage(L.back, 0, 0, W, H); crowd(o.crowd * seats.length, o.cheer);
    X.fillStyle = '#fff0c4'; for (const x of LAMPS) X.fillRect(sx(x - 1.1), sy(19.25), 2.2 * V.S, max(3, .22 * V.S)); X.globalCompositeOperation = 'lighter'; X.globalAlpha = o.bright ? .85 : .5; for (const x of LAMPS) { const R = 5 * V.S; X.drawImage(L.glow, sx(x) - R, sy(19.1) - R, 2 * R, 2 * R) } X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
  }
  function end(o) { if (o.wipe > 0) { X.globalAlpha = ss(o.wipe); X.fillStyle = '#c4884a'; X.fillRect(-20, -20, W + 40, H + 40); X.globalAlpha = 1 } X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(L.grain, 0, 0) }
  return { init(c) { C = c; X = c.getContext('2d', { alpha: false }); return X }, layout, sx, sy, toWorld, wallX, begin, end, cam, lerp, clamp, ss, BOARD, get V() { return V }, get S() { return V.S }, get L() { return L }, get time() { return time }, get size() { return { W, H } }, set quality(v) { q = v }, get quality() { return q }, set still(v) { still = v }, get still() { return still } };
})();
