// 會動的東西：拋投器、箱子、閃頻殘影、兩個影子、旗子、村民、粒子。
window.Actors = (() => {
  const { sin, cos, max, min, abs, PI, exp, hypot, random } = Math, TAU = PI * 2, S_ = Scene, { sx, sy, lerp, clamp, ss } = S_;
  const PAPER = '#eef3f0', INK = '#0d2431', AQUA = '#86e6da', PALE = '#f7f3e4', WARM = '#ffc766';
  let X; const init = x => X = x;
  const U = () => S_.S * S_.V.E, font = (n, f = 'Gauge') => `${Math.round(n * S_.V.f * (S_.S < 14 ? .92 : 1))}px ${f}, Label, "Microsoft JhengHei", sans-serif`;
  const floorY = x => x < S_.site.gx ? -.45 : S_.site.h - .45;

  function tag(x, y, text, o = {}) { // 像貼在圖上的量測紙籤
    X.save(); X.font = font(o.size || 17); X.textAlign = 'center'; X.textBaseline = 'middle'; const w = X.measureText(text).width + 14, h = (o.size || 17) * S_.V.f * 1.5, W = S_.size.W; x = clamp(x, w / 2 + 6, W - w / 2 - 6);
    X.globalAlpha = o.alpha ?? 1; X.fillStyle = o.bg || PAPER; X.fillRect(x - w / 2, y - h / 2, w, h); X.strokeStyle = INK; X.lineWidth = 1.5; X.strokeRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 4); X.fillStyle = o.fg || INK; X.fillText(text, x, y + 1); X.restore();
  }

  // ---- 箱子 ----
  const crateSize = () => max(10, .9 * U() * 1.12);
  function crate(x, y, a, o = {}) {
    const s = crateSize() * (o.k || 1), h = s / 2; X.save(); X.translate(x, y); X.rotate(a); X.globalAlpha = o.alpha ?? 1;
    if (o.ghost) { X.fillStyle = o.fill || '#ffffff'; X.fillRect(-h, -h, s, s); X.globalAlpha *= .9; X.strokeStyle = INK; X.lineWidth = max(1.1, s * .06); X.strokeRect(-h, -h, s, s); X.lineWidth = max(.8, s * .035); X.beginPath(); X.moveTo(-h, -h); X.lineTo(h, h); X.stroke(); X.restore(); return }
    X.fillStyle = o.med ? '#f3f7f5' : '#cfdcd9'; X.fillRect(-h, -h, s, s); X.fillStyle = 'rgba(13,36,49,.2)'; X.fillRect(-h, h * .1, s, h * .9); X.strokeStyle = INK; X.lineWidth = max(1.2, s * .07); X.strokeRect(-h, -h, s, s);
    X.lineWidth = max(.8, s * .04); X.beginPath(); for (let i = 1; i < 4; i++) { X.moveTo(-h, -h + s * i / 4); X.lineTo(h, -h + s * i / 4) } X.stroke();
    X.lineWidth = max(1.4, s * .1); X.beginPath(); X.moveTo(-h * .62, -h); X.lineTo(-h * .62, h); X.moveTo(h * .62, -h); X.lineTo(h * .62, h); X.stroke();
    if (o.cracked) { X.fillStyle = INK; X.beginPath(); X.moveTo(h, -h); X.lineTo(h * .1, -h * .2); X.lineTo(h * .5, 0); X.lineTo(0, h * .6); X.lineTo(h, h * .3); X.fill() } X.restore();
  }

  // ---- 量測鋼索：拉過溪谷，和拋投器出口一樣高 ----
  function cable() {
    const V = S_.V, S = S_.S, site = S_.site, y = V.oy + .45 * S_.S, far = (S_.size.W - V.ox) / S, step = S > 11 ? 1 : S > 5 ? 5 : 10, lab = S > 18 ? 5 : S > 7 ? 10 : S > 3 ? 20 : 50; X.lineCap = 'butt';
    const Xx = x => V.ox + x * S, line = (a, b, yy) => { X.strokeStyle = INK; X.lineWidth = 4; X.globalAlpha = .75; X.beginPath(); X.moveTo(Xx(a), yy); X.lineTo(Xx(b), yy); X.stroke(); X.globalAlpha = 1; X.strokeStyle = PAPER; X.lineWidth = 1.6; X.beginPath(); X.moveTo(Xx(a), yy); X.lineTo(Xx(b), yy); X.stroke() };
    const end = site.h ? site.gx : far; line(0, end, y); const yh = V.oy - (site.h - .45) * S; if (site.h) line(site.gx, far, yh);
    X.font = font(S > 14 ? 17 : 14); X.textAlign = 'center'; X.textBaseline = 'top';
    for (let x = 0; x <= far; x += step) { const yy = site.h && x >= site.gx ? yh : y, big = x % lab === 0; X.strokeStyle = PAPER; X.globalAlpha = big ? 1 : .6; X.lineWidth = big ? 2 : 1; X.beginPath(); X.moveTo(Xx(x), yy); X.lineTo(Xx(x), yy + (big ? 8 : 4)); X.stroke(); if (big && x) { X.globalAlpha = 1; X.lineWidth = 3.5; X.strokeStyle = INK; X.strokeText(x, Xx(x), yy + 10); X.fillStyle = PAPER; X.fillText(x, Xx(x), yy + 10) } } X.globalAlpha = 1;
  }
  function goal(g, t) { // 要送到的範圍
    const y = sy(S_.site.h - .45), a = sx(g.x - g.half), b = sx(g.x + g.half), p = .5 + .5 * sin(t * 3); X.save(); X.fillStyle = PAPER; X.globalAlpha = .2 + p * .16; X.fillRect(a, y - S_.S * .22, b - a, S_.S * .22); X.globalAlpha = 1; X.strokeStyle = PAPER; X.lineWidth = 2.5; X.beginPath(); for (const [q, d] of [[a, 1], [b, -1]]) { X.moveTo(q + 9 * d, y - 13 * S_.V.f); X.lineTo(q, y - 13 * S_.V.f); X.lineTo(q, y) } X.stroke();
    const cx = (a + b) / 2, ay = y - (24 + p * 7) * S_.V.f; X.fillStyle = PAPER; X.strokeStyle = INK; X.lineWidth = 1.5; X.beginPath(); X.moveTo(cx - 9, ay - 10); X.lineTo(cx + 9, ay - 10); X.lineTo(cx, ay + 2); X.closePath(); X.stroke(); X.fill(); X.restore();
  }

  // ---- 拋投器 ----
  function launcher(o) { // o: deg, speed, wind 0~1, recoil, load(有沒有箱子), spin
    const u = U(), V = S_.V, px = V.ox, py = V.oy, gy = V.oy - S_.nearTop() * S_.S, th = o.deg * PI / 180, P = S_.P, lw = k => max(1.2, k * u);
    X.save(); X.lineJoin = 'round'; X.lineCap = 'round';
    // 木架
    const leg = (x0, x1) => { X.beginPath(); X.moveTo(px + x0 * u, py + .1 * u); X.lineTo(px + x1 * u, gy + 2); X.stroke() }, brace = (a, b, c, d) => { X.beginPath(); X.moveTo(px + a * u, py + b * u); X.lineTo(px + c * u, py + d * u); X.stroke() };
    for (const [w, c] of [[.34, INK], [.2, '#7f99a2']]) { X.strokeStyle = c; X.lineWidth = lw(w); leg(-.15, -1.55); leg(.15, 1.55); X.lineWidth = lw(w * .62); brace(-.72, 1.75, .72, 1.75); brace(-1.18, 3.05, 1.18, 3.05); brace(-.72, 1.75, 1.18, 3.05); brace(.72, 1.75, -1.18, 3.05) }
    X.fillStyle = '#5f7a85'; X.strokeStyle = INK; X.lineWidth = lw(.06); for (const [x, y] of [[-2.05, 0], [-1.3, 0], [-1.7, -.42], [1.2, 0], [1.95, 0]]) { X.beginPath(); X.ellipse(px + x * u, gy + (y - .2) * u, .44 * u, .24 * u, 0, 0, TAU); X.fill(); X.stroke() }
    // 量角盤
    const R = 1.75 * u; X.fillStyle = PAPER; X.globalAlpha = .94; X.beginPath(); X.moveTo(px, py); X.arc(px, py, R, PI / 2, PI); X.closePath(); X.fill(); X.globalAlpha = 1; X.strokeStyle = INK; X.lineWidth = lw(.06); X.stroke();
    X.beginPath(); for (let a = 0; a <= 90; a += 5) { const q = PI - a * PI / 180, r = a % 15 ? .9 : .78; X.moveTo(px + cos(q) * R * r, py + sin(q) * R * r); X.lineTo(px + cos(q) * R * .98, py + sin(q) * R * .98) } X.lineWidth = lw(.035); X.stroke();
    // 前方的瞄準桿和角度
    const L = 4.6 * u, ex = px + cos(th) * L, ey = py - sin(th) * L; if (o.aim) { X.globalAlpha = o.aim; X.strokeStyle = INK; X.lineWidth = 5; X.setLineDash([]); X.beginPath(); X.moveTo(px + cos(th) * .8 * u, py - sin(th) * .8 * u); X.lineTo(ex, ey); X.stroke(); X.strokeStyle = PAPER; X.lineWidth = 2.4; X.setLineDash([7, 6]); X.stroke(); X.setLineDash([]); X.fillStyle = PAPER; X.strokeStyle = INK; X.lineWidth = 1.4; X.save(); X.translate(ex, ey); X.rotate(-th); X.beginPath(); X.moveTo(9, 0); X.lineTo(-6, -6); X.lineTo(-6, 6); X.closePath(); X.stroke(); X.fill(); X.restore();
      X.strokeStyle = PAPER; X.lineWidth = 2; X.beginPath(); X.arc(px, py, 2.5 * u, -th, 0); X.stroke(); X.beginPath(); X.setLineDash([3, 4]); X.moveTo(px + .8 * u, py); X.lineTo(px + 4 * u, py); X.stroke(); X.setLineDash([]); X.globalAlpha = 1; if (o.label) tag(px + cos(th / 2) * 3.55 * u + 8, py - sin(th / 2) * 3.55 * u - 4, Math.round(o.deg) + '°', { size: 22, alpha: o.aim }) }
    // 滑軌
    X.translate(px, py); X.rotate(-th); const c = lerp(.24, .34 + .66 * o.speed / 25, o.wind) * (o.recoil != null ? 0 : 1) + (o.recoil != null ? abs(sin(o.recoil * 34)) * exp(-o.recoil * 9) * .16 : 0), cx = -c * 3.25 * u, tail = -4 * u;
    for (const s of [-1, 1]) { X.strokeStyle = INK; X.lineWidth = lw(.3); X.beginPath(); X.moveTo(tail, s * .58 * u); X.lineTo(.35 * u, s * .58 * u); X.stroke(); X.strokeStyle = '#a9bec4'; X.lineWidth = lw(.17); X.stroke() }
    X.strokeStyle = INK; X.lineWidth = lw(.1); for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(tail + i * .78 * u, -.55 * u); X.lineTo(tail + i * .78 * u, .55 * u); X.stroke() }
    const bk = cx - .62 * u; for (const s of [-1, 1]) { X.beginPath(); const n = 11, x0 = .25 * u, w = .17 * u; X.moveTo(x0, s * .84 * u); for (let i = 1; i < n * 2; i++) X.lineTo(lerp(x0, bk, i / (n * 2)), s * .84 * u + (i % 2 ? w : -w)); X.lineTo(bk, s * .84 * u); X.strokeStyle = INK; X.lineWidth = lw(.15); X.stroke(); X.strokeStyle = '#e4ecea'; X.lineWidth = lw(.075); X.stroke() } // 彈簧
    if (o.load) crate2(cx, 0, 0, o);
    X.fillStyle = '#d5e0de'; X.strokeStyle = INK; X.lineWidth = lw(.07); X.beginPath(); X.rect(bk - .16 * u, -1.05 * u, .28 * u, 2.1 * u); X.fill(); X.stroke(); // 滑車
    X.beginPath(); X.moveTo(bk, 0); X.lineTo(tail, 0); X.lineWidth = lw(.09); X.stroke(); X.save(); X.translate(tail, 0); X.rotate((o.wind || 0) * -9); X.fillStyle = '#8aa3ab'; X.beginPath(); X.arc(0, 0, .55 * u, 0, TAU); X.fill(); X.stroke(); X.beginPath(); for (let i = 0; i < 4; i++) { const a = i * PI / 2; X.moveTo(0, 0); X.lineTo(cos(a) * .82 * u, sin(a) * .82 * u) } X.lineWidth = lw(.11); X.stroke(); X.restore(); // 絞盤
    if (o.grab) { X.globalAlpha = o.grab; X.strokeStyle = PAPER; X.lineWidth = 2; X.beginPath(); X.arc(tail, 0, (1.05 + .12 * sin(S_.time * 5)) * u, 0, TAU); X.stroke(); X.globalAlpha = 1 }
    X.fillStyle = '#e4ecea'; X.beginPath(); X.arc(0, 0, .3 * u, 0, TAU); X.fill(); X.lineWidth = lw(.07); X.strokeStyle = INK; X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(0, 0, .09 * u, 0, TAU); X.fill(); X.restore();
  }
  const crate2 = (x, y, a, o) => crate(x, y, a, { med: o.med });

  // ---- 閃頻殘影 ----
  function trail(t, o = {}) {
    if (!t) return; const z = S_.cam.zoom, V = S_.V, S = S_.S, px = x => V.ox + x * S, py = y => V.oy - y * S, pts = t.strobes;
    if (o.old) { X.strokeStyle = PAPER; X.globalAlpha = .55 * (o.alpha ?? 1); X.lineWidth = 1.6; X.setLineDash([2, 6]); X.beginPath(); t.path.forEach((p, i) => i % 3 && i < t.path.length - 1 ? 0 : i ? X.lineTo(px(p.x), py(p.y)) : X.moveTo(px(p.x), py(p.y))); X.stroke(); X.setLineDash([]); X.fillStyle = PAPER; const s = max(3.5, .28 * U()); for (const p of pts) X.fillRect(px(p.x) - s / 2, py(p.y) - s / 2, s, s); X.globalAlpha = 1; return }
    X.strokeStyle = PAPER; X.globalAlpha = .32 * (o.alpha ?? 1); X.lineWidth = 1.3; X.beginPath(); t.path.forEach((p, i) => i ? X.lineTo(px(p.x), py(p.y)) : X.moveTo(px(p.x), py(p.y))); X.stroke();
    for (const p of pts) { const age = o.now != null ? o.now - p.t : 9, f = clamp(1 - age * 4), k = lerp(o.k || 1, 1.35, f * .6); if (f > 0) { X.globalAlpha = f * .9; const R = crateSize() * 2.6; X.globalCompositeOperation = 'lighter'; X.drawImage(S_.L.cool, px(p.x) - R, py(p.y) - R, 2 * R, 2 * R); X.globalCompositeOperation = 'source-over' } crate(px(p.x), py(p.y), p.a, { ghost: 1, alpha: (o.alpha ?? 1) * lerp(.86, 1, f), k }) }
    X.globalAlpha = 1;
  }

  // ---- 兩個影子：h、v 是已經投下幾個（可以是小數），demo 是示範走到第幾秒 ----
  function shadows(t, p) {
    const V = S_.V, S = S_.S, px = x => V.ox + x * S, py = y => V.oy - y * S, pts = t.strobes, cs = max(9, .9 * S), wx = sx(S_.wallX()) + 3, th = max(5, .2 * S), col = max(9, .55 * S); X.save(); X.lineCap = 'butt';
    const apex = t.apex.t; let lastD = null, lastU = null;
    pts.forEach((q, i) => {
      const a = clamp(p.h - i), b = clamp(p.v - i), X0 = px(q.x), Y0 = py(q.y), fy = py(floorY(q.x)), dn = q.t > apex + .01, wx1 = wx + (dn ? col + 3 : 0);
      if (a) { const y1 = lerp(Y0, fy, ss(a)); X.strokeStyle = AQUA; X.globalAlpha = .5; X.lineWidth = 1.4; X.setLineDash([3, 4]); X.beginPath(); X.moveTo(X0, Y0); X.lineTo(X0, y1); X.stroke(); X.setLineDash([]); X.globalAlpha = 1; if (a === 1 || a > .9) { X.fillStyle = INK; X.fillRect(X0 - cs / 2 - 1.5, fy - th / 2 - 1.5, cs + 3, th + 3); X.fillStyle = AQUA; X.fillRect(X0 - cs / 2, fy - th / 2, cs, th) } }
      if (b) { const x1 = lerp(X0, wx1, ss(b)); X.strokeStyle = PALE; X.globalAlpha = .42; X.lineWidth = 1.4; X.setLineDash([3, 4]); X.beginPath(); X.moveTo(X0, Y0); X.lineTo(x1, Y0); X.stroke(); X.setLineDash([]); X.globalAlpha = 1; if (b > .9) { const h = min(cs, .8 * S); X.fillStyle = INK; X.fillRect(wx1 - 1.5, Y0 - h / 2 - 1.5, col - 2 + 3, h + 3); X.fillStyle = PALE; X.globalAlpha = dn ? .8 : 1; X.fillRect(wx1, Y0 - h / 2, col - 2, h); X.globalAlpha = 1 } }
    });
    if (p.num) { // 把每一格的寬度標出來
      X.font = font(14); X.textAlign = 'center'; X.textBaseline = 'bottom'; X.lineWidth = 3.5; X.strokeStyle = INK;
      const say = (s, x, y, c) => { X.strokeText(s, x, y); X.fillStyle = c; X.fillText(s, x, y) };
      if (p.h >= pts.length) for (let i = 1; i < pts.length; i++) { const d = pts[i].x - pts[i - 1].x, m = (pts[i].x + pts[i - 1].x) / 2; if (d * S > 27) say(d.toFixed(1), px(m), py(floorY(m)) - 5, AQUA) }
      if (p.v >= pts.length) { X.textAlign = 'left'; X.textBaseline = 'middle'; for (let i = 1; i < pts.length; i++) { const d = abs(pts[i].y - pts[i - 1].y), m = (pts[i].y + pts[i - 1].y) / 2; if (d * S > 15 && pts[i].t > apex) say(d.toFixed(1), wx + col * 2 + 9, py(m), PALE) } }
    }
    if (p.demo != null) { const q = posAt(t, p.demo), X0 = px(q.x), Y0 = py(q.y), fy = py(floorY(q.x)), dn = p.demo > apex, wx1 = wx + (dn ? col + 3 : 0); X.strokeStyle = AQUA; X.lineWidth = 2.5; X.beginPath(); X.moveTo(X0, Y0); X.lineTo(X0, fy); X.stroke(); X.strokeStyle = PALE; X.beginPath(); X.moveTo(X0, Y0); X.lineTo(wx1 + col, Y0); X.stroke(); X.fillStyle = INK; X.fillRect(X0 - cs * .6 - 2, fy - th - 2, cs * 1.2 + 4, th * 2 + 4); X.fillStyle = AQUA; X.fillRect(X0 - cs * .6, fy - th, cs * 1.2, th * 2); X.fillStyle = INK; X.fillRect(wx1 - 2, Y0 - cs * .6 - 2, col + 4, cs * 1.2 + 4); X.fillStyle = PALE; X.fillRect(wx1, Y0 - cs * .6, col, cs * 1.2); crate(X0, Y0, q.a, { k: 1.15 }) }
    X.restore();
  }
  function posAt(t, tm) { const a = t.path, i = clamp(tm / t.T * (a.length - 1), 0, a.length - 1), k = i | 0, n = min(a.length - 1, k + 1), f = i - k; return { x: lerp(a[k].x, a[n].x, f), y: lerp(a[k].y, a[n].y, f), a: tm * (t.spin || 2.2) } }

  // 參考軌跡：k 是畫到幾成
  function curve(pts, k, o = {}) { const V = S_.V, n = max(2, pts.length * clamp(k) | 0); X.save(); X.globalAlpha = o.alpha ?? 1; X.beginPath(); for (let i = 0; i < n; i++) X.lineTo(sx(pts[i].x), sy(pts[i].y)); X.strokeStyle = INK; X.lineWidth = (o.w || 2) + 3; X.stroke(); X.strokeStyle = o.col || PAPER; X.lineWidth = o.w || 2; if (o.dash) X.setLineDash(o.dash); X.stroke(); X.restore(); return pts[n - 1] }

  // ---- 旗子 ----
  function flag(x, y, o = {}) { // 公尺座標，y 是地面
    const V = S_.V, u = S_.S * lerp(1, V.E, .75), X0 = sx(x), d = o.drop || 0, Y0 = sy(y) - d * 60, h = 3.6 * u; X.save(); X.globalAlpha = o.alpha ?? 1; X.lineCap = 'round';
    if (o.ring) { X.strokeStyle = PAPER; X.lineWidth = 2.5; X.globalAlpha = .45 + .4 * sin(S_.time * 4); X.beginPath(); X.arc(X0 + .7 * u, Y0 - h * .72, (1.75 + .14 * sin(S_.time * 4)) * u, 0, TAU); X.stroke(); X.globalAlpha = o.alpha ?? 1 }
    X.strokeStyle = INK; X.lineWidth = max(4, .24 * u); X.beginPath(); X.moveTo(X0, Y0); X.lineTo(X0, Y0 - h); X.stroke(); const n = 6; for (let i = 0; i < n; i++) { X.strokeStyle = i % 2 ? PAPER : '#5f7d8a'; X.lineWidth = max(2, .13 * u); X.beginPath(); X.moveTo(X0, Y0 - h * i / n); X.lineTo(X0, Y0 - h * (i + 1) / n); X.stroke() }
    const w = 1.75 * u, fh = 1.15 * u, wv = t => sin(S_.time * 5 - t * 4.2) * .12 * u * t; X.beginPath(); X.moveTo(X0, Y0 - h); for (let t = 0; t <= 1; t += .125) X.lineTo(X0 + w * t, Y0 - h + fh * .16 * t + wv(t)); for (let t = 1; t >= 0; t -= .125) X.lineTo(X0 + w * t, Y0 - h + fh * (1 - .16 * t) + wv(t)); X.closePath(); X.fillStyle = '#fff'; X.fill(); X.strokeStyle = INK; X.lineWidth = max(1.6, .08 * u); X.stroke();
    X.beginPath(); X.moveTo(X0 + w * .34, Y0 - h + fh * .05 + wv(.34)); X.lineTo(X0 + w * .34, Y0 - h + fh * .95 + wv(.34)); X.lineTo(X0 + w * .62, Y0 - h + fh * .9 + wv(.62)); X.lineTo(X0 + w * .62, Y0 - h + fh * .1 + wv(.62)); X.fillStyle = '#3d6577'; X.fill(); X.restore(); if (o.text) tag(X0 + .5 * u, Y0 - h - 18 * V.f, o.text, { size: 18 });
  }

  // ---- 村民 ----
  const crew = Array.from({ length: 4 }, (_, i) => ({ x: 34 + i, v: 0, ph: i * 1.7, jump: 0 }));
  const net = { sag: 0, vs: 0, load: 0, up: 0 };
  function crewUpdate(dt, targets, cheer) {
    crew.forEach((c, i) => { const d = targets[i] - c.x, m = S_.V.E * 11 * dt; c.v = abs(d) < .05 ? 0 : Math.sign(d); c.x += clamp(d, -m, m); c.jump = cheer ? max(0, sin(S_.time * 9 + c.ph)) : 0 });
    if (!net.hold) { const a = -190 * (net.sag - net.load) - 8 * net.vs; net.vs += a * dt; net.sag += net.vs * dt }
  }
  const netH = () => 1.02 * lerp(1, S_.V.E, .85) * .98; // 網子離地的高度（公尺）
  const crewReady = t => crew.every((c, i) => abs(c.x - t[i]) < .4);
  function person(x, y, s, o) { // 穿雨衣的人
    const r = o.run ? sin(S_.time * 15 + o.ph) : 0, X0 = sx(x), Y0 = sy(y) - (o.jump || 0) * .5 * s - abs(r) * .06 * s, f = o.dir || 1; X.save(); X.translate(X0, Y0); X.lineCap = 'round'; X.lineJoin = 'round';
    X.strokeStyle = INK; X.lineWidth = max(1.8, .17 * s); X.beginPath(); X.moveTo(-.1 * s, -.7 * s); X.lineTo((-.14 + r * .3) * s, 0); X.moveTo(.1 * s, -.7 * s); X.lineTo((.14 - r * .3) * s, 0); X.stroke();
    X.fillStyle = o.col; X.strokeStyle = INK; X.lineWidth = max(1.2, .07 * s); X.beginPath(); X.moveTo(-.18 * s, -1.38 * s); X.quadraticCurveTo(-.3 * s, -.9 * s, -.4 * s, -.55 * s); X.lineTo(.4 * s, -.55 * s); X.quadraticCurveTo(.3 * s, -.9 * s, .18 * s, -1.38 * s); X.closePath(); X.fill(); X.stroke();
    const arm = (dx, dy) => { X.lineWidth = max(2.4, .2 * s); X.strokeStyle = INK; X.beginPath(); X.moveTo(0, -1.22 * s); X.lineTo(dx * s, dy * s); X.stroke(); X.lineWidth = max(1.2, .11 * s); X.strokeStyle = o.col; X.stroke() };
    if (o.arms === 'up') { arm(-.4, -1.85 - .1 * sin(S_.time * 11 + o.ph)); arm(.4, -1.85 + .1 * sin(S_.time * 11 + o.ph)) } else if (o.arms === 'wave') { arm(.42, -1.75 + .12 * sin(S_.time * 6 + o.ph)); arm(-.3, -.85) } else if (o.arms === 'net') { arm(.52 * f, -1.08) } else { arm(.28 * f, -.8) }
    X.fillStyle = o.col; X.strokeStyle = INK; X.lineWidth = max(1.2, .07 * s); X.beginPath(); X.arc(0, -1.55 * s, .23 * s, 0, TAU); X.fill(); X.stroke(); X.fillStyle = '#20404f'; X.beginPath(); X.arc(.05 * s * f, -1.53 * s, .12 * s, 0, TAU); X.fill();
    if (o.lamp) { const lx = -.42 * s * f, ly = -.62 * s; X.globalCompositeOperation = 'lighter'; X.globalAlpha = .75; const R = 1.5 * s; X.drawImage(S_.L.glow, lx - R, ly - R, 2 * R, 2 * R); X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1; X.fillStyle = WARM; X.fillRect(lx - .09 * s, ly - .12 * s, .18 * s, .24 * s) } X.restore();
  }
  function people(o) { // o: ready 張網、cheer、halfNet、cx
    const V = S_.V, s = S_.S * lerp(1, V.E, .85) * .98, gy = S_.site.h - .45, few = V.S < 13;
    if (o.net) { const l = sx(crew[0].x) + .45 * s, r = sx(crew[3].x) - .45 * s, y = sy(gy) - 1.02 * s, sag = net.sag * S_.S + .14 * s, mx = o.cx != null ? clamp(sx(o.cx), l + 6, r - 6) : (l + r) / 2; if (r - l > 8) { const top = () => { X.beginPath(); X.moveTo(l, y); X.quadraticCurveTo((l + mx) / 2, y + sag * 1.15, mx, y + sag); X.quadraticCurveTo((r + mx) / 2, y + sag * 1.15, r, y) }; X.strokeStyle = INK; X.lineWidth = max(4, .22 * s); top(); X.stroke(); X.strokeStyle = PAPER; X.lineWidth = max(2, .11 * s); X.stroke(); X.lineWidth = 1; X.globalAlpha = .7; X.beginPath(); for (let i = 1; i < 10; i++) { const t = i / 10, q = lerp(l, r, t), dy = sag * (1 - Math.pow(abs(q - mx) / max(mx - l, r - mx), 1.7)); X.moveTo(q, y + dy); X.lineTo(q + 3, y + dy + .28 * s) } X.stroke(); X.globalAlpha = 1 } }
    crew.forEach((c, i) => { if (few && (i === 1 || i === 2)) return; const run = c.v !== 0; person(c.x, gy, s, { ph: c.ph, run, dir: run ? c.v : i < 2 ? 1 : -1, jump: c.jump, col: ['#c9d8d8', '#8fb0ba', '#b4c8cb', '#a3bfc4'][i], lamp: i === 0 || (i === 3 && !few), arms: o.cheer ? 'up' : run ? '' : o.net ? 'net' : i === 1 || few ? 'wave' : '' }) });
  }

  // ---- 粒子 ----
  let ps = []; const add = p => { if (ps.length < 420) ps.push({ t: 0, ...p }) };
  const FX = {
    launch(deg) { const th = deg * PI / 180; for (let i = 0; i < 20; i++) { const a = th + PI + (random() - .5) * 1.7, v = 1.5 + random() * 6; add({ k: 'puff', x: cos(th) * -.5, y: sin(th) * -.5, vx: cos(a) * v, vy: sin(a) * v, L: .9 + random() * .9, s: .7 + random() * 1.2, dr: 2.2 }) } for (let i = 0; i < 12; i++) { const a = th + (random() - .5) * .9, v = 7 + random() * 9; add({ k: 'line', x: 0, y: 0, vx: cos(a) * v, vy: sin(a) * v, L: .22 + random() * .16, g: 0 }) } add({ k: 'ring', x: 0, y: 0, L: .4, s: 3.4 }) },
    dust(x, y, n = 14, v = 4) { for (let i = 0; i < n; i++) add({ k: 'puff', x: x + (random() - .5), y: y - .3, vx: (random() - .5) * v * 2, vy: random() * v * .55, L: .7 + random() * .8, s: .5 + random() * .9, dr: 2.6 }); for (let i = 0; i < n; i++) add({ k: 'chip', x, y: y - .2, vx: (random() - .5) * v * 2.4, vy: 1 + random() * v * 1.3, L: .9 + random() * .5, s: .05 + random() * .1, g: 9.8, a: random() * 6, c: '#c9d8d8' }) },
    rockHit(x, y) { FX.dust(x, y, 12, 5); for (let i = 0; i < 12; i++) add({ k: 'chip', x, y, vx: -1 - random() * 5, vy: (random() - .2) * 5, L: 1.6, s: .1 + random() * .2, g: 9.8, a: random() * 6, c: random() < .5 ? '#5d8290' : '#1c3a4a' }) },
    leaves(x, y) { for (let i = 0; i < 34; i++) add({ k: 'chip', x: x + (random() - .5) * 1.5, y: y + (random() - .4) * 3, vx: (random() - .5) * 5, vy: random() * 3.4, L: 1.4 + random() * 1.4, s: .06 + random() * .12, g: 3.4, dr: 1.1, a: random() * 6, c: random() < .5 ? '#2c5061' : '#6f99a3' }) },
    splash(x, y) { for (let i = 0; i < 60; i++) { const a = PI / 2 + (random() - .5) * 1.15, v = 3 + random() * 9; add({ k: 'drop', x: x + (random() - .5), y, vx: cos(a) * v, vy: sin(a) * v, L: 1.4, s: .06 + random() * .13, g: 9.8 }) } for (let i = 0; i < 4; i++) add({ k: 'ripple', x, y, L: 1.5 + i * .35, s: 2 + i * 1.5, d: i * .14 }); for (let i = 0; i < 9; i++) add({ k: 'puff', x: x + (random() - .5) * 1.6, y: y + .4, vx: (random() - .5) * 2, vy: 1 + random() * 3, L: .9, s: 1, dr: 2 }) },
    confetti() { }, spark(x, y, n = 8) { for (let i = 0; i < n; i++) { const a = random() * TAU, v = 1 + random() * 3; add({ k: 'mote', x, y, vx: cos(a) * v, vy: sin(a) * v + 1, L: 1 + random(), s: .07 + random() * .07, dr: 1.5 }) } },
    motes(x0, x1, y0, y1, n) { for (let i = 0; i < n; i++) add({ k: 'mote', x: lerp(x0, x1, random()), y: lerp(y0, y1, random()), vx: (random() - .5) * .5, vy: .15 + random() * .5, L: 4 + random() * 5, s: .06 + random() * .07 }) },
    clear() { ps = [] },
  };
  function particles(dt) {
    const V = S_.V, S = S_.S; ps = ps.filter(p => { if (p.d > 0) { p.d -= dt; return true } return (p.t += dt) < p.L }); X.save(); X.lineCap = 'round';
    for (const p of ps) { if (p.d > 0) continue; const k = p.t / p.L; if (p.vx != null) { const d = exp(-(p.dr || 0) * dt); p.vx *= d; p.vy = p.vy * d - (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt } const x = sx(p.x), y = sy(p.y);
      if (p.k === 'puff') { const R = p.s * U() * (.6 + k * 1.7); X.globalAlpha = (1 - k) * .75; X.drawImage(S_.L.puff, x - R, y - R, 2 * R, 2 * R) } else if (p.k === 'line') { X.globalAlpha = 1 - k; X.strokeStyle = PAPER; X.lineWidth = 2; X.beginPath(); X.moveTo(x, y); X.lineTo(x - p.vx * S * .06, y + p.vy * S * .06); X.stroke() } else if (p.k === 'ring') { X.globalAlpha = (1 - k) * .7; X.strokeStyle = PAPER; X.lineWidth = 3 * (1 - k) + .5; X.beginPath(); X.arc(x, y, p.s * U() * ss(k), 0, TAU); X.stroke() } else if (p.k === 'ripple') { X.globalAlpha = (1 - k) * .8; X.strokeStyle = PAPER; X.lineWidth = 2; X.beginPath(); X.ellipse(x, y + 4, p.s * S * k, p.s * S * k * .22, 0, 0, TAU); X.stroke() } else if (p.k === 'mote') { X.globalAlpha = sin(k * PI) * .95; const R = p.s * U() * 5; X.globalCompositeOperation = 'lighter'; X.drawImage(S_.L.glow, x - R, y - R, 2 * R, 2 * R); X.globalCompositeOperation = 'source-over'; X.fillStyle = '#ffe2a0'; X.beginPath(); X.arc(x, y, max(1, p.s * U() * .5), 0, TAU); X.fill() } else if (p.k === 'drop') { X.globalAlpha = 1 - k; X.fillStyle = PAPER; X.beginPath(); X.arc(x, y, max(1, p.s * U()), 0, TAU); X.fill() } else { X.globalAlpha = min(1, (1 - k) * 2); X.fillStyle = p.c; const s = max(2, p.s * U()); X.save(); X.translate(x, y); X.rotate(p.a + p.t * 7); X.fillRect(-s, -s / 2, 2 * s, s); X.restore() } } X.restore();
  }
  function debris(list) { const u = U(); for (const d of list) { X.save(); X.translate(sx(d.x), sy(d.y)); X.rotate(d.a); X.strokeStyle = INK; X.lineWidth = 1.4; X.fillStyle = d.can ? '#8fb0ba' : '#cfdcd9'; if (d.can) { X.fillRect(-.15 * u, -.17 * u, .3 * u, .34 * u); X.strokeRect(-.15 * u, -.17 * u, .3 * u, .34 * u) } else { X.fillRect(-.42 * u, -.08 * u, .84 * u, .16 * u); X.strokeRect(-.42 * u, -.08 * u, .84 * u, .16 * u) } X.restore() } }
  function errTape(a, b, text, k) { // 旗子和落點差多少：架在旗子上方
    const g = sy(S_.site.h - .45), y = g - 4.5 * lerp(1, S_.V.E, .75) * S_.S, xa = sx(a), xe = sx(b), xb = lerp(xa, xe, ss(k)); X.save(); const p = () => { X.beginPath(); X.moveTo(xa, y + 9); X.lineTo(xa, y); X.lineTo(xb, y); if (k > .8) { X.moveTo(xe, y); X.lineTo(xe, g) } X.stroke() }; X.strokeStyle = INK; X.lineWidth = 5.5; p(); X.strokeStyle = PAPER; X.lineWidth = 2.4; p(); X.restore(); if (k > .8) tag((xa + xb) / 2, y - 21 * S_.V.f, text, { size: 21 });
  }
  function landMark(x, k = 1) { const X0 = sx(x), y = sy(S_.site.h - .45); X.save(); X.globalAlpha = k; X.fillStyle = PAPER; X.strokeStyle = INK; X.lineWidth = 1.5; X.beginPath(); X.moveTo(X0, y); X.lineTo(X0 - 6, y + 10); X.lineTo(X0 + 6, y + 10); X.closePath(); X.fill(); X.stroke(); X.restore() }
  function cross(x, y, r = 11) { const a = sx(x), b = sy(y); X.save(); X.lineCap = 'round'; for (const [c, w] of [[INK, 8], [PAPER, 4]]) { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); X.moveTo(a - r, b - r); X.lineTo(a + r, b + r); X.moveTo(a + r, b - r); X.lineTo(a - r, b + r); X.stroke() } X.restore() }
  return { init, tag, crate, crateSize, cable, goal, launcher, trail, shadows, posAt, curve, flag, crew, net, crewUpdate, crewReady, netH, people, FX, particles, debris, errTape, landMark, cross, floorY, AQUA, PALE, PAPER, INK };
})();
