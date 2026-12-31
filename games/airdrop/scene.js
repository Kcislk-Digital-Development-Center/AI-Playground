// 場景美術：雨後的臺灣中級山，仿新版畫的分層套色與木紋。靜態圖層先畫好存起來，每一格只疊圖。
window.Scene = (() => {
  const TAU = Math.PI * 2, { sin, cos, max, min, abs, floor, random, hypot, PI } = Math;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = t => { t = clamp(t); return t * t * (3 - 2 * t) };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t, al) => { const p = hx(a), q = hx(b), v = p.map((x, i) => Math.round(lerp(x, q[i], t))); return al == null ? `rgb(${v})` : `rgba(${v},${al})` };
  const rgba = (c, a) => mix(c, c, 0, a);
  const n1 = seed => { const r = rng(seed), T = Array.from({ length: 512 }, r); return x => { const i = floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(T[i & 511], T[(i + 1) & 511], u) } };
  const fbm = seed => { const n = n1(seed); return (x, o = 5) => { let s = 0, a = .5, k = 0; for (let i = 0; i < o; i++) { s += a * n(x + i * 17.3); k += a; x *= 2.03; a *= .5 } return s / k } };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, w | 0); c.height = max(1, h | 0); return c };

  let C, X, W = 0, H = 0, D = 1, q = 1, V = {}, site = null, L = {}, P = {}, wins = [], time = 0, still = false;
  const cam = { zoom: 1, zoomTo: 1, punch: 0, trauma: 0, fx: .5, fy: .6, push: 0, pushTo: 0 };

  // ---- 版面：V.S 是一公尺幾個像素，(V.ox,V.oy) 是拋投器出口在畫面上的位置，V.E 讓小螢幕上的人和機器畫大一點 ----
  function layout(w, h, dpr, view) {
    W = w; H = h; D = min(dpr, 1.6) * q; C.width = W * D | 0; C.height = H * D | 0; C.style.width = W + 'px'; C.style.height = H + 'px';
    const S = min(W / view.w, view.h / view.up);
    V = { S, S0: S, ox: view.left * S + max(0, (W - view.w * S) * (view.align ?? .3)), oy: view.h - view.down * S, E: clamp(22 / S, 1, 1.75), h: view.h };
    const k = min(1.45, max(1, V.S / 24)); V.f = k;
    if (site) build();
  }
  const Z = () => V.z ?? 1, sx = x => V.ox + x * V.S * Z(), sy = y => V.oy - y * V.S * Z();
  const toWorld = (px, py) => ({ x: (px - V.ox) / V.S / Z(), y: (V.oy - py) / V.S / Z() });

  // ---- 顏色：dusk 0 是還有天光的傍晚，1 是天黑 ----
  function palette(t, planet) {
    const c = (a, b, al) => mix(a, b, t, al);
    P = {
      sky: [c('#27506a', '#071626'), c('#4d7a8c', '#0d2438'), c('#8fb0b6', '#1a3b52'), c('#c4d3cf', '#335a6e')],
      r1: c('#7d9ca8', '#23445a'), r2: c('#587d8e', '#1a384c'), r3: c('#38596b', '#12293b'), r4: c('#234354', '#0c1f2e'),
      mist: c('#c3d2d1', '#4c6d7e'), mistA: a => c('#c3d2d1', '#4c6d7e', a),
      rock: c('#1c3a4a', '#0c1d2a'), rockDk: c('#0e2431', '#07131d'), rockLt: c('#5d8290', '#2c4c5e'), rim: c('#b4c9cb', '#62889a'),
      tree: c('#14303f', '#081925'), treeLt: c('#2c5061', '#15303f'), wall: c('#3a5e6f', '#1b3648'), roof: c('#16303f', '#0a1b28'),
      water: c('#4f7787', '#1a3a4d'), foam: c('#dfe9e6', '#86a6b2'), ink: '#0b1c28', dusk: t,
    };
    if (planet === '月球') P.sky = ['#02060c', '#050c15', '#0a1622', '#16283a']; if (planet === '火星') P.sky = ['#3a3f4c', '#5b6169', '#87909a', '#9db7c4'];
  }

  // ---- 山稜 ----
  function ridge(g, o) {
    const f = fbm(o.seed), rn = rng(o.seed * 7 + 1), w = W, base = V.oy + (o.drop || 0) * V.oy, top = [];
    const prof = u => { const d = u - o.valley, k = Math.pow(clamp(abs(d) / (d < 0 ? o.valley : 1 - o.valley)), o.pow || 1.1), e = d < 0 ? o.left : o.right; let h = lerp(o.mid, e, k); const r = 1 - abs(2 * f(u * o.freq + 3) - 1); h += (r - .62) * o.amp + (f(u * o.freq * 5 + 40, 4) - .5) * o.amp * .32; for (const p of o.peaks || []) h += p[1] * Math.exp(-Math.pow(abs(u - p[0]) / p[2], 1.25)); return h };
    for (let x = 0; x <= w + 4; x += 2) top.push(base - prof(x / w) * V.oy);
    const y = x => top[clamp(x / 2 | 0, 0, top.length - 1)];
    for (let i = 0; i < top.length; i++) { // 每一直條自己漸層，稜線深、山腳融進霧裡（版畫的「暈染」）
      const len = o.len * V.oy, G = g.createLinearGradient(0, top[i], 0, top[i] + len); G.addColorStop(0, o.col); G.addColorStop(.3, o.col); G.addColorStop(1, o.fade);
      g.fillStyle = G; g.fillRect(i * 2 - .5, top[i], 3, H - top[i] + 2);
    }
    g.lineCap = 'round';
    for (let i = 0; i < o.strokes * w / 1366; i++) { // 刀痕：順著山坡往下刻
      const x = rn() * w, d = Math.pow(rn(), 1.6) * o.len * V.oy * .62, yy = y(x) + 3 + d, sl = clamp((y(x + 14) - y(x - 14)) / 28, -1.6, 1.6), l = (6 + rn() * 22) * (o.sz || 1), an = PI / 2 + (sl > 0 ? -1 : 1) * (.35 + rn() * .55);
      g.strokeStyle = rn() < .42 ? o.lt : o.dk; g.globalAlpha = (1 - d / (o.len * V.oy * .7)) * (.1 + rn() * .26); g.lineWidth = .6 + rn() * 1.3;
      g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + cos(an) * l * .5 + rn() * 3, yy + sin(an) * l * .5, x + cos(an) * l, yy + sin(an) * l); g.stroke();
    }
    g.globalAlpha = 1;
    for (const s of o.scars || []) { // 崩塌地
      const r9 = rn, x0 = s[0] * w, y0 = y(x0) + s[1] * V.oy; g.fillStyle = P.mistA(.2); g.beginPath(); g.moveTo(x0, y0); let xx = x0; const pts = [];
      for (let k = 0; k <= 8; k++) { xx += (rn() - .45) * 9; pts.push([xx, y0 + k * s[2] * V.oy / 8, (1 + k * .55 + r9() * 1.6) * s[3]]) } for (const p of pts) g.lineTo(p[0] - p[2], p[1]); for (const p of pts.reverse()) g.lineTo(p[0] + p[2] * (1 + rn() * .4), p[1]); g.fill();
    }
    if (o.trees) for (let x = -4; x < w; x += o.trees * (.35 + rn() * .75)) conifer(g, x, y(x) + 2, o.trees * (1 + rn() * 1.5), o.col, rn);
    return y;
  }
  function conifer(g, x, y, h, col, r = random, lt) {
    const n = max(4, min(13, h / 6 | 0)); g.fillStyle = col; g.beginPath(); g.moveTo(x, y - h); const pr = [];
    for (let i = 1; i <= n; i++) { const t = i / n; pr.push([h * .17 * Math.pow(t, .8) * (.7 + r() * .55), h * .17 * Math.pow(t, .8) * (.7 + r() * .55), y - h + h * .95 * t]) }
    for (const p of pr) { g.lineTo(x + p[0], p[2] + h * .012); g.lineTo(x + p[0] * .42, p[2] - h * .012) } g.lineTo(x + h * .015, y); g.lineTo(x - h * .015, y);
    for (const p of pr.reverse()) { g.lineTo(x - p[1] * .42, p[2] - h * .012); g.lineTo(x - p[1], p[2] + h * .012) } g.fill();
    if (lt) { g.strokeStyle = lt; g.lineWidth = max(.5, h * .008); g.globalAlpha = .55; g.beginPath(); for (const p of pr) { if (r() < .7) { g.moveTo(x - p[1] * .15, p[2] - h * .05); g.lineTo(x - p[1] * .85, p[2]) } } g.stroke(); g.globalAlpha = 1 }
  }

  // ---- 岩壁 ----
  function rock(g, pts, o = {}) {
    const r = rng(o.seed || 5), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = max(-40, min(...xs)), x1 = min(W + 40, max(...xs)), y0 = min(...ys), y1 = min(H + 10, max(...ys));
    g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath();
    const G = g.createLinearGradient(0, y0, 0, y1); G.addColorStop(0, o.top || P.rock); G.addColorStop(1, o.bot || P.rockDk); g.fillStyle = G; g.fill(); g.clip();
    const S = V.S, area = (x1 - x0) * (y1 - y0), n = min(620, area / (S * S) * (o.den || 1.5)); g.lineCap = 'butt'; g.lineJoin = 'miter';
    for (let i = 0; i < n; i++) { // 一塊一塊的切面，左上受光
      const big = i < n * .3, x = lerp(x0 - S, x1, r()), y = lerp(y0 - S * .6, y1, r()), w = (big ? .9 + r() * 1.7 : .3 + r() * .9) * S, h = (big ? 1.6 + r() * 3 : .5 + r() * 1.5) * S, k = (o.tilt || 0) * h, lt = r();
      const p = [[x, y + h * .12 * r()], [x + w * .55, y - h * .06], [x + w, y + h * (.1 + r() * .2)], [x + w * .92 - k, y + h * (.75 + r() * .2)], [x + w * .4 - k, y + h], [x - w * .06 - k, y + h * (.5 + r() * .3)]];
      g.fillStyle = lt < .42 ? P.rockLt : P.rockDk; g.globalAlpha = lt < .42 ? .05 + r() * .12 : .2 + r() * .4; g.beginPath(); p.forEach((q, j) => j ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fill();
      g.strokeStyle = P.rockLt; g.globalAlpha = .16 + r() * .4; g.lineWidth = max(.8, S * .045); g.beginPath(); g.moveTo(...p[5]); g.lineTo(...p[0]); g.lineTo(...p[1]); if (r() < .4) g.lineTo(...p[2]); g.stroke();
      g.strokeStyle = P.ink; g.globalAlpha = .4 + r() * .3; g.beginPath(); g.moveTo(...p[2]); g.lineTo(...p[3]); g.lineTo(...p[4]); g.stroke();
      if (r() < .5) { g.strokeStyle = lt < .42 ? P.rockLt : P.ink; g.globalAlpha = .22 + r() * .25; g.lineWidth = max(.7, S * .035); g.beginPath(); const m = 3 + r() * 6 | 0, len = h * (.2 + r() * .3); for (let j = 0; j < m; j++) { const xx = x + w * (.12 + j * .1), yy = y + h * (.18 + j * .03); g.moveTo(xx, yy); g.lineTo(xx - k * .3, yy + len * (1 - j / m * .6)) } g.stroke() } // 排線
    }
    for (let i = 0; i < (o.crack ?? 6); i++) { let x = lerp(x0, x1, r()), y = lerp(y0, y1, r() * .5); g.strokeStyle = P.ink; g.globalAlpha = .7; g.lineWidth = max(1, S * .07); g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 7; j++) { x += (r() - .5) * S * .9; y += (.4 + r()) * S; g.lineTo(x, y) } g.stroke() }
    g.restore(); g.globalAlpha = 1;
  }
  const jag = (a, b, n, amp, seed) => { const r = rng(seed), o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([lerp(a[0], b[0], t) + (i && i < n ? (r() - .5) * amp : 0), lerp(a[1], b[1], t) + (i && i < n ? (r() - .5) * amp * .7 : 0)]) } return o };
  function grass(g, x0, x1, yf, seed, hgt = 9) { const r = rng(seed); g.lineCap = 'round'; for (let x = x0; x < x1; x += 2 + r() * 5) { const y = yf(x), h = (.4 + r()) * hgt * V.S / 24; g.strokeStyle = r() < .3 ? P.treeLt : P.tree; g.lineWidth = 1 + r(); g.beginPath(); g.moveTo(x, y + 1); g.quadraticCurveTo(x + (r() - .5) * h, y - h * .7, x + (r() - .5) * h * 1.8, y - h); g.stroke() } }

  // ---- 房子。窗戶記下來，之後一盞一盞點亮 ----
  function house(g, x, y, w, h, o = {}) {
    const S = V.S, X0 = sx(x), Y0 = sy(y), ww = w * S, hh = h * S, rh = (o.rh || .95) * S * (w / 4) ** .5, ov = .35 * S, r = rng((x * 97 + y * 31) | 0), far = clamp(y / 16);
    const wall = o.wall || mix(rgbHex(P.wall), rgbHex(P.mist), far * .18), roof = o.roof || P.roof;
    g.fillStyle = P.rockDk; g.fillRect(X0 - .1 * S, Y0 - .1 * S, ww + .2 * S, .5 * S + far * 2);
    g.fillStyle = wall; g.fillRect(X0, Y0 - hh, ww, hh); g.fillStyle = 'rgba(6,18,28,.28)'; g.fillRect(X0, Y0 - hh, ww, .28 * S); g.fillRect(X0 + ww * .74, Y0 - hh, ww * .26, hh);
    g.strokeStyle = 'rgba(8,22,32,.35)'; g.lineWidth = 1; g.beginPath(); for (let i = .3; i < h; i += .3) { g.moveTo(X0, Y0 - i * S); g.lineTo(X0 + ww, Y0 - i * S) } g.stroke();
    if (o.flat) { g.fillStyle = roof; g.fillRect(X0 - .2 * S, Y0 - hh - .25 * S, ww + .4 * S, .3 * S) } else {
      g.fillStyle = roof; g.beginPath(); g.moveTo(X0 - ov, Y0 - hh + .12 * S); g.lineTo(X0 + ww * .1, Y0 - hh - rh);
      if (o.temple) { g.quadraticCurveTo(X0 - ov * 1.2, Y0 - hh - rh * 1.02, X0 - ov * 1.5, Y0 - hh - rh * 1.5); g.quadraticCurveTo(X0 + ww * .5, Y0 - hh - rh * .75, X0 + ww + ov * 1.5, Y0 - hh - rh * 1.5); g.quadraticCurveTo(X0 + ww + ov * 1.2, Y0 - hh - rh * 1.02, X0 + ww * .9, Y0 - hh - rh) } else g.lineTo(X0 + ww * .9, Y0 - hh - rh);
      g.lineTo(X0 + ww + ov, Y0 - hh + .12 * S); g.closePath(); g.fill();
      g.strokeStyle = P.rockLt; g.globalAlpha = .5; g.lineWidth = 1; g.beginPath(); const n = max(4, w * 2.2 | 0); for (let i = 1; i < n; i++) { const t = i / n; g.moveTo(X0 + ww * lerp(.1, .9, t), Y0 - hh - rh); g.lineTo(lerp(X0 - ov, X0 + ww + ov, t), Y0 - hh + .1 * S) } g.stroke();
      g.globalAlpha = .9; g.strokeStyle = P.rim; g.lineWidth = max(1, .05 * S); g.beginPath(); g.moveTo(X0 + ww * .1, Y0 - hh - rh); g.lineTo(X0 + ww * .9, Y0 - hh - rh); g.stroke(); g.globalAlpha = 1;
    }
    const rows = o.rows || 1, cols = o.cols || max(1, w / 1.5 | 0), cw = ww / cols;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const door = !j && !o.rows && i === (cols > 1 ? cols - 1 : 9), wd = min(cw * .56, .95 * S), hd = (door ? 1.5 : .8) * S * (o.rows ? .85 : 1), wx = X0 + cw * (i + .5) - wd / 2, wy = door ? Y0 - hd : Y0 - hh + .55 * S + j * (hh - .4 * S) / rows;
      g.fillStyle = '#0a1a26'; g.fillRect(wx, wy, wd, hd); g.strokeStyle = 'rgba(150,180,188,.28)'; g.lineWidth = 1; g.strokeRect(wx + .5, wy + .5, wd - 1, hd - 1);
      wins.push({ x: wx, y: wy, w: wd, h: hd, k: r(), door, y0: Y0 });
    }
  }
  const rgbHex = c => c[0] === '#' ? c : '#' + c.match(/\d+/g).slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join('');
  function pole(g, x, y, h) { const S = V.S; g.strokeStyle = P.tree; g.lineWidth = max(1.2, .12 * S); g.beginPath(); g.moveTo(sx(x), sy(y)); g.lineTo(sx(x), sy(y + h)); g.moveTo(sx(x - .5), sy(y + h - .5)); g.lineTo(sx(x + .5), sy(y + h - .5)); g.stroke(); return [sx(x), sy(y + h - .45)] }

  // 斷橋：畫在稍遠的地方，不擋住軌跡
  function bridge(g, bx, by, s) {
    const S = V.S * s, x = a => sx(bx) + a * S, y = a => sy(by) - a * S, col = mix(rgbHex(P.r4), rgbHex(P.r3), .35), r = rng(77); g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round';
    const tower = (tx, lean) => { g.save(); g.translate(x(tx), y(-3)); g.rotate(lean); g.lineWidth = .42 * S; g.beginPath(); g.moveTo(-.7 * S, 0); g.lineTo(-.5 * S, -11 * S); g.moveTo(.7 * S, 0); g.lineTo(.5 * S, -11 * S); g.stroke(); g.lineWidth = .2 * S; g.beginPath(); for (let i = 0; i < 5; i++) { g.moveTo(-.65 * S, -(i * 2.2) * S); g.lineTo(.6 * S, -(i * 2.2 + 2.1) * S); g.moveTo(.65 * S, -(i * 2.2) * S); g.lineTo(-.6 * S, -(i * 2.2 + 2.1) * S) } g.stroke(); g.fillRect(-.85 * S, -11.3 * S, 1.7 * S, .5 * S); g.restore() };
    tower(0, 0); tower(24, .05);
    g.lineWidth = max(1.2, .13 * S); // 主索：左邊斷了垂進谷裡，右邊只剩半條
    g.beginPath(); g.moveTo(x(-7), y(-1)); g.quadraticCurveTo(x(-3), y(3.5), x(0), y(8)); g.bezierCurveTo(x(3), y(3), x(5), y(1), x(6), y(-5)); g.quadraticCurveTo(x(6.3), y(-7.5), x(7.4), y(-7)); g.stroke();
    g.beginPath(); g.moveTo(x(32), y(0)); g.quadraticCurveTo(x(28), y(4), x(24), y(8)); g.bezierCurveTo(x(21), y(3.2), x(18.6), y(1.8), x(17.4), y(-1)); g.quadraticCurveTo(x(16.8), y(-4), x(17.8), y(-6)); g.stroke();
    const deck = (a, b, ya, yb) => { const n = 12; g.lineWidth = .36 * S; g.beginPath(); g.moveTo(x(a), y(ya)); g.quadraticCurveTo(x((a + b) / 2), y(ya + (yb - ya) * .3), x(b), y(yb)); g.stroke(); g.lineWidth = max(.8, .07 * S); for (let i = 0; i <= n; i++) { const t = i / n, xx = lerp(a, b, t), yy = lerp(ya, yb, t * t); g.beginPath(); g.moveTo(x(xx), y(yy)); g.lineTo(x(xx + (r() - .5) * .3), y(yy + 1)); g.stroke() } };
    deck(-5, 5.4, 0, -2.4); deck(29, 18.6, 0, -1.8);
    g.lineWidth = max(.8, .06 * S); for (const [a, b, t] of [[1, 6.6, 0], [2, 4.6, -.3], [3, 3.3, -.7], [4, 2, -1.3], [23, 6.6, 0], [22, 4.7, -.2], [21, 3.6, -.6], [20, 2.8, -1.1]]) { g.beginPath(); g.moveTo(x(a), y(b)); g.lineTo(x(a + (r() - .5) * .4), y(t)); g.stroke() }
    g.lineWidth = .3 * S; g.beginPath(); g.moveTo(x(5.4), y(-2.4)); g.lineTo(x(6.1), y(-4.6)); g.moveTo(x(18.6), y(-1.8)); g.lineTo(x(18.1), y(-3.4)); g.stroke();
  }

  // 老檜木：斷頂、粗幹、少枝。只有樹幹會擋住箱子
  function oldTree(g, x, top) {
    const S = V.S, X0 = sx(x), Y0 = sy(-.45), Y1 = sy(top), h = Y0 - Y1, r = rng(31), w = .5 * S; g.lineJoin = 'round';
    const limb = (y, dir, len, up) => { const a = [X0 + dir * w * .3, Y0 - h * y], m = [a[0] + dir * len * .55 * S, a[1] - up * .3 * S], e = [a[0] + dir * len * S, a[1] - up * S]; g.strokeStyle = P.tree; g.lineCap = 'round'; g.lineWidth = .3 * S; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...m, ...e); g.stroke(); for (let i = 0; i < 7; i++) { const t = .35 + r() * .65, cx = lerp(a[0], e[0], t), cy = lerp(a[1], e[1], t) - r() * .3 * S; g.fillStyle = r() < .5 ? P.tree : P.treeLt; g.beginPath(); for (let k = 0; k < 9; k++) { const an = PI + k / 8 * PI, rr = (.36 + r() * .26) * S; g.lineTo(cx + cos(an) * rr * 1.5, cy + sin(an) * rr * .8) } g.closePath(); g.fill() } };
    limb(.94, -1, 1.3, .5); limb(.8, 1, 1.5, .45); limb(.62, -1, 1.6, .1); limb(.5, 1, 1.2, .1);
    g.fillStyle = P.tree; g.beginPath(); g.moveTo(X0 - w * 1.9, Y0 + 3); g.quadraticCurveTo(X0 - w * .9, Y0 - h * .1, X0 - w * .86, Y0 - h * .35); g.lineTo(X0 - w * .72, Y1 + 6); g.lineTo(X0 - w * .45, Y1 - .25 * S); g.lineTo(X0 - w * .2, Y1 + 2); g.lineTo(X0 + w * .12, Y1 - .5 * S); g.lineTo(X0 + w * .3, Y1); g.lineTo(X0 + w * .72, Y1 + 4); g.lineTo(X0 + w * .86, Y0 - h * .4); g.quadraticCurveTo(X0 + w * .95, Y0 - h * .1, X0 + w * 2, Y0 + 3); g.fill();
    g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const y = Y0 - r() * h * .97, xx = X0 + (r() * 1.4 - .8) * w; g.strokeStyle = xx < X0 ? P.rim : P.rockLt; g.globalAlpha = .12 + r() * .4; g.lineWidth = .8 + r() * 1.2; g.beginPath(); g.moveTo(xx, y); g.quadraticCurveTo(xx + (r() - .5) * 4, y + 8, xx + (r() - .5) * 5, y + 12 + r() * 20); g.stroke() } g.globalAlpha = 1;
  }

  // 近的地形：左邊山壁、這一岸、對岸
  const nearTop = () => -4.2 * V.E, cliffX = () => 3.2 * lerp(1, V.E, .7), waterY = () => min(-4.2 * V.E - 1.9, -(V.h - V.oy) / V.S * .6), wallX = () => -4.6 * lerp(1, V.E, .35);
  function ground(g) {
    const B = H + 30, nt = sy(nearTop()), cx = sx(cliffX()), fx = sx(site.gx), top = sy(site.h - .45), wx = sx(wallX()), wy = sy(waterY()), S = V.S;
    // 對岸
    const face = jag([fx, top], [fx + 1.8 * S, B], 13, .7 * S, 21); rock(g, [[fx + .2 * S, top - 1], ...face, [W + 60, B], [W + 60, top]], { seed: 3, crack: 9 });
    g.strokeStyle = P.rim; g.lineWidth = max(2, .11 * S); g.beginPath(); g.moveTo(fx - 1, top + 1); g.lineTo(W + 40, top + 1); g.stroke();
    g.strokeStyle = P.rockLt; g.globalAlpha = .6; g.lineWidth = 1.2; g.beginPath(); face.forEach((p, i) => i ? g.lineTo(p[0] + 1, p[1]) : g.moveTo(...p)); g.stroke(); g.globalAlpha = 1;
    { const r = rng(9); g.fillStyle = P.tree; for (let i = 0; i < 15; i++) { const p = face[1 + i % (face.length - 3)]; g.globalAlpha = .85; const n = 5 + r() * 6, l = (.3 + r() * .7) * S; g.strokeStyle = i % 3 ? P.tree : P.treeLt; g.lineWidth = 1.2; for (let k = 0; k < n; k++) { g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] - l * r(), p[1] - l * .2, p[0] - l * (.3 + r() * .7), p[1] + l * (r() - .1)); g.stroke() } } g.globalAlpha = 1 }
    grass(g, fx + .3 * S, W + 20, () => top + 2, 12, 5);
    // 這一岸
    const nf = jag([cx, nt], [cx - 1.4 * S, B], 9, .8 * S, 8); rock(g, [[-40, nt], [cx - .1 * S, nt], ...nf, [-40, B]], { seed: 14 });
    g.strokeStyle = P.rim; g.lineWidth = max(2, .1 * S); g.beginPath(); g.moveTo(-10, nt); g.lineTo(cx, nt); g.stroke(); grass(g, 0, cx, () => nt + 2, 5, 7);
    // 左邊山壁：側面投影的「螢幕」，漆了高度標尺
    const wall = jag([wx, nt + 4], [wx - .1 * S, -20], 16, .24 * S, 4); rock(g, [[-40, nt + 4], ...wall, [-40, -20]], { seed: 6, tilt: .12, crack: 3, top: P.rock, bot: P.rockDk });
    g.strokeStyle = P.rim; g.globalAlpha = .75; g.lineWidth = 1.5; g.beginPath(); wall.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.globalAlpha = 1;
  }
  function marks(g) { // 山壁上的高度標尺，和拉過溪谷的量測鋼索
    const S = V.S, wx = sx(wallX()), hTop = (V.oy - 6) / S; g.textAlign = 'right'; g.textBaseline = 'middle'; g.strokeStyle = P.rim; g.fillStyle = P.rim;
    for (let y = 0; y < hTop; y++) { const big = y % 5 === 0; g.globalAlpha = big ? .95 : .5; g.lineWidth = big ? 2 : 1; g.beginPath(); g.moveTo(wx - 1, sy(y)); g.lineTo(wx - (big ? .62 : .3) * S - 2, sy(y)); g.stroke(); if (big && y && S > 14) { g.font = `${Math.round(15 * V.f)}px Gauge`; g.fillText(y, wx - .75 * S - 3, sy(y)) } } g.globalAlpha = 1;
  }

  // ---- 山坡和村子 ----
  const slope = x => { const d = max(0, x - site.gx / site.s0 * 1 - 1.5); return site.h + (site.site === 'terrace' ? .3 : .5) + Math.pow(d, 1.24) * (site.site === 'terrace' ? .22 : .335) };
  function village(g) {
    const S = V.S, y = x => sy(slope(x)), r = rng(5), x0 = sx(site.gx + .4), rt = (W - V.ox) / S + 2; wins = [];
    g.beginPath(); g.moveTo(x0, sy(site.h - .5)); const f = fbm(91), prof = []; for (let x = x0; x < W + 30; x += 6) { const wx = (x - V.ox) / S, k = ss((wx - site.gx) / 6), yy = y(wx) - (4.2 + (f(wx * .16) - .5) * 5) * S * k; prof.push([x, yy]); g.lineTo(x, yy) } g.lineTo(W + 30, H); g.lineTo(x0, H); g.closePath();
    const G = g.createLinearGradient(0, sy(site.h + 20), 0, sy(site.h)); G.addColorStop(0, P.r3); G.addColorStop(1, P.r4); g.fillStyle = G; g.fill(); g.save(); g.clip();
    for (let i = 0; i < 900; i++) { const x = lerp(x0, W, r()), yy = sy(site.h + r() * 21), l = (3 + r() * 11); g.strokeStyle = r() < .5 ? P.treeLt : P.tree; g.globalAlpha = .14 + r() * .3; g.lineWidth = 1 + r() * 1.4; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + (r() - .3) * l * .8, yy + l); g.stroke() }
    g.strokeStyle = P.rockLt; g.lineWidth = 1.2; for (let i = 0; i < 46; i++) { const wx = lerp(site.gx + 6, rt, r()), yy = sy(slope(wx) + 1 + r() * 4), l = (1.2 + r() * 3) * S; g.globalAlpha = .25 + r() * .3; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(sx(wx) - l * (1 - j * .2), yy + j * .32 * S); g.quadraticCurveTo(sx(wx), yy + j * .32 * S - .35 * S, sx(wx) + l * (1 - j * .15), yy + j * .32 * S - .15 * S); g.stroke() } } g.restore(); g.globalAlpha = 1;
    for (const p of prof) if (r() < .36) conifer(g, p[0], p[1] + 4, (1.6 + r() * 2.6) * S, P.r4, r, P.treeLt);
    // 房子由遠到近
    const b = site.gx, top = site.site === 'terrace', hs = top
      ? [[b + 15, 6.2, 3.6, 2.2], [b + 9.5, 4.6, 3.4, 2.1], [b + 19, 3.9, 4, 2.4], [b + 5.2, 2.5, 3.4, 2.1], [b + 12.5, 2.2, 5.5, 2.3, { cols: 4 }], [b + 6.4, 0, 6, 2.9, { cols: 4, flat: 1, clinic: 1 }], [b + 15, 0, 4.6, 2.5]]
      : [[b + 23, 12.6, 3.4, 2], [b + 17.5, 11, 3, 1.9], [b + 20.6, 9.2, 5, 2.3, { temple: 1, rh: 1.2 }], [b + 14, 8, 3.6, 2.1], [b + 25, 7.8, 4, 2.3], [b + 9.2, 5.3, 3.2, 2], [b + 17, 5.2, 7.2, 3.4, { rows: 2, cols: 6, flat: 1, school: 1 }], [b + 5.6, 2.7, 3.2, 2], [b + 12.4, 3, 3.8, 2.2], [b + 25.4, 4.2, 4.6, 2.5], [b + 8, .3, 4.4, 2.5], [b + 14, .4, 3.8, 2.4], [b + 20, .3, 5, 2.7]];
    const last = (W - V.ox) / S - .5;
    for (const [x, dy, w, h, o] of hs) { if (x + w > last + 2) continue; conifer(g, sx(x - .7), sy(site.h + dy - .3), (2.6 + r() * 1.8) * S, P.tree, r, P.treeLt); if (r() < .7) conifer(g, sx(x + w + .8), sy(site.h + dy - .4), (2 + r() * 1.8) * S, P.tree, r, P.treeLt); house(g, x, site.h + dy - .42, w, h, o); if (o?.school) { g.strokeStyle = P.rim; g.lineWidth = 1.5; g.beginPath(); g.moveTo(sx(x - .3), sy(site.h + dy)); g.lineTo(sx(x - .3), sy(site.h + dy + 5)); g.stroke() } if (o?.clinic) { g.fillStyle = P.rim; const cx = sx(x + 1), cy = sy(site.h + dy + 2.75), k = .13 * S; g.fillRect(cx - k, cy - 3 * k, 2 * k, 6 * k); g.fillRect(cx - 3 * k, cy - k, 6 * k, 2 * k) } }
    // 電線桿和路燈
    const ps = [[b + 3.6, 0], [b + 11.4, 1.6], [b + 18.6, 3.2], [b + 26, 5]].filter(p => p[0] < last).map(p => pole(g, p[0], site.h + p[1] * (top ? .5 : 1), 4.6)); g.strokeStyle = P.tree; g.lineWidth = 1; for (let i = 1; i < ps.length; i++) { g.beginPath(); g.moveTo(...ps[i - 1]); g.quadraticCurveTo((ps[i - 1][0] + ps[i][0]) / 2, max(ps[i - 1][1], ps[i][1]) + S * .9, ...ps[i]); g.stroke() }
    // 點燈順序：由下往上，帶一點隨機；路燈留給結局
    wins.sort((a, b) => (b.y0 - a.y0) * .02 + (a.k - b.k) * 6); lamps = []; for (let i = 0; i < 26; i++) { const x = b + 3 + i * .95; if (x > last) break; lamps.push({ x: sx(x), y: sy(site.h + (top ? .25 : .34) * i * (top ? .35 : .5) + .5 + sin(i * .9) * .35), r: 2 + (i % 3) }) }
  }
  let lamps = [];

  function build() {
    V.z = 1; // 靜態圖層一律用原尺寸畫
    const cw = W * D | 0, ch = H * D | 0, L2 = {}, t0 = performance.now();
    for (const k of ['back', 'mid', 'near', 'fore', 'lit']) { const c = L[k] && L[k].width === cw && L[k].height === ch ? L[k] : mk(cw, ch), g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch); g.setTransform(D, 0, 0, D, 0, 0); L2[k] = c; L2['g' + k] = g }
    L = { ...L2, mist: L.mist, grain: L.grain && L.grainW === cw ? L.grain : null, glow: L.glow, puff: L.puff }; litDrawn = -1;
    palette(site.dusk, site.planet); const g = L.gback, o = V.oy, k = site.seed || 0, night = P.dusk;
    // 天空
    const G = g.createLinearGradient(0, 0, 0, o * 1.02); P.sky.forEach((c, i) => G.addColorStop([0, .34, .72, 1][i], c)); g.fillStyle = G; g.fillRect(0, 0, W, H);
    { const r = rng(40 + k), f = fbm(8 + k); g.lineWidth = 1; for (let y = 3; y < o; y += 5 + r() * 7) { g.strokeStyle = r() < .5 ? '#ffffff' : '#06202f'; g.globalAlpha = .035 + r() * .05; g.beginPath(); for (let x = -10; x < W + 10; x += 16) { const yy = y + (f(x / 260 + y * .013) - .5) * 26; x < 0 ? g.moveTo(x, yy) : g.lineTo(x, yy) } g.stroke() } g.globalAlpha = 1 }
    if (night > .6 || site.planet === '月球') { const r = rng(12); for (let i = 0; i < 130; i++) { const s = r(); g.globalAlpha = (.25 + r() * .7) * (site.planet === '月球' ? 1 : ss((night - .55) / .45)); g.fillStyle = '#dce9ee'; g.beginPath(); g.arc(r() * W, Math.pow(r(), 1.5) * o * .7, .5 + s * s * 1.5, 0, TAU); g.fill() } g.globalAlpha = 1 }
    if (site.planet === '月球') { const ex = W * (W > H ? .4 : .7), ey = o * (W > H ? .24 : .5), er = 34 * V.f; g.fillStyle = '#4f86a6'; g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(232,242,244,.8)'; for (const [a, b, c, d] of [[-.3, -.5, .7, .16], [.2, .1, .8, .13], [-.2, .5, .6, .14], [.4, -.2, .4, .1]]) { g.beginPath(); g.ellipse(ex + a * er, ey + b * er, c * er, d * er, -.35, 0, TAU); g.fill() } g.fillStyle = 'rgba(2,6,12,.72)'; g.beginPath(); g.arc(ex + er * .55, ey + er * .1, er, 0, TAU); g.fill(); g.restore() }
    if (!site.planet || site.planet === '地球') { const r = rng(60 + k); for (let i = 0; i < 7; i++) { const x = r() * W, y = o * (.08 + r() * .34), w = W * (.12 + r() * .2), h = 5 + r() * 12; const CG = g.createLinearGradient(0, y - h, 0, y + h); CG.addColorStop(0, mix(rgbHex(P.sky[2]), '#ffffff', .1, 0)); CG.addColorStop(.6, mix(rgbHex(P.sky[2]), '#ffffff', .12, .5)); CG.addColorStop(1, mix(rgbHex(P.sky[1]), '#0a2436', .3, .35)); g.fillStyle = CG; g.beginPath(); g.moveTo(x - w, y); for (let a = 0; a <= 1; a += .1) g.lineTo(x - w + a * 2 * w, y - h * sin(a * PI) * (.6 + r() * .5)); g.lineTo(x + w, y); g.quadraticCurveTo(x, y + h * .7, x - w, y); g.fill() } }
    ridge(g, { seed: 11 + k, valley: .46, left: .62, mid: .44, right: .55, amp: .2, freq: 5, len: .42, col: P.r1, fade: P.mist, lt: P.mist, dk: P.r2, strokes: 700, peaks: [[.4, .16, .07], [.52, .1, .05], [.12, .06, .06]], sz: .8 });
    ridge(g, { seed: 23 + k, valley: .47, left: .6, mid: .2, right: .5, amp: .17, freq: 6, len: .4, col: P.r2, fade: P.mist, lt: P.r1, dk: P.r3, strokes: 900, trees: 3.2 });
    ridge(L.gmid, { seed: 37 + k, valley: .45, left: .56, mid: -.02, right: .36, amp: .15, freq: 7, len: .42, col: P.r3, fade: P.mist, lt: P.r2, dk: P.tree, strokes: 1000, trees: 7, drop: .02 });
    { const m = L.gmid, r = rng(3), vx = W * .452, vy = o * .97, by = sy(waterY()) + 4, xa = sx(cliffX() - .5), xb = sx(site.gx + 1), w = t => 2 + Math.pow(t, 1.9) * (xb - xa) * .5, cx = t => lerp(vx, (xa + xb) / 2, Math.pow(t, 1.3)) + sin(t * 8.5) * 24 * V.f * (1 - t) * t * 2.2;
      const G2 = m.createLinearGradient(0, vy, 0, by); G2.addColorStop(0, P.mistA(.7)); G2.addColorStop(.35, P.water); G2.addColorStop(1, P.water); m.fillStyle = G2; m.beginPath(); for (let t = 0; t <= 1.001; t += .04) m.lineTo(cx(t) - w(t), lerp(vy, by, t)); for (let t = 1; t >= -.001; t -= .04) m.lineTo(cx(t) + w(t), lerp(vy, by, t)); m.fill();
      m.strokeStyle = P.foam; m.lineCap = 'round'; for (let i = 0; i < 120; i++) { const t = Math.pow(r(), .7), y = lerp(vy, by, t), u = (r() * 2 - 1) * .92, l = (.05 + r() * .2) * w(t); m.globalAlpha = .12 + r() * .4; m.lineWidth = .7 + t * 1.5; m.beginPath(); const x = cx(t) + u * w(t); m.moveTo(x - l, y); m.quadraticCurveTo(x, y - 1 - t * 3, x + l, y + t); m.stroke() } m.globalAlpha = 1 }
    const br = { yard: [6.6, .3, .6], tree: [6.4, -.4, .6], terrace: [6.6, -.8, .66] }[site.site]; bridge(L.gmid, br[0], br[1], br[2]);
    village(L.gnear);
    ground(L.gfore); marks(L.gfore); if (site.tree) oldTree(L.gfore, site.tree.x, site.tree.h);
    { const f = L.gfore, r = rng(71), S = V.S; if (W > 700) for (const [x, h] of [[W - 6, 15], [W + 22, 19], [W - 52, 9.5]]) conifer(f, x, sy(site.h - .5) + 6, h * S * .82, P.tree, r, P.treeLt) } // 右緣的杉木框住畫面
    if (!L.mist) L.mist = [mistTex(1), mistTex(2), mistTex(3)]; if (!L.glow) { L.glow = glow('255,196,96'); L.cool = glow('214,232,236') } L.glow2 = L.glow;
    if (!L.puff) L.puff = puff(); if (!L.grain) { L.grain = grain(cw, ch); L.grainW = cw }
    if (!L.cool) L.cool = glow('214,232,236'); buildMs = performance.now() - t0;
  }
  let buildMs = 0, litDrawn = -1;
  // 可以左右無縫接起來的霧
  function mistTex(seed) {
    const w = 512, h = 128, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), r = rng(seed * 99), N = [8, 16, 32, 64].map(n => ({ n, m: n / 4, t: Float32Array.from({ length: n * (n / 4 + 1) }, r) }));
    const s = (o, x, y) => { const fx = x * o.n, fy = y * o.m, i = floor(fx), j = min(o.m - 1, floor(fy)), a = ss(fx - i), b = ss(fy - j), t = (p, k) => o.t[(k * o.n) + (p % o.n)]; return lerp(lerp(t(i, j), t(i + 1, j), a), lerp(t(i, j + 1), t(i + 1, j + 1), a), b) };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0, a = .5; for (const o of N) { v += a * s(o, x / w, y / h * .999); a *= .5 } const e = ss(sin(y / h * PI) * 1.25), d = clamp((v / .94 - .34) * 1.9) * e; const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = d * 255 }
    g.putImageData(im, 0, 0); return c;
  }
  const tintCache = {}; // 霧的顏色跟著天色走
  function tint(i) { const key = i + P.mist; if (tintCache[key]) return tintCache[key]; const s = L.mist[i], c = mk(s.width, s.height), g = c.getContext('2d'); g.drawImage(s, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = P.mist; g.fillRect(0, 0, c.width, c.height); const ks = Object.keys(tintCache); if (ks.length > 12) delete tintCache[ks[0]]; return tintCache[key] = c }
  function glow(c) { const s = 128, k = mk(s, s), g = k.getContext('2d'), G = g.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, `rgba(${c},.85)`); G.addColorStop(.18, `rgba(${c},.36)`); G.addColorStop(.5, `rgba(${c},.1)`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.fillRect(0, 0, s, s); return k }
  function puff() { const k = mk(96, 96), g = k.getContext('2d'), r = rng(4); for (let i = 0; i < 16; i++) { const a = r() * TAU, d = r() * 22, R = 12 + r() * 14, G = g.createRadialGradient(48 + cos(a) * d, 48 + sin(a) * d, 0, 48 + cos(a) * d, 48 + sin(a) * d, R); G.addColorStop(0, 'rgba(226,236,236,.32)'); G.addColorStop(1, 'rgba(226,236,236,0)'); g.fillStyle = G; g.fillRect(0, 0, 96, 96) } return k }
  function grain(w, h) { // 紙的纖維和木紋，最後蓋在整張畫上
    const c = mk(w, h), g = c.getContext('2d'), t = mk(256, 256), tg = t.getContext('2d'), im = tg.createImageData(256, 256), r = rng(2); for (let i = 0; i < im.data.length; i += 4) { const v = r() < .5 ? 0 : 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = r() * 15 } tg.putImageData(im, 0, 0);
    g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, w, h);
    const G = g.createRadialGradient(w / 2, h * .46, min(w, h) * .42, w / 2, h * .5, hypot(w, h) * .6); G.addColorStop(0, 'rgba(3,12,20,0)'); G.addColorStop(1, 'rgba(3,12,20,.42)'); g.fillStyle = G; g.fillRect(0, 0, w, h); return c;
  }

  // ---- 每一格 ----
  const blit = (c, z) => { if (z === 1) X.drawImage(c, 0, 0, W, H); else X.drawImage(c, V.ox * (1 - z), V.oy * (1 - z), W * z, H * z) };
  function mistBand(i, y, h, sp, a, off = 0) { const t = tint(i), w = h * 4.6; let x = -((time * sp + off) % w); if (x > 0) x -= w; X.globalAlpha = a; for (; x < W; x += w) X.drawImage(t, x, y, w + 1, h); X.globalAlpha = 1 }
  const birds = Array.from({ length: 7 }, (_, i) => ({ x: .3 + i * .03, y: .3 + (i % 3) * .025, p: i, vx: .012, vy: 0 }));
  const drops = Array.from({ length: 150 }, () => [random(), random(), .6 + random() * .7]);

  // 燈：lit 是已經亮幾扇窗；all 0→1 是結局時整個村子亮起來
  function lights(lit, all, z) { const o_all = all;
    const n = lit + all * (wins.length - lit), f = L.glit; if (abs(n - litDrawn) > .02) {
      litDrawn = n; f.clearRect(0, 0, W, H);
      wins.forEach((w, i) => { const a = clamp(n - i); if (!a) return; f.globalAlpha = a; f.fillStyle = '#ffce7a'; f.fillRect(w.x, w.y, w.w, w.h); f.fillStyle = '#fff0c4'; f.fillRect(w.x + w.w * .16, w.y + w.h * .2, w.w * .68, w.h * .5); f.strokeStyle = 'rgba(70,40,10,.55)'; f.lineWidth = 1; f.beginPath(); f.moveTo(w.x + w.w / 2, w.y); f.lineTo(w.x + w.w / 2, w.y + w.h); f.moveTo(w.x, w.y + w.h * .5); f.lineTo(w.x + w.w, w.y + w.h * .5); f.stroke(); f.globalCompositeOperation = 'lighter'; const R = (w.door ? 2.5 : 2.1) * V.S * (1 + all * .5); f.globalAlpha = a * (.5 + all * .2); f.drawImage(L.glow, w.x + w.w / 2 - R, w.y + w.h / 2 - R, 2 * R, 2 * R); f.globalCompositeOperation = 'source-over' });
      if (all) lamps.forEach((p, i) => { const a = clamp(all * lamps.length * 1.2 - i * .9); f.globalAlpha = a; f.fillStyle = '#ffe2a0'; f.beginPath(); f.arc(p.x, p.y, max(1.6, .1 * V.S), 0, TAU); f.fill(); f.globalCompositeOperation = 'lighter'; const R = 1.5 * V.S; f.globalAlpha = a * .6; f.drawImage(L.glow, p.x - R, p.y - R, 2 * R, 2 * R); f.globalCompositeOperation = 'source-over' }); f.globalAlpha = 1;
    }
    if (n > .01) { blit(L.lit, z); X.globalCompositeOperation = 'lighter'; const k = n / max(1, wins.length), R = 17 * V.S * z; X.globalAlpha = (k * .3 + (o_all || 0) * .22) * (1 + .04 * sin(time * 1.7)); X.drawImage(L.glow, V.ox + (site.gx + 14) * V.S * z - R * 1.5, V.oy - (site.h + 4) * V.S * z - R, 3 * R, 2 * R); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over' }
    return n / max(1, wins.length);
  }
  const hamlet = Array.from({ length: 9 }, (_, i) => { const r = rng(500 + i * 7), c = [.1 + i * .052, .6 + (i % 3) * .07 + r() * .05]; return Array.from({ length: 5 + r() * 5 | 0 }, () => [c[0] + (r() - .5) * .05, c[1] + (r() - .5) * .045, .7 + r() * .7]) }).flat();
  function farLights(a) { // 最好的結局：對面幾座山的聚落也跟著亮
    if (a <= 0) return; hamlet.forEach(([u, v, s], i) => { const k = clamp(a * hamlet.length * 1.5 - hamlet.length * .4 - i); if (!k) return; const x = u * W, y = v * V.oy, R = 13 * s * V.f * clamp(W / 1000, .5, 1); X.globalCompositeOperation = 'lighter'; X.globalAlpha = k * .75; X.drawImage(L.glow, x - R, y - R, 2 * R, 2 * R); X.globalCompositeOperation = 'source-over'; X.fillStyle = '#ffe2a0'; X.globalAlpha = k; X.fillRect(x - 1.3 * V.f, y - 1.3 * V.f, 2.6 * V.f, 2.6 * V.f) }); X.globalAlpha = 1;
  }
  function river(k, z) {
    const y0 = V.oy + (-waterY()) * V.S * z, x0 = V.ox + (cliffX() - 1.2) * V.S * z, x1 = V.ox + (site.gx + 2) * V.S * z; if (y0 > H) return; const h = max(20, H - y0), G = X.createLinearGradient(0, y0, 0, H); G.addColorStop(0, P.water); G.addColorStop(1, P.rockDk); X.fillStyle = G; X.fillRect(x0, y0, x1 - x0, h);
    X.strokeStyle = P.foam; X.lineCap = 'butt'; const w = x1 - x0;
    for (let i = 0; i < 13; i++) { const v = (i / 13 + time * .05) % 1, y = y0 + v * v * h * 1.05, am = 1.5 + v * 7, d = .4 + v * 1.5; X.globalAlpha = .75 * sin(v * PI) + .06; X.lineWidth = .8 + v * 2.6; X.setLineDash([26 * d, 9 * d, 58 * d, 22 * d, 12 * d, 16 * d]); X.lineDashOffset = i * 71 - time * (14 + v * 20) * (i % 2 ? 1 : -1); X.beginPath(); for (let x = x0 - 10; x <= x1 + 10; x += 9) { const yy = y + sin(x * .035 / d + i * 2.1 + time * 1.1) * am * .55 + sin(x * .083 / d + i + time * 1.7) * am * .4; x < x0 ? X.moveTo(x, yy) : X.lineTo(x, yy) } X.stroke() } X.setLineDash([]); X.lineCap = 'round';
    if (k > .02) { X.globalCompositeOperation = 'lighter'; X.strokeStyle = '#ffbe5c'; for (let i = 0; i < 16; i++) { const v = i / 16, y = y0 + 3 + v * h; X.globalAlpha = k * .55 * (1 - v) * (.6 + .4 * sin(time * 3 + i * 2)); X.lineWidth = 2; const x = x1 - w * (.1 + .24 * ((i * .37) % 1)); X.beginPath(); X.moveTo(x - 9 - v * 12, y); X.lineTo(x + 9 + v * 12, y); X.stroke() } X.globalCompositeOperation = 'source-over' }
    X.globalAlpha = 1;
  }
  function cables(z) { // 山壁和對岸垂下來的斷纜，隨風晃
    const S = V.S * z; X.strokeStyle = P.tree; X.lineWidth = max(1.5, .09 * S); X.lineCap = 'round';
    for (const [x, y, l, p] of [[site.gx + .3, site.h - .7, 3.6, 0], [site.gx + .9, site.h - 1.2, 2.5, 1.4], [cliffX() - .1, nearTop() - .2, 2, 2.2]]) { const a = sin(time * .9 + p) * (still ? .02 : .1), X0 = V.ox + x * S, Y0 = V.oy - y * S; X.beginPath(); X.moveTo(X0, Y0); X.quadraticCurveTo(X0 - .2 * S, Y0 + l * .5 * S, X0 - (.4 + a * l) * S, Y0 + l * S); X.stroke() }
  }
  function begin(dt, o) {
    time += dt; const z = cam.zoom = lerp(cam.zoom, cam.zoomTo, 1 - Math.exp(-dt * 3.2)); if (abs(cam.zoom - cam.zoomTo) < .002) cam.zoom = cam.zoomTo; V.z = cam.zoom;
    cam.trauma = max(0, cam.trauma - dt * 1.5); cam.punch = max(0, cam.punch - dt * 2.6); cam.push = lerp(cam.push, cam.pushTo, 1 - Math.exp(-dt * .9));
    const sh = still ? 0 : cam.trauma * cam.trauma, kx = sh * 11 * sin(time * 51), ky = sh * 9 * sin(time * 69), pz = 1 + cam.punch * cam.punch * .035 + cam.push;
    X.setTransform(D, 0, 0, D, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; X.fillStyle = P.rockDk; X.fillRect(0, 0, W, H);
    const fx = cam.fx * W, fy = cam.fy * V.oy; X.setTransform(D * pz, 0, 0, D * pz, D * (fx * (1 - pz) + kx), D * (fy * (1 - pz) + ky)); V.pz = pz;
    const oy = V.oy, air = site.planet === '月球' ? 0 : site.planet === '火星' ? .4 : 1;
    blit(L.back, 1);
    if (air) { mistBand(0, oy * .44, oy * .4, 7, .55 * air); }
    // 飛鳥
    X.strokeStyle = P.r4; X.lineCap = 'round'; if (air === 1 && P.dusk < .85) for (const b of birds) { b.x += b.vx * dt; b.y += b.vy * dt; b.vx = lerp(b.vx, .012, dt * .25); b.vy = lerp(b.vy, 0, dt * .5); if (b.x > 1.1) { b.x = -.1 - random() * .2; b.y = .2 + random() * .2 } const x = b.x * W, y = b.y * oy, f = sin(time * (5 + abs(b.vx) * 90) + b.p * 1.3), s = 5.5 * V.f; X.lineWidth = 1.6; X.globalAlpha = .8; X.beginPath(); X.moveTo(x - s, y - f * s * .6); X.quadraticCurveTo(x - s * .4, y - 2 - f, x, y); X.quadraticCurveTo(x + s * .4, y - 2 - f, x + s, y - f * s * .6); X.stroke() } X.globalAlpha = 1;
    blit(L.mid, 1); farLights(o.far || 0); if (air) { mistBand(1, oy * .72, oy * .34, 12, .7 * air, 300); }
    if (z < 1) { // 鏡頭拉遠時，圖層外的山坡和平地補上去
      const xr = V.ox * (1 - z) + W * z, s = V.S * z, gy = V.oy - (site.h - .45) * s, top = (x, y) => [xr + x * s, gy - y * s]; X.fillStyle = P.r4; X.beginPath(); X.moveTo(xr - 3, H); X.lineTo(...top(-.5, 20)); X.quadraticCurveTo(...top(10, 17), ...top(19, 9)); X.quadraticCurveTo(...top(30, 2.5), ...top(64, 1.4)); X.lineTo(W + 9, gy - 1.2 * s); X.lineTo(W + 9, H); X.fill();
      const r = rng(5); for (let i = 0; i < 60; i++) { const u = r(), x = u * 190, y = x < 19 ? 19 - x * .5 : max(1, 10 - (x - 19) * .3), h = (2 + r() * 3.4) * s; if (h > 4) conifer(X, xr + x * s, gy - y * s + 2, h, P.r4, r) }
    }
    blit(L.near, z); const k = lights(o.lit || 0, o.all || 0, z); if (air && z > .9) mistBand(2, oy * .86, oy * .17, 16, .34 * air, 90);
    river(k, z);
    if (z < 1) { const s = V.S * z, xl = V.ox * (1 - z), gx = xl + W * z - 3, gy = V.oy - (site.h - .45) * s, yt = V.oy * (1 - z), G = X.createLinearGradient(0, gy, 0, gy + 90); G.addColorStop(0, P.rock); G.addColorStop(1, P.rockDk); X.fillStyle = P.rockDk; X.fillRect(xl, yt + H * z - 2, W * z, H); X.fillStyle = G; X.fillRect(gx, gy, W, H); X.fillStyle = P.rim; X.fillRect(gx, gy, W, 2); X.fillStyle = P.rockDk; X.beginPath(); X.moveTo(xl + 2, H); X.lineTo(xl + 2, yt); X.lineTo(xl * .72, yt - 26); X.lineTo(xl * .4, yt - 34); X.lineTo(0, yt - 80); X.lineTo(0, H); X.fill() }
    blit(L.fore, z); cables(z); return k;
  }
  // 第一箱的霧：遮住後半段。先把幾團邊緣柔和的霧畫好，再慢慢飄
  function fogSprite(i) { const w = 256, h = 128, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), f = fbm(300 + i), f2 = fbm(320 + i), m = hx(rgbHex(P.mist)); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w * 2 - 1, v = y / h * 2 - 1, d = 1 - hypot(u, v), n = f(x / 30 + f2(y / 22 + 9, 3) * 3.2, 4) * .55 + f2(y / 17 + f(x / 40 + 50, 3) * 3.4, 4) * .45, a = ss((d * 1.5 + n * 1.05 - .56) * 1.35) * ss((1 - max(abs(u), abs(v))) * 7), k = (y * w + x) * 4, li = .97 + (n - .5) * .26 - v * .06; im.data[k] = min(255, m[0] * li); im.data[k + 1] = min(255, m[1] * li); im.data[k + 2] = min(255, m[2] * li); im.data[k + 3] = a * 222 } g.putImageData(im, 0, 0); return c }
  function fogBank(a, x0, x1) {
    if (a <= 0) return; if (L.fogKey !== P.mist) { L.fogs = [0, 1, 2].map(fogSprite); L.fogKey = P.mist } const S = V.S, w = (x1 - x0) * S;
    for (const [u, y, k, i, p] of [[.5, 2.6, 1.15, 0, 0], [.22, 3.4, .72, 1, 2], [.8, 2.4, .8, 2, 4], [.42, 5.2, .74, 2, 1], [.68, 4.8, .7, 1, 3], [.3, 1.2, .7, 0, 5], [.62, 1, .85, 1, 6]]) { const ww = w * k, h = ww * .5 * (.92 + .05 * sin(time * .5 + p)), X0 = sx(x0) + u * w + sin(time * .22 + p) * S * .7; X.globalAlpha = a; X.drawImage(L.fogs[i], X0 - ww / 2, sy(y) - h * .6, ww, h * 1.2) } X.globalAlpha = 1;
  }
  function end(o) {
    if (o.rain > .02) { X.strokeStyle = P.foam; X.globalAlpha = .3 * min(1, o.rain + .2); X.lineWidth = 1; X.beginPath(); const n = drops.length * o.rain * (still ? .4 : 1) * q | 0; for (let i = 0; i < n; i++) { const d = drops[i]; d[1] += .022 * d[2] * (still ? .3 : 1); if (d[1] > 1) { d[1] = -.05; d[0] = random() * 1.15 } const x = d[0] * W, y = d[1] * H, l = 26 * d[2]; X.moveTo(x, y); X.lineTo(x - l * .16, y + l) } X.stroke(); X.globalAlpha = 1 }
    if (o.wipe > 0) { const a = ss(o.wipe); X.fillStyle = P.mistA(a); X.fillRect(-20, -20, W + 40, H + 40); for (let i = 0; i < 3; i++) mistBand(i, H * (i * .28 - .05), H * .6, 160, min(1, a * 1.3), i * 200) }
    X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(L.grain, 0, 0); X.setTransform(D * V.pz, 0, 0, D * V.pz, 0, 0);
  }
  const scare = () => birds.forEach((b, i) => { b.vx = .06 + random() * .08; b.vy = -.1 - random() * .1 });
  return {
    init(c) { C = c; X = c.getContext('2d', { alpha: false }); return X }, layout, sx, sy, toWorld, begin, end, fogBank, cam, scare, mix, rgba, lerp, clamp, ss, rng, conifer,
    setSite(s) { site = s; build() }, get V() { return V }, get S() { return V.S * (V.z ?? 1) }, get P() { return P }, get L() { return L }, get time() { return time }, get site() { return site }, get windows() { return wins.length }, get buildMs() { return buildMs }, get size() { return { W, H, D } },
    set quality(v) { q = v }, get quality() { return q }, set still(v) { still = v }, get still() { return still }, nearTop, cliffX, waterY, wallX,
  };
})();
