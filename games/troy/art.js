// 陶瓶畫的筆法：幾何紋時期的三角軀幹與圖案，加上黑繪式的刻線。所有人物、木馬、城門都用程式畫。
// 用法：Art.use(ctx, 調色盤) 之後呼叫各個畫法。座標以地面為 y=0，往上是負的。
window.Art = (() => {
  const TAU = Math.PI * 2, D = Math.PI / 180, { sin, cos, abs, floor, min, max } = Math;
  let c, P;
  // 白天是黑繪（陶土底、黑色人物），入夜翻成紅繪（黑底、陶土色人物）
  const PAL = {
    dawn: { bg: '#ecc79c', bg2: '#dd9f72', ink: '#1d1310', inc: '#eec9a0', white: '#fbf0dc', red: '#93251d', w1: '#d3946a', w2: '#a5623f', sun: '#93251d', dk: '#1a100d' },
    morning: { bg: '#e8a565', bg2: '#dc8848', ink: '#1b110e', inc: '#eeb277', white: '#fbf0dc', red: '#8f211b', w1: '#cd7a41', w2: '#99512a', sun: '#8f211b', dk: '#1a100d' },
    noon: { bg: '#e58f49', bg2: '#d87834', ink: '#1a100d', inc: '#eda362', white: '#fdf2dd', red: '#8a1d18', w1: '#c4692f', w2: '#8f441f', sun: '#fdf2dd', dk: '#1a100d' },
    dusk: { bg: '#d9622f', bg2: '#a93a1e', ink: '#160c0a', inc: '#e37a44', white: '#fbe9cb', red: '#6f1213', w1: '#b1431f', w2: '#752713', sun: '#fbe9cb', dk: '#1a100d' },
    night: { bg: '#1a100e', bg2: '#0f0908', ink: '#dd7f42', inc: '#1a100e', white: '#f8e8cb', red: '#b1301f', w1: '#38201a', w2: '#6b3a22', sun: '#f8e8cb', dk: '#1a100d' },
  };
  const mixHex = (a, b, t) => { const f = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = f(a), y = f(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('') };
  const mix = (a, b, t) => { const o = {}; for (const k in a) o[k] = mixHex(a[k], b[k], t); return o };
  const use = (ctx, pal) => { c = ctx; P = pal; c.lineJoin = c.lineCap = 'round' };
  const at = (x, y, s, f, flip) => { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); f(); c.restore() };
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const path = f => { c.beginPath(); f() };
  const fill = k => { c.fillStyle = P[k] || k; c.fill() };
  const line = (k, w) => { c.strokeStyle = P[k] || k; c.lineWidth = w; c.stroke() };
  const poly = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]) };
  const disc = (x, y, r) => { c.beginPath(); c.arc(x, y, max(r, 0), 0, TAU) };
  const seg = (k, w, ...p) => { poly(...p); line(k, w) };

  // ── 紋飾帶 ──
  const band = {
    meander(x, y, w, h, k = 'ink', lw = h * .13) { // 回紋
      const u = h * 1.25, n = Math.ceil(w / u) + 1; c.save(); c.beginPath(); c.rect(x, y - lw, w, h + lw * 2); c.clip(); c.beginPath(); c.moveTo(x - u, y + h);
      for (let i = -1; i < n; i++) { const a = x + i * u; c.lineTo(a, y + h); c.lineTo(a, y); c.lineTo(a + u * .78, y); c.lineTo(a + u * .78, y + h * .72); c.lineTo(a + u * .32, y + h * .72); c.lineTo(a + u * .32, y + h * .36); c.lineTo(a + u * .55, y + h * .36); c.moveTo(a, y + h); c.lineTo(a + u, y + h) }
      c.lineCap = 'butt'; c.lineJoin = 'miter'; line(k, lw); c.restore();
    },
    saw(x, y, w, h, k = 'ink', u = h * .9) { const n = Math.ceil(w / u); c.beginPath(); for (let i = 0; i < n; i++) { c.moveTo(x + i * u, y + h); c.lineTo(x + (i + .5) * u, y); c.lineTo(x + (i + 1) * u, y + h) } fill(k) },
    zig(x, y, w, h, k = 'ink', lw = h * .2, u = h * 1.1) { const n = Math.ceil(w / u); c.beginPath(); c.moveTo(x, y + h); for (let i = 0; i < n; i++) { c.lineTo(x + (i + .5) * u, y); c.lineTo(x + (i + 1) * u, y + h) } c.lineJoin = 'miter'; line(k, lw); c.lineJoin = 'round' },
    circles(x, y, w, h, k = 'ink') { const u = h * 1.7, n = Math.ceil(w / u) + 1, r = h / 2; for (let i = 0; i < n; i++) { const a = x + (i + .5) * u, b = y + r; for (const q of [.98, .66]) { disc(a, b, r * q); line(k, h * .08) } disc(a, b, r * .3); fill(k); c.beginPath(); c.moveTo(a + r * .75, b - r * .62); c.lineTo(a + u - r * .75, b + r * .62); line(k, h * .08) } },
    waves(x, y, w, h, k = 'ink', lw = h * .16) { const u = h * 1.5, n = Math.ceil(w / u) + 1; c.beginPath(); for (let i = 0; i < n; i++) { const a = x + i * u; c.moveTo(a - u * .1, y + h); c.bezierCurveTo(a + u * .1, y + h, a + u * .2, y, a + u * .58, y); c.bezierCurveTo(a + u * .95, y, a + u * .92, y + h * .78, a + u * .58, y + h * .68); c.bezierCurveTo(a + u * .4, y + h * .6, a + u * .48, y + h * .32, a + u * .64, y + h * .4) } line(k, lw) },
    tongues(x, y, w, h, k = 'ink', k2 = 'red') { const u = h * .42, n = Math.ceil(w / u); for (let i = 0; i < n; i++) { const a = x + i * u; c.beginPath(); c.moveTo(a + u * .1, y); c.lineTo(a + u * .1, y + h * .7); c.quadraticCurveTo(a + u * .1, y + h, a + u * .5, y + h); c.quadraticCurveTo(a + u * .9, y + h, a + u * .9, y + h * .7); c.lineTo(a + u * .9, y); fill(i % 2 ? k2 : k) } },
    lozenge(x, y, w, h, k = 'ink') { const u = h * .8, n = Math.ceil(w / u); for (let i = 0; i < n; i++) { const a = x + (i + .5) * u, b = y + h / 2; poly(a, y, a + u / 2, b, a, y + h, a - u / 2, b); c.closePath(); line(k, h * .08); disc(a, b, h * .1); fill(k) } },
    rays(x, y, w, h, k = 'ink') { const u = h * .5, n = Math.ceil(w / u); c.beginPath(); for (let i = 0; i < n; i++) { const a = x + (i + .5) * u; c.moveTo(a - u * .36, y + h); c.lineTo(a, y); c.lineTo(a + u * .36, y + h) } fill(k) },
  };
  for (const k in band) { const f = band[k]; band[k] = (x, y, w, h, ...a) => { c.save(); c.beginPath(); c.rect(x, y - h * .1, w, h * 1.2); c.clip(); f(x, y, w, h, ...a); c.restore() } } // 紋飾一律裁切在範圍內
  const bands = (x, y, w, arr) => { for (const [f, h, ...a] of arr) { if (f === 'line') { c.fillStyle = P[a[0] || 'ink']; c.fillRect(x, y, w, h) } else if (f !== 'gap') band[f](x, y, w, h, ...a); y += h } return y };
  const rosette = (x, y, r, k = 'ink', k2 = 'inc', n = 8) => { disc(x, y, r); fill(k); c.save(); c.translate(x, y); for (let i = 0; i < n; i++) { c.rotate(TAU / n); c.beginPath(); c.ellipse(0, -r * .52, r * .15, r * .32, 0, 0, TAU); fill(k2) } disc(0, 0, r * .16); fill(k2); c.restore() };
  const palmette = (x, y, r, k = 'ink') => { c.save(); c.translate(x, y); for (let i = -3; i <= 3; i++) { c.save(); c.rotate(i * .42); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-r * .17, -r * .7, 0, -r * (1 - abs(i) * .09)); c.quadraticCurveTo(r * .17, -r * .7, 0, 0); fill(i % 2 ? 'red' : k); c.restore() } disc(0, 0, r * .17); fill(k); c.restore() };

  // ── 肢體 ──
  const J = (x, y, a, l) => [x + sin(a * D) * l, y + cos(a * D) * l];
  function limb(x0, y0, x1, y1, w0, w1, bf = 0, bb = 0, pos = .35, k = 'ink') {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L, mx = x0 + dx * pos, my = y0 + dy * pos, wm = (w0 + (w1 - w0) * pos) / 2;
    c.beginPath(); c.moveTo(x0 + nx * w0 / 2, y0 + ny * w0 / 2); c.quadraticCurveTo(mx + nx * (wm + bf), my + ny * (wm + bf), x1 + nx * w1 / 2, y1 + ny * w1 / 2);
    c.arc(x1, y1, w1 / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx)); c.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); c.quadraticCurveTo(mx - nx * (wm + bb), my - ny * (wm + bb), x0 - nx * w0 / 2, y0 - ny * w0 / 2);
    c.arc(x0, y0, w0 / 2, Math.atan2(-ny, -nx), Math.atan2(ny, nx)); c.closePath(); fill(k); line('inc', .55);
  }
  function leg(x, y, h, k, col, o) {
    const [kx, ky] = J(x, y, h, 25), [ax, ay] = J(kx, ky, h - k, 23.5);
    limb(x, y, kx, ky, 11.5, 6, 2.6, 1.6, .3, col); limb(kx, ky, ax, ay, 6, 3.1, .4, 3.4, .3, col);
    c.save(); c.translate(ax, ay); c.rotate(-(o.foot ?? max(-70, min(40, h - k))) * D * .85); c.beginPath(); c.moveTo(-2, -1.6); c.quadraticCurveTo(-3.2, 2.6, -1.2, 3); c.lineTo(9.5, 3); c.quadraticCurveTo(10.4, 1.4, 7.6, .8); c.quadraticCurveTo(3.4, .2, 1.8, -1.8); c.closePath(); fill(col); line('inc', .45); c.restore();
    if (o.greave) { seg(o.greave, 1.1, ...J(kx, ky, h - k, 2).map((v, i) => v + (i ? 0 : 2.2)), ...J(kx, ky, h - k, 20).map((v, i) => v + (i ? 0 : 1))); disc(kx + .6, ky, 1.5); line('inc', .5) }
    else { c.beginPath(); c.arc(kx + .4, ky - .4, 2, -1, 2.2); line('inc', .5); const [ux, uy] = J(x, y, h, 9); c.beginPath(); c.moveTo(ux + 1.4, uy); c.quadraticCurveTo(ux + 3, uy + 7, ...J(x, y, h, 21)); line('inc', .45) }
    return [kx, ky, ax, ay];
  }
  function arm(x, y, a, b, col, o = {}) {
    const [ex, ey] = J(x, y, a, 15.5), [hx, hy] = J(ex, ey, a + b, 14.5);
    limb(x, y, ex, ey, 7, 4.2, 1.3, 1, .4, col); limb(ex, ey, hx, hy, 4.4, 2.3, .8, .8, .3, col);
    c.save(); c.translate(hx, hy); c.rotate(-(a + b) * D); // 手
    if (o.fist) { disc(0, 1.4, 2.2); fill(col); line('inc', .4) } else { c.beginPath(); c.moveTo(-1.3, -.4); c.quadraticCurveTo(-2, 3, -.7, 6.4); c.lineTo(.8, 6.2); c.lineTo(1.2, 3); c.lineTo(3.3, 3.7); c.lineTo(3.5, 2.6); c.lineTo(1.2, -.4); c.closePath(); fill(col) }
    c.restore(); if (o.cuff) { const [qx, qy] = J(ex, ey, a + b, 11.6); disc(qx, qy, 1.7); fill(o.cuff) } return [hx, hy];
  }
  // 側臉：前額到鼻梁一直線、大而正面的眼睛，是古風時期的畫法
  function head(o, skin) {
    const hairK = o.hair || 'ink', t = o.t || 0;
    if (o.long) { c.beginPath(); c.moveTo(-1, -14); c.bezierCurveTo(-10, -14, -9.5, -4, -10 + sin(t) * .6, 4); c.bezierCurveTo(-11, 10, -9 + sin(t * 1.2) * 1.4, 15, -10 + sin(t) * 2, 20); c.lineTo(-3 + sin(t) * 1.6, 19); c.bezierCurveTo(-4, 10, -1, 6, 0, 0); c.closePath(); fill(hairK); line('inc', .45); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-3 - i * 1.4, -11 + i * 2); c.bezierCurveTo(-7 - i * .6, 0, -6 - i, 8, -5 - i * 1.2 + sin(t) * 1.6, 18); line('inc', .4) } }
    c.beginPath(); c.moveTo(-3.6, 6); c.lineTo(-3.9, 0); c.bezierCurveTo(-7.4, -4, -7, -14, 0, -14.4); c.bezierCurveTo(4, -14.6, 6, -12.6, 6.2, -10); c.lineTo(9.4, -6.6); c.lineTo(7.3, -5.8); c.lineTo(8.1, -4.8); c.lineTo(7.1, -4.2); c.lineTo(7.7, -3.3); c.lineTo(6.5, -2.5); c.quadraticCurveTo(7.4, -.4, 5, .5); c.quadraticCurveTo(3, .8, 2.6, 2); c.lineTo(3.4, 6); c.closePath(); fill(skin); if (skin !== 'ink') line('ink', .35);
    if (o.beard) { c.beginPath(); c.moveTo(-.6, -7); c.quadraticCurveTo(.6, -3.6, 5.2, -3.4); c.lineTo(8, -3); c.quadraticCurveTo(9.6, 2.5, 8.6, o.beard === 2 ? 11 : 7); c.quadraticCurveTo(3, 6, -.4, 1); c.closePath(); fill(o.hair || 'ink'); line('inc', .5); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(1.4 + i * 1.6, -3 + i * .2); c.quadraticCurveTo(3 + i * 1.4, 2, 5 + i * 1.1, o.beard === 2 ? 8.4 : 5); line(o.hair ? 'ink' : 'inc', .35) } }
    if (!o.helmet) { // 頭髮與髮帶
      c.beginPath(); c.moveTo(6, -10.6); c.bezierCurveTo(4.5, -9.8, 3, -10.6, 1.6, -9.6); c.bezierCurveTo(.4, -8.8, .2, -7, -.6, -6); c.bezierCurveTo(-1.4, -4, -2.4, -1.4, -4.4, 1); c.bezierCurveTo(-9.6, -3, -8.6, -16.6, 0, -16.2); c.bezierCurveTo(4.6, -16, 6.8, -13.6, 6, -10.6); c.closePath(); fill(hairK); line(o.hair ? 'ink' : 'inc', .4);
      if (o.messy) for (let i = 0; i < 9; i++) { const a = -200 + i * 21; c.beginPath(); c.moveTo(cos(a * D) * 6 - .5, -9 + sin(a * D) * 6); c.lineTo(cos((a + 9) * D) * (10 + (i % 3) * 1.6) - .5, -9 + sin((a + 9) * D) * (10.5 + (i % 2) * 2)); c.lineTo(cos((a + 17) * D) * 6.4 - .5, -9 + sin((a + 17) * D) * 6.4); fill(hairK) }
      for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(3 - i * 2.3, -15.4 + i * .5); c.bezierCurveTo(-1 - i * 2, -13, -3 - i * 1.4, -8, -3.6 - i * .9, -2 + i * .3); line(o.hair ? 'ink' : 'inc', .38) }
      if (o.fillet) { c.beginPath(); c.moveTo(6.3, -11.4); c.quadraticCurveTo(0, -11, -7.4, -7.4); line(o.fillet, 1.7) }
      if (o.laurel) for (let i = 0; i < 6; i++) { const u = i / 5; c.save(); c.translate(6.4 - 13.4 * u, -12.6 + 4.6 * u * u - sin(u * 3) * 1); c.rotate(-.9 - u * .7); c.beginPath(); c.ellipse(0, -1.8, 1.2, 3, 0, 0, TAU); fill(o.laurel); c.restore() }
      if (o.crown) { c.beginPath(); c.moveTo(6.6, -11.8); c.lineTo(7.6, -16.6); c.lineTo(4.8, -14); c.lineTo(3.4, -18.6); c.lineTo(1, -14.6); c.lineTo(-1.8, -18.2); c.lineTo(-3, -13.4); c.lineTo(-6.4, -15.4); c.lineTo(-7, -9.6); c.quadraticCurveTo(0, -12.4, 6.6, -11.8); fill(o.crown); line('ink', .4) }
      if (o.hat) { c.beginPath(); c.moveTo(-11, -11); c.quadraticCurveTo(-6, -13, -5, -17); c.quadraticCurveTo(0, -20, 4, -16.6); c.quadraticCurveTo(5, -13, 11, -11.6); c.quadraticCurveTo(0, -8.4, -11, -11); fill(o.hat); line('inc', .5) }
      if (o.veil) { c.beginPath(); c.moveTo(5.5, -13); c.bezierCurveTo(2, -19, -9, -18, -9.6, -8); c.bezierCurveTo(-10, 0, -12, 6, -13, 12); c.lineTo(-5, 9); c.bezierCurveTo(-3, 0, -3, -8, 5.5, -13); fill(o.veil); line('inc', .5) }
    }
    const eye = skin === 'ink' ? 'inc' : 'ink'; c.beginPath(); c.moveTo(1.4, -8); c.quadraticCurveTo(3.6, -10.4, 6, -8.1); c.quadraticCurveTo(3.8, -6.4, 1.4, -8); if (skin === 'ink') fill(o.eye || 'white'); line(skin === 'ink' ? 'inc' : 'dk', .45); disc(3.8, -8.2, 1.05); fill('dk');
    c.beginPath(); c.moveTo(1, -10.4); c.quadraticCurveTo(3.8, -12, 6, -10.4); if (!o.helmet) line(eye, .5);
    if (o.helmet) {
      const pl = o.helmet; c.beginPath(); c.moveTo(-5.6, 3); c.bezierCurveTo(-9.6, -4, -8.6, -16.8, 0, -17); c.bezierCurveTo(5, -17, 7.4, -13.6, 7.2, -9.8); c.lineTo(9.8, -5.6); c.lineTo(7.8, -5.6); c.lineTo(6.4, -8.4); c.quadraticCurveTo(3.6, -9.6, 1.6, -7.8); c.quadraticCurveTo(3, -6, 5.4, -6.4); c.lineTo(6.6, 1.6); c.quadraticCurveTo(3.4, .6, 1.4, -2.6); c.quadraticCurveTo(-1, 2, -5.6, 3); c.closePath(); fill(pl); line('inc', .55);
      c.beginPath(); c.moveTo(-6.6, -4.4); c.quadraticCurveTo(0, -7.6, .8, -10.4); c.quadraticCurveTo(4, -12.4, 7, -10.4); line('inc', .5);
      if (o.crest) { const w = sin(t * 1.6) * .8, k = o.crest; c.beginPath(); c.moveTo(1, -17); c.lineTo(.4, -20.5); line('ink', 1.4); c.beginPath(); c.moveTo(8.6, -19.2 + w * .3); c.bezierCurveTo(6, -28, -8, -28, -12.4, -16); c.bezierCurveTo(-14.6, -9, -14 + w, 0, -17 + w * 1.6, 7); c.lineTo(-11.4 + w * 1.2, 6); c.bezierCurveTo(-10.6 + w, -2, -10.6, -8, -8.4, -14); c.bezierCurveTo(-5, -21.4, 3, -21.4, 8.6, -19.2); c.closePath(); fill(k); line('inc', .5); for (let i = 0; i < 9; i++) { const u = i / 8, a = (-18 - 160 * u) * D, x0 = -2 + cos(a) * 9.2, y0 = -14 + sin(a) * 6.2, x1 = -3 + cos(a) * 12.6, y1 = -14.4 + sin(a) * 10.4; seg('inc', .45, x0, y0, x1, y1) } }
    }
  }
  const shieldDev = { // 盾面圖案
    eye(r) { c.beginPath(); c.moveTo(-r * .66, 0); c.quadraticCurveTo(0, -r * .72, r * .66, 0); c.quadraticCurveTo(0, r * .72, -r * .66, 0); fill('white'); disc(0, 0, r * .3); fill('red'); disc(0, 0, r * .14); fill('ink') },
    rose(r) { c.save(); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .26, -r * .36, 0, -r * .7); c.quadraticCurveTo(-r * .26, -r * .36, 0, 0); fill('white') } c.restore() },
    spiral(r) { c.save(); for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .5, -r * .1, r * .42, -r * .5); c.quadraticCurveTo(r * .2, -r * .74, -.05 * r, -r * .58); line('white', r * .13) } c.restore() },
    dots(r) { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; disc(cos(a) * r * .5, sin(a) * r * .5, r * .11); fill('white') } disc(0, 0, r * .16); fill('red') },
  };
  function shield(x, y, r, dev = 'rose', rim = 'red') { c.save(); c.translate(x, y); disc(0, 0, r); fill('ink'); line('inc', .7); disc(0, 0, r * .86); line(rim, r * .1); disc(0, 0, r * .78); line('inc', .5); shieldDev[dev](r * .92); c.restore() }
  function dipylon(x, y, r) { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(0, -r * 1.25); c.bezierCurveTo(r * 1.15, -r * 1.25, r * 1.05, -r * .35, r * .3, 0); c.bezierCurveTo(r * 1.05, r * .35, r * 1.15, r * 1.25, 0, r * 1.25); c.bezierCurveTo(-r * 1.15, r * 1.25, -r * 1.05, r * .35, -r * .3, 0); c.bezierCurveTo(-r * 1.05, -r * .35, -r * 1.15, -r * 1.25, 0, -r * 1.25); fill('ink'); line('inc', .7); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(0, s * r * .68, r * .46, r * .3, 0, 0, TAU); line('inc', .6); for (let i = -2; i <= 2; i++) seg('inc', .5, i * r * .16 - r * .1, s * r * .68 - r * .22, i * r * .16 + r * .1, s * r * .68 + r * .22) } c.restore() }
  const spear = (x, y, a, l = 118, up = 74) => { c.save(); c.translate(x, y); c.rotate(a * D); seg('inc', 2.6, 0, l - up, 0, -up); seg('ink', 1.5, 0, l - up, 0, -up); c.beginPath(); c.moveTo(0, -up - 13); c.quadraticCurveTo(3.4, -up - 5, 0, -up); c.quadraticCurveTo(-3.4, -up - 5, 0, -up - 13); fill('ink'); line('inc', .4); c.restore() };

  // 一個人。o：pose 姿勢、cloth 服裝、head 頭部、道具。高度 100 單位。
  function fig(x, y, s, o) {
    const t = o.t || 0, skin = o.skin || 'ink', p = { lean: 0, l1: [10, 4], l2: [-10, 6], a1: [30, 40], a2: [-20, 30], head: 0, ...o.pose };
    c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s); if (o.fall) c.rotate(o.fall * D);
    const br = sin(t * 1.7 + (o.ph || 0)) * .5, legY = p.y || 0; c.translate(0, legY);
    const robe = o.robe, sh = [-13, 13], shy = -79.5 - br * .5;
    c.save(); c.translate(0, -50); c.rotate(p.lean * D); c.translate(0, 50);
    if (o.behind) o.behind();
    const [bx, by] = arm(sh[0] + 2.5, shy + 2, p.a2[0], p.a2[1], skin, { fist: o.fist2, cuff: o.cuff }); if (o.hand2) { c.save(); c.translate(bx, by); o.hand2(); c.restore() }
    c.restore();
    if (!robe) leg(-1.5, -50, p.l2[0], p.l2[1], skin, o);
    else if (robe !== 'seat') for (const q of [-3, 5]) { c.beginPath(); c.moveTo(q - 3, -3); c.lineTo(q + 8, 0); c.lineTo(q - 3.6, 0); c.closePath(); fill(skin); if (skin !== 'ink') line('ink', .4) }
    if (!robe) leg(2, -50, p.l1[0], p.l1[1], skin, o);
    // 軀幹：倒三角形
    c.save(); c.translate(0, -50); c.rotate(p.lean * D); c.translate(0, 50);
    if (robe === 'long' || robe === 'seat') {
      const sw = sin(t * 1.1 + (o.ph || 0)) * 1.2, k = o.cloth || 'ink';
      if (robe === 'long') { c.beginPath(); c.moveTo(sh[0] - 1, shy + 1); c.quadraticCurveTo(0, shy - 3.6, sh[1] + 1, shy + 1); c.quadraticCurveTo(8, -64, 6.6, -55); c.quadraticCurveTo(10, -30, 14 + sw, -3.4); c.quadraticCurveTo(2 + sw, -1, -13 + sw * .6, -3.4); c.quadraticCurveTo(-9.4, -30, -6.4, -55); c.quadraticCurveTo(-8, -64, sh[0] - 1, shy + 1); c.closePath() }
      else { c.beginPath(); c.moveTo(sh[0] - 1, shy + 1); c.quadraticCurveTo(0, shy - 3.6, sh[1] + 1, shy + 1); c.quadraticCurveTo(8, -64, 7, -57); c.quadraticCurveTo(26, -56, 28.6, -48); c.lineTo(31, -4); c.lineTo(19, -3); c.lineTo(17, -36); c.lineTo(-7, -38); c.quadraticCurveTo(-9, -58, sh[0] - 1, shy + 1); c.closePath() }
      fill(k); line('inc', .6); c.save(); c.clip();
      const pk = k === 'ink' ? 'inc' : 'ink';
      if (robe === 'long') { for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 1.6, -54); c.quadraticCurveTo(i * 2.6, -30, i * 3.8 + sw, -13); line(pk, .5) } if (o.panel) { c.beginPath(); c.moveTo(-1.8, -54); c.lineTo(1.8, -54); c.lineTo(4.6 + sw, -13); c.lineTo(-3 + sw, -13); fill(o.panel) } c.save(); c.translate(sw * .8, 0); c.fillStyle = P[o.hem || 'red']; c.fillRect(-20, -13, 40, 2.2); band.zig(-20, -9.6, 40, 4.4, pk, .9, 4); c.fillRect(-20, -4.4, 40, 2.4); c.restore() }
      else { for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(2 + i * 5, -55 + i * 2); c.quadraticCurveTo(18 + i * 3, -46, 20 + i * 3, -10); line(pk, .5) } c.fillStyle = P[o.hem || 'red']; c.fillRect(16, -13, 18, 2.4); band.zig(16, -9.4, 18, 4, pk, .9, 4) }
      if (o.weave) for (let yy = shy; yy < -57; yy += 4) band.zig(-18, yy, 36, 2.4, pk, .5, 3); else { c.beginPath(); c.moveTo(sh[0], shy + 4); c.quadraticCurveTo(0, shy + 12, sh[1], shy + 4); line(pk, .5) }
      c.restore();
      if (o.mantle) { c.beginPath(); c.moveTo(sh[0] - 2.4, shy + 1.4); c.quadraticCurveTo(-4, shy - 4, 3, shy - 1); c.quadraticCurveTo(9, -64, 9, -50); c.lineTo(robe === 'seat' ? 27 : 12, robe === 'seat' ? -44 : -30); c.quadraticCurveTo(0, -36, -9, -40); c.quadraticCurveTo(-14, -26, -15 + sw, -14); c.quadraticCurveTo(-17, -46, sh[0] - 2.4, shy + 1.4); c.closePath(); fill(o.mantle); line('inc', .6); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-10 + i * 3, shy + 2); c.quadraticCurveTo(-3 + i * 3, -58, 5 + i, -40 + i); line('inc', .45) } }
      if (o.belt) { c.fillStyle = P[o.belt]; c.fillRect(-6.8, -57.4, 13.6, 2.6) }
    } else {
      c.beginPath(); c.moveTo(sh[0] - 2, shy); c.quadraticCurveTo(-6, shy - 3.4, 0, shy - 2.4); c.quadraticCurveTo(6, shy - 3.4, sh[1] + 2, shy); c.quadraticCurveTo(9.6, -67, 4.9, -57); c.quadraticCurveTo(8, -52, 7.6, -47.5); c.lineTo(-7.4, -47.5); c.quadraticCurveTo(-8.4, -52, -4.9, -57); c.quadraticCurveTo(-9.6, -67, sh[0] - 2, shy); c.closePath(); fill(skin); line('inc', .5);
      if (o.cuirass) { c.beginPath(); c.moveTo(sh[0] + 1, shy + 1.4); c.quadraticCurveTo(0, shy - 1, sh[1] - 1, shy + 1.4); c.quadraticCurveTo(8.4, -66, 5.4, -57); c.lineTo(-5.4, -57); c.quadraticCurveTo(-8.4, -66, sh[0] + 1, shy + 1.4); fill(o.cuirass); line('inc', .5); for (const q of [-1, 1]) { c.beginPath(); c.arc(q * 4.4, -72, 3, q > 0 ? .3 : .3, q > 0 ? 3 : 3); line('inc', .55) } band.zig(-5, -61.4, 10, 2.4, 'inc', .6, 2.6) }
      else { c.beginPath(); c.moveTo(-9, -73.4); c.quadraticCurveTo(-4, -69, 0, -72.4); c.quadraticCurveTo(4, -69, 9, -73.4); c.moveTo(0, -72); c.lineTo(0, -58); c.moveTo(-3.6, -64); c.lineTo(3.6, -64); c.moveTo(-3, -60.4); c.lineTo(3, -60.4); line('inc', .45) }
      if (o.skirt) { const sw = (p.l1[0] - p.l2[0]) * .06 + sin(t * 1.3) * .5; c.beginPath(); c.moveTo(-5.6, -58); c.lineTo(5.6, -58); c.quadraticCurveTo(10, -46, 12.6 + sw, -33.6); c.quadraticCurveTo(0, -30.6, -12.4 - sw, -33.6); c.quadraticCurveTo(-10, -46, -5.6, -58); c.closePath(); fill(o.skirt); line('inc', .5); c.save(); c.clip(); const pk = o.skirt === 'ink' ? 'inc' : (o.skirt === 'white' ? 'ink' : 'white'); for (let i = -4; i <= 4; i++) seg(pk, .45, i * 1.3, -57, i * 3, -37); c.fillStyle = P[pk]; c.fillRect(-16, -37.6, 32, .9); band.zig(-16, -36, 32, 2.6, pk, .6, 3); c.restore(); c.fillStyle = P[o.belt || 'white']; c.fillRect(-5.8, -59, 11.6, 2.2) }
    }
    c.save(); c.translate(1, shy - 1.6); c.rotate(p.head * D); head({ ...o.head, t: t + (o.ph || 0) }, skin); c.restore();
    if (o.mid) o.mid();
    const [hx, hy] = arm(sh[1] - 2, shy + 2, p.a1[0], p.a1[1], skin, { fist: o.fist, cuff: o.cuff }); if (o.hand) { c.save(); c.translate(hx, hy); o.hand(); c.restore() }
    if (o.front) o.front();
    c.restore(); c.restore();
  }

  // ── 角色 ──
  const swing = (t, a = 24) => ({ l1: [sin(t) * a, max(0, cos(t)) * a * 1.3 + 4], l2: [-sin(t) * a, max(0, -cos(t)) * a * 1.3 + 4], y: abs(cos(t)) * -1 });
  const WHO = {
    guard: (x, y, s, o = {}) => fig(x, y, s, { skirt: 'red', cuirass: 'ink', greave: 'white', head: { helmet: 'ink', crest: 'red' }, fist: 1, fist2: 1, belt: 'white', ...o, pose: { l1: [14, 4], l2: [-14, 6], a1: [40, 70], a2: [-8, 20], ...o.pose }, behind: () => { o.shield !== 0 && shield(-14, -62, 21, 'eye'); o.behind?.() }, hand: o.hand || (() => spear(0, 1, (o.spearA ?? 0)))}),
    priam: (x, y, s, o = {}) => fig(x, y, s, { robe: 'long', cloth: 'white', mantle: 'red', hem: 'red', belt: 'ink', head: { hair: 'white', beard: 2, crown: 'red' }, ...o, pose: { a1: [58, 30], a2: [-14, 24], ...o.pose }, fist: 1, hand: o.hand || (() => { seg('ink', 1.9, 0, 52 - (o.robe === 'seat' ? 8 : 0), 0, -42); c.save(); c.translate(0, -42); palmette(0, 2, 12); c.restore() }) }),
    laocoon: (x, y, s, o = {}) => fig(x, y, s, { robe: 'long', cloth: 'ink', panel: 'red', hem: 'white', belt: 'white', head: { beard: 2, laurel: 'white', long: 0 }, ...o, pose: { a1: [120, 20], a2: [-50, -20], ...o.pose } }),
    sinon: (x, y, s, o = {}) => fig(x, y, s, { head: { messy: 1, beard: 1 }, ...o, front: () => { if (o.skirt) return o.front?.(); c.beginPath(); c.moveTo(-7, -54); c.lineTo(8, -54); c.quadraticCurveTo(12, -46, 11, -38); c.lineTo(5, -41); c.lineTo(1, -35); c.lineTo(-4, -40); c.lineTo(-9, -37); c.closePath(); fill('w2'); line('inc', .6); o.front?.() }, pose: { lean: 8, l1: [78, 118], l2: [-4, 78], y: 22, a1: [22, 62], a2: [26, 66], head: -8, ...o.pose } }),
    cassandra: (x, y, s, o = {}) => fig(x, y, s, { skin: 'white', robe: 'long', cloth: 'ink', weave: 1, hem: 'red', belt: 'red', panel: 'red', head: { long: 1, fillet: 'red' }, ...o, pose: { a1: [128, 32], a2: [-122, -40], head: -6, ...o.pose } }),
    patrol: (x, y, s, o = {}) => fig(x, y, s, { skirt: 'white', head: { helmet: 'ink' }, fist: 1, belt: 'red', ...o, pose: { l1: [12, 4], l2: [-12, 6], a1: [24, 60], a2: [-16, 20], ...o.pose }, behind: () => o.shield !== 0 && dipylon(-13, -58, 19), hand: o.hand || (() => { spear(0, 0, 3); spear(-3, 0, -2) }) }),
    elder: (x, y, s, o = {}) => fig(x, y, s, { robe: 'long', cloth: 'ink', mantle: 'w2', hem: 'white', head: { hair: 'white', beard: 1, hat: 'red' }, ...o, pose: { lean: 7, a1: [44, 34], a2: [-6, 24], ...o.pose }, fist: 1, hand: () => { c.beginPath(); c.moveTo(0, 42); c.lineTo(0, -14); c.quadraticCurveTo(0, -20, 5, -18); line('ink', 1.7) } }),
    woman: (x, y, s, o = {}) => fig(x, y, s, { skin: 'white', robe: 'long', cloth: o.ph % 2 > 1 ? 'red' : 'ink', hem: 'white', belt: 'white', head: { veil: o.ph % 3 > 1.5 ? 'red' : 'ink' }, ...o }),
    man: (x, y, s, o = {}) => fig(x, y, s, { skirt: o.ph % 2 > 1 ? 'white' : 'red', head: { beard: o.ph % 3 > 1 ? 1 : 0, fillet: o.ph % 2 > 1 ? 'white' : 'red' }, ...o }),
    fisher: (x, y, s, o = {}) => fig(x, y, s, { skirt: 'w2', head: { beard: 1, hat: 'w2' }, ...o }),
    boy: (x, y, s, o = {}) => fig(x, y, s * .62, { skirt: 'white', head: { fillet: 'red' }, ...o }),
    greek: (x, y, s, o = {}) => fig(x, y, s, { skirt: 'ink', greave: 'white', head: { helmet: 'ink', crest: 'white' }, fist: 1, ...o, front: () => { o.shield !== 0 && shield(4, -58, 19, ['rose', 'spiral', 'dots'][floor(o.ph || 0) % 3], 'white'); o.front?.() }, behind: () => o.spear !== 0 && spear(8, -60, 12), pose: { l1: [18, 6], l2: [-18, 8], a1: [40, 60], a2: [-30, 40], ...o.pose } }),
  };
  // 群眾：雙手高舉的姿勢取自幾何紋陶瓶上的送葬行列
  function crowd(x, y, s, n, t, o = {}) {
    const r = rng(o.seed || 7), gap = o.gap || 34;
    for (let i = 0; i < n; i++) {
      const ph = r() * 9, kind = r(), sc = s * (.9 + r() * .16), up = (o.up ?? .5) * (r() > .3 ? 1 : .35), b = sin(t * (3 + r()) + ph) * up, px = x + i * gap * s + (r() - .5) * 9 * s, py = y + (r() - .5) * 8 * s - abs(b) * 2.4 * s;
      const f = o.face === -1, pose = { a1: [40 + up * 104 + b * 14, 34 + up * 24], a2: [-(20 + up * 110) - b * 14, -20 - up * 20], head: -up * 8, l1: [8, 3], l2: [-8, 4], ...(o.walk ? swing(t * 4 + ph, 18) : {}) };
      (kind < .4 ? WHO.woman : kind > .88 ? WHO.boy : kind > .76 ? WHO.fisher : WHO.man)(px, py, sc, { t, ph, flip: f, pose, robe: kind < .4 ? 'long' : undefined });
    }
  }

  // ── 木馬 ── 寬約 720、高約 840，輪台底為 y=0
  function horse(x, y, s, o = {}) {
    const t = o.t || 0, open = o.open || 0; c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s); if (o.rot) c.rotate(o.rot);
    const roll = o.roll || 0;
    const wheel = (wx, wy, r) => { c.save(); c.translate(wx, wy); c.rotate(roll); disc(0, 0, r); fill('ink'); line('inc', 3); disc(0, 0, r * .78); line('inc', 3); for (let i = 0; i < 4; i++) { c.rotate(TAU / 8); seg('inc', 5, -r * .74, 0, r * .74, 0) } disc(0, 0, r * .24); fill('red'); line('inc', 3); c.restore() };
    const legp = (a, k = 'ink') => { path(() => { c.moveTo(...a[0]); for (let i = 1; i < a.length; i++) c.bezierCurveTo(...a[i]); c.closePath() }); fill(k); line('inc', 3) };
    // 遠側兩腿
    legp([[-150, -420], [-190, -330, -150, -260, -196, -226], [-206, -190, -176, -150, -178, -92], [-160, -88, -150, -88, -134, -92], [-140, -160, -152, -196, -146, -226], [-120, -290, -70, -330, -70, -420]], 'w2');
    legp([[118, -430], [130, -330, 160, -290, 156, -232], [152, -190, 160, -150, 166, -92], [184, -88, 200, -88, 212, -92], [200, -150, 196, -190, 194, -232], [200, -300, 214, -340, 210, -430]], 'w2');
    // 台座與輪子
    c.beginPath(); c.rect(-290, -92, 590, 42); fill('ink'); line('inc', 3); band.meander(-280, -83, 570, 24, 'inc', 4);
    for (const wx of [-210, 200]) wheel(wx, -42, 46);
    // 尾巴
    path(() => { c.moveTo(-196, -500); c.bezierCurveTo(-290, -520, -300, -420, -286, -330); c.bezierCurveTo(-276, -240, -300, -170, -268, -104); c.bezierCurveTo(-246, -100, -238, -104, -230, -108); c.bezierCurveTo(-256, -190, -228, -250, -236, -340); c.bezierCurveTo(-240, -400, -230, -440, -180, -440); c.closePath() }); fill('ink'); line('inc', 3); for (let i = 0; i < 11; i++) { const yy = -440 + i * 30; seg('inc', 3, -286 + (i % 2) * 4, yy, -236, yy + 18) }
    // 近側腿
    legp([[-206, -470], [-262, -360, -180, -300, -232, -240], [-248, -200, -214, -150, -222, -92], [-204, -86, -186, -86, -166, -92], [-176, -150, -190, -200, -176, -236], [-150, -300, -60, -330, -84, -450]]);
    legp([[100, -470], [92, -350, 120, -300, 112, -240], [104, -200, 112, -150, 116, -92], [136, -86, 154, -86, 170, -92], [156, -150, 154, -200, 156, -240], [176, -310, 226, -350, 214, -470]]);
    for (const [a, b] of [[-202, -238], [134, -240]]) { disc(a, b, 17); line('inc', 3.5); disc(a, b, 7); fill('inc') }
    // 身體：腹部收得很細
    path(() => { c.moveTo(-196, -520); c.bezierCurveTo(-120, -560, 60, -520, 130, -560); c.bezierCurveTo(176, -640, 178, -720, 214, -800); c.bezierCurveTo(228, -836, 262, -846, 286, -828); c.lineTo(312, -806); c.bezierCurveTo(334, -770, 360, -700, 392, -664); c.bezierCurveTo(404, -640, 392, -622, 366, -620); c.bezierCurveTo(340, -618, 330, -640, 316, -668); c.bezierCurveTo(300, -700, 286, -712, 272, -712); c.bezierCurveTo(262, -650, 268, -560, 244, -480); c.bezierCurveTo(230, -420, 170, -390, 100, -400); c.bezierCurveTo(20, -424, -60, -420, -110, -396); c.bezierCurveTo(-190, -370, -252, -430, -232, -490); c.closePath() }); fill('ink'); line('inc', 4);
    // 鬃毛
    for (let i = 0; i < 12; i++) { const u = i / 11, mx = 118 + 104 * Math.pow(u, 1.2), my = -556 - 270 * u, w = sin(t * 1.5 + i * .5) * 3; path(() => { c.moveTo(mx + 6, my - 12); c.quadraticCurveTo(mx - 40 + w, my - 40, mx - 62 + w, my - 18); c.quadraticCurveTo(mx - 36 + w, my - 8, mx - 4, my + 18); c.closePath() }); fill(i % 3 === 1 ? 'red' : 'ink'); line('inc', 2.5) }
    // 耳
    for (const [a, k] of [[246, 'red'], [276, 'ink']]) { path(() => { c.moveTo(a - 14, -826); c.quadraticCurveTo(a - 16, -876, a + 10, -896); c.quadraticCurveTo(a + 22, -860, a + 14, -822); c.closePath() }); fill(k); line('inc', 3) }
    // 刻線：木板、釘、胸前與臀部的同心圓
    c.save(); path(() => { c.moveTo(-196, -520); c.bezierCurveTo(-120, -560, 60, -520, 130, -560); c.bezierCurveTo(176, -640, 178, -720, 214, -800); c.lineTo(290, -800); c.bezierCurveTo(262, -650, 268, -560, 244, -480); c.bezierCurveTo(230, -420, 170, -390, 100, -400); c.bezierCurveTo(20, -424, -60, -420, -110, -396); c.bezierCurveTo(-190, -370, -252, -430, -232, -490); c.closePath() }); c.clip();
    for (const dy of [0, 34, 68, 102]) { path(() => { c.moveTo(-260, -512 + dy); c.bezierCurveTo(-120, -540 + dy, 40, -506 + dy * .8, 150, -530 + dy) }); line('inc', 2) }
    c.save(); c.translate(196, -600); c.rotate(-1.28); c.fillStyle = P.red; c.fillRect(-26, -80, 20, 170); c.fillRect(110, -80, 14, 170); c.restore();
    c.save(); c.translate(168, -586); c.rotate(.28); band.meander(-26, -34, 140, 30, 'inc', 5); c.restore(); c.save(); c.translate(196, -688); c.rotate(.34); band.zig(-20, -26, 110, 22, 'inc', 5, 22); c.restore(); c.save(); c.translate(206, -754); c.rotate(.4); band.lozenge(-10, -16, 100, 26, 'inc'); c.restore(); c.restore();
    for (const [a, b, r] of [[170, -470, 52], [-172, -466, 50]]) { for (const [q, k] of [[1, 'inc'], [.74, 'red'], [.46, 'inc']]) { disc(a, b, r * q); line(k, 5) } disc(a, b, r * .16); fill('inc') }
    // 馬腹的暗門
    const hx = -74, hy = -506, hw = 150, hh = 84;
    if (open > 0) { c.fillStyle = P.inc; c.fillRect(hx, hy, hw, hh); c.save(); c.beginPath(); c.rect(hx, hy, hw, hh); c.clip(); for (let i = 0; i < 3; i++) { c.save(); c.translate(hx + 26 + i * 48, hy + hh + 2 + (1 - open) * 90 + sin(t * 2 + i) * 2); c.scale(3.05, 3.05); head({ helmet: 'ink', crest: i % 2 ? 'red' : 'white', t }, 'ink'); c.restore() } c.restore(); c.save(); c.translate(hx, hy + hh); c.rotate(open * 1.9); c.fillStyle = P.ink; c.fillRect(0, -hh * .0, hw, 12); c.restore(); path(() => c.rect(hx, hy, hw, hh)); line('white', 5) }
    else { const g = o.seam || 0; path(() => c.rect(hx, hy, hw, hh)); line(g ? 'white' : 'inc', 3 + g * 3); c.save(); c.beginPath(); c.rect(hx, hy, hw, hh); c.clip(); for (let i = 1; i < 5; i++) seg('inc', 2, hx + i * 30, hy, hx + i * 30, hy + hh); c.restore(); if (g) { c.globalAlpha = .5 + .5 * sin(t * 4); for (const [a, b] of [[hx, hy], [hx + hw, hy], [hx, hy + hh], [hx + hw, hy + hh]]) { disc(a, b, 7); fill('white') } c.globalAlpha = 1 } }
    for (const [a, b] of [[-140, -500], [-110, -434], [98, -500], [96, -440]]) { disc(a, b, 5); fill('white') }
    // 頭部
    path(() => { c.moveTo(256, -776); c.quadraticCurveTo(280, -800, 306, -780); c.quadraticCurveTo(284, -760, 256, -776) }); fill('white'); disc(283, -780, 9); fill('ink'); path(() => { c.moveTo(250, -790); c.quadraticCurveTo(280, -816, 312, -786) }); line('inc', 4);
    path(() => { c.moveTo(268, -716); c.lineTo(330, -756); c.moveTo(322, -668); c.lineTo(366, -704); c.moveTo(290, -736); c.lineTo(344, -684) }); line('red', 8); disc(376, -650, 5); fill('inc'); path(() => { c.moveTo(356, -634); c.quadraticCurveTo(368, -646, 384, -636) }); line('inc', 4);
    if (o.spear) { c.save(); c.translate(-30, -470); c.rotate(-62 * D); const q = sin(t * 26) * 6 * max(0, 1 - o.spear); c.rotate(q * D); seg('inc', 9, 0, 0, 0, 0 - 260); seg('ink', 6, 0, 0, 0, -260); c.restore() }
    if (o.ropes) for (const q of [0, 1]) { path(() => { c.moveTo(262, -640 + q * 60); c.quadraticCurveTo(480, -520 + q * 40 + sin(t * 6) * 8, o.ropes, -190 + q * 14) }); line('white', 5) }
    c.restore();
  }

  // ── 海、船、島、天 ──
  function sea(x0, x1, y, h, t, o = {}) {
    const rows = o.rows || 4; if (o.fill !== 0) { c.fillStyle = P[o.k || 'w2']; c.fillRect(x0, y, x1 - x0, h) }
    for (let i = 0; i < rows; i++) { const f = i / rows, hh = 13 + f * 20, yy = y + 4 + f * f * h * .9 + f * 8, u = hh * 1.5, off = ((t * (10 + i * 7) * (i % 2 ? 1 : -1)) % u + u) % u; band.waves(x0 - u * 2 + off, yy, x1 - x0 + u * 3, hh, i % 2 ? 'white' : 'ink', hh * .13) }
  }
  function ship(x, y, s, t, o = {}) {
    c.save(); c.translate(x, y + sin(t * 1.2 + x) * 3); c.rotate(sin(t * .9 + x) * .015); c.scale(o.flip ? -s : s, s); const k = o.k || 'ink';
    if (o.mast !== 0) { seg(k, 6, 0, -20, 0, -210); if (o.sail) { path(() => { c.moveTo(-84, -200); c.lineTo(84, -200); c.bezierCurveTo(106, -150, 100, -110, 78, -74); c.quadraticCurveTo(0, -56, -78, -74); c.bezierCurveTo(-62, -110, -60, -150, -84, -200) }); fill(o.sail); line('ink', 4); for (let i = -2; i <= 2; i++) seg('ink', 2, i * 32, -198, i * 34 + 12, -70); } else seg(k, 5, -74, -196, 74, -196); path(() => { c.moveTo(0, -208); c.lineTo(-150, -50); c.moveTo(0, -208); c.lineTo(150, -50) }); line(k, 2) }
    path(() => { c.moveTo(-196, -92); c.bezierCurveTo(-236, -120, -214, -164, -180, -156); c.bezierCurveTo(-206, -146, -200, -112, -176, -88); c.bezierCurveTo(-150, -50, -90, -42, 0, -42); c.bezierCurveTo(80, -42, 130, -46, 150, -60); c.lineTo(158, -128); c.bezierCurveTo(166, -140, 178, -134, 172, -120); c.lineTo(178, -44); c.lineTo(226, -18); c.lineTo(172, -8); c.bezierCurveTo(100, 14, -90, 14, -150, -20); c.bezierCurveTo(-176, -40, -186, -70, -196, -92) }); fill(k); if (k === 'ink') { line('inc', 2); path(() => { c.moveTo(-160, -36); c.quadraticCurveTo(0, -20, 160, -34) }); line('inc', 3); path(() => { c.moveTo(150, -24); c.quadraticCurveTo(162, -36, 176, -26); c.quadraticCurveTo(162, -16, 150, -24) }); fill('white') }
    if (o.oars !== 0) for (let i = 0; i < 9; i++) { const a = sin(t * 2.2) * .35 + .3; c.save(); c.translate(-120 + i * 28, -26); c.rotate(a); seg(k, 3.4, 0, 0, 0, 62); c.restore(); if (k === 'ink' && o.crew !== 0) { disc(-120 + i * 28, -54, 8); fill('ink') } }
    c.restore();
  }
  function island(x, y, s, o = {}) { at(x, y, s, () => { if (o.masts) for (let i = 0; i < o.masts; i++) { const a = -170 + i * 54; seg('ink', 6, a, 0, a + (i % 2) * 3, -148 - (i % 3) * 18); seg('ink', 4, a - 26, -128 - (i % 3) * 18, a + 26, -128 - (i % 3) * 18); path(() => { c.moveTo(a, -146 - (i % 3) * 18); c.lineTo(a - 30, -20); c.moveTo(a, -146 - (i % 3) * 18); c.lineTo(a + 30, -20) }); line('ink', 1.6) } path(() => { c.moveTo(-250, 4); c.bezierCurveTo(-200, -30, -170, -84, -110, -80); c.bezierCurveTo(-70, -78, -50, -40, -6, -56); c.bezierCurveTo(40, -100, 90, -110, 130, -66); c.bezierCurveTo(170, -30, 220, -20, 256, 4); c.closePath() }); fill(o.k || 'w2'); line(o.edge || 'ink', 3) }) }
  const sunDisc = (x, y, r, t) => { c.save(); c.translate(x, y); c.rotate(t * .06); for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(-r * .1, -r * 1.12); c.lineTo(0, -r * 1.48); c.lineTo(r * .1, -r * 1.12); fill('sun') } c.restore(); disc(x, y, r); fill('sun'); disc(x, y, r * .78); line('bg', r * .06); disc(x, y, r * .56); line('bg', r * .06); rosette(x, y, r * .4, 'sun', 'bg', 8) };
  const moon = (x, y, r) => { const a = .9, d = r * .5, ex = r * cos(a), ey = r * sin(a), r2 = Math.hypot(ex - d, ey), b = Math.atan2(ey, ex - d); path(() => { c.arc(x, y, r, a, TAU - a); c.arc(x + d, y, r2, -b, b, true) }); fill('white') };
  function bird(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const f = sin(t * 7) * .8; path(() => { c.moveTo(26, -4); c.lineTo(12, -8); c.quadraticCurveTo(0, -8, -22, 2); c.lineTo(-34, 8); c.quadraticCurveTo(-8, 10, 8, 2); c.quadraticCurveTo(18, 0, 26, -4) }); fill('ink'); path(() => { c.moveTo(6, -6); c.quadraticCurveTo(-8, -24 * f - 6, -30, -34 * f - 4); c.quadraticCurveTo(-20, -10 * f, -8, 0) }); fill('ink'); c.restore() }
  const birds = (x, y, s, n, t) => { for (let i = 0; i < n; i++) bird(x + (i % 2 ? 1 : -1) * -i * 24 * s - i * 14 * s, y + i * 15 * s + sin(t + i) * 4, s, t + i * .5) };
  function dolphin(x, y, s, a) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); path(() => { c.moveTo(62, 6); c.quadraticCurveTo(46, -20, 8, -24); c.lineTo(-6, -42); c.lineTo(-14, -20); c.quadraticCurveTo(-46, -10, -70, 16); c.lineTo(-92, 8); c.lineTo(-82, 24); c.lineTo(-90, 44); c.lineTo(-64, 28); c.quadraticCurveTo(-10, 10, 34, 12); c.lineTo(28, 28); c.lineTo(46, 12); c.quadraticCurveTo(56, 12, 62, 6) }); fill('ink'); line('inc', 2); disc(40, -4, 3); fill('white'); path(() => { c.moveTo(48, 4); c.quadraticCurveTo(0, -4, -60, 20) }); line('white', 2.4); c.restore() }
  function flame(x, y, s, t, o = {}) { // 火舌，尖端捲起
    for (const [k, q, n] of [['red', 1, 5], [o.k2 || 'ink', .72, 4], ['white', .4, 3]]) { c.beginPath(); c.moveTo(x - 30 * s * q, y); for (let i = 0; i < n; i++) { const u = (i + .5) / n, px = x + (u - .5) * 60 * s * q, hh = (70 + sin(t * 9 + i * 2.3 + x) * 22 + (1 - abs(u - .5) * 2) * 60) * s * q, sw = sin(t * 6 + i + x) * 10 * s; c.quadraticCurveTo(px - 16 * s * q, y - hh * .5, px + sw, y - hh); c.quadraticCurveTo(px + 14 * s * q, y - hh * .45, px + 14 * s * q, y - hh * .12) } c.lineTo(x + 30 * s * q, y); c.closePath(); fill(k) }
  }
  function torch(x, y, s, t, on = 1) { at(x, y, s, () => { path(() => { c.moveTo(-5, 0); c.lineTo(5, 0); c.lineTo(9, -74); c.lineTo(-9, -74); c.closePath() }); fill('ink'); line('inc', 2); band.zig(-9, -70, 18, 10, 'inc', 2, 9); c.beginPath(); c.ellipse(0, -76, 14, 5, 0, 0, TAU); fill('ink') }); if (on) flame(x, y - 76 * s, s * .62 * on, t); else at(x, y, s, () => { path(() => { c.moveTo(0, -82); c.bezierCurveTo(12, -100, -12, -114, 2 + sin(t) * 6, -136) }); line('w2', 3) }) }

  // ── 建築 ──
  function wall(x, y, w, h, o = {}) { // 石牆與雉堞
    const k = o.k || 'ink', ln = o.line || 'inc', bh = o.bh || 34; c.fillStyle = P[k]; c.fillRect(x, y - h, w, h); const cw = o.cw || 38; if (o.top !== 0) for (let i = 0; i * cw * 1.6 < w - cw * .5; i++) { path(() => { const a = x + i * cw * 1.6; c.moveTo(a, y - h + 1); c.lineTo(a, y - h - cw * .8); c.lineTo(a + cw * .5, y - h - cw * 1.12); c.lineTo(a + cw, y - h - cw * .8); c.lineTo(a + cw, y - h + 1) }); fill(k) }
    c.save(); c.beginPath(); c.rect(x, y - h, w, h); c.clip(); c.beginPath(); for (let r = 0, yy = y - h + bh; yy < y; r++, yy += bh) { c.moveTo(x, yy); c.lineTo(x + w, yy); for (let xx = x + (r % 2 ? bh : bh * 2); xx < x + w; xx += bh * 2) { c.moveTo(xx, yy); c.lineTo(xx, yy + bh) } } line(ln, o.lw || 1.6); c.restore();
    if (o.band) { c.fillStyle = P[ln]; c.fillRect(x, y - h + 6, w, 30); band.meander(x, y - h + 10, w, 22, k, 3.4) }
  }
  function tower(x, y, w, h, o = {}) { const k = o.k || 'ink', ln = o.line || 'inc'; path(() => { c.moveTo(x - w / 2 - 10, y); c.lineTo(x - w / 2, y - h); c.lineTo(x + w / 2, y - h); c.lineTo(x + w / 2 + 10, y); c.closePath() }); fill(k); line(ln, 2.4); wall(x - w / 2, y, w, h, { ...o, top: 0 }); wall(x - w / 2 - 10, y - h + 14, w + 20, 46, { k, line: ln, cw: w / 5.4, bh: 60 }); band.saw(x - w / 2 - 4, y - h - 20, w + 8, 22, ln, 16); path(() => { c.moveTo(x - 11, y - h * .62); c.lineTo(x - 11, y - h * .76); c.arc(x, y - h * .76, 11, Math.PI, 0); c.lineTo(x + 11, y - h * .62) }); fill(ln) }
  function gate(x, y, s, o = {}) { // 城門：open 0–1
    const op = o.open || 0; at(x, y, s, () => {
      c.fillStyle = P.ink; c.fillRect(-190, -470, 380, 470); c.fillStyle = P.inc; c.fillRect(-150, -380, 300, 380); c.fillStyle = P.bg; c.fillRect(-148, -378, 296, 378); if (o.inside) { c.save(); c.beginPath(); c.rect(-148, -378, 296, 378); c.clip(); o.inside(); c.restore() }
      for (const q of [-1, 1]) { const w = 148 * (1 - op * .86); c.save(); c.scale(q, 1); const x0 = 148 - w; const dx = 148 - w; path(() => { c.moveTo(148, -378); c.lineTo(dx, -378 + op * 26); c.lineTo(dx, -op * 0); c.lineTo(148, 0) }); fill('w2'); line('ink', 5); for (let r = 0; r < 5; r++) for (let i = 0; i < 3; i++) { disc(dx + w * (.2 + i * .3), -336 + r * 74, 8 * (1 - op * .5)); fill('ink'); disc(dx + w * (.2 + i * .3), -336 + r * 74, 3.4); fill('white') } c.fillStyle = P.red; c.fillRect(dx, -300, w, 13); c.fillRect(dx, -152, w, 13); if (!op) { disc(18, -190, 15); line('ink', 5) } c.restore() }
      if (!op) seg('ink', 4, 0, -378, 0, 0); c.fillStyle = P.inc; c.fillRect(-182, -458, 364, 62); band.meander(-178, -448, 356, 42, 'ink', 6);
      path(() => { c.moveTo(-204, -470); c.lineTo(0, -566); c.lineTo(204, -470) }); fill('ink'); line('inc', 3); for (const q of [-1, 1]) at(0, -482, 1, () => { path(() => { c.moveTo(8, 0); c.lineTo(8, -50); c.quadraticCurveTo(22, -62, 34, -48); c.quadraticCurveTo(56, -50, 84, -26); c.lineTo(112, -10); c.lineTo(92, 0); c.lineTo(78, -10); c.lineTo(40, -14); c.lineTo(30, 0) }); fill('white') }, q < 0);
    });
  }
  function column(x, y, h, w, o = {}) { path(() => { c.moveTo(x - w * .36, y); c.lineTo(x - w * .46, y - h + w * .6); c.lineTo(x + w * .46, y - h + w * .6); c.lineTo(x + w * .36, y); c.closePath() }); fill(o.k || 'ink'); line('inc', 2); for (let i = -1; i <= 1; i++) seg('inc', 1.6, x + i * w * .16, y - 6, x + i * w * .2, y - h + w * .66); path(() => { c.moveTo(x - w * .5, y - h + w * .62); c.bezierCurveTo(x - w * .9, y - h + w * .5, x - w * .9, y - h + w * .3, x - w * .7, y - h + w * .24); c.lineTo(x + w * .7, y - h + w * .24); c.bezierCurveTo(x + w * .9, y - h + w * .3, x + w * .9, y - h + w * .5, x + w * .5, y - h + w * .62); c.closePath() }); fill('red'); line('inc', 2); c.fillStyle = P.ink; c.fillRect(x - w * .8, y - h, w * 1.6, w * .26); c.fillRect(x - w * .6, y - 8, w * 1.2, 8) }
  function hall(x, y, w, h, n, o = {}) { // 柱廊
    c.fillStyle = P.ink; c.fillRect(x - w / 2 - 20, y - h - 96, w + 40, 96); c.fillStyle = P.inc; c.fillRect(x - w / 2 - 20, y - h - 78, w + 40, 40); band[o.frieze || 'circles'](x - w / 2 - 20, y - h - 73, w + 40, 30, 'ink'); band.saw(x - w / 2 - 20, y - h - 22, w + 40, 16, 'inc', 15);
    if (o.roof !== 0) { path(() => { c.moveTo(x - w / 2 - 44, y - h - 96); c.lineTo(x, y - h - 190); c.lineTo(x + w / 2 + 44, y - h - 96); c.closePath() }); fill('ink'); line('inc', 3); rosette(x, y - h - 128, 24, 'white', 'red') } for (let i = 0; i < n; i++) column(x - w / 2 + i * w / (n - 1), y, h, o.cw || 34);
  }
  function altar(x, y, s, t, fire = 1) { at(x, y, s, () => { c.fillStyle = P.ink; c.fillRect(-60, -110, 120, 110); c.fillRect(-72, -124, 144, 18); c.fillRect(-76, -14, 152, 14); c.fillStyle = P.inc; c.fillRect(-52, -92, 104, 64); band.lozenge(-50, -86, 100, 52, 'ink'); for (const q of [-1, 1]) { path(() => { c.moveTo(q * 72, -124); c.quadraticCurveTo(q * 78, -146, q * 56, -146); c.quadraticCurveTo(q * 66, -134, q * 52, -124) }); fill('ink') } }); if (fire) flame(x, y - 122 * s, s * fire * .9, t) }
  function jar(x, y, s, o = {}) { at(x, y, s, () => { path(() => { c.moveTo(-16, 0); c.quadraticCurveTo(-20, -8, -14, -12); c.bezierCurveTo(-46, -40, -46, -86, -18, -104); c.lineTo(-14, -124); c.lineTo(-22, -130); c.lineTo(22, -130); c.lineTo(14, -124); c.lineTo(18, -104); c.bezierCurveTo(46, -86, 46, -40, 14, -12); c.quadraticCurveTo(20, -8, 16, 0); c.closePath() }); fill(o.k || 'ink'); line('inc', 2); for (const q of [-1, 1]) { path(() => { c.moveTo(q * 15, -122); c.bezierCurveTo(q * 48, -120, q * 44, -96, q * 30, -88) }); line(o.k || 'ink', 6) } c.save(); path(() => { c.moveTo(-14, -12); c.bezierCurveTo(-46, -40, -46, -86, -18, -104); c.lineTo(18, -104); c.bezierCurveTo(46, -86, 46, -40, 14, -12) }); c.clip(); c.fillStyle = P.inc; c.fillRect(-50, -82, 100, 26); band.waves(-52, -78, 104, 17, 'ink', 3); c.fillStyle = P.red; c.fillRect(-50, -46, 100, 6); band.rays(-40, -34, 80, 26, 'inc'); c.restore(); if (o.water) { c.beginPath(); c.ellipse(0, -129, 19, 5, 0, 0, TAU); fill('white') } }, 0) }
  function tent(x, y, s, o = {}) { at(x, y, s, () => { path(() => { c.moveTo(-130, 0); c.lineTo(-104, -96); c.quadraticCurveTo(0, -196, 104, -96); c.lineTo(130, 0); c.closePath() }); fill('ink'); line('inc', 3); c.save(); c.clip(); for (let i = -4; i <= 4; i++) { path(() => { c.moveTo(i * 8, -170); c.quadraticCurveTo(i * 26, -90, i * 34, 0) }); line('inc', 2) } c.fillStyle = P.red; c.fillRect(-140, -84, 280, 12); band.zig(-140, -66, 280, 16, 'white', 4, 18); c.restore(); path(() => { c.moveTo(-26, 0); c.lineTo(-14, -78); c.quadraticCurveTo(0, -92, 14, -78); c.lineTo(34, 0) }); fill('bg'); line('inc', 2) }, o.flip) }
  function tree(x, y, s, t, o = {}) { at(x, y, s, () => { path(() => { c.moveTo(-10, 0); c.bezierCurveTo(-4, -70, -18, -120, -2, -190); c.lineTo(8, -188); c.bezierCurveTo(0, -120, 14, -70, 12, 0) }); fill('ink'); const r = rng(o.seed || 5); for (let i = 0; i < 30; i++) { const a = -2.7 + r() * 2.3, q = 40 + r() * 105, lx = cos(a) * q + sin(t + i) * 2, ly = -170 + sin(a) * q; c.save(); c.translate(lx, ly); c.rotate(a + 1.57 + sin(t * 1.4 + i) * .1); path(() => { c.moveTo(0, 10); c.quadraticCurveTo(-9, -4, 0, -24); c.quadraticCurveTo(9, -4, 0, 10) }); fill(i % 5 ? 'ink' : 'red'); c.restore(); if (i % 2) seg('ink', 2, 2, -168, lx, ly) } }) }
  const grass = (x0, x1, y, t, seed = 3) => { const r = rng(seed); for (let x = x0; x < x1; x += 46 + r() * 70) { const h = 16 + r() * 22; for (let i = -1; i <= 1; i++) { path(() => { c.moveTo(x + i * 3, y); c.quadraticCurveTo(x + i * 6, y - h * .6, x + i * 11 + sin(t * 1.3 + x) * 3, y - h) }); line('ink', 2.6) } } };
  function serpent(pts, w, t, o = {}) { // 沿著一串點畫蛇身：鱗片、紅腹、張口的頭
    const n = pts.length; for (const [k, q] of [['inc', 1.22], ['ink', 1]]) { c.beginPath(); for (let i = 0; i < n; i++) { const [a, b] = pts[i]; i ? c.lineTo(a, b) : c.moveTo(a, b) } line(k, w * q) }
    for (let i = 2; i < n - 1; i += 2) { const [a, b] = pts[i], [d, e] = pts[i + 1], ang = Math.atan2(e - b, d - a); c.save(); c.translate(a, b); c.rotate(ang); path(() => { c.moveTo(-w * .26, 0); c.lineTo(0, -w * .32); c.lineTo(w * .26, 0); c.lineTo(0, w * .32); c.closePath() }); fill(i % 4 ? 'white' : 'red'); c.restore() }
    const [hx, hy] = pts[n - 1], [px, py] = pts[n - 3], ha = Math.atan2(hy - py, hx - px); c.save(); c.translate(hx, hy); c.rotate(ha); c.scale(w / 30, w / 30); const m = .22 + .12 * sin(t * 5); if (cos(ha) < 0) c.scale(1, -1);
    path(() => { c.moveTo(-14, -15); c.quadraticCurveTo(20, -34, 62, -14 - m * 40); c.lineTo(22, -2); c.lineTo(56, 10 + m * 30); c.quadraticCurveTo(14, 26, -14, 15) }); fill('ink'); line('inc', 2.4); path(() => { c.moveTo(22, -2); c.lineTo(66, 0); c.lineTo(80, -8); c.moveTo(66, 0); c.lineTo(80, 8) }); line('red', 3.4); disc(16, -14, 6); fill('white'); disc(17, -14, 2.6); fill('ink'); path(() => { c.moveTo(-6, 14); c.lineTo(8, 40); c.lineTo(16, 18) }); fill('red'); path(() => { c.moveTo(-8, -14); c.lineTo(-22, -36); c.lineTo(6, -22) }); fill('red'); c.restore();
  }
  // 天平：tilt 為弧度，正值代表右邊重
  function scale(x, y, s, tilt, L, Rr, t) {
    at(x, y, s, () => {
      path(() => { c.moveTo(-70, 0); c.lineTo(-52, -20); c.lineTo(52, -20); c.lineTo(70, 0) }); fill('ink'); line('inc', 2); column(0, -18, 330, 30); disc(0, -356, 17); fill('red'); line('inc', 3); palmette(0, -368, 40);
      c.save(); c.translate(0, -348); c.rotate(tilt); path(() => { c.moveTo(-214, -6); c.quadraticCurveTo(-100, -22, 0, -14); c.quadraticCurveTo(100, -22, 214, -6); c.lineTo(214, 5); c.quadraticCurveTo(100, 2, 0, 12); c.quadraticCurveTo(-100, 2, -214, 5); c.closePath() }); fill('ink'); line('inc', 2); band.zig(-190, -9, 380, 9, 'inc', 2, 12); c.restore(); disc(0, -348, 9); fill('white');
      for (const [q, arr, k] of [[-1, L, 'red'], [1, Rr, 'white']]) { const ex = cos(tilt) * 214 * q, ey = -348 + sin(tilt) * 214 * q, sw = sin(t * 1.4 + q) * .02; c.save(); c.translate(ex, ey); c.rotate(sw); path(() => { c.moveTo(0, 0); c.lineTo(-74, 152); c.moveTo(0, 0); c.lineTo(74, 152); c.moveTo(0, 0); c.lineTo(0, 152) }); line('ink', 2.6); // 秤盤上的石頭
        let sx = -46, row = 0, top = 150; for (const w of arr) { const r = 13 + w.size * 7.4; if (sx + r * 2 > 66) { sx = -40 + row * 8; row++; top -= 26 } const dr = w.drop || 0; c.save(); c.translate(sx + r, top - r * .8 - dr); c.rotate(w.rot || 0); path(() => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = r * (.86 + ((i * 37 + (w.seed || 1) * 13) % 10) / 34); c[i ? 'lineTo' : 'moveTo'](cos(a) * rr, sin(a) * rr * .86) } c.closePath() }); fill(w.k || k); line('ink', 2.4); if (w.crack) { path(() => { c.moveTo(-r * .7, -r * .5); c.lineTo(-r * .1, 0); c.lineTo(-r * .3, r * .3); c.lineTo(r * .4, r * .6) }); line('ink', 2.6) } c.restore(); sx += r * 1.75 }
        path(() => { c.moveTo(-88, 150); c.quadraticCurveTo(0, 206, 88, 150); c.closePath() }); fill('ink'); line('inc', 2.4); band.saw(-70, 154, 140, 13, 'inc', 12); c.restore() }
    });
  }
  const throne = (x, y, s, flip) => at(x, y, s, () => { c.fillStyle = P.ink; path(() => { c.moveTo(-15, -38); c.lineTo(-22, -96); c.quadraticCurveTo(-23, -101, -27, -100); c.lineTo(-20, -36); c.closePath() }); fill('ink'); c.fillRect(-21, -38, 42, 6); for (const a of [-18, 14]) { path(() => { c.moveTo(a - 2, -33); c.lineTo(a + 5, -33); c.lineTo(a + 3, -16); c.lineTo(a + 6, 0); c.lineTo(a - 3, 0); c.lineTo(a, -16); c.closePath() }); fill('ink'); line('inc', .6) } c.fillStyle = P.red; c.fillRect(-20, -41, 40, 4); band.zig(-20, -37.4, 40, 4, 'inc', .8, 4); c.fillStyle = P.ink; c.fillRect(20, -8, 18, 3); c.fillRect(22, -6, 3, 6); c.fillRect(33, -6, 3, 6) }, flip);

  return { PAL, mix, use, at, band, bands, rosette, palmette, fig, swing, shield, dipylon, spear, who: WHO, crowd, horse, sea, ship, island, sunDisc, moon, bird, birds, dolphin, flame, torch, wall, tower, gate, column, hall, altar, jar, tent, tree, grass, serpent, scale, throne, head, seg, poly, disc, fill, line, path, limb, rng, get c() { return c }, get P() { return P } };
})();
