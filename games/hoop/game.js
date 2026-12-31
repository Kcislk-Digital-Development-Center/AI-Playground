// 流程：封面 → 各關 → 結局；自由練習。文字、關卡和數字都在 data.js。
(() => {
  const $ = id => document.getElementById(id), T = DATA, UI = T.ui, A = Actors, S = Scene, { lerp, clamp, ss } = S, { max, min, abs, round, floor } = Math, KS = ['a', 'b', 'c'], LAST = T.levels.length - 1;
  const store = { get(k) { try { return localStorage.getItem('hoop.' + k) } catch { } }, set(k, v) { try { localStorage.setItem('hoop.' + k, v) } catch { } } };
  const f1 = v => (+v).toFixed(1).replace('-', '−'), fill = (t, d) => t.replace(/\{(\w+)\}/g, (_, k) => d[k] ?? ''), dec = k => (String(T.knobs[k].step).split('.')[1] || '').length;
  const show = (k, v) => String(+(+v).toFixed(dec(k))).replace('-', '−');
  const G = { mode: 'title', lv: 0, a: -.05, b: 1.2, c: 8, flag: null, wind: 0, crowd: 0, crowdTo: 0, shots: [], lost: 0, tries: 0, made: 0, proj: null, old: null, cur: null, recall: null, reveal: null, gap: null, wipe: 0, t: 0, drag: null, recoil: null, aim: 1, cheer: 0, trails: [], press: null, hint: 0 };
  let X, L, sim = null, box = null, busy = 0, timers = [], small = false;
  document.body.classList.toggle('mute', !Snd.on); S.still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 整條曲線，直到落地
  const wholeCurve = p => { const e = Phys.cross(p, 0), o = []; for (let i = 0; i <= 80; i++) { const x = e * i / 80; o.push({ x, y: Phys.f(p, x) }) } return o };
  const ring = () => ({ x: L.hoop, y: T.rim, half: T.half }), speedOf = p => Phys.velocity(p, T.gravity);
  const world = () => {
    const h = ring(), d = L.d, s = [{ label: 'floor', x0: -80, x1: 900, top: 0, bottom: -40 }, { label: 'board', x0: h.x + A.BOARD.gap, x1: h.x + A.BOARD.gap + .4, top: h.y + A.BOARD.high, bottom: h.y + A.BOARD.low }];
    if (d.block) s.push({ label: 'block', x0: d.block.x - .45, x1: d.block.x + .45, top: d.block.top, bottom: 0 }); if (d.beam) s.push({ label: 'beam', x0: d.beam.x0, x1: d.beam.x1, top: d.beam.y + .8, bottom: d.beam.y });
    return { solids: s, rim: T.rim, hoop: h };
  };
  function layout() {
    const w = innerWidth, h = innerHeight; small = h > w; const u = small ? clamp(w / 430, .8, 1.6) : clamp(min(w / 1366, h / 768), .74, 1.7);
    S.layout(w, h, devicePixelRatio || 1, small ? { w: 42.4, left: 7.6, up: 20.6, top: 150 * u, bottom: 420 * u + 16, wall: -4.7 } : { w: 54.6, left: 8.8, up: 21.4, top: 0, bottom: 222 * u, wall: -7 });
  }

  // ---- 關卡 ----
  function enter(i) {
    const d = T.levels[i], n = (+store.get('run') || 0) + G.tries; timers = []; busy = 0; sim?.free(); sim = box = null; L = { d, i, hoop: Array.isArray(d.hoop) ? d.hoop[n % d.hoop.length] : d.hoop, fails: 0 };
    Object.assign(G, { lv: i, mode: 'aim', a: d.a, b: d.b, c: d.c, flag: null, cheer: 0, cur: null, old: null, recall: null, proj: null, reveal: null, gap: null, recoil: null, press: null }); A.FX.clear(); A.net.k = 0; S.cam.pushTo = 0; Chart.select(null); body('aim');
    KS.forEach(k => lock(k, !d.free.includes(k))); $('time').hidden = true; $('scrub').value = 0; $('bShadow').hidden = i < 1 || !!d.once; shadowsOn(false); $('legend').textContent = i && !d.once ? UI.tableTip : '';
    $('lv').textContent = `${d.name}　${d.goods}`; text(fill(d.say, { hoop: L.hoop }), fill(d.sub, { hoop: L.hoop })); acts(); controls(); Snd.whistle();
  }
  function go(i) { if (G.moving) return; G.moving = true; acts(); G.wipeTo = 1; G.onWipe = () => { enter(i); G.wipeTo = 0; G.moving = false } }
  const lock = (k, v) => { $('d-' + k).classList.toggle('locked', v); $('r-' + k).disabled = v }, body = m => { document.body.className = document.body.className.replace(/m-\w+/g, '').trim() + ' m-' + m };
  function text(a, b = '') { $('say').textContent = a; $('sub').textContent = b; $('live').textContent = a + ' ' + b }
  function button(t, fn, c = '') { const b = document.createElement('button'); b.className = 'act ' + c; b.textContent = t; b.onclick = () => { Snd.init(); Snd.ui(); fn(b) }; return b }
  const acts = (...list) => $('acts').replaceChildren(...list.map(a => button(...a))), wait = (t, fn) => timers.push({ t, fn });

  // ---- 旋鈕和旗子 ----
  const isFree = () => G.mode === 'free', canFlag = () => G.mode === 'aim' && !busy, canTurn = k => !busy && !G.press && (isFree() || (G.mode === 'aim' && L.d.free.includes(k)));
  function set(k, v) { if (!canTurn(k)) return; const { min: lo, max: hi, step } = T.knobs[k]; v = +clamp(round(v / step) * step, lo, hi).toFixed(dec(k)); if (v === G[k]) return; G[k] = v; Snd.tick(); touched(); controls() }
  const nudge = (k, s) => set(k, G[k] + s * T.knobs[k].step);
  function setFlag(x) { if (!canFlag()) return; x = clamp(round(x * 2) / 2, 1, 40); const was = G.flag; if (was?.x === x) return; G.flag = { x, drop: was ? was.drop : 1 }; Snd.tick(); G.gap = null; controls() }
  function touched() { if (box) clearShot(); G.gap = null }
  function controls() {
    for (const k of KS) { $('o-' + k).textContent = show(k, G[k]); $('r-' + k).value = G[k] } const n = k => `<b class="${isFree() || L.d.free.includes(k) ? 'on' : ''}">${show(k, G[k])}</b>`; $('eq').innerHTML = `y＝${n('a')}x²＋${n('b')}x＋${n('c')}`;
    const s = fireState(); $('fireT').textContent = s[1]; $('fire').setAttribute('aria-disabled', !s[0]);
  }
  const fireState = () => busy ? [false, UI.fire] : isFree() ? [true, UI.fire] : G.mode !== 'aim' ? [false, UI.fire] : G.flag ? [true, UI.fire] : [false, UI.flagFirst];
  function press() { Snd.init(); if (G.press) return; if (!fireState()[0]) { if (canFlag() && !G.flag) { G.hint = 1.6; Snd.tick() } return } touched(); G.press = { held: true, t: 0, n: 0 }; $('fire').classList.add('press') }
  const release = () => { if (G.press) G.press.held = false; $('fire').classList.remove('press') };

  // ---- 投球 ----
  function clearShot() { sim?.free(); sim = box = null; G.recoil = null; if (G.cur) G.old = G.cur; G.cur = null; G.proj = null; shadowsOn(false) }
  function fire() {
    const p = { a: G.a, b: G.b, c: G.c }, s = sim = Phys.shot({ p, g: T.gravity, strobe: T.strobe, world: world(), on }); Object.assign(G, { press: null, recall: null, recoil: 0, gap: null, proj: null, reveal: null, air: 0 }); Chart.select(null); shadowsOn(false);
    G.cur = { ...p, strobes: s.strobes, path: s.path, get apex() { return s.apex }, T: 0 }; box = 'fly'; busy = 1; if (!isFree()) G.mode = 'fly'; S.cam.trauma = .4; S.cam.punch = 1; A.FX.launch(p.b, p.c); Snd.fire(speedOf(p).v / 25); navigator.vibrate?.(35); controls(); acts();
  }
  function on(k, d) {
    if (k === 'flash') Snd.flash(); if (k === 'level') G.cur.level = d.x;
    if (k === 'in') { G.cur.T = d.t; box = 'net'; G.drop = { x: d.x, y: d.y, v: 2.2, t: 0 }; A.net.k = 1; Snd.swish(); S.cam.punch = .6; finish('ok') }
    if (k === 'hit') { const x = G.cur.level, floor = d.label === 'floor'; G.cur.T = d.t; box = 'loose'; S.cam.trauma = floor ? .25 : .5; A.FX.dust(d.x, floor ? 0 : d.y); if (d.label === 'board') Snd.clang(); else Snd.bounce(); finish(floor ? (x == null ? 'low' : x < L.hoop ? 'near' : 'far') : d.label) }
  }
  function finish(kind) {
    const c = G.cur, landed = ['ok', 'near', 'far'].includes(kind), s = { a: c.a, b: c.b, c: c.c, ax: Phys.axis(c), k: Phys.top(c), x: landed ? c.level ?? L.hoop : null, kind, trail: c, lv: G.lv }; s.err = G.flag ? abs(G.flag.x - s.ax) : null; Chart.add(s);
    const miss = fill(T.fails[kind] || '', { k: f1(s.k), gap: s.x == null ? '' : f1(abs(s.x - L.hoop)) });
    if (isFree()) { if (kind === 'ok') { G.made++; Snd.cheer(.5) } text(kind === 'ok' ? UI.swish : miss, `最高點 (${f1(s.ax)}, ${f1(s.k)})`); wait(1.3, () => { G.trails.push(c); if (G.trails.length > 4) G.trails.shift(); sim?.free(); sim = box = G.cur = G.recoil = null; busy = 0; controls() }); return }
    G.shots.push(s); G.mode = 'after'; controls(); const peaked = s.ax <= c.path.at(-1).x; if (peaked) G.gap = { k: 0, a: G.flag.x, b: s.ax, y: s.k }; // 還沒飛到最高點就被擋下，就不畫對稱軸
    if (L.d.test) { wait(1.4, () => { G.mode = 'reveal'; text(s.err < .8 ? UI.guessedRight : fill(UI.guessedOff, { err: f1(s.err) }), UI.strobe); acts([UI.lampTop, b => lamp(b, 'hTo'), 'nudge'], [UI.lampSide, b => lamp(b, 'vTo'), 'nudge']) }); return }
    if (kind === 'ok') return win(s); G.lost++; text(miss);
    if (L.d.once) { wait(2.6, () => ending('dim')); return } L.fails++; const h = L.d.hints || []; wait(1, () => { $('sub').textContent = h[min(L.fails, h.length) - 1] || ''; G.mode = 'aim'; busy = 0; controls() });
  }

  // ---- 兩個影子 ----
  const shadowsOn = v => $('bShadow').setAttribute('aria-pressed', v), projOf = t => (G.proj ||= { h: 0, v: 0, hTo: 0, vTo: 0, of: t });
  function lamp(b, k) { projOf(G.cur)[k] = G.cur.strobes.length; b.disabled = true; b.classList.remove('nudge'); b.setAttribute('aria-pressed', true) }
  function projStep(dt) {
    const p = G.proj; if (!p) return; const t = p.of, n = t.strobes.length;
    for (const [k, to] of [['h', 'hTo'], ['v', 'vTo']]) if (p[k] < p[to]) { const was = floor(p[k]); p[k] = min(p[to], p[k] + dt * (p.quick ? 40 : 8)); if (floor(p[k]) > was && !p.quick) Snd.step(k === 'h' ? 523 : 260 + t.strobes[floor(p[k]) - 1].y * 24, .1) }
    if (p.h >= n && p.v >= n && !p.done) { p.done = true; if (G.mode === 'reveal') wait(.6, () => { G.gap = null; text(UI.shadows, UI.shadowsSub); p.demo = 0; p.loops = 0; $('time').hidden = false; acts([UI.toKnobs, () => go(G.lv + 1)]) }) }
    if (p.demo != null && !p.hand) { p.demo += dt * .8; if (p.demo >= t.T) { p.demo = 0; if (++p.loops >= 3) p.hand = true } $('scrub').value = p.demo / t.T * 1000 }
  }
  function toggleShadows() { const t = G.recall?.trail || G.cur || G.old; if (G.proj) { G.proj = null; shadowsOn(false) } else if (t?.T && box !== 'fly' && !$('bShadow').hidden) { Object.assign(projOf(t), { quick: true, hTo: t.strobes.length, vTo: t.strobes.length }); shadowsOn(true) } }

  // ---- 進球：把這一關一開始的曲線和進球的曲線疊在一起比 ----
  function win(s) {
    const d = L.d; G.mode = 'won'; G.made++; if (G.lv === LAST) return finale(); text(d.win, (abs(s.x - L.hoop) < .5 ? UI.swish : UI.rim) + (s.err < .3 ? UI.guessedRight : fill(UI.guessed, { err: f1(s.err) }))); wait(.3, () => { G.cheer = 1; Snd.cheer() }); wait(.8, () => { G.crowdTo = min(.85, G.made / LAST * .9) });
    wait(1.7, () => { G.cheer = 0; G.gap = null; G.flag = null; const name = q => d.free.split('').map(k => `${k}＝${show(k, q[k])}`).join('　'); G.reveal = { t: 0, list: [{ a: d.a, b: d.b, c: d.c }, s].map((p, i) => ({ p, pts: wholeCurve(p), text: name(p), x: Phys.axis(p), y: Phys.top(p), stop: i ? null : blockedAt(p) })) } });
    wait(3.6, () => acts([G.lv + 1 === LAST ? UI.last : UI.next, () => go(G.lv + 1)]));
  }
  function blockedAt(p) { const { block: k, beam: m } = L.d, R = Phys.R; if (k) { const x = k.x - .45, y = Phys.f(p, x); if (y < k.top + R) return { x, y } } if (m) for (let x = m.x0; x < m.x1; x += .1) { const y = Phys.f(p, x); if (y > m.y - R) return { x, y } } return null }
  function drawReveal(dt) {
    const r = G.reveal; if (!r) return; r.t += dt; const [q0, q1] = r.list, tight = abs(q0.x - q1.x) < 5 && abs(q0.y - q1.y) < 2.6;
    r.list.forEach((q, i) => { const t = r.t - i * .8, k = clamp(t / 1.1); if (t <= 0) return; A.curve(q.pts, k, { w: i ? 4.5 : 3, col: i ? A.WARM : A.AQUA, dash: i ? null : [9, 6] }); if (k < 1) return; if (!q.rung) { q.rung = 1; Snd.step(i ? 784 : 523) } A.vertex(q.x, q.y, (t - 1.1) * 2); if (q.stop) A.cross(q.stop.x, q.stop.y) });
    r.list.forEach((q, i) => { if (r.t - i * .8 < 1.1) return; const below = tight && q.y <= r.list[1 - i].y; A.tag(S.sx(q.x), S.sy(q.y) + (below ? 28 : -26) * S.V.f, q.text, { size: 19, bg: i ? '#ffd9a8' : A.AQUA }) });
  }

  // ---- 結局 ----
  function stats() { const ok = G.shots.filter(s => s.lv && s.kind === 'ok'); return { avg: ok.length ? ok.reduce((a, s) => a + s.err, 0) / ok.length : 9, lost: G.lost, first: G.shots[0]?.err ?? 0, last: G.shots.at(-1)?.err ?? 0 } }
  function finale() {
    const q = stats(), b = T.ends.best, best = q.avg <= b.err && q.lost <= b.lost && !G.tries; text(L.d.win); PG.stamp('hoop', { best }); G.cheer = 1; G.crowdTo = 1; Snd.cheer(1.4);
    wait(.8, () => { Snd.finale(); S.cam.fx = .7; S.cam.pushTo = S.still ? 0 : small ? .03 : .06; A.FX.confetti(-6, 46, best ? 130 : 40) }); wait(4.4, () => ending(best ? 'best' : 'good'));
  }
  function ending(k) {
    timers = []; const e = T.ends[k], q = stats(); G.mode = 'end'; body('end'); acts(); $('endT').textContent = e.title; $('endP').textContent = e.text; $('endC').append($('log')); $('bShadow').hidden = true; $('legend').textContent = ''; $('endF').innerHTML = `${T.formula}<br><em>對稱軸 x＝−b÷(2a)</em>　<em>最高點 c−b²÷(4a)</em>`; $('endF').hidden = k === 'dim';
    $('endS').innerHTML = [[UI.firstErr, f1(q.first) + ' 格'], [UI.lastErr, f1(q.last) + ' 格'], [UI.lost, q.lost + ' ' + UI.ball]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const home = document.createElement('a'); home.className = 'act alt'; home.href = $('bHome').href; home.textContent = $('bHome').textContent; const again = button(UI.replay, () => { store.set('run', (+store.get('run') || 0) + 1); start() }, 'alt');
    $('endB').replaceChildren(k === 'dim' ? button(UI.retry, () => { G.tries++; closeEnd(); go(LAST) }) : button(T.free, freePlay, 'alt'), again, home); $('end').hidden = false; $('end').scrollTop = 0; $('endB').firstChild.focus({ preventScroll: true });
  }
  function closeEnd() { $('end').hidden = true; document.body.insertBefore($('log'), $('panel')); S.cam.fx = .5; S.cam.pushTo = 0; G.cheer = 0 }

  // ---- 自由練習、封面、開始 ----
  function freePlay() {
    Snd.init(); closeEnd(); timers = []; G.moving = true; G.wipeTo = 1; G.onWipe = () => {
      G.moving = false; G.wipeTo = 0; Chart.clear(); const i = T.levels.findIndex(l => !l.block && !l.beam && !l.test); enter(max(0, i)); Object.assign(G, { mode: 'free', made: 0, trails: [], old: null, crowdTo: max(G.crowdTo, .5) }); body('free'); KS.forEach(k => lock(k, false)); $('bShadow').hidden = false;
      $('lv').textContent = T.free; text(UI.freeSay, UI.freeSub); acts([UI.wipe, () => { G.trails = []; G.old = null; G.proj = null; shadowsOn(false); Chart.clear() }, 'alt'], [UI.leave, title, 'alt']); controls();
    };
  }
  function title() { closeEnd(); G.tries = 0; G.trails = []; Chart.clear(); enter(0); G.mode = 'title'; body('title'); G.crowd = G.crowdTo = .07; $('bStart').focus({ preventScroll: true }) }
  function start() { Snd.init(); closeEnd(); Object.assign(G, { shots: [], lost: 0, made: 0, crowdTo: .07, tries: 0, trails: [] }); Chart.clear(); if (G.mode === 'title') { enter(0); G.hint = 2 } else { G.moving = false; go(0) } }

  // ---- 每一格 ----
  let rate = 1, last = 0, slow = 0, frames = 0, span = 0;
  function frame(now) {
    requestAnimationFrame(frame); const real = min(.1, (now - last) / 1000 || .016), dt = min(.05, real) * rate; last = now; G.t += dt; perf(real); for (const t of [...timers]) if ((t.t -= dt) <= 0 && timers.includes(t)) { timers.splice(timers.indexOf(t), 1); t.fn() } G.hint = max(0, G.hint - dt);
    if (G.wipeTo != null) { G.wipe += Math.sign(G.wipeTo - G.wipe) * min(abs(G.wipeTo - G.wipe), dt * 2.3); if (G.wipe >= 1 && G.onWipe) { const f = G.onWipe; G.onWipe = null; f() } if (G.wipe === G.wipeTo && !G.onWipe) G.wipeTo = null }
    if (G.press) { const p = G.press; p.t += dt; G.wind = ss(min(1, p.t / .42)); const n = floor(p.t / .055); if (n > p.n && p.t < .44) { p.n = n; Snd.crank(p.t) } if (p.t >= .42 && !p.held) fire() } else { G.wind = G.recoil == null ? max(0, G.wind - dt * 5) : 0; if (G.recoil != null) G.recoil += dt }
    $('ndl').setAttribute('transform', `rotate(${(-90 + 180 * clamp(G.wind * speedOf(G).v / 32)).toFixed(1)} 60 60)`);
    if (sim) { const near = box === 'fly' && L.d.once && sim.vy < 0 && sim.x > L.hoop - 5; G.air += dt; if (box !== 'net') sim.step(dt * (near && !S.still ? .34 : 1)); else { const b = G.drop; b.t += dt; b.v += 9.8 * dt; b.y -= b.v * dt; if (b.y < Phys.R) { b.y = Phys.R; if (b.v > 1.5) Snd.bounce(min(1, b.v / 16)); b.v *= -.6; if (abs(b.v) < 1) b.v = 0 } } } // 最後一球落下前慢下來
    A.net.k = max(0, A.net.k - dt * .9); projStep(dt); G.crowd = lerp(G.crowd, G.crowdTo, 1 - Math.exp(-dt * 1.4)); G.aim = lerp(G.aim, G.mode === 'aim' || isFree() ? 1 : 0, 1 - Math.exp(-dt * 9)); if (G.gap) G.gap.k = min(1, G.gap.k + dt * 1.8); if (G.flag) G.flag.drop = max(0, G.flag.drop - dt * 4.5); draw(dt);
  }
  function hopOf(b) { // 防守的人：算好時間起跳，球飛到面前時剛好跳到最高
    const reach = b.x / speedOf(G).vx, t = G.press ? G.press.t - .42 - reach : sim ? G.air - reach : -9; return max(0, 1 - (t / .75) ** 2);
  }
  function draw(dt) {
    const cover = G.mode === 'title', d = L.d, h = ring(), free = isFree(), cheer = G.cheer && !S.still; S.begin(dt, { crowd: G.crowd, cheer, bright: G.cheer }); if (!cover) { A.scoreboard(G.made, UI.made, G.reveal); A.axis() } if (d.beam && !free) A.beam(d.beam); A.hoop(h, true); A.team(h, cheer, G.proj); if (d.block && !cover) A.blocker(d.block, hopOf(d.block), G.mode !== 'aim' ? '' : fill(UI.reach, { top: d.block.top }));
    if (!cover && !d.once) { if (G.old && !G.reveal && G.old !== G.recall?.trail) A.trail(G.old, { old: 1, alpha: .85 }); if (G.recall) A.trail(G.recall.trail, { alpha: .92, k: .75 }) }
    if (free) G.trails.forEach(t => { A.trail(t, { old: 1 }); A.tag(S.sx(Phys.axis(t)), S.sy(Phys.top(t)) - 18 * S.V.f, KS.map(k => show(k, t[k])).join('，'), { size: 14 }) });
    if (G.cur) A.trail(G.cur, { now: box === 'fly' ? sim.t : null, alpha: G.reveal ? .22 : 1 }); drawReveal(dt); if (G.proj) A.shadows(G.proj.of, G.proj);
    if (!cover && !free && !G.reveal && G.mode !== 'end') { if (G.flag) A.flag(G.flag.x, { drop: G.flag.drop ** 2, text: G.mode === 'aim' && !G.gap ? fill(UI.guess, { x: G.flag.x }) : '' }); else if (canFlag()) { A.flag(2.6, { ring: 1, drop: G.hint > 0 && !S.still ? abs(Math.sin(G.t * 9)) * .25 : 0 }); guide() } }
    if (G.gap && !G.reveal && G.mode !== 'end') { A.vertex(G.gap.b, G.gap.y, G.gap.k, `最高點 (${f1(G.gap.b)}, ${f1(G.gap.y)})`); A.gapTape(G.gap.a, G.gap.b, '差 ' + f1(abs(G.gap.a - G.gap.b)) + ' 格', G.gap.k) }
    A.machine({ b: G.b, c: G.c, wind: G.wind, recoil: G.recoil, load: !sim, aim: cover ? 0 : G.aim, grabB: !cover && canTurn('b'), grabC: !cover && canTurn('c') }); if (box === 'net') A.ball(S.sx(G.drop.x), S.sy(G.drop.y), -3 * G.drop.t); else if (sim) A.ball(S.sx(sim.x), S.sy(sim.y), sim.a);
    A.hoop(h); if (!cover && !G.reveal && (G.mode === 'aim' || free)) A.goal(h); A.particles(dt); S.end({ wipe: G.wipe });
  }
  function guide() { // 前兩關用一隻游標示範怎麼拖旗子
    if (G.lv > 1 && !G.hint) return; const t = (G.t * .42) % 1.35; if (t > 1) return; const e = ss(t), x = lerp(S.sx(2.6), S.sx(12), e), y = S.sy(0) - 40 - Math.sin(e * Math.PI) * 60; X.save(); X.globalAlpha = Math.sin(t * Math.PI) * .95; X.translate(x, y); X.fillStyle = '#fff'; X.strokeStyle = A.INK; X.lineWidth = 2; X.beginPath(); [[0, 0], [0, 23], [6, 18], [10, 27], [14, 25], [10, 16], [18, 16]].forEach(p => X.lineTo(...p)); X.closePath(); X.fill(); X.stroke(); X.restore();
  }
  function perf(dt) { span += dt; frames++; if (span < 1.5) return; if (frames / span < 38 && !document.hidden) { if (++slow >= 2 && S.quality > .55) { S.quality = S.quality > .8 ? .75 : .55; slow = 0; layout() } } else slow = 0; span = frames = 0 } // 跑不順就降畫質

  // ---- 滑鼠、觸控、鍵盤 ----
  function grab(p) { // 抓到砲管後端就是轉 b，抓到升降架就是轉 c，其他地方是插旗
    const E = S.V.E, th = Math.atan(G.b); if (canTurn('b') && Math.hypot(p.x + 3.3 * E * Math.cos(th), p.y - G.c + 3.3 * E * Math.sin(th)) < 1.6 * E) return 'b';
    if (canTurn('c') && p.x > -2.4 * E && p.x < 1.5 * E && p.y < G.c - .4 && p.y > .4) return 'c'; return canFlag() && p.x > .8 ? 'flag' : null;
  }
  function input() {
    const c = $('cv'), at = e => S.toWorld(e.clientX, e.clientY);
    c.addEventListener('pointerdown', e => { Snd.init(); if (G.mode === 'title') return; const p = at(e), k = grab(p); e.preventDefault(); if (!k) return; c.setPointerCapture(e.pointerId); G.drag = { k, dy: G.c - p.y }; if (k === 'flag') { touched(); setFlag(p.x) } });
    c.addEventListener('pointermove', e => { const p = at(e), d = G.drag; if (!d) { const k = G.mode === 'title' ? null : grab(p); c.style.cursor = k === 'flag' ? 'crosshair' : k ? 'grab' : ''; return } if (d.k === 'b') { if (p.x < -.05) set('b', (p.y - G.c) / p.x) } else if (d.k === 'c') set('c', p.y + d.dy); else setFlag(p.x) });
    const up = () => { const d = G.drag; G.drag = null; if (d?.k === 'flag' && G.flag) { G.flag.drop = .6; Snd.plant(); A.FX.dust(G.flag.x, 0, 4) } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    for (const k of KS) { $('r-' + k).oninput = e => set(k, +e.target.value); $('d-' + k).querySelectorAll('.st').forEach(b => b.onclick = () => nudge(k, +b.dataset.s)) }
    const F = $('fire'); F.addEventListener('pointerdown', e => { e.preventDefault(); F.setPointerCapture(e.pointerId); press() }); F.addEventListener('pointerup', release); F.addEventListener('pointercancel', release); F.onclick = e => { if (!e.detail) { press(); release() } };
    const flagBy = v => { touched(); setFlag((G.flag?.x ?? 10) + v) }, KEYS = { ArrowLeft: () => flagBy(-.5), ArrowRight: () => flagBy(.5), a: () => nudge('a', 1), z: () => nudge('a', -1), ArrowUp: () => nudge('b', 1), ArrowDown: () => nudge('b', -1), c: () => nudge('c', 1), x: () => nudge('c', -1), p: toggleShadows };
    addEventListener('keydown', e => { if (G.mode === 'title' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === ' ' && !e.target.closest?.('button,a')) { e.preventDefault(); if (!e.repeat) press(); return } if (e.target.matches?.('input')) return; const m = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (m) { e.preventDefault(); Snd.init(); m() } });
    addEventListener('keyup', e => { if (e.key === ' ') release() }); addEventListener('blur', release); addEventListener('resize', () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 120) });
    $('scrub').oninput = e => { if (G.proj) { G.proj.hand = true; G.proj.demo = e.target.value / 1000 * G.proj.of.T } }; $('bShadow').onclick = () => { Snd.ui(); toggleShadows() }; $('bSound').onclick = () => document.body.classList.toggle('mute', !Snd.toggle()); $('bAgain').onclick = () => { Snd.ui(); title() }; $('bTeach').onclick = () => PG.openTeacher('hoop'); $('bStart').onclick = start; $('bFree').onclick = freePlay;
    Chart.init($('chart'), p => { if (L.d.once || !(G.mode === 'aim' || isFree())) return; G.recall = p; if (G.proj) { G.proj = null; shadowsOn(false) } });
  }

  // ---- 把 data.js 的文字放進畫面 ----
  document.title = T.title; $('title').querySelector('h1').textContent = T.title; $('title').querySelector('i').textContent = T.tag; $('intro').replaceChildren(...T.intro.map(t => { const s = document.createElement('span'); s.textContent = t; return s })); $('bStart').textContent = T.start; $('bFree').textContent = T.free;
  $('knobs').innerHTML = KS.map(k => { const r = T.knobs[k]; return `<div class="dial" id="d-${k}"><label for="r-${k}">${k}<small>${r.name}</small></label><output id="o-${k}"></output><div class="row"><button class="st" data-s="-1" aria-label="${k} 變小">−</button><input id="r-${k}" type="range" min="${r.min}" max="${r.max}" step="${r.step}"><button class="st" data-s="1" aria-label="${k} 變大">＋</button></div><p class="lock">鎖住</p></div>` }).join('');
  X = S.init($('cv')); A.init(X); input(); layout(); title(); document.fonts?.ready.then(layout); requestAnimationFrame(t => { last = t; frame(t) });

  // 測試用：看狀態、把時間加快、直接進某一關
  window.__test = { set rate(v) { rate = v }, G, get L() { return L }, world, enter, stats, state: () => ({ mode: G.mode, lv: G.lv, a: G.a, b: G.b, c: G.c, flag: G.flag?.x, lost: G.lost, busy, hoop: L.hoop, say: $('say').textContent, sub: $('sub').textContent, shots: G.shots.map(s => ({ kind: s.kind, x: s.x, err: s.err })) }) };
})();
