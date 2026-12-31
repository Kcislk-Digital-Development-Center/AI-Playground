// 《黑水溝》的畫：底圖（仿清代輿圖，紙本設色）、帆船、瞭望長卷、羅盤。全部用 Canvas 畫，沒有外部圖檔。
window.ART = (() => {
  const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
  const mx = lon => lon, my = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI; // 麥卡托，單位：度
  const BOUNDS = { w: 116.5, e: 122.4, s: 21.35, n: 26.25 };
  const hex = (h, a = 1) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})` };
  const mix = (a, b, t) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = s => Math.round(lerp(p >> s & 255, q >> s & 255, t)); return '#' + ((1 << 24) + (f(16) << 16) + (f(8) << 8) + f(0)).toString(16).slice(1) };
  const RIDGE = [[120.72, 22.35], [120.78, 22.75], [120.92, 23.2], [120.98, 23.55], [121.18, 24], [121.32, 24.4], [121.5, 24.8], [121.6, 25.0]];
  const segD = (p, a, b, ky = 1) => { const dx = b[0] - a[0], dy = (b[1] - a[1]) * ky, px = p[0] - a[0], py = (p[1] - a[1]) * ky, t = clamp((px * dx + py * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - dx * t, py - dy * t) };
  const ridgeD = p => { let m = 9; for (let i = 1; i < RIDGE.length; i++) m = Math.min(m, segD(p, RIDGE[i - 1], RIDGE[i], 1.09)); return m };
  const inPoly = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c };
  // 水色帶：依經度（往北略偏東），古書記的次序
  const skew = (lon, lat) => lon - (lat - 23.5) * .32;
  const BANDS = { red: [118.62, .1], black1: [118.98, .17], black2: [119.86, .15] };
  const bandAt = (lon, lat, k) => { const [c, w] = BANDS[k]; const s = k === 'black2' ? lon - (lat - 23.3) * .16 : skew(lon, lat); const cut = k === 'black2' ? clamp((24.25 - lat) / .5, 0, 1) * clamp((lat - 22.1) / .4, 0, 1) : clamp((25 - lat) / .7, 0, 1) * clamp((lat - 21.9) / .5, 0, 1); return Math.exp(-(((s - c) / w) ** 2)) * cut };

  function noise(w, h, step, seed, lo, hi) { const r = rng(seed), c = mk(Math.ceil(w / step) + 1, Math.ceil(h / step) + 1), x = c.getContext('2d'), d = x.createImageData(c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { const v = lerp(lo, hi, r()); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 } x.putImageData(d, 0, 0); return c }

  const vnoise = seed => { const p = new Float32Array(65536), q = rng(seed); for (let i = 0; i < 65536; i++) p[i] = q(); const at = (i, j) => p[((i & 255) << 8) | (j & 255)], s = v => v * v * (3 - 2 * v); return (u, v) => { const i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j); return lerp(lerp(at(i, j), at(i + 1, j), a), lerp(at(i, j + 1), at(i + 1, j + 1), a), b) } };
  // 山形符號
  function mount(x, px, py, w, h, r, o = {}) {
    const top = [px + (r() - .5) * w * .16, py - h], L = [], R = [], n = 6;
    for (let i = 0; i <= n; i++) { const t = i / n, e = Math.pow(t, .82); L.push([lerp(top[0], px - w / 2, e) + (r() - .5) * w * .07 * Math.sin(t * Math.PI), lerp(top[1], py, t) + (r() - .5) * h * .05]); R.push([lerp(top[0], px + w / 2, e) + (r() - .5) * w * .07 * Math.sin(t * Math.PI), lerp(top[1], py, t) + (r() - .5) * h * .05]) }
    const body = () => { x.beginPath(); x.moveTo(L[n][0], L[n][1]); for (let i = n - 1; i >= 0; i--) x.lineTo(...L[i]); for (let i = 1; i <= n; i++) x.lineTo(...R[i]); x.closePath() };
    let g = x.createLinearGradient(0, top[1], 0, py); g.addColorStop(0, o.under || '#cdb583'); g.addColorStop(.7, hex(o.under || '#cdb583', .9)); g.addColorStop(1, hex(o.under || '#cdb583', 0)); body(); x.fillStyle = g; x.fill();
    g = x.createLinearGradient(0, top[1], 0, py); const c1 = o.c1 || '#3d6b6b', c2 = o.c2 || '#5f8460'; g.addColorStop(0, hex(c1, .95)); g.addColorStop(.45, hex(c2, .7)); g.addColorStop(1, hex('#a88a55', 0)); body(); x.fillStyle = g; x.fill();
    if (o.snow) { g = x.createLinearGradient(0, top[1], 0, top[1] + h * .5); g.addColorStop(0, '#fffaf0'); g.addColorStop(.6, '#fffaf0d0'); g.addColorStop(1, '#fffaf000'); body(); x.fillStyle = g; x.fill() }
    x.strokeStyle = hex('#26302b', .8); x.lineCap = x.lineJoin = 'round'; const lw = o.lw || Math.max(.9, w * .018);
    for (const S of [L, R]) for (let i = 0; i < n; i++) { x.lineWidth = lw * lerp(1.5, .35, i / n); x.globalAlpha = lerp(.95, .15, (i / n) ** 1.3); x.beginPath(); x.moveTo(...S[i]); x.lineTo(...S[i + 1]); x.stroke() }
    x.lineWidth = lw * .6; const m = o.cun ?? 7; for (let i = 0; i < m; i++) { const t = .12 + r() * .5, s = r() < .5 ? L : R, a = s[Math.floor(t * n)], k = .25 + r() * .6, sx = lerp(top[0], a[0], k), sy = lerp(top[1], a[1], .55 + r() * .5); x.globalAlpha = .3; x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(sx + (a[0] - top[0]) * .12, sy + h * .1, sx + (a[0] - top[0]) * .16, sy + h * (.14 + r() * .12)); x.stroke() }
    x.globalAlpha = 1;
  }
  function tree(x, px, py, s, r) { x.strokeStyle = '#3a2f22'; x.lineWidth = Math.max(.7, s * .12); x.globalAlpha = .7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - .5) * s * .3, py - s * .8); x.stroke(); x.globalAlpha = .75; x.fillStyle = ['#40654c', '#567a52', '#35594d'][Math.floor(r() * 3)]; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(px + (r() - .5) * s * .8, py - s * (.75 + r() * .45), s * .32, s * .2, 0, 0, TAU); x.fill() } x.globalAlpha = 1 }
  function house(x, px, py, s, roof = '#5b4a3a') { x.fillStyle = '#e9dbb6'; x.strokeStyle = '#2b2620'; x.lineWidth = Math.max(.8, s * .06); x.fillRect(px - s * .42, py - s * .38, s * .84, s * .38); x.strokeRect(px - s * .42, py - s * .38, s * .84, s * .38); x.fillStyle = roof; x.beginPath(); x.moveTo(px - s * .62, py - s * .34); x.quadraticCurveTo(px - s * .3, py - s * .5, px - s * .26, py - s * .78); x.lineTo(px + s * .26, py - s * .78); x.quadraticCurveTo(px + s * .3, py - s * .5, px + s * .62, py - s * .34); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#2b2620'; x.fillRect(px - s * .07, py - s * .24, s * .14, s * .24) }
  function hut(x, px, py, s) { x.fillStyle = '#b98f4e'; x.strokeStyle = '#3a2f22'; x.lineWidth = Math.max(.7, s * .06); x.fillStyle = '#e2cf9e'; x.fillRect(px - s * .34, py - s * .3, s * .68, s * .3); x.strokeRect(px - s * .34, py - s * .3, s * .68, s * .3); x.fillStyle = '#b08a4a'; x.beginPath(); x.moveTo(px - s * .56, py - s * .26); x.quadraticCurveTo(px, py - s * 1.15, px + s * .56, py - s * .26); x.closePath(); x.fill(); x.stroke(); for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(px + i * s * .05, py - s * .66); x.lineTo(px + i * s * .19, py - s * .28); x.globalAlpha = .4; x.stroke(); x.globalAlpha = 1 } }
  function city(x, px, py, s) { x.fillStyle = '#d6c19090'; x.strokeStyle = '#2b2620'; x.lineWidth = Math.max(1, s * .05); x.fillStyle = '#e3d0a0'; x.beginPath(); x.rect(px - s * .8, py - s * .35, s * 1.6, s * .55); x.fill(); x.stroke(); for (let i = 0; i < 9; i++) { x.fillStyle = '#e3d0a0'; x.fillRect(px - s * .8 + i * s * .19, py - s * .43, s * .11, s * .1); x.strokeRect(px - s * .8 + i * s * .19, py - s * .43, s * .11, s * .1) } x.fillStyle = '#2b2620'; x.beginPath(); x.arc(px, py + s * .08, s * .13, Math.PI, 0); x.rect(px - s * .13, py + s * .08, s * .26, s * .12); x.fill(); house(x, px, py - s * .33, s * .7, '#8e3626') }

  // 底圖
  function baseMap(ppd) {
    const W = Math.round((BOUNDS.e - BOUNDS.w) * ppd), H = Math.round((my(BOUNDS.n) - my(BOUNDS.s)) * ppd), c = mk(W, H), x = c.getContext('2d'), r = rng(1720), k = ppd / 700;
    const X = lon => (lon - BOUNDS.w) * ppd, Y = lat => (my(BOUNDS.n) - my(lat)) * ppd, C = window.COAST;
    const trace = ring => { ring.forEach((p, i) => i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))); x.closePath() };
    const land = new Path2D(); for (const ring of C) { ring.forEach((p, i) => i ? land.lineTo(X(p[0]), Y(p[1])) : land.moveTo(X(p[0]), Y(p[1]))); land.closePath() }
    // 海：紙底＋石青薄染
    x.fillStyle = '#c9b98e'; x.fillRect(0, 0, W, H);
    let g = x.createLinearGradient(X(117.4), 0, X(121), 0); g.addColorStop(0, '#8fae9ccc'); g.addColorStop(.3, '#5f918bdd'); g.addColorStop(.65, '#4f8784dd'); g.addColorStop(1, '#7fa596cc'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // 紅水溝、黑水溝
    const bw = 4, bandCol = { red: '#8c5a41', black1: '#16282c', black2: '#0c1a20' }, bandA = { red: .42, black1: .66, black2: .88 };
    const N = vnoise(31), fb = (u, v) => N(u, v) * .55 + N(u * 2.3, v * 2.3) * .28 + N(u * 5.1, v * 5.1) * .17;
    const lo = mk(Math.ceil(W / 10), Math.ceil(H / 10)), lx = lo.getContext('2d'), im = lx.createImageData(lo.width, lo.height), my0 = my(BOUNDS.n);
    for (let j = 0; j < lo.height; j++) { const lat = (Math.atan(Math.exp((my0 - j * 10 / ppd) * Math.PI / 180)) * 360 / Math.PI) - 90; for (let i = 0; i < lo.width; i++) { const lon = BOUNDS.w + i * 10 / ppd, w = (fb(lon * 7 + lat * 1.2, lat * 3.2) - .5) * .26, st = .72 + .5 * fb(lon * 34 - lat * 6, lat * 4.5); const a = bandAt(lon + w, lat, 'red') * bandA.red, b = bandAt(lon + w, lat, 'black1') * bandA.black1, d = bandAt(lon + w, lat, 'black2') * bandA.black2, q = (j * lo.width + i) * 4, bl = Math.max(b, d); const A = Math.max(a, bl); if (A < .01) continue; const t = bl / (a + bl); im.data[q] = lerp(140, 14, t); im.data[q + 1] = lerp(88, 30, t); im.data[q + 2] = lerp(62, 36, t); im.data[q + 3] = clamp(A * st, 0, .93) * 255 } }
    lx.putImageData(im, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(lo, 0, 0, lo.width * 10, lo.height * 10);
    // 波濤紋：一排排小弧，溝裡的浪更高更亂
    const sx = 30 * k, sy = 15 * k; x.lineCap = 'round';
    for (let j = 0, yy = 0; yy < H + sy; j++, yy += sy) { const lat = (Math.atan(Math.exp((my0 - yy / ppd) * Math.PI / 180)) * 360 / Math.PI) - 90; for (let xx = (j % 2) * sx / 2; xx < W + sx; xx += sx) { const lon = BOUNDS.w + xx / ppd, b = Math.max(bandAt(lon, lat, 'black1') * .8, bandAt(lon, lat, 'black2')), a = .16 + .3 * b + r() * .06, jx = (r() - .5) * sx * .16, h = sy * (.55 + .75 * b); x.strokeStyle = b > .35 ? hex('#cfe0d2', a * .75) : hex('#1f4a49', a); x.lineWidth = (.9 + .5 * b) * k * 1.1; x.beginPath(); x.moveTo(xx - sx * .48 + jx, yy + h * .3); x.quadraticCurveTo(xx + jx, yy - h, xx + sx * .48 + jx, yy + h * .3); x.stroke(); if (b < .35 || r() < .5) { x.globalAlpha = .55; x.beginPath(); x.moveTo(xx - sx * .28 + jx, yy + h * .35); x.quadraticCurveTo(xx + jx, yy - h * .35, xx + sx * .28 + jx, yy + h * .35); x.stroke(); x.globalAlpha = 1 } if (b > .5 && r() < .2) { x.beginPath(); x.arc(xx + sx * .2, yy - h * .2, h * .34, 0, TAU * .8); x.stroke() } } }
    // 岸邊水暈
    x.save(); x.lineJoin = 'round'; for (const [w, a] of [[46, .1], [30, .14], [17, .2], [8, .3]]) { x.strokeStyle = hex('#efe2b8', a); x.lineWidth = w * k; x.stroke(land) } x.restore();
    // 陸地
    x.fillStyle = '#d6c18d'; x.fill(land);
    x.save(); x.clip(land);
    for (const [w, col, a] of [[70, '#6f8f5c', .1], [40, '#6f8f5c', .14], [20, '#567a55', .2], [9, '#8f7440', .25]]) { x.strokeStyle = hex(col, a); x.lineWidth = w * k; x.stroke(land) }
    for (let i = 0; i < 260; i++) { const px = r() * W, py = r() * H, R = (30 + r() * 110) * k; g = x.createRadialGradient(px, py, 0, px, py, R); const cc = r() < .5 ? '#8aa066' : '#b98f50'; g.addColorStop(0, hex(cc, .16)); g.addColorStop(1, hex(cc, 0)); x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2) }
    x.restore();
    // 海岸墨線
    x.lineJoin = 'round'; x.strokeStyle = '#231f1a'; x.lineWidth = 2.6 * k; x.stroke(land); x.strokeStyle = hex('#231f1a', .35); x.lineWidth = 5 * k; x.stroke(land);
    // 河
    const river = (pts, w) => { for (const [c0, w0] of [['#2b2620', w + 2.4 * k], ['#8fb0a0', w]]) { x.strokeStyle = c0; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], q = pts[i + 2] || b; x.lineWidth = Math.max(1.4 * k, w0 * lerp(1, .25, i / pts.length)); x.beginPath(); x.moveTo(X((a[0] + b[0]) / 2 * (i ? 1 : 0) + a[0] * (i ? 0 : 1)), Y((a[1] + b[1]) / 2 * (i ? 1 : 0) + a[1] * (i ? 0 : 1))); x.quadraticCurveTo(X(b[0]), Y(b[1]), X((b[0] + q[0]) / 2), Y((b[1] + q[1]) / 2)); x.stroke() } } };
    for (const [w, ...p] of [[9, [120.24, 23.84], [120.36, 23.82], [120.5, 23.78], [120.62, 23.83], [120.75, 23.8], [120.86, 23.85]], [7, [120.47, 24.2], [120.6, 24.13], [120.72, 24.06], [120.86, 24.05]], [6, [120.58, 24.34], [120.72, 24.29], [120.85, 24.27], [120.98, 24.3]], [6, [120.14, 23.49], [120.3, 23.53], [120.42, 23.5], [120.56, 23.53]], [6, [120.13, 23.33], [120.28, 23.36], [120.4, 23.33], [120.5, 23.37]], [6, [120.165, 23.135], [120.3, 23.16], [120.38, 23.11], [120.48, 23.16], [120.55, 23.22]], [8, [120.44, 22.48], [120.45, 22.62], [120.52, 22.75], [120.58, 22.88], [120.68, 23.0]], [6, [121.41, 25.17], [121.48, 25.08], [121.5, 25.0], [121.43, 24.92]], [8, [118.03, 24.45], [117.85, 24.47], [117.7, 24.58], [117.5, 24.66], [117.3, 24.85], [117.1, 25.0]]]) river(p, w * k);
    // 臺江內海與沙洲（今多已淤積成陸，位置為示意）。鹿耳門是兩道沙洲之間的缺口
    const smooth = pts => { x.beginPath(); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; i ? x.quadraticCurveTo(X(p[0]), Y(p[1]), X(m[0]), Y(m[1])) : x.moveTo(X((pts.at(-1)[0] + p[0]) / 2), Y((pts.at(-1)[1] + p[1]) / 2)); if (!i) x.quadraticCurveTo(X(p[0]), Y(p[1]), X(m[0]), Y(m[1])) }); x.closePath() };
    const TJ = [[120.03, 23.22], [120.09, 23.21], [120.13, 23.17], [120.175, 23.13], [120.185, 23.06], [120.188, 23.0], [120.165, 22.965], [120.11, 22.955], [120.05, 22.985], [120.025, 23.08]];
    smooth(TJ); x.fillStyle = '#86aa9c'; x.fill(); x.save(); x.clip(); x.strokeStyle = hex('#efe2b8', .25); for (const w of [22, 12]) { x.lineWidth = w * k; smooth(TJ); x.stroke() } x.restore();
    x.save(); x.beginPath(); x.rect(X(120.075), 0, W, H); x.clip(); smooth(TJ); x.strokeStyle = '#231f1a'; x.lineWidth = 2.2 * k; x.stroke(); x.restore();
    const spit = (pts, w) => { for (const [col, q] of [['#efe2b833', w + 14 * k], ['#231f1a', w + 4 * k], ['#dccb98', w]]) { x.strokeStyle = col; x.lineWidth = q; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))); x.stroke() } };
    spit([[120.062, 23.2], [120.045, 23.15], [120.04, 23.1], [120.052, 23.066]], 7 * k); spit([[120.06, 23.026], [120.082, 22.998], [120.1, 22.985]], 7 * k);
    for (let i = 0; i < 7; i++) { const u = i / 6; x.beginPath(); x.ellipse(X(120.135 + u * .035), Y(22.972 - u * .06), 7 * k, 4.6 * k, .7, 0, TAU); x.fillStyle = '#dccb98'; x.fill(); x.strokeStyle = '#231f1a'; x.lineWidth = 1.5 * k; x.stroke() }
    // 山：由北往南疊
    const tw = C[1], cn = C[0], ms = [];
    for (let i = 0; i < 5200; i++) { const p = [lerp(120, 122, r()), lerp(21.95, 25.25, r())]; if (!inPoly(p, tw)) continue; const d = ridgeD(p), e = Math.exp(-((d / .27) ** 2)); if (e < .2 || p[0] < 120.42 && p[1] < 23.4) continue; const w = lerp(.055, .15, e) * (.8 + r() * .5); if (ms.some(m => Math.hypot(m.p[0] - p[0], (m.p[1] - p[1]) * 1.9) < (m.w + w) * .36)) continue; ms.push({ p, w, h: w * lerp(.55, 1.25, e) }) }
    for (let i = 0; i < 4200; i++) { const p = [lerp(116.5, 119.9, r()), lerp(23.4, 26.3, r())]; if (!inPoly(p, cn) || !inPoly([p[0] + .1, p[1] - .06], cn) || !inPoly([p[0], p[1] - .09], cn)) continue; const e = clamp((p[1] - (p[0] - 117) * .95 - 23.9) * 1.1, 0, 1), nn = fb(p[0] * 3.1, p[1] * 3.1); if (nn < .4) continue; const w = lerp(.06, .15, e) * lerp(.6, 1.7, clamp((nn - .4) * 3, 0, 1)); if (ms.some(m => Math.hypot(m.p[0] - p[0], (m.p[1] - p[1]) * 1.8) < (m.w + w) * .5)) continue; ms.push({ p, w, h: w * lerp(.5, .95, e) }) }
    ms.push({ p: [120.957, 23.39], w: .24, h: .34, o: { snow: 1, cun: 12, c1: '#5b7f86' } }, { p: [120.761, 22.55], w: .22, h: .28, o: { cun: 12 } }, { p: [120.36, 23.0], w: .1, h: .07, o: { cun: 4 } }, { p: [118.41, 24.45], w: .06, h: .05, o: { cun: 3 } });
    ms.sort((a, b) => b.p[1] - a.p[1]); for (const m of ms) mount(x, X(m.p[0]), Y(m.p[1]), m.w * ppd, m.h * ppd, r, m.o);
    // 樹
    x.strokeStyle = '#6d6a3e'; for (let i = 0; i < 2600; i++) { const p = [lerp(116.6, 121.9, r()), lerp(22, 26.2, r())], t = inPoly(p, tw); if (!t && !inPoly(p, cn) || t && ridgeD(p) < .26) continue; const a = X(p[0]), b = Y(p[1]), s = (3 + r() * 4) * k; x.globalAlpha = .4; x.lineWidth = .9 * k; for (const q of [-1, 0, 1]) { x.beginPath(); x.moveTo(a + q * s * .5, b); x.lineTo(a + q * s * .9, b - s); x.stroke() } } x.globalAlpha = 1;
    for (let i = 0; i < 2600; i++) { const p = [lerp(116.6, 121.9, r()), lerp(22, 26.2, r())], t = inPoly(p, tw); if (!t && !inPoly(p, cn)) continue; if (t && ridgeD(p) < .3) continue; if (fb(p[0] * 5, p[1] * 5) < .5 || Math.hypot(p[0] - 120.2, p[1] - 23.05) < .15) continue; tree(x, X(p[0]), Y(p[1]), (11 + r() * 8) * k, r) }
    // 城、港、村社
    city(x, X(118.1), Y(24.475), 30 * k); city(x, X(120.225), Y(22.985), 34 * k); house(x, X(120.13), Y(22.98), 18 * k, '#8e3626'); house(x, X(119.565), Y(23.575), 17 * k, '#8e3626');
    for (const p of [[120.17, 23.55], [120.42, 24.05], [120.28, 22.63], [120.16, 23.31], [120.92, 24.82], [121.43, 25.16]]) { house(x, X(p[0]) + 8 * k, Y(p[1]), 16 * k); house(x, X(p[0]) + 24 * k, Y(p[1]) + 5 * k, 13 * k) }
    for (const p of [[120.3, 23.06], [120.34, 23.13], [120.26, 23.2], [120.17, 23.215], [120.42, 23.62], [120.36, 23.95], [120.55, 24.2], [120.72, 24.52], [121.05, 24.98], [120.52, 22.7], [120.6, 22.5], [120.4, 23.43]]) for (const [a, b, s] of [[0, 0, 17], [16, 5, 14], [-13, 6, 13]]) hut(x, X(p[0]) + a * k, Y(p[1]) + b * k, s * k);
    // 羅盤花（圖左下海面）
    rose(x, X(117.75), Y(22.35), 150 * k, .5);
    // 紙的舊色與絹紋
    x.globalCompositeOperation = 'multiply'; x.imageSmoothingEnabled = true; x.globalAlpha = .5; x.drawImage(noise(W, H, 190 * k, 5, 205, 255), 0, 0, W, H); x.globalAlpha = .35; x.drawImage(noise(W, H, 46 * k, 9, 215, 255), 0, 0, W, H); x.globalAlpha = 1;
    const tile = mk(96, 96), tx = tile.getContext('2d'); tx.fillStyle = '#fff'; tx.fillRect(0, 0, 96, 96); for (let i = 0; i < 96; i += 2) { tx.fillStyle = `rgba(90,70,40,${.05 + r() * .09})`; tx.fillRect(0, i, 96, 1); tx.fillStyle = `rgba(90,70,40,${.04 + r() * .08})`; tx.fillRect(i, 0, 1, 96) } for (let i = 0; i < 26; i++) { tx.fillStyle = 'rgba(80,60,30,.16)'; tx.fillRect(r() * 96, r() * 96, 2 + r() * 9, 1) }
    x.fillStyle = x.createPattern(tile, 'repeat'); x.fillRect(0, 0, W, H);
    for (const u of [.2, .4, .6, .8]) { g = x.createLinearGradient(W * u - 26 * k, 0, W * u + 26 * k, 0); g.addColorStop(0, '#fff'); g.addColorStop(.48, '#e9dcc0'); g.addColorStop(.52, '#cdbb95'); g.addColorStop(.56, '#f4ead2'); g.addColorStop(1, '#fff'); x.globalAlpha = .5; x.fillStyle = g; x.fillRect(W * u - 26 * k, 0, 52 * k, H) }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    return c;
  }

  const FONT = (window.STRAIT?.font ? `"${window.STRAIT.font}"` : 'Kai') + ',KaiX,"DFKai-SB","BiauKai",serif', latin = s => /[A-Za-z0-9]/.test(s); // 英文字要橫著寫
  const Z24 = '子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬';
  const needle = deg => { const i = Math.round(((deg % 360 + 360) % 360) / 7.5) % 48; return i % 2 ? Z24[(i - 1) / 2] + Z24[((i + 1) / 2) % 24] : Z24[i / 2] };
  // 海圖上的羅盤花
  function rose(x, cx, cy, R, a = 1) {
    x.save(); x.translate(cx, cy); x.globalAlpha = a; x.strokeStyle = '#1f2b2a'; x.fillStyle = '#1f2b2a'; for (const [q, w] of [[1, 2.4], [.97, .8], [.74, 1.2], [.5, 1]]) { x.lineWidth = w * R / 150; x.beginPath(); x.arc(0, 0, R * q, 0, TAU); x.stroke() }
    for (let i = 0; i < 24; i++) { x.save(); x.rotate(i * TAU / 24); x.lineWidth = R / 150; x.beginPath(); x.moveTo(0, -R * .74); x.lineTo(0, -R * (i % 3 ? .69 : .5)); x.stroke(); x.font = `${R * .15}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(Z24[i], 0, -R * .855); x.restore() }
    for (let i = 0; i < 8; i++) { x.save(); x.rotate(i * TAU / 8); const l = i % 2 ? .4 : .5; x.beginPath(); x.moveTo(0, -R * l); x.lineTo(R * .06, 0); x.lineTo(0, 0); x.fill(); x.beginPath(); x.moveTo(0, -R * l); x.lineTo(-R * .06, 0); x.lineTo(0, 0); x.closePath(); x.lineWidth = R / 150; x.stroke(); x.restore() } x.restore();
  }

  // 中式帆船（福船樣式，側面）。船頭朝右，單位長約 200。o: {t, wind:-1~1 風從後左或前, heel, lamp, furl}
  function junk(x, o = {}) {
    const t = o.t || 0, furl = o.furl || 0, belly = o.wind ?? .6; x.save(); x.lineJoin = x.lineCap = 'round';
    const ink = '#1d1712', hull = () => { x.beginPath(); x.moveTo(-101, -40); x.quadraticCurveTo(-99, -8, -84, 12); x.quadraticCurveTo(-40, 27, 8, 25); x.quadraticCurveTo(62, 21, 84, -4); x.lineTo(103, -31); x.quadraticCurveTo(66, -12, 22, -9); x.quadraticCurveTo(-30, -7, -62, -21); x.quadraticCurveTo(-82, -31, -101, -40); x.closePath() };
    const mast = (bx, by, h, lean, w) => { x.strokeStyle = '#3c2716'; x.lineWidth = w; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + lean, by - h); x.stroke(); x.strokeStyle = '#7a5635'; x.lineWidth = w * .35; x.beginPath(); x.moveTo(bx - w * .2, by); x.lineTo(bx + lean - w * .2, by - h); x.stroke(); return [bx + lean, by - h] };
    // 帆：篾帆，一格一格竹條撐著，尾緣呈扇形
    const sail = (bx, by, w, h, lean, n, sheetX, sheetY, ph) => {
      const fh = h * (1 - furl * .72), b = belly * (1 + .06 * Math.sin(t * 1.7 + ph)), top = by - h, P = i => { const v = i / n, y = by - fh * v, fr = Math.sin(Math.min(1, v * 1.02) * Math.PI * .5), lx = bx - w * .22 + lean * v, wd = w * (1 - .42 * fr * fr) * (1 + .05 * Math.sin(v * 5)); return { l: [lx - wd * .12, y + v * 2], r: [lx + wd * (.86 + .06 * b), y - v * h * .1 - 2], m: [lx + wd * .4, y - v * h * .05 + 3 * b] } };
      const flip = p => [2 * (bx + lean * .5) - p[0], p[1]], pts = Array.from({ length: n + 1 }, (_, i) => { const q = P(i); return { l: flip(q.r), r: flip(q.l), m: flip(q.m) } });
      for (let i = 0; i < n; i++) { const a = pts[i], c = pts[i + 1], g = x.createLinearGradient(a.l[0], 0, a.r[0], 0); g.addColorStop(0, '#8d6a38'); g.addColorStop(.35, '#d3ad6a'); g.addColorStop(.75, '#c39a56'); g.addColorStop(1, '#94703c'); x.fillStyle = g; x.beginPath(); x.moveTo(...a.l); x.quadraticCurveTo(...a.m, ...a.r); x.lineTo(...c.r); x.quadraticCurveTo(...c.m, ...c.l); x.quadraticCurveTo((a.l[0] + c.l[0]) / 2 - 5 * b, (a.l[1] + c.l[1]) / 2, ...a.l); x.closePath(); x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(80,52,22,.28)'; x.lineWidth = .6; for (let u = -30; u < 40; u++) { const q = lerp(a.l[0], a.r[0], u / 26); x.beginPath(); x.moveTo(q, a.l[1] + 4); x.lineTo(q + 9, c.l[1] - 6); x.stroke() } x.restore() }
      x.strokeStyle = '#4a2f18'; for (let i = 0; i <= n; i++) { x.lineWidth = i === 0 || i === n ? 2.6 : 1.5; x.beginPath(); x.moveTo(...pts[i].l); x.quadraticCurveTo(...pts[i].m, ...pts[i].r); x.stroke() }
      x.strokeStyle = 'rgba(40,26,14,.65)'; x.lineWidth = .7; for (let i = 0; i < n; i++) { x.beginPath(); x.moveTo(...pts[i].l); x.quadraticCurveTo(lerp(pts[i].l[0], sheetX, .5), lerp(pts[i].l[1], sheetY, .5) + 5, sheetX, sheetY); x.stroke() }
      return top };
    const flag = (px, py, l, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(px, py); const d = belly >= 0 ? 1 : -1; for (let i = 1; i <= 8; i++) x.lineTo(px + d * l * i / 8, py + Math.sin(t * 6 - i * .9) * 2.4 * i / 8 + i * .3); for (let i = 8; i >= 0; i--) x.lineTo(px + d * l * i / 8, py + 6 * (1 - i / 9) + Math.sin(t * 6 - i * .9) * 2.4 * i / 8 + i * .3); x.fill() };
    // 舵
    x.fillStyle = '#4b2f1a'; x.strokeStyle = ink; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-93, -20); x.lineTo(-104, 24); x.lineTo(-86, 28); x.lineTo(-82, 8); x.closePath(); x.fill(); x.stroke();
    // 尾帆在後
    let m3 = mast(-74, -26, 62, -7, 3.2); sail(-80, -38, 38, 48, -6, 5, -104, -42, 2);
    // 船身
    let g = x.createLinearGradient(0, -40, 0, 26); g.addColorStop(0, '#8a5c34'); g.addColorStop(.45, '#6d4326'); g.addColorStop(.62, '#4f2f1b'); g.addColorStop(.63, '#e6dcc3'); g.addColorStop(1, '#bcae8c'); hull(); x.fillStyle = g; x.fill(); x.save(); hull(); x.clip();
    x.strokeStyle = 'rgba(25,14,6,.4)'; x.lineWidth = .8; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(-104, -30 + i * 7); x.quadraticCurveTo(-20, 2 + i * 6, 104, -24 + i * 7); x.stroke() }
    x.fillStyle = '#2f6b55'; x.beginPath(); x.moveTo(70, 8); x.lineTo(108, -36); x.lineTo(92, -27); x.quadraticCurveTo(76, -16, 62, -13); x.closePath(); x.fill();
    x.strokeStyle = '#a8332a'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-101, -34); x.quadraticCurveTo(-60, -12, -30, -4); x.quadraticCurveTo(30, 0, 104, -28); x.stroke(); x.restore();
    x.fillStyle = '#f6eeda'; x.strokeStyle = ink; x.lineWidth = 1.2; x.beginPath(); x.ellipse(78, -11, 6, 4.4, -.5, 0, TAU); x.fill(); x.stroke(); x.fillStyle = ink; x.beginPath(); x.arc(79.6, -11.2, 2.4, 0, TAU); x.fill();
    hull(); x.strokeStyle = ink; x.lineWidth = 1.8; x.stroke();
    // 船艉樓與篷
    x.fillStyle = '#7c5230'; x.beginPath(); x.moveTo(-100, -40); x.lineTo(-95, -56); x.lineTo(-52, -41); x.lineTo(-50, -16); x.quadraticCurveTo(-80, -28, -100, -40); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#c29a56'; x.beginPath(); x.moveTo(-50, -17); x.quadraticCurveTo(-36, -36, -18, -30); x.lineTo(-13, -9); x.closePath(); x.fill(); x.lineWidth = 1.1; x.stroke(); for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(-50 + i * 7.5, -17 + i * 1.6); x.lineTo(-45 + i * 6, -28 - i * .6); x.globalAlpha = .4; x.stroke(); x.globalAlpha = 1 }
    x.strokeStyle = '#3c2716'; x.lineWidth = 1; x.beginPath(); x.moveTo(-98, -46); x.lineTo(-94, -62); x.lineTo(-56, -48); x.stroke(); for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-94 + i * 9.4, -62 + i * 3.5); x.lineTo(-93 + i * 9.4, -52 + i * 3.4); x.stroke() }
    // 人
    for (const [px, py, col] of [[-82, -57, '#30506b'], [-68, -52, '#8b8468'], [-6, -9, '#30506b'], [2, -9, '#6b5a43'], [32, -9, '#8b8468'], [40, -10, '#4f6350'], [54, -13, '#30506b']]) { const bob = Math.sin(t * 2 + px) * .5; x.fillStyle = col; x.beginPath(); x.moveTo(px - 3.2, py + bob); x.quadraticCurveTo(px, py - 11 + bob, px + 3.2, py + bob); x.fill(); x.fillStyle = '#d9b48a'; x.beginPath(); x.arc(px, py - 10 + bob, 2.3, 0, TAU); x.fill(); x.fillStyle = '#b8924f'; x.beginPath(); x.moveTo(px - 4, py - 10.6 + bob); x.lineTo(px, py - 14 + bob); x.lineTo(px + 4, py - 10.6 + bob); x.fill() }
    // 主桅、前桅
    const m1 = mast(6, -8, 128, -3, 4.6); sail(2, -24, 68, 98, -3, 9, -56, -44, 0);
    const m2 = mast(66, -14, 82, 13, 3.6); sail(66, -28, 42, 60, 11, 6, 26, -12, 1);
    x.strokeStyle = 'rgba(30,20,12,.7)'; x.lineWidth = .8; for (const [a, b] of [[m1, [70, -18]], [m1, [-60, -40]], [m2, [100, -30]]]) { x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke() }
    flag(m1[0], m1[1] - 4, 30, '#b5382c'); flag(m2[0], m2[1] - 3, 16, '#b5382c'); flag(m3[0], m3[1] - 4, 18, '#2f3e46');
    if (o.lamp) { const L = [-98, -50]; const gg = x.createRadialGradient(...L, 0, ...L, 34); gg.addColorStop(0, `rgba(255,205,110,${.95 * o.lamp})`); gg.addColorStop(.2, `rgba(255,170,70,${.5 * o.lamp})`); gg.addColorStop(1, 'rgba(255,150,50,0)'); x.fillStyle = gg; x.fillRect(L[0] - 34, L[1] - 34, 68, 68) }
    x.fillStyle = '#b5382c'; x.beginPath(); x.ellipse(-98, -50, 3.2, 4.4, 0, 0, TAU); x.fill(); x.strokeStyle = ink; x.lineWidth = .7; x.stroke();
    x.restore();
  }
  // 船很細，畫一次很貴：每秒重畫約九次存成圖，其餘時間直接貼圖
  const ships = {};
  function junkC(x, slot, o) { const m = x.getTransform(), s = clamp(Math.hypot(m.a, m.b), .15, 4), q = ships[slot] ??= { c: mk(1, 1), t: -9 }, w = Math.ceil(254 * s), h = Math.ceil(212 * s), k = `${w}|${(o.furl || 0).toFixed(1)}|${(o.wind || 0).toFixed(1)}|${(o.lamp || 0).toFixed(1)}`; if (q.k !== k || Math.abs(o.t - q.t) > .11) { q.k = k; q.t = o.t; if (q.c.width !== w || q.c.height !== h) { q.c.width = w; q.c.height = h } const g = q.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(s, 0, 0, s, 127 * s, 164 * s); junk(g, o) } x.drawImage(q.c, -127, -164, w / s, h / s) }

  // 毛筆題字：把楷體字邊緣抖動、加飛白
  function brushText(text, size, col = '#17120d', vertical = true, seed = 7, dry = 1) {
    const lt = latin(text), n = [...text].length, pad = size * .22, font = `${size}px ${FONT}`; if (lt) vertical = false; const mw = lt ? (() => { const m = mk(2, 2).getContext('2d'); m.font = font; return m.measureText(text).width })() : size * n * .98, W = Math.ceil(vertical ? size + pad * 2 : mw + pad * 2), H = Math.ceil(vertical ? size * n * 1.02 + pad * 2 : size + pad * 2), a = mk(W, H), x = a.getContext('2d'); x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.strokeStyle = col; x.lineWidth = size * .028; x.lineJoin = 'round';
    (lt ? [text] : [...text]).forEach((ch, i) => { const cx = lt ? W / 2 : vertical ? W / 2 : pad + size * .98 * (i + .5), cy = vertical ? pad + size * 1.02 * (i + .5) : H / 2; x.fillText(ch, cx, cy); x.strokeText(ch, cx, cy) });
    const o = mk(W, H), y = o.getContext('2d'), r = rng(seed), N = vnoise(seed), amp = size * .0085; // 邊緣抖動
    for (let j = 0; j < H; j += 2) { const d = (N(j * 14 / size, 3) - .5) * amp * 2.4 + (N(j * 60 / size, 9) - .5) * amp * .8; y.drawImage(a, 0, j, W, 2, d, j, W, 2) }
    if (dry) { y.globalCompositeOperation = 'destination-out'; y.lineCap = 'round'; for (let i = 0; i < size * 5; i++) { const u = r() * W, v = r() * H; if (N(u * 3.4 / size + 7, v * 3.4 / size) < .6) continue; y.globalAlpha = .12 + r() * .4; y.lineWidth = .4 + r() * size * .0045; const L = size * (.03 + r() * .1); y.beginPath(); y.moveTo(u, v); y.quadraticCurveTo(u + L * .5, v - L * .02, u + L, v - L * .14); y.stroke() } }
    return o;
  }
  // 墨團（船位不確定的範圍）
  function blob(seed = 3, rgb = [16, 24, 28]) { const s = 256, c = mk(s, s), x = c.getContext('2d'), d = x.createImageData(s, s), N = vnoise(seed); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const dx = (i - s / 2) / (s / 2), dy = (j - s / 2) / (s / 2), q = Math.hypot(dx, dy), an = Math.atan2(dy, dx), e = .82 + .1 * (N(Math.cos(an) * 2 + 9, Math.sin(an) * 2 + 9) - .5) * 2 + .05 * (N(Math.cos(an) * 7 + 30, Math.sin(an) * 7 + 30) - .5), v = clamp((e - q) / .05, 0, 1), rim = Math.exp(-(((e - q) / .05) ** 2)), k = (j * s + i) * 4; d.data[k] = rgb[0]; d.data[k + 1] = rgb[1]; d.data[k + 2] = rgb[2]; d.data[k + 3] = 255 * clamp(v * (.2 + .16 * N(i * .05, j * .05)) + rim * .22, 0, 1) } x.putImageData(d, 0, 0); return c }

  // 海的顏色（依真正的船位）：回傳 {col, zone}
  function water(lon, lat, coast) { let c = '#2f746c', zone = 'green'; const rd = bandAt(lon, lat, 'red'), b1 = bandAt(lon, lat, 'black1'), b2 = bandAt(lon, lat, 'black2'); c = mix(c, '#7c4c3a', rd * .7); c = mix(c, '#142328', clamp(b1 * 1.1, 0, .92)); c = mix(c, '#0a1519', clamp(b2 * 1.2, 0, .97)); if (rd > .5) zone = 'red'; if (b1 > .5 || b2 > .5) zone = 'black'; if (coast < 9) { const u = clamp((9 - coast) / 6, 0, 1); c = mix(c, '#6fa6ab', u); if (u > .3) zone = 'pale'; const v = clamp((4.5 - coast) / 3, 0, 1); c = mix(c, '#c7bb8c', v); if (v > .3) zone = 'shore' } return { col: c, zone } }

  // 瞭望長卷：船頭看出去的海。s:{t,hour,head,col,rough,wind,marks,birds,storm,rain,rainbow,night,lamp,heel,flags}
  function look(x, W, H, s) {
    const hz = H * .5, night = s.night, st = s.storm || 0; x.clearRect(0, 0, W, H);
    const sky = [mix(mix('#d9d2b4', '#1d2740', night), '#4a4f4f', st), mix(mix(s.dusk > .02 ? mix('#ece0bd', '#e2a06a', s.dusk) : '#ece0bd', '#3b4a68', night), '#7d8079', st)];
    let g = x.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); x.fillStyle = g; x.fillRect(0, 0, W, hz + 2);
    if (night > .5) { const r = rng(5); x.fillStyle = '#f3ead0'; for (let i = 0; i < 46; i++) { x.globalAlpha = (night - .5) * 1.6 * (.3 + .7 * r()) * (1 - st); const a = r() * W, b = r() * hz * .85, q = .6 + r() * 1.1; x.fillRect(a, b, q, q) } x.globalAlpha = 1 }
    // 雲
    const r0 = rng(11); for (let i = 0; i < 7; i++) { const cx = ((r0() * W * 1.4 + s.t * (3 + i) * (s.wind > 0 ? 1 : -1)) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, cy = hz * (.16 + r0() * .5), q = 40 + r0() * 70; x.strokeStyle = hex(mix('#8b8a72', '#202a3c', Math.max(night, st * .7)), .32 + st * .3); x.lineWidth = 1.2; x.fillStyle = hex(mix('#f4ebcf', '#2c3448', Math.max(night, st * .8)), .5); for (const [dx, dy, w] of [[0, 0, 1], [q * .3, -5, .6], [-q * .35, 4, .55]]) { x.beginPath(); x.ellipse(cx + dx, cy + dy, q * w * .6, 5 * w + 3, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(cx + dx, cy + dy, q * w * .6, 5 * w + 3, 0, Math.PI * .9, TAU * .96); x.stroke() } }
    if (s.rainbow) { x.save(); x.globalAlpha = .75; for (const [i, c] of ['#b5533c', '#d29a4a', '#8a9a5a', '#4d7d86'].entries()) { x.strokeStyle = c; x.lineWidth = 4; x.beginPath(); x.arc(W * .8, hz + 34, 92 - i * 4, Math.PI * 1.14, Math.PI * 1.36); x.stroke() } x.restore() }
    // 地標
    const px = rel => W / 2 + rel / 62 * (W / 2);
    for (const m of [...(s.marks || [])].sort((a, b) => b.dist - a.dist)) { const cx = px(m.rel); if (cx < -160 || cx > W + 160 || m.a <= .01) continue; x.save(); x.globalAlpha = m.a;
      if (m.kind === 'peak') { const q = clamp(1.5 - m.dist / 75, .45, 1.4), h = H * .34 * q * (m.h > 1000 ? 1 : .5), w = h * 2.6, r = rng(Math.round(m.h)); for (const [dx, k, o] of [[-w * .55, .55, .5], [w * .6, .5, .5], [w * 1.05, .34, .4], [-w, .3, .4], [0, 1, 1]]) { x.save(); x.globalAlpha = m.a * o; mount(x, cx + dx, hz + 2, w * k, h * k, r, { under: sky[1], c1: mix(k === 1 ? '#46676c' : '#5f7f80', '#141c2c', night), c2: mix('#7d9a86', '#263248', night), snow: k === 1 && m.h > 3500, cun: 5, lw: 1.3 }); x.restore() } x.fillStyle = hex(sky[1], .8); for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(cx + (i - 1) * w * .5 + Math.sin(s.t * .1 + i) * 8, hz - h * .16 - i * 3, w * .42, 5, 0, 0, TAU); x.fill() } }
      else { const q = clamp(15 / Math.max(3, m.dist), .8, 3.4), w = m.w * 9 * q, h = (m.tall ? 9 : 5.5) * q; x.fillStyle = mix('#5d6b4c', '#151c26', night); x.strokeStyle = '#1c211c'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(cx - w / 2 - 5, hz + 1); x.lineTo(cx - w / 2, hz - h * .8); x.lineTo(cx - w * .2, hz - h); x.lineTo(cx + w * .3, hz - h * .92); x.lineTo(cx + w / 2, hz - h * .7); x.lineTo(cx + w / 2 + 6, hz + 1); x.closePath(); x.fill(); x.stroke(); x.strokeStyle = 'rgba(240,230,200,.35)'; for (let i = 0; i < w / 7; i++) { x.beginPath(); x.moveTo(cx - w / 2 + i * 7, hz - h * .66); x.lineTo(cx - w / 2 + i * 7, hz - 1); x.stroke() } }
      x.restore() }
    if (s.coast) { x.save(); x.globalAlpha = s.coast * .9; x.fillStyle = '#a79762'; x.fillRect(0, hz - 3, W, 4); x.strokeStyle = '#f7efd6'; x.lineWidth = 1.4; for (let i = 0; i < W; i += 26) { x.beginPath(); x.arc(i + (s.t * 8 % 26), hz + 2, 6, Math.PI, 0); x.stroke() } if (s.flags) for (const [dx, c] of [[-24, '#1d1712'], [22, '#f7efd6']]) { x.strokeStyle = '#4a3218'; x.lineWidth = 2; x.beginPath(); x.moveTo(px(s.flags) + dx, hz); x.lineTo(px(s.flags) + dx, hz - 30); x.stroke(); x.fillStyle = c; x.beginPath(); x.moveTo(px(s.flags) + dx, hz - 30); x.lineTo(px(s.flags) + dx + 15, hz - 26 + Math.sin(s.t * 5) * 2); x.lineTo(px(s.flags) + dx, hz - 19); x.fill(); x.strokeStyle = '#1d1712'; x.lineWidth = .8; x.stroke() } x.restore() }
    // 海：五層浪，勾線填色
    const L = 6, amp0 = 2 + 13 * s.rough, foam = '#eef0dc', hullY = H * .8, wave = i => { const d = i / (L - 1), y0 = lerp(hz + 2, H + 6, Math.pow(d, 1.35)), am = amp0 * lerp(.12, 1, d), wl = lerp(34, 150, d), sp = lerp(8, 38, d) * (.7 + s.rough); return a => { const u = (a + s.t * sp * (i % 2 ? 1 : .8)) / wl * TAU; return y0 - am * (1 - Math.abs(Math.sin(u / 2 + .35 * Math.sin(u * .31 + i)))) * 1.25 - am * .3 * Math.sin(u * .23 + i * 2) } };
    const base = mix(mix(s.col, '#0b1424', night * .72), '#23302f', st * .6);
    const paint = i => { const f = wave(i), d = i / (L - 1); x.beginPath(); x.moveTo(0, H); const ys = []; for (let a = 0; a <= W + 9; a += 9) { const v = f(a); ys.push(v); x.lineTo(a, v) } x.lineTo(W + 9, H); x.closePath(); g = x.createLinearGradient(0, f(W / 2) - amp0, 0, f(W / 2) + 46); g.addColorStop(0, mix(base, '#e9e4c8', lerp(.34, .16, d))); g.addColorStop(1, base); x.fillStyle = g; x.fill(); for (let k = 0; k < (i < 2 ? 1 : 3); k++) { x.strokeStyle = k ? hex(foam, .22 - k * .06) : hex(mix('#13201f', foam, s.colDark ? .75 : .05), .75); x.lineWidth = k ? .9 : 1.3; x.beginPath(); for (let j = 0; j < ys.length; j++) { const y = ys[j] + k * (3 + 4 * d); j ? x.lineTo(j * 9, y) : x.moveTo(0, y) } x.stroke() } if (s.rough > .55) { x.strokeStyle = hex(foam, .75); x.lineWidth = 1.5; x.beginPath(); for (let j = 1; j < ys.length - 1; j++) if (ys[j] < ys[j - 1] && ys[j] < ys[j + 1]) { const R = 4 + d * 5, a0 = Math.PI * .9; x.moveTo(j * 9 + 5 + Math.cos(a0) * R, ys[j] + 3 + Math.sin(a0) * R); x.arc(j * 9 + 5, ys[j] + 3, R, a0, Math.PI * 2.3) } x.stroke() } };
    for (let i = 0; i < 4; i++) paint(i);
    // 船
    const f = wave(4), sxp = s.shipX ?? W * .24, sc = H / 210, y = f(sxp), tilt = Math.atan2(f(sxp + 40) - f(sxp - 40), 80); x.save(); x.translate(sxp, y - 6 * sc); x.rotate(tilt * .55 + (s.heel || 0)); x.scale(sc, sc); junkC(x, 'look', { t: s.t, wind: s.wind, lamp: Math.max(night, st), furl: s.furl }); x.restore();
    if (night > .05 || st > .05) { x.save(); x.globalCompositeOperation = 'multiply'; g = x.createRadialGradient(sxp - 98 * sc, y - 46 * sc, 10, sxp - 60 * sc, y - 40 * sc, 210 * sc); const nn = Math.max(night * .8, st * .6); g.addColorStop(0, '#fff'); g.addColorStop(1, mix('#ffffff', '#6d7ba6', nn)); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore() }
    paint(4); x.strokeStyle = hex(foam, .8); x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 9; i++) { const a = sxp - 92 * sc - i * 13, b = f(a) + 5 + i * .8; x.moveTo(a, b); x.lineTo(a - 7, b + Math.sin(s.t * 4 + i) * 1.4) } x.stroke(); x.beginPath(); x.arc(sxp + 84 * sc, f(sxp + 84 * sc) + 2, 8, Math.PI * .8, Math.PI * 1.9); x.stroke(); paint(5);
    // 鳥
    if (s.birds) { x.strokeStyle = night > .4 ? '#cfd3d6' : '#fbf6e6'; x.lineCap = 'round'; const n = s.birds.n; for (let i = 0; i < n; i++) { const d = s.birds.dir, u = ((s.t * 34 + i * 47 + (i % 3) * 21) % (W + 120)) - 60, a = d >= 0 ? u : W - u, b = H * .16 + (i * 29 % 40) + Math.sin(s.t + i) * 5, fl = Math.sin(s.t * 9 + i * 2) * 5; for (const [c, w] of [['#2a2f2c', 3.4], [night > .4 ? '#cfd3d6' : '#fbf6e6', 1.9]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(a - 9, b - fl); x.quadraticCurveTo(a - 3, b - 3, a, b + 1); x.quadraticCurveTo(a + 3, b - 3, a + 9, b - fl); x.stroke() } } }
    if (s.rain) { x.strokeStyle = 'rgba(230,235,225,.4)'; x.lineWidth = 1; const r = rng(1 + Math.floor(s.t * 24)); x.beginPath(); for (let i = 0; i < 90 * s.rain; i++) { const a = r() * (W + 60), b = r() * H; x.moveTo(a, b); x.lineTo(a - 12 * Math.sign(s.wind || 1) * -1, b + 20) } x.stroke() }
  }
  return { FONT, latin, junkC, tree, hut, house, city, brushText, blob, water, look, baseMap, junk, rose, needle, Z24, BOUNDS, my, bandAt, inPoly, mount, hex, mix, mk, rng, clamp, lerp, TAU };
})();
