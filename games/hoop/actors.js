// 會動的東西：投籃機、球、籃架、殘影、兩個影子、旗子、球員、粒子。座標都用格。
window.Actors = (() => {
  const { sin, cos, max, min, abs, PI, exp, random, atan, round } = Math, TAU = PI * 2, S_ = Scene, { sx, sy, lerp, clamp, ss } = S_;
  const PAPER = '#eef3f0', INK = '#0b1f2b', AQUA = '#86e6da', PALE = '#fff0c4', WARM = '#ffb45e', BALL = '#e8833a';
  let X; const init = x => X = x, U = () => S_.S * S_.V.E, font = (n, f = 'Gauge') => `${round(n * S_.V.f * (S_.S < 14 ? .92 : 1))}px ${f}, Label, "Microsoft JhengHei", sans-serif`;
  const line = (pts, w, c) => { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(...p) : X.moveTo(...p)); X.stroke() }, both = (pts, w, c, edge = 2.6) => { line(pts, w + edge, INK); line(pts, w, c) }; // 先墨線再上色
  const box = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(x, y, w, h); X.strokeRect(x, y, w, h) }, shade = (x, w, a = .34) => { X.save(); X.fillStyle = `rgba(40,18,4,${a})`; X.beginPath(); X.ellipse(sx(x), sy(0) + 3, w * S_.S, max(3, .16 * S_.S * S_.V.E), 0, 0, TAU); X.fill(); X.restore() };

  function tag(x, y, text, o = {}) { // 像貼在圖上的量測紙籤
    X.save(); X.font = font(o.size || 17); X.textAlign = 'center'; X.textBaseline = 'middle'; const w = X.measureText(text).width + 14, h = (o.size || 17) * S_.V.f * 1.5; x = clamp(x, w / 2 + 6, S_.size.W - w / 2 - 6);
    X.fillStyle = o.bg || PAPER; X.fillRect(x - w / 2, y - h / 2, w, h); X.strokeStyle = INK; X.lineWidth = 1.5; X.strokeRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 4); X.fillStyle = INK; X.fillText(text, x, y + 1); X.restore();
  }

  // ---- 球 ----
  const ballSize = () => max(11, U());
  function ball(x, y, a, o = {}) { // x、y 是畫面座標
    const R = ballSize() * (o.k || 1) / 2; X.save(); X.translate(x, y); X.rotate(a); X.globalAlpha = o.alpha ?? 1; X.fillStyle = o.ghost ? '#fbe3cc' : BALL; X.beginPath(); X.arc(0, 0, R, 0, TAU); X.fill();
    if (!o.ghost) { X.save(); X.clip(); X.rotate(-a); X.fillStyle = 'rgba(80,30,5,.3)'; X.beginPath(); X.arc(-R * .28, -R * .3, R * 1.12, 0, TAU); X.arc(0, 0, R * 1.2, 0, TAU, true); X.fill(); X.fillStyle = 'rgba(255,224,180,.55)'; X.beginPath(); X.ellipse(-R * .4, -R * .46, R * .26, R * .15, -.7, 0, TAU); X.fill(); X.restore() }
    X.strokeStyle = INK; X.lineWidth = max(1.2, R * .13); X.beginPath(); X.arc(0, 0, R, 0, TAU); X.stroke(); X.lineWidth = max(.8, R * .08); X.beginPath(); X.moveTo(-R, 0); X.lineTo(R, 0); if (!o.ghost) { X.moveTo(0, -R); X.lineTo(0, R); X.moveTo(-R * .72, -R * .7); X.quadraticCurveTo(-R * .12, 0, -R * .72, R * .7); X.moveTo(R * .72, -R * .7); X.quadraticCurveTo(R * .12, 0, R * .72, R * .7) } X.stroke(); X.restore();
  }

  // ---- 地板上的 x 軸 ----
  function axis() {
    const S = S_.S, y = sy(0), far = (S_.size.W - S_.V.ox) / S; X.save(); X.lineCap = 'butt'; both([[sx(S_.wallX()), y], [S_.size.W, y]], 2, PAPER, 3); X.font = font(S > 14 ? 17 : 15); X.textAlign = 'center'; X.textBaseline = 'top';
    for (let x = 0; x <= far; x++) { const big = x % 5 === 0; X.globalAlpha = big ? 1 : .6; line([[sx(x), y], [sx(x), y + (big ? 8 : 4)]], big ? 2 : 1, PAPER); if (big) { X.globalAlpha = 1; X.lineWidth = 3.5; X.strokeStyle = INK; X.strokeText(x, sx(x), y + 10); X.fillStyle = PAPER; X.fillText(x, sx(x), y + 10) } } X.restore();
  }
  function scoreboard(n, label, dim) { const b = S_.BOARD, S = S_.S, x = sx(b.x), y = sy(b.y), w = b.w * S, h = b.h * S; X.save(); if (dim) X.globalAlpha = .3; X.strokeStyle = INK; X.lineWidth = max(2, .16 * S); box(x, y, w, h, '#10293a'); X.strokeStyle = 'rgba(95,136,150,.6)'; X.lineWidth = 1; X.strokeRect(x + .2 * S, y + .2 * S, w - .4 * S, h - .4 * S); X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#8fb6c0'; X.font = `${round(max(11, .74 * S))}px Label, "Microsoft JhengHei", sans-serif`; X.fillText(label, sx(b.x + 1.8), sy(b.y - b.h / 2)); X.fillStyle = WARM; X.font = `${round(2.1 * S)}px Gauge`; X.fillText(n, sx(b.x + 4.5), sy(b.y - b.h / 2 - .06)); X.restore() }

  /* ---- 籃架。照 FIBA 的尺寸換成格：籃框中心離籃板 1.5 格，籃板從 11.6 格到 15.8 格 ----
     先畫後半（籃板、支架、框的後緣），球畫完再畫前半（框的前緣、籃網），球才會穿過去 */
  const BOARD = { gap: 1.5, low: -.6, high: 3.6 }, net = { k: 0 };
  function hoop(h, back) {
    const S = S_.S, y = sy(h.y), x = sx(h.x), r = h.half * S, bx = sx(h.x + BOARD.gap), lw = max(2, .15 * S); X.save(); X.lineCap = X.lineJoin = 'round';
    if (back) {
      const px = sx(h.x + 5.4), top = sy(h.y + BOARD.high), low = sy(h.y + BOARD.low), arm = max(3, .3 * S); shade(h.x + 5.6, 1.9);
      both([[px, sy(1)], [px, sy(h.y - 1.6)], [bx + .5 * S, sy(h.y + 2.3)]], arm, '#6f8f9b'); both([[px, sy(h.y - 3.4)], [bx + .5 * S, sy(h.y + .3)]], arm * .7, '#6f8f9b'); X.strokeStyle = INK; X.lineWidth = lw * .7; box(px - .55 * S, sy(6.4), 1.1 * S, 5.4 * S, '#b5502a'); X.fillStyle = 'rgba(11,31,43,.22)'; X.fillRect(px + .1 * S, sy(6.4), .45 * S, 5.4 * S); box(px - .9 * S, sy(1), 2.6 * S, S, '#34586a');
      const d = .55 * S; X.fillStyle = '#dbe6e4'; X.strokeStyle = INK; X.lineWidth = lw * .8; X.beginPath(); X.moveTo(bx, top); X.lineTo(bx + d, top - .3 * S); X.lineTo(bx + d, low - .3 * S); X.lineTo(bx, low); X.closePath(); X.fill(); X.stroke(); X.strokeStyle = '#b5502a'; X.lineWidth = lw * .6; X.beginPath(); X.moveTo(bx + d * .3, sy(h.y + 1.9) - .08 * S); X.lineTo(bx + d * .7, sy(h.y + 1.9) - .22 * S); X.lineTo(bx + d * .7, y - .22 * S); X.lineTo(bx + d * .3, y - .08 * S); X.closePath(); X.stroke();
      both([[x + r, y], [bx, y]], lw, '#d9552a'); X.strokeStyle = '#8a3414'; X.lineWidth = lw; X.beginPath(); X.ellipse(x, y, r, r * .22, 0, PI, TAU); X.stroke();
    } else {
      const s = 1 + net.k * .3, h1 = 1.7 * S * s, w = r * (.56 - net.k * .08), sw = sin(S_.time * 16) * net.k * .15 * S, P = (u, v) => [x + lerp(u * r, u * w + sw, v), y + r * .22 * Math.sqrt(1 - u * u) * (1 - v * .6) + h1 * v]; X.strokeStyle = PAPER; X.lineWidth = max(1.1, .065 * S); X.beginPath(); const n = 6, m = 4; for (let i = 0; i <= n; i++) for (const d of [-1, 1]) for (let j = 0; j < m; j++) { const u = k => { const t = i + d * k; return clamp((t < 0 ? -t : t > n ? 2 * n - t : t) / n) * 2 - 1 }; X.moveTo(...P(u(j), j / m)); X.lineTo(...P(u(j + 1), (j + 1) / m)) } X.stroke();
      X.strokeStyle = INK; X.lineWidth = lw * 1.9; X.beginPath(); X.ellipse(x, y, r, r * .22, 0, 0, PI); X.stroke(); X.strokeStyle = '#ee6a35'; X.lineWidth = lw; X.stroke();
    } X.restore();
  }
  const goal = h => tag(sx(h.x), sy(h.y + 4.6) - 5 * sin(S_.time * 3) * S_.V.f, 'x＝' + h.x, { size: 18 });

  // ---- 投籃機：升降架決定 c，砲管斜度決定 b，彈簧壓多緊看 a ----
  function machine(o) {
    const u = U(), px = sx(0), py = sy(o.c), gy = sy(0), th = atan(o.b), w = k => max(1.2, k * u); X.save(); X.lineJoin = X.lineCap = 'round'; shade(0, 2.2 * S_.V.E);
    X.strokeStyle = INK; X.lineWidth = w(.09); const y0 = gy - .95 * u, y1 = py + 1.2 * u, cx = px - .55 * u, n = 3; // 升降架。砲口固定在 (0,c)，轉 b 的時候只有砲管在動
    for (const back of [1, 0]) for (let i = 0; i < n; i++) { const a = lerp(y0, y1, i / n), b = lerp(y0, y1, (i + 1) / n), d = back ? -1 : 1; both([[cx - .95 * u * d, a], [cx + .95 * u * d, b]], w(back ? .15 : .19), back ? '#7f9aa4' : '#c9d8d8') }
    X.strokeStyle = INK; X.lineWidth = w(.07); for (let i = 0; i < n; i++) { X.fillStyle = '#e4ecea'; X.beginPath(); X.arc(cx, (lerp(y0, y1, i / n) + lerp(y0, y1, (i + 1) / n)) / 2, .13 * u, 0, TAU); X.fill(); X.stroke() }
    X.lineWidth = w(.09); box(cx - 1.75 * u, gy - .95 * u, 3.5 * u, .6 * u, '#3d6476'); X.fillStyle = '#d98f2b'; X.fillRect(cx - 1.6 * u, gy - .78 * u, 3.2 * u, .14 * u); for (const k of [-1.2, 1.2]) { X.fillStyle = '#1a3341'; X.beginPath(); X.arc(cx + k * u, gy - .27 * u, .3 * u, 0, TAU); X.fill(); X.stroke(); X.fillStyle = '#9fb7bd'; X.beginPath(); X.arc(cx + k * u, gy - .27 * u, .11 * u, 0, TAU); X.fill() }
    box(cx - 1.2 * u, y1 - .14 * u, 2.4 * u, .28 * u, '#d5e0de'); X.fillStyle = '#5a7e8c'; X.beginPath(); X.moveTo(cx - .6 * u, y1 - .14 * u); X.lineTo(px - .24 * u, py); X.lineTo(px + .24 * u, py); X.lineTo(cx + 1 * u, y1 - .14 * u); X.closePath(); X.fill(); X.stroke(); if (o.grabC) ring(cx + 1.2 * u, y1, .42 * u);
    if (o.aim > .02) { const a = [px + cos(th) * .9 * u, py - sin(th) * .9 * u], b = [px + cos(th) * 3.9 * u, py - sin(th) * 3.9 * u]; X.globalAlpha = o.aim; line([a, b], 5, INK); X.setLineDash([7, 6]); line([a, b], 2.4, PAPER); X.setLineDash([]); X.globalAlpha = 1 }
    X.translate(px, py); X.rotate(-th); const pull = o.recoil != null ? abs(sin(o.recoil * 34)) * exp(-o.recoil * 9) * .3 : lerp(.35, 1, o.wind), L0 = -3.2 * u, face = lerp(-1.05, -1.95, pull) * u; X.strokeStyle = INK; X.lineWidth = w(.09);
    X.fillStyle = '#d98f2b'; X.beginPath(); X.moveTo(L0, -.62 * u); X.lineTo(.42 * u, -.7 * u); X.lineTo(.42 * u, .7 * u); X.lineTo(L0, .62 * u); X.closePath(); X.fill(); X.stroke(); X.fillStyle = 'rgba(80,35,5,.28)'; X.fillRect(L0 + .06 * u, .22 * u, 3.5 * u, .38 * u); X.fillStyle = '#132f3d'; X.fillRect(L0 + .28 * u, -.42 * u, 3 * u, .84 * u); // 側面開窗，看得到彈簧和球
    X.strokeStyle = '#e4ecea'; X.lineWidth = w(.1); X.beginPath(); for (let i = 0; i <= 14; i++) X.lineTo(lerp(L0 + .34 * u, face, i / 14), (i % 2 ? .3 : -.3) * u); X.stroke(); X.strokeStyle = INK; X.lineWidth = w(.06); box(face, -.4 * u, .16 * u, .8 * u, '#b9cbce'); if (o.load) ball(face + .68 * u, 0, 0, { k: .84 }); X.lineWidth = w(.09); box(.3 * u, -.8 * u, .24 * u, 1.6 * u, '#eef3f0'); box(L0 - .22 * u, -.74 * u, .26 * u, 1.48 * u, '#eef3f0');
    X.fillStyle = '#eef3f0'; X.beginPath(); X.arc(0, 0, .2 * u, 0, TAU); X.fill(); X.stroke(); if (o.grabB) ring(L0 - .1 * u, 0, .8 * u); X.restore();
  }
  const ring = (x, y, r) => { X.save(); X.globalAlpha = .85; X.beginPath(); X.arc(x, y, r * (1.05 + .1 * sin(S_.time * 5)), 0, TAU); X.strokeStyle = INK; X.lineWidth = 4; X.stroke(); X.strokeStyle = PALE; X.lineWidth = 2; X.stroke(); X.restore() };

  function beam(b) { const S = S_.S, x0 = sx(b.x0), x1 = sx(b.x1), y = sy(b.y), h = .8 * S; X.save(); X.strokeStyle = INK; X.lineWidth = max(2, .12 * S); for (const x of [x0 + S, (x0 + x1) / 2, x1 - S]) line([[x, y - h], [x, sy(20.5)]], max(2, .12 * S), INK); box(x0, y - h, x1 - x0, h, '#a63f1f'); X.beginPath(); X.rect(x0, y - h, x1 - x0, h); X.clip(); for (let x = x0 - h; x < x1 + h; x += 1.3 * S) line([[x, y + 2], [x + h, y - h - 2]], .3 * S, '#f0c08a'); X.fillStyle = 'rgba(11,31,43,.28)'; X.fillRect(x0, y - h * .34, x1 - x0, h * .34); X.restore() }

  // ---- 球員：身高約 7.5 格（1.9 公尺） ----
  const CREW = [{ no: 7, col: '#d98f2b', trim: '#7a3f12', skin: '#c98f63', hair: 0 }, { no: 11, col: '#7fb0b8', trim: '#1f4a5b', skin: '#e2b48c', hair: 1 }, { no: 4, col: '#dfe8e6', trim: '#b5502a', skin: '#f0cda8', hair: 2 }, { no: 23, col: '#c04a2b', trim: '#f0c08a', skin: '#a86b42', hair: 3 }];
  function person(x, s, p, o = {}) { // s 是身體的單位長，全身約 1.96 個 s
    const f = o.dir || 1, lift = (o.jump || 0) * S_.S, t = S_.time + p.no, br = o.jump ? 0 : sin(t * 2.1) * .008, w = k => max(1.2, k * s), L = (pts, k, c) => both(pts.map(q => [q[0] * f * s, q[1] * s]), w(k), c, max(1.8, .07 * s)), up = o.arms === 'up', air = lift > 2; shade(x, .5 * s / S_.S * (air ? .8 : 1), air ? .2 : .34);
    X.save(); X.translate(sx(x), sy(0) - lift); X.lineCap = X.lineJoin = 'round'; const kn = air ? .12 : 0;
    const hand = (x, y, a) => { X.save(); X.translate(x * f * s, y * s); X.scale(f, 1); X.rotate(a); X.fillStyle = p.skin; X.strokeStyle = INK; X.lineWidth = w(.035); X.beginPath(); X.ellipse(0, -.05 * s, .075 * s, .1 * s, 0, 0, TAU); X.fill(); X.stroke(); X.beginPath(); X.ellipse(.075 * s, -.01 * s, .032 * s, .062 * s, .7, 0, TAU); X.fill(); X.stroke(); X.restore() }; // 手掌和拇指
    const arm = (d, near) => { if (up) L([[d * .19, -1.44], [d * .3, -1.86], [d * .17, -(o.reach || 2.32) + .1]], .1, p.skin), hand(d * .17, -(o.reach || 2.32) + .1, -d * .12); else if (o.arms === 'point' && near) L([[.17, -1.42], [.42, -1.24], [.7, -1.4]], .1, p.skin), hand(.72, -1.42, 1.1); else L([[d * .19, -1.42], [d * .29, -1.12], [d * .2 + .06, -.88]], .1, p.skin), hand(d * .2 + .07, -.86, PI) };
    arm(-1, 0); for (const d of [-1, 1]) { L([[d * .1, -.86], [d * .15 + kn, -.44], [d * .15 - (air ? .1 : 0), -.1]], .13, p.skin); L([[d * .15 - (air ? .1 : 0), -.2], [d * .15 - (air ? .1 : 0), -.1]], .12, PAPER); L([[d * .15 - .03 - (air ? .1 : 0), -.04], [d * .15 + .13 - (air ? .1 : 0), -.03 + kn * .4]], .09, p.trim) }
    X.strokeStyle = INK; X.lineWidth = w(.05); const poly = (pts, c) => { X.fillStyle = c; X.beginPath(); pts.forEach(q => X.lineTo(q[0] * s, (q[1] + br) * s)); X.closePath(); X.fill(); X.stroke() };
    poly([[-.21, -.93], [.21, -.93], [.27, -.56], [.03, -.54], [0, -.68], [-.03, -.54], [-.27, -.56]], p.col); X.fillStyle = p.trim; X.fillRect(-.255 * s, -.62 * s, .05 * s, .06 * s); X.fillRect(.205 * s, -.62 * s, .05 * s, .06 * s); L([[0, -1.62], [0, -1.5]], .13, p.skin);
    X.strokeStyle = INK; X.lineWidth = w(.05); poly([[-.23, -1.5], [-.1, -1.55], [0, -1.47], [.1, -1.55], [.23, -1.5], [.2, -1.3], [.22, -.88], [-.22, -.88], [-.2, -1.3]], p.col); X.fillStyle = 'rgba(11,31,43,.16)'; X.beginPath(); X.moveTo(-.22 * s * f, -.88 * s); X.lineTo(-.06 * s * f, -.88 * s); X.lineTo(-.1 * s * f, -1.44 * s); X.lineTo(-.21 * s * f, -1.42 * s); X.fill(); X.fillStyle = p.trim; X.fillRect(-.22 * s, -.93 * s, .44 * s, .05 * s); if (s > 20) { X.font = `${round(.32 * s)}px Gauge`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(p.no, 0, -1.16 * s) }
    arm(1, 1); head(0, -1.79 * s, .185 * s, f, p, up); X.restore();
  }
  function head(x, y, r, f, p, up) { // 四分之三側臉：耳朵、眼睛、嘴、髮型
    X.save(); X.translate(x, y); X.scale(f, 1); if (up) X.rotate(-.18); X.strokeStyle = INK; X.lineWidth = max(1.1, r * .22); if (p.hair === 2) { X.fillStyle = '#14202a'; X.beginPath(); X.ellipse(-r * 1.25, r * .1, r * .42, r * .85, .5, 0, TAU); X.fill(); X.stroke() }
    X.fillStyle = p.skin; X.beginPath(); X.moveTo(-r * .92, -r * .2); X.quadraticCurveTo(-r * .9, r * .8, -r * .1, r * 1.12); X.quadraticCurveTo(r * .75, r * 1.12, r * .92, r * .25); X.quadraticCurveTo(r * 1.1, r * .05, r * .92, -r * .3); X.quadraticCurveTo(r * .7, -r * 1.1, 0, -r * 1.05); X.quadraticCurveTo(-r * .9, -r * 1, -r * .92, -r * .2); X.fill(); X.stroke();
    X.fillStyle = p.hair === 1 ? '#3a2418' : '#14202a'; X.beginPath(); if (p.hair === 3) { X.moveTo(-r * 1.02, -r * .1); X.quadraticCurveTo(-r * 1.05, -r * 1.2, 0, -r * 1.2); X.quadraticCurveTo(r * .85, -r * 1.2, r * .95, -r * .5); X.lineTo(-r * .4, -r * .5); X.lineTo(-r * .6, r * .05) } else { X.moveTo(-r * 1.1, r * .35); X.quadraticCurveTo(-r * 1.25, -r * 1.35, 0, -r * 1.38); X.quadraticCurveTo(r * 1.05, -r * 1.35, r * 1.05, -r * .42); X.quadraticCurveTo(r * .5, -r * .7, r * .1, -r * .55); X.quadraticCurveTo(-r * .3, -r * .45, -r * .42, -r * .1); X.lineTo(-r * .62, r * .3) } X.closePath(); X.fill(); X.stroke();
    if (p.hair === 3 || p.hair === 1) { X.strokeStyle = p.hair === 3 ? PAPER : '#b5502a'; X.lineWidth = r * .26; X.beginPath(); X.moveTo(-r * .98, -r * .42); X.quadraticCurveTo(0, -r * .78, r * .96, -r * .46); X.stroke() }
    X.fillStyle = p.skin; X.strokeStyle = INK; X.lineWidth = max(.9, r * .13); X.beginPath(); X.ellipse(-r * .52, r * .16, r * .17, r * .25, 0, 0, TAU); X.fill(); X.stroke();
    if (r > 5) { X.fillStyle = INK; for (const e of [.16, .68]) { X.beginPath(); X.ellipse(r * e, r * .02, r * .085, r * .15, 0, 0, TAU); X.fill() } X.lineWidth = max(.8, r * .1); X.lineCap = 'round'; X.beginPath(); X.moveTo(r * .02, -r * .27); X.lineTo(r * .3, -r * .31); X.moveTo(r * .58, -r * .31); X.lineTo(r * .82, -r * .26); X.moveTo(r * .2, r * .6); X.quadraticCurveTo(r * .45, r * .76, r * .68, r * .56); X.stroke() } X.restore();
  }
  const unit = () => S_.S * 3.8 * lerp(1, S_.V.E, .3), hopping = (cheer, i) => cheer ? max(0, sin(S_.time * 8 + i * 1.7)) * 1.1 : 0;
  function team(h, cheer, wall) { const s = unit(), few = S_.S < 13, list = few ? [[h.x + 8.6, 1]] : [[-5.4, 0], [h.x + 9.2, 1], [h.x + 12.4, 2]].slice(wall ? 1 : 0); // 牆上要投影子時，左邊的人先讓開
    for (const [x, i] of list) person(x, s, CREW[i], { dir: i ? -1 : 1, jump: hopping(cheer, i), arms: cheer ? 'up' : i === 1 ? 'point' : '' }) }
  function blocker(b, k, label) { // k：0 站著、1 跳到最高。站著伸手約 10.2 格，其餘靠跳
    const s = min(S_.S * 4.1, S_.S * b.top / 2.5), reach = 2.5, rise = max(0, b.top - reach * s / S_.S); X.save(); X.setLineDash([6, 5]); both([[sx(b.x - 1.3), sy(b.top)], [sx(b.x + 1.3), sy(b.top)]], 2, PALE, 2.6); X.restore(); person(b.x, s, CREW[3], { dir: -1, arms: 'up', reach, jump: rise * k }); if (label) tag(sx(b.x), sy(b.top) - 17 * S_.V.f, label, { size: 15 });
  }

  // ---- 殘影、兩個影子 ----
  function trail(t, o = {}) {
    const al = o.alpha ?? 1; X.save(); if (o.old) { X.globalAlpha = .55 * al; X.setLineDash([2, 6]); line(t.path.filter((p, i) => i % 3 === 0 || i === t.path.length - 1).map(p => [sx(p.x), sy(p.y)]), 1.6, PAPER); X.fillStyle = PAPER; for (const p of t.strobes) { X.beginPath(); X.arc(sx(p.x), sy(p.y), max(1.8, .14 * U()), 0, TAU); X.fill() } X.restore(); return }
    X.globalAlpha = .35 * al; line(t.path.map(p => [sx(p.x), sy(p.y)]), 1.4, PAPER); X.restore(); for (const p of t.strobes) { const f = o.now == null ? 0 : clamp(1 - (o.now - p.t) * 4); ball(sx(p.x), sy(p.y), p.a, { ghost: 1, alpha: al * lerp(.82, 1, f), k: lerp(o.k || .95, 1.25, f) }) }
  }
  function posAt(t, tm) { const a = t.path, i = clamp(tm / t.T * (a.length - 1), 0, a.length - 1), k = i | 0, n = min(a.length - 1, k + 1); return { x: lerp(a[k].x, a[n].x, i - k), y: lerp(a[k].y, a[n].y, i - k) } }
  function shadows(t, p) { // p.h、p.v 是地板和牆上已經投下幾個影子，p.demo 是示範走到第幾秒
    const S = S_.S, y0 = sy(0), w = max(9, .9 * S), th = max(5, .22 * S), wx = sx(S_.wallX()) + 4, col = max(9, .5 * S), pts = t.strobes, dash = (a, b, c) => { X.save(); X.globalAlpha = .5; X.setLineDash([3, 4]); line([a, b], 1.4, c); X.restore() }, bar = (x, y, bw, bh, c) => { X.fillStyle = INK; X.fillRect(x - 1.5, y - 1.5, bw + 3, bh + 3); X.fillStyle = c; X.fillRect(x, y, bw, bh) }, side = tm => wx + (tm > t.apex.t + .01 ? col + 4 : 0); X.save();
    pts.forEach((q, i) => { const a = clamp(p.h - i), b = clamp(p.v - i), x = sx(q.x), y = sy(q.y); if (a) { dash([x, y], [x, lerp(y, y0, ss(a))], AQUA); if (a > .9) bar(x - w / 2, y0 - th / 2, w, th, AQUA) } if (b) { dash([x, y], [lerp(x, side(q.t), ss(b)), y], PALE); if (b > .9) bar(side(q.t), y - w * .4, col, w * .8, PALE) } });
    if (p.done) { X.font = font(14); X.lineWidth = 3.5; const say = (s, x, y, c) => { X.strokeStyle = INK; X.strokeText(s, x, y); X.fillStyle = c; X.fillText(s, x, y) }; X.textAlign = 'center'; X.textBaseline = 'bottom'; for (let i = 1; i < pts.length; i++) { const d = pts[i].x - pts[i - 1].x; if (d * S > 27) say(d.toFixed(1), sx(pts[i].x - d / 2), y0 - 7, AQUA) } X.textAlign = 'left'; X.textBaseline = 'middle'; for (let i = 1; i < pts.length; i++) { const d = pts[i - 1].y - pts[i].y; if (d * S > 15 && S > 13) say(d.toFixed(1), wx + col * 2 + 12, sy(pts[i].y + d / 2), PALE) } }
    if (p.demo != null) { const q = posAt(t, p.demo), x = sx(q.x), y = sy(q.y), wx1 = side(p.demo); line([[x, y], [x, y0]], 2.5, AQUA); line([[x, y], [wx1 + col, y]], 2.5, PALE); bar(x - w * .6, y0 - th, w * 1.2, th * 2, AQUA); bar(wx1, y - w * .55, col, w * 1.1, PALE); ball(x, y, -5 * p.demo, { k: 1.1 }) } X.restore();
  }

  // ---- 曲線、對稱軸、猜差多少 ----
  function curve(pts, k, o = {}) { const n = max(2, pts.length * clamp(k) | 0), P = pts.slice(0, n).map(p => [sx(p.x), sy(p.y)]); X.save(); X.lineJoin = 'round'; line(P, (o.w || 2) + 3, INK); if (o.dash) X.setLineDash(o.dash); line(P, o.w || 2, o.col || PAPER); X.restore() }
  function vertex(x, y, k, text) { const a = [sx(x), sy(y)], b = [a[0], lerp(a[1], sy(0), ss(k))]; X.save(); X.setLineDash([9, 6]); both([a, b], 2.4, PALE); X.setLineDash([]); X.fillStyle = PALE; X.strokeStyle = INK; X.lineWidth = 1.5; X.beginPath(); X.arc(...a, 6 * S_.V.f, 0, TAU); X.fill(); X.stroke(); X.restore(); if (text) tag(a[0], a[1] - 26 * S_.V.f, text, { bg: PALE }) }
  function gapTape(a, b, text, k) { const y = sy(4.9), x0 = sx(a), x1 = lerp(x0, sx(b), ss(k)); X.save(); both([[x0, y + 9], [x0, y], [x1, y]], 2.4, PAPER, 3); X.restore(); if (k > .8) tag((x0 + x1) / 2, y - 18 * S_.V.f, text, { size: 18 }) }
  function cross(x, y, r = 11) { const a = sx(x), b = sy(y); X.save(); X.lineCap = 'round'; for (const [c, w] of [[INK, 8], [PAPER, 4]]) { line([[a - r, b - r], [a + r, b + r]], w, c); line([[a + r, b - r], [a - r, b + r]], w, c) } X.restore() }
  function flag(x, o = {}) { // 插在地板上，標出猜的對稱軸
    const u = S_.S * lerp(1, S_.V.E, .75), d = o.drop || 0, x0 = sx(x), y0 = sy(0) - d * 60, h = 3.6 * u, w = 1.75 * u, fh = 1.15 * u, wave = t => sin(S_.time * 5 - t * 4.2) * .1 * u * t, edge = (a, b) => { X.beginPath(); for (let t = a; t <= b + .001; t += (b - a) / 6) X.lineTo(x0 + w * t, y0 - h + fh * .16 * t + wave(t)); for (let t = b; t >= a - .001; t -= (b - a) / 6) X.lineTo(x0 + w * t, y0 - h + fh * (1 - .16 * t) + wave(t)); X.closePath() }; X.save(); X.lineCap = 'round';
    if (o.ring) { X.save(); X.globalAlpha = .45 + .4 * sin(S_.time * 4); X.strokeStyle = PAPER; X.lineWidth = 2.5; X.beginPath(); X.arc(x0 + .7 * u, y0 - h * .72, (1.75 + .14 * sin(S_.time * 4)) * u, 0, TAU); X.stroke(); X.restore() } both([[x0, y0], [x0, y0 - h]], max(2, .13 * u), PAPER, max(2, .11 * u)); X.fillStyle = '#fff'; edge(0, 1); X.fill(); X.strokeStyle = INK; X.lineWidth = max(1.6, .08 * u); X.stroke(); X.fillStyle = BALL; edge(.34, .62); X.fill(); X.restore(); if (o.text) tag(x0 + .5 * u, y0 - h - 18 * S_.V.f, o.text, { size: 18 });
  }

  // ---- 粒子 ----
  let ps = []; const add = p => { if (ps.length < 300) ps.push({ t: 0, vx: 0, vy: 0, g: 0, dr: 0, ...p }) };
  const FX = {
    launch(b, c) { const th = atan(b); for (let i = 0; i < 12; i++) { const a = th + PI + (random() - .5) * 1.7, v = 1.5 + random() * 5; add({ k: 'puff', x: 0, y: c, vx: cos(a) * v, vy: sin(a) * v, L: .6 + random() * .5, s: .6 + random(), dr: 2.2 }) } for (let i = 0; i < 10; i++) { const a = th + (random() - .5) * .8, v = 7 + random() * 8; add({ k: 'line', x: 0, y: c, vx: cos(a) * v, vy: sin(a) * v, L: .22 + random() * .16 }) } },
    dust(x, y, n = 8) { for (let i = 0; i < n; i++) add({ k: 'puff', x: x + random() - .5, y: y + .1, vx: (random() - .5) * 6, vy: random() * 1.8, L: .5 + random() * .6, s: .4 + random() * .7, dr: 2.6 }) },
    confetti(x0, x1, n) { for (let i = 0; i < n; i++) add({ k: 'bit', x: lerp(x0, x1, random()), y: 19 + random() * 8, vx: (random() - .5) * 1.4, vy: -1.5 - random() * 1.5, L: 6 + random() * 4, s: .16 + random() * .14, a: random() * 6, c: [PALE, WARM, AQUA, PAPER, '#d9552a'][random() * 5 | 0] }) }, clear() { ps = [] },
  };
  function particles(dt) {
    ps = ps.filter(p => (p.t += dt) < p.L && p.y > -4); X.save(); X.lineCap = 'round'; for (const p of ps) { const k = p.t / p.L, d = exp(-p.dr * dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; const x = sx(p.x), y = sy(p.y);
      if (p.k === 'puff') { const R = p.s * U() * (.6 + k * 1.7); X.globalAlpha = (1 - k) * .4; X.drawImage(S_.L.puff, x - R, y - R, 2 * R, 2 * R) } else if (p.k === 'line') { X.globalAlpha = 1 - k; line([[x, y], [x - p.vx * S_.S * .06, y + p.vy * S_.S * .06]], 2, PAPER) } else { X.globalAlpha = min(1, (1 - k) * 4); X.save(); X.translate(x + sin(p.t * 3 + p.a) * 6, y); X.rotate(p.a + p.t * 3); X.fillStyle = p.c; const s = max(3, p.s * U()); X.fillRect(-s, -s / 2 * cos(p.t * 5), 2 * s, s * cos(p.t * 5)); X.restore() } } X.restore();
  }
  return { init, tag, ball, axis, scoreboard, hoop, goal, net, machine, BOARD, beam, team, blocker, trail, shadows, curve, vertex, gapTape, cross, flag, FX, particles, AQUA, WARM, INK };
})();
