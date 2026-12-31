// 流程：封面 → 七關 → 結局；自由試射場。教學內容都在 data.js。
(() => {
  const $ = id => document.getElementById(id), T = DATA, W = T.talk, A = Actors, S = Scene, { lerp, clamp, ss } = S, { max, min, abs, round, floor } = Math, f1 = v => (+v).toFixed(1), store = { get(k) { try { return localStorage.getItem('airdrop.' + k) } catch { } }, set(k, v) { try { localStorage.setItem('airdrop.' + k, v) } catch { } } };
  const say = (t, d) => t.replace(/\{(\w+)\}/g, (_, k) => d?.[k] ?? '');
  const G = { mode: 'title', lv: 0, deg: 45, speed: 20, flag: null, wind: 0, light: 0, lit: 0, all: 0, shots: [], lost: 0, finalTry: 0, proj: null, old: null, cur: null, recall: null, wipe: 0, t: 0, slow: 1, drag: null, recoil: null, fog: 0, aim: 1, planet: T.planets[0], air: false, freeTrails: [] };
  let Q = null, run = T.runs[0], k0 = 1, L = null, X, sim = null, box = null, after = 0, timers = [], small = false;
  document.body.classList.toggle('mute', !Snd.on); S.still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 版面 ----
  function layout() {
    const w = innerWidth, h = innerHeight, port = h > w; small = port; let v;
    if (port) { const u = clamp(w / 430, .8, 1.6), hud = 362 * u; v = { w: 50, left: 5.4, up: 26, down: 12.5, h: h - hud } } else v = { w: 56, left: 8, up: h < 480 ? 34 : 33, down: h < 480 ? 13 : 11.4, h };
    S.layout(w, h, devicePixelRatio || 1, v); Chart.resize();
  }

  // ---- 關卡 ----
  const GX = { yard: 23, tree: 22, terrace: 27.4 }, SEED = { yard: 0, tree: 3, terrace: 5 };
  function makeLevel(i) {
    const d = T.levels[i], h = (d.height || 0) * k0, goal = d.goal === 'final' ? run.finals[G.finalTry % run.finals.length] : d.goal, v0 = run.speed;
    let limit = d.limit; if (limit && k0 !== 1) limit = Math.ceil(Math.sqrt(T.gravity * (goal - d.half / 2) * k0) * 2) / 2 + .1; // 力道以 0.5 為一格，換組時確定還過得了，角度也留有餘裕
    return { d, i, v: v0, h, gx: GX[d.site] * k0, goal: goal ? { x: goal * k0, half: d.half * k0 } : null, limit, tree: d.site === 'tree' ? { x: 26 * k0, h: 7 * k0 } : null, strobe: T.strobe * v0 / 20, fails: 0, frozen: false };
  }
  const world = () => { const s = [{ label: 'cliff', ground: true, x0: L.gx, x1: 900, top: L.h - .45, bottom: L.h - 60 }, { label: 'near', x0: -80, x1: S.cliffX(), top: S.nearTop(), bottom: -60 }, { label: 'wall', x0: -80, x1: S.wallX(), top: 90, bottom: -60 }]; if (L.tree) s.push({ label: 'tree', x0: L.tree.x - .4, x1: L.tree.x + .4, top: L.tree.h, bottom: -.45 }); return { solids: s, land: L.h, waterY: S.waterY() - .3 } };
  const netHalf = () => T.net * (1 + min(3, floor(L.fails / 3)) * .3);
  const vars = o => ({ goal: L.goal ? f1(L.goal.x) : '', limit: L.limit ? f1(L.limit) : '', h: f1(L.h), a: '', b: '', ...o });
  function site(d, extra) { S.setSite({ site: d.site, gx: L.gx, s0: 1, h: L.h, dusk: d.dusk, tree: L.tree, seed: SEED[d.site], ...extra }); Snd.ambient(d.rain) }
  function enter(i, quick) {
    G.lv = i; L = makeLevel(i); const d = L.d; clearTimers(); sim?.free(); sim = box = null; G.flag = null; G.cheer = 0; G.cur = G.old = G.recall = null; G.proj = null; G.reveal = null; G.fog = 0; G.slow = 1; G.fan = null; G.err = null; A.FX.clear(); A.net.sag = A.net.load = A.net.vs = 0; A.net.hold = false; S.cam.zoomTo = 1; S.cam.pushTo = 0;
    G.deg = d.angle === 'free' ? d.start : d.angle === 'first' ? run.first : d.angle; G.speed = run.speed; site(d);
    A.crew.forEach((c, n) => c.x = home(n)); Chart.fold = false; $('bFold').setAttribute('aria-pressed', false); Chart.select(null); Chart.main = run.speed; Chart.gravity = T.gravity; Chart.line = L.goal && !L.h && d.speed !== 'free' ? L.goal.x : null; $('scrub').value = 0;
    lock('dAngle', d.angle !== 'free'); lock('dSpeed', d.speed !== 'free'); if (d.speed === 'free') { $('rSpeed').min = 12; $('rSpeed').max = 22 } G.mode = 'aim'; body('aim'); $('time').hidden = true; $('plate').classList.toggle('left', d.site === 'terrace'); $('freeBar').hidden = true; $('bShadow').hidden = i < 1 || d.once; $('bFold').hidden = i < 4; $('bErase').hidden = i < 2; shadowsBtn(false); legend();
    $('lv').textContent = `${d.name}　${d.goods}` + (L.goal ? `　${f1(L.goal.x)} 公尺` : ''); text(say(d.say, vars()), say(d.sub, vars())); acts(); controls(); Snd.radio();
  }
  const home = n => L.gx + 10 * k0 + n * 1.35 * (small ? 1.4 : 1), lock = (id, v) => { $(id).classList.toggle('locked', v); $(id).querySelector('input').disabled = v };
  function legend() { $('legend').textContent = L.d.once && small ? '' : { 0: '', 4: '△ 高處', 5: '□ 別的力道' }[L.i] || (L.i > 1 && !small ? '● 落點　旗 你猜的' : '') }
  const body = m => { document.body.className = document.body.className.replace(/m-\w+/g, '').trim() + ' m-' + m };
  function text(a, b = '') { $('say').textContent = a; $('sub').textContent = b; $('live').textContent = a + ' ' + b }
  function acts(...list) { $('acts').replaceChildren(...list.map(([t, fn, c = '']) => { const b = document.createElement('button'); b.className = 'act ' + c; b.textContent = t; b.onclick = () => { Snd.init(); Snd.ui(); fn(b) }; return b })) }
  const wait = (s, fn) => timers.push({ t: s, fn }), clearTimers = () => timers = [];
  function go(i) { if (G.moving) return; G.moving = true; acts(); G.wipeTo = 1; G.onWipe = () => { enter(i); G.wipeTo = 0; G.moving = false } }

  // ---- 控制 ----
  const canAim = () => G.mode === 'aim' || G.mode === 'free', canFlag = () => (G.mode === 'aim' && !L.d.fog) || G.mode === 'freeze';
  function setDeg(v) { if (!canAim() || (G.mode === 'aim' && L.d.angle !== 'free')) return; const [a, b] = T.angleRange; v = clamp(round(v), a, b); if (v === G.deg) return; G.deg = v; Snd.tick(); touched(); controls() }
  function setSpeed(v) { if (!canAim() || (G.mode === 'aim' && L.d.speed !== 'free')) return; const r = $('rSpeed'); v = clamp(round(v * 2) / 2, +r.min, +r.max); if (v === G.speed) return; G.speed = v; Snd.crank(v / 25); touched(); controls() }
  function setFlag(x) { if (!canFlag()) return; const hi = (S.size.W - S.V.ox) / S.S - 1; x = clamp(round(x * 10) / 10, L.gx + .4, hi); const was = G.flag; G.flag = { x, drop: was ? was.drop : 1, tick: floor(x) }; if (was && was.tick !== G.flag.tick) Snd.tick(); G.err = null; controls() }
  function touched() { if (G.mode === 'freeze') return; if (box && after <= 0) clearShot(); G.err = null }
  function controls() {
    $('oAngle').textContent = round(G.deg) + '°'; $('rAngle').value = G.deg; $('oSpeed').textContent = Number.isInteger(G.speed) ? G.speed : f1(G.speed); $('rSpeed').value = G.speed; Chart.deg = canAim() ? G.deg : null;
    const s = fireState(); $('fireT').textContent = s[1]; $('fire').setAttribute('aria-disabled', !s[0]);
    const k = L?.limit && G.mode !== 'free' ? L.limit / 25 : 0; $('lim').setAttribute('d', k ? arc(k, 1) : '');
  }
  const arc = (a, b) => { const p = t => { const q = Math.PI * (1 - t); return `${(60 + 41 * Math.cos(q)).toFixed(1)} ${(60 - 41 * Math.sin(q)).toFixed(1)}` }; return `M${p(a)}A41 41 0 0 1 ${p(b)}` };
  function fireState() {
    if (G.mode === 'free') return [!sim, '發射']; if (G.mode === 'freeze') return [!!G.flag, G.flag ? '繼續' : '先插旗']; if (G.mode !== 'aim') return [false, '發射']; if (after > 0) return [false, '發射']; if (!G.flag && !L.d.fog) return [false, '先插旗']; return [true, '發射'];
  }
  function press() { Snd.init(); if (G.press) return; if (!fireState()[0]) { if (canFlag() && !G.flag) { G.hint = 1.6; Snd.tick() } return } if (G.mode === 'freeze') { thaw(); return } touched(); if (box) clearShot(); G.press = { held: true, t: 0, n: 0 }; $('fire').classList.add('press') }
  const release = () => { if (G.press) G.press.held = false; $('fire').classList.remove('press') };

  // ---- 發射 ----
  function clearShot() { if (sim) sim.free(); sim = box = null; G.recoil = null; G.cur && (G.old = G.cur); G.cur = null; A.net.sag = A.net.load = A.net.vs = 0; G.proj = null; shadowsBtn(false) }
  function fire() {
    G.press = null; if (G.old) G.old.fade = 0; G.recall = null; Chart.select(null); G.recoil = 0; G.err = null; shadowsBtn(false); G.proj = null;
    const free = G.mode === 'free', g = free ? G.planet.g : T.gravity, v = G.speed, deg = G.deg, rho = free && G.air ? G.planet.airDensity : 0, tf = Phys.timeTo(v, deg, g, L.h) || 3, spin = (max(1, round(tf * 1.9 / (Math.PI / 2))) * Math.PI / 2 + .12) / tf, strobe = free ? (tf > 7 ? 1 : .25) : L.strobe;
    sim = Phys.shot({ v, deg, g, rho, strobe, spin, world: world(), on }); G.cur = { deg, v, g, rho, spin, strobe, strobes: sim.strobes, path: sim.path, get apex() { return sim2.apex }, T: 0 }; const sim2 = sim;
    box = { s: sim, mode: 'fly', a: 0 }; G.fast = free ? max(1, tf / 6) : 1; if (!free) G.mode = 'fly'; else { const R = v * v / g * (deg > 45 ? 1 : 1) * Math.abs(Math.sin(2 * deg * Phys.DEG)), hh = (v * Math.sin(deg * Phys.DEG)) ** 2 / 2 / g; const V = S.V; S.cam.zoomTo = min(1, (S.size.W - V.ox - 60) / ((R + 4) * V.S), (V.oy - (hh > 21 ? (small ? 250 : 262 * V.f) : 60)) / ((hh + 1) * V.S)); S.cam.zoomTo = max(.09, min(S.cam.zoomTo, ...G.freeTrails.map(t => t.zoom))); G.cur.zoom = S.cam.zoomTo }
    if (!free && L.d.fog) sim.pauseAt = L.strobe * 4; S.cam.trauma = .75; S.cam.punch = 1; S.scare(); A.FX.launch(deg); Snd.fire(v / 25); navigator.vibrate?.(35); controls(); if (!free) text($('say').textContent); acts();
  }
  function on(k, d) {
    if (k === 'flash') { Snd.flash(); G.now = d.t; if (G.mode === 'fly' && L.d.fog && !L.frozen) { if (!G.proj) G.proj = { h: 0, v: 0, hTo: 0, vTo: 0 }; G.proj.hTo = G.proj.vTo = sim.strobes.length } return }
    if (k === 'pause') { G.mode = 'freeze'; L.frozen = true; text(L.d.freeze, L.d.freezeSub); Snd.freeze(); Snd.hush(.35); G.hint = 1.6; controls(); return }
    if (k === 'level') { G.cur.T = d.t; G.cur.level = d; return }
    if (k === 'land') {
      G.cur.T = d.t; G.cur.end = d; if (G.mode === 'free') { Snd.thud(); S.cam.trauma = .4; A.FX.dust(d.x, d.y, 14, 4); after = 2.2; freeDone(d); return }
      const err = abs(d.x - G.flag.x), inNet = err <= netHalf() + .02, fast = L.limit && d.speed > L.limit; G.err = { k: 0, a: G.flag.x, b: d.x };
      if (inNet && !fast) { const ok = !L.goal || abs(d.x - L.goal.x) <= L.goal.half + .001; box = { s: sim, mode: 'net', x: d.x, a: sim.a, t: 0 }; A.net.hold = false; A.net.vs = d.vy * -.35; A.net.load = A.netH() * .4; Snd.caught(); S.cam.trauma = .3; S.cam.punch = .5; navigator.vibrate?.(20); finish(ok ? 'ok' : 'wrong', d.x, err, d); return 'caught' }
      box.mode = 'tumble'; box.cracked = T.breaks; Snd.thud(); T.breaks && Snd.crack(); S.cam.trauma = .55; A.FX.dust(d.x, d.y, 16, 5); wait(.02, () => T.breaks && sim?.burst(fast ? 7 : 5)); finish(fast ? 'fast' : 'miss', d.x, err, d); return;
    }
    if (k === 'crash') { G.cur.T = d.t; G.cur.end = d; box.mode = 'tumble'; box.cracked = T.breaks; S.cam.trauma = .8; S.cam.punch = .6; if (d.label === 'tree') { A.FX.leaves(d.x, d.y); Snd.leaves(); T.breaks && Snd.crack() } else { A.FX.rockHit(d.x + .4, d.y); T.breaks && Snd.crack(); Snd.thud() } wait(.02, () => T.breaks && sim?.burst(5)); const lv = G.cur.level; if (G.mode !== 'free') { if (lv && d.label !== 'tree') finish('river', lv.x, G.flag ? abs(lv.x - G.flag.x) : null, d); else finish(d.label === 'tree' ? 'tree' : 'cliff', d.x, G.flag ? abs(d.x - G.flag.x) : null, d) } else { after = 1.6; freeDone(d, true) } return }
    if (k === 'splash') { A.FX.splash(d.x, d.y); Snd.splash(); S.cam.trauma = .35; box = { s: sim, mode: 'sunk' }; if (G.mode === 'fly') { const x = d.level ? d.level.x : d.x; G.cur.T = G.cur.T || sim.t; finish('river', x, G.flag ? abs(x - G.flag.x) : null, d) } else if (G.mode === 'free') { after = 1.2; freeDone(d.level || d, false, true) } }
  }
  function record(kind, x, err) { const p = { deg: G.cur.deg, v: G.cur.v, h: L.h, y: x, guess: G.flag?.x ?? null, kind: kind === 'tree' || kind === 'cliff' ? 'x' : '', main: G.cur.v === run.speed && !L.h, trail: G.cur, err, lv: L.i, ok: kind === 'ok' }; G.shots.push(p); Chart.add(p); Chart.fit(); return p }
  function finish(kind, x, err, d) {
    record(kind, x, err); G.slow = 1; S.cam.pushTo = 0; const q = vars({ x: f1(x), err: f1(err ?? 0), v: f1(d.speed ?? 0), gap: f1(max(.1, L.h - (d.y ?? 0))) }); G.landed = { x, speed: d.speed, kind }; G.mode = 'after'; controls(); if (G.proj) G.proj.hTo = G.proj.vTo = G.cur.strobes.length; $('plate').classList.toggle('left', L.d.site === 'terrace');
    if (L.d.test) { after = .9; wait(1.5, () => { G.mode = 'reveal'; text(say(kind === 'ok' ? W.hit : W.off, q), W.ghosts); acts([W.lampTop, b => lampH(b), 'nudge'], [W.lampSide, b => lampV(b), 'nudge']) }); return }
    if (kind === 'ok') { win(err); return } if (kind !== 'wrong') G.lost++;
    text(say(T.fails[kind], q), ''); after = 1.1;
    if (L.d.once) { S.cam.pushTo = 0; wait(3, () => ending('dim')); return }
    L.fails++; wait(.9, () => { const h = L.d.hints || []; $('sub').textContent = say(h[min(L.fails, h.length) - 1] || '', vars()); if (L.fails && L.fails % 3 === 0) $('sub').textContent += W.wider }); wait(after, () => { G.mode = 'aim'; after = 0; if (kind === 'wrong') { clearShot() } controls() });
  }

  // ---- 兩個影子 ----
  const projInit = t => { if (!G.proj) G.proj = { h: 0, v: 0, hTo: 0, vTo: 0 }; G.proj.of = t; return G.proj };
  function lampH(b) { const p = projInit(G.cur); p.hTo = G.cur.strobes.length; b.disabled = true; b.classList.remove('nudge'); b.setAttribute('aria-pressed', true) }
  function lampV(b) { const p = projInit(G.cur); p.vTo = G.cur.strobes.length; b.disabled = true; b.classList.remove('nudge'); b.setAttribute('aria-pressed', true) }
  function projStep(dt) {
    const p = G.proj; if (!p) return; const t = p.of || G.cur; if (!t) return; const n = t.strobes.length;
    for (const [k, K] of [['h', 'hTo'], ['v', 'vTo']]) if (p[k] < p[K]) { const was = floor(p[k]); p[k] = min(p[K], p[k] + dt * (p.quick ? 40 : G.mode === 'reveal' ? 7 : 14)); const i = floor(p[k]); if (i > was && G.mode === 'reveal' && !p.quick) { const s = t.strobes[i - 1]; Snd.step(k === 'h' ? 523 : 260 + s.y * 34, k === 'h' ? .1 : .09) } }
    if (G.mode === 'reveal' && L.d.test && p.h >= n && p.v >= n && !p.done) { p.done = true; p.num = true; p.auto = 0; wait(.7, () => { text(W.shadows, W.shadowsSub); p.demo = 0; p.loops = 0; $('time').hidden = false; acts([L.d.next, () => go(1)]) }) }
    if (p.h >= n && p.v >= n) p.num = true;
    if (p.demo != null && !p.hand) { p.demo += dt * .8; $('scrub').value = p.demo / t.T * 1000; if (p.demo >= t.T) { p.demo = 0; if (++p.loops >= 3) p.hand = true } }
  }
  function shadowsBtn(v) { $('bShadow').setAttribute('aria-pressed', v) }
  function toggleShadows() { const t = G.recall?.trail || G.cur || G.old; if (G.proj) { G.proj = null; shadowsBtn(false); return } if (!t || !t.T || G.mode === 'fly') return; const p = projInit(t); p.quick = true; p.hTo = p.vTo = t.strobes.length; shadowsBtn(true) }

  // ---- 過關 ----
  function win(err) {
    const d = L.d, pts = err <= .5 ? 6 : err <= 1 ? 5 : err <= 1.5 ? 4 : 3; G.mode = 'won'; G.cheer = 0; S.cam.pushTo = d.once ? 0 : .02;
    if (d.once) { finale(); return }
    text(say(d.win, { ...vars(), ...twin() }), say(err < .05 ? W.exact : err <= .5 ? W.close : W.near, { err: f1(err) }));
    wait(.9, () => { G.cheer = 1; Snd.cheer() }); wait(1.3, () => { G.light += pts / 30 * .74 }); const nx = () => acts([d.next, () => go(L.i + 1)]);
    if (d.site === 'tree') { wait(1.6, () => { G.reveal = { k: 'twin', t: 0, ...twin() }; $('bFold').hidden = false; Chart.fold = true; $('bFold').setAttribute('aria-pressed', true) }); wait(4.6, nx) } else if (d.height) { wait(1.6, fan); wait(5, nx) } else wait(2.2, nx);
  }
  const twin = () => { const a = round(G.cur?.deg ?? 60); return { a: min(a, 90 - a), b: max(a, 90 - a) } };
  const theory = (v, deg, n = 70) => { const tf = Phys.timeTo(v, deg, T.gravity, 0), o = []; for (let i = 0; i <= n; i++) o.push(Phys.at(v, deg, T.gravity, tf * i / n)); return o };
  function fan() { // 同樣力道、各種角度，看誰能落在台地上最遠
    const list = []; const best = Phys.bestAngle(run.speed, T.gravity, L.h); for (const deg of [35, 40, 45, 50, best, 58, 62]) { const o = []; let ok = false; for (let t = 0; t < 6; t += .02) { const p = Phys.at(run.speed, deg, T.gravity, t), vy = run.speed * Math.sin(deg * Phys.DEG) - T.gravity * t; if (p.x > L.gx - .4 && p.y < L.h && !(vy < 0 && p.x > L.gx + .1)) { o.push(p); break } if (vy < 0 && p.y <= L.h && p.x >= L.gx) { o.push({ x: p.x, y: L.h }); ok = true; break } if (p.y < -2) break; o.push(p) } list.push({ deg, o, ok, best: deg === best, k45: deg === 45 }) } G.reveal = { k: 'fan', t: 0, list };
  }
  function drawReveal(dt) {
    const r = G.reveal; if (!r) return; r.t += dt;
    if (r.k === 'twin') { for (const [deg, i] of [[r.a, 0], [r.b, 1]]) { const c = r[i] || (r[i] = theory(run.speed, deg)), tf = Phys.timeTo(run.speed, deg, T.gravity), k = clamp(r.t * 1.15 / tf), e = A.curve(c, k, { w: 3.5, col: i ? A.PALE : A.AQUA }); if (k < 1) A.crate(S.sx(e.x), S.sy(e.y), r.t * 2.4); const m = c[round(c.length * .5)]; if (r.t > .9) A.tag(S.sx(m.x), S.sy(m.y) - 20 * S.V.f, deg + '°', { size: 22, bg: i ? A.PALE : A.AQUA }); if (k >= 1 && !r['s' + i]) { r['s' + i] = 1; Snd.step(i ? 784 : 523) } } if (r.t > 1.6 && L.tree) { const lo = r[0].find(p => p.x > L.tree.x - .4); if (lo.y < L.tree.h) A.cross(lo.x, lo.y) } }
    else for (const [i, q] of r.list.entries()) { const k = clamp((r.t - i * .16) / .9); if (!k) continue; const e = A.curve(q.o, k, { w: q.best ? 4.5 : q.k45 ? 3 : 1.6, col: q.best ? A.PALE : q.k45 ? A.AQUA : A.PAPER, alpha: q.best || q.k45 ? 1 : .5, dash: q.k45 ? [8, 6] : null }); if (k >= 1) { if (!q.s) { q.s = 1; Snd.step(300 + q.deg * 8, .06) } if (!q.ok && q.k45) A.cross(e.x, e.y); if (q.best) { const m = q.o[q.o.length * .42 | 0]; A.tag(S.sx(m.x) - 26, S.sy(m.y) - 20, round(q.deg) + '°', { size: 24, bg: A.PALE }) } if (q.k45) { const m = q.o[q.o.length * .6 | 0]; A.tag(S.sx(m.x), S.sy(m.y) + 24, '45°', { size: 20, bg: A.AQUA }) } } }
  }

  // ---- 結局 ----
  function stats() { const by = {}; for (const s of G.shots) if (s.err != null) by[s.lv] = s; const ds = Object.entries(by).filter(([l, s]) => +l > 0 && s.ok).map(([, s]) => s.err), f = G.shots.find(s => s.err != null); return { avg: ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : 9, sent: ds.length, lost: G.lost, first: f?.err ?? 0, last: G.shots.at(-1)?.err ?? 0 } }
  function finale() {
    const q = stats(), best = q.avg <= T.ends.best.err && q.lost <= T.ends.best.lost && !G.finalTry; text(L.d.win, ''); Snd.hush(.2); G.best = best && !G.finalTry; store.set('done', 1); PG.stamp('airdrop', { best });
    wait(1.5, () => { text(L.d.finale); if (L.d.engine) Snd.engine() }); wait(3.5, () => { G.allTo = 1; Snd.finale(); Snd.hush(1); S.cam.fx = .78; S.cam.fy = .72; S.cam.pushTo = small ? .04 : .09 }); wait(4.6, () => { G.cheer = 2; Snd.cheer(); body('end'); if (best) A.FX.motes(L.gx, L.gx + 24, 0, 13, 60) }); wait(9.2, () => ending(best ? 'best' : 'good'));
  }
  function ending(k) {
    clearTimers(); const e = T.ends[k], q = stats(); G.endK = k; G.mode = 'end'; body('end'); acts(); G.proj = null; if (k === 'dim') { Snd.hush(.6) }
    $('endT').textContent = e.title; $('endP').textContent = e.text; $('endC').append($('log')); $('bShadow').hidden = true; $('bFold').hidden = false; $('bErase').hidden = true; $('legend').textContent = '';
    $('endF').innerHTML = `${T.formula}<br><em>距離 ＝ 力道² × sin（2 × 角度）÷ 重力</em>`; $('endF').hidden = k === 'dim';
    $('endS').innerHTML = [[W.first, f1(q.first) + ' 公尺'], [W.last, f1(q.last) + ' 公尺'], [W.lost, q.lost + ' ' + W.lostUnit]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const b = (t, fn, c = '') => { const x = document.createElement('button'); x.className = 'act ' + c; x.textContent = t; x.onclick = () => { Snd.ui(); fn() }; return x };
    const back = b('再玩一次', () => { store.set('run', (+store.get('run') || 0) + 1); start() }, 'alt'), fr = b(T.free, free, 'alt'), h = document.createElement('a'); h.className = 'act alt'; h.href = '../../index.html'; h.textContent = '回遊樂場';
    $('endB').replaceChildren(...(k === 'dim' ? [b(W.retry, () => { G.finalTry++; closeEnd(); go(T.levels.length - 1) })] : []), ...(k === 'dim' ? [b(Y.open, why, 'alt'), back, h] : [b(Y.open, why), fr, back, h])); $('end').hidden = false; $('end').scrollTop = 0; Chart.line = null; Chart.deg = null; Chart.select(null); requestAnimationFrame(() => { Chart.resize(); Chart.curve = k !== 'dim' }); $('endB').firstChild.focus({ preventScroll: true });
  }
  function closeEnd() { $('why').hidden = true; Q = null; $('end').hidden = true; document.body.insertBefore($('log'), $('panel')); Chart.curve = false; requestAnimationFrame(Chart.resize); S.cam.fx = .5; S.cam.fy = .6; S.cam.pushTo = 0; G.allTo = 0; G.all = 0; G.cheer = 0 }

  // ---- 結局以後：怎麼會落在那裡 ----
  // 一次只換一個條件，兩箱同時飛。左下的長方形寬是橫向速度、高是飛行時間，面積就是飛了多遠
  const Y = T.why, COL = [A.AQUA, A.PALE, '#a9c4ea'], num1 = v => (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '');
  function why() {
    Snd.init(); const k = G.endK; closeEnd(); clearTimers(); G.moving = true; G.wipeTo = 1;
    G.onWipe = () => { G.moving = false; G.wipeTo = 0; enter(5); L.goal = L.limit = null; Object.assign(G, { mode: 'why', endK: k, landed: null }); body('why'); $('plate').classList.remove('left'); $('lv').textContent = Y.open; $('why').hidden = false; $('whyT').textContent = Y.chart; $('whyU').textContent = Y.cell; G.asked = []; ask(0) };
  }
  function whyOut() { G.moving = true; G.wipeTo = 1; G.onWipe = () => { const k = G.endK; G.moving = false; G.wipeTo = 0; if (!k) return title(); closeEnd(); enter(T.levels.length - 1); if (k !== 'dim') { G.allTo = G.all = 1; G.cheer = 2; S.cam.fx = .78; S.cam.fy = .72; S.cam.pushTo = small ? .04 : .09 } ending(k) } }
  function flight(o) { // 先用同一套物理算完整發，再照時間重播，兩箱才會真的同時
    const v = run.speed * (o.k || 1), r = Phys.run({ v, deg: o.deg, g: T.gravity, rho: o.air ? T.planets[0].airDensity : 0, strobe: L.strobe, spin: 1.7, world: world() }), s = r.s, e = s.level, p = s.path, vx = []; for (let i = 0; i < e.t * 120; i += 4) { const j = min(p.length - 2, i); vx.push([(p[j + 1].x - p[j].x) * 120, i / 120]) } vx.push([e.vx, e.t]); if (!o.air) vx.forEach(q => q[0] = v * Math.cos(o.deg * Phys.DEG)); s.free();
    return { ...o, v, x: e.x, T: e.t, end: max(e.t, s.t), wet: !r.land, path: p, strobes: s.strobes.filter(q => q.t < e.t + .001), vx };
  }
  function ask(i) { const d = Y.list[i]; Q = { i, d, t: -1, added: false }; Q.shots = d.shots.map(flight); G.deg = d.shots[0].deg; whyTabs(); text(say(d.say, vars()), d.sub); acts(...d.pick.map((p, n) => [p, () => launch(n), 'alt'])) }
  const whyTabs = () => $('whyTabs').replaceChildren(...Y.list.map((d, j) => { const b = document.createElement('button'); b.textContent = d.tab; b.setAttribute('aria-pressed', j === Q.i); b.onclick = () => { Snd.ui(); ask(j) }; return b }));
  function launch(n) { if (n != null) Q.pick = n; Q.t = 0; Q.fin = false; Q.shots.forEach(s => s.down = s.sunk = false); acts(); text($('say').textContent); Snd.fire(.8); S.cam.trauma = .5; S.scare(); for (const s of Q.shots) A.FX.launch(s.deg) }
  function whyDone() {
    const d = Q.d, q = { d: num1(abs(Q.shots[0].x - Q.shots[1].x)) }, more = d.more && !Q.added, nx = Y.list[Q.i + 1]; Q.fin = true; Snd.step(784, .1); G.asked[Q.i] = true;
    text(Q.added ? d.moreThen : (Q.pick == null ? '' : Q.pick === d.ok ? Y.right : Y.wrong) + say(d.then, q), say(Q.added ? d.moreSub : d.thenSub, q));
    const back = [G.endK ? Y.back : Y.home, whyOut, nx ? 'alt' : ''], add = [say(Y.add, d.more), () => { Q.added = true; Q.shots.push(flight(d.more)); launch() }];
    acts(...(more ? [add] : []), ...(nx ? [[d.next, () => ask(Q.i + 1), more ? 'alt' : '']] : [back]), [Y.again, () => launch(), 'alt'], ...(nx ? [back] : []));
  }
  function drawWhy(dt) {
    const gy = -.45, V = S.V, f = V.f; if (Q.t >= 0) Q.t += dt * .62; const n = Q.shots.length;
    Q.shots.forEach((s, j) => {
      if (Q.t < 0) return; const t = min(Q.t, s.T), col = COL[j], lane = S.sy(gy) - (8 + j * 9) * f;
      A.curve(s.path.slice(0, Math.ceil(s.T * 120) + 1), t / s.T, { w: 2.6, col });
      for (const p of s.strobes) if (p.t <= Q.t) { A.crate(S.sx(p.x), S.sy(p.y), p.t * 1.7, { ghost: 1, fill: col, k: .72, alpha: .92 }); X.fillStyle = A.INK; X.fillRect(S.sx(p.x) - 5 * f, lane - 4 * f, 10 * f, 8 * f); X.fillStyle = col; X.fillRect(S.sx(p.x) - 3.6 * f, lane - 2.6 * f, 7.2 * f, 5.2 * f) }
      if (Q.t < s.end || !s.wet) { const p = s.path[min(s.path.length - 1, round(Q.t * 120))]; A.crate(S.sx(p.x), S.sy(p.y), Q.t < s.T ? Q.t * 1.7 : 0) } else if (!s.sunk) { s.sunk = true; const p = s.path.at(-1); A.FX.splash(p.x, p.y); Snd.splash() }
      if (Q.t >= s.T && !s.down) { s.down = true; if (!s.wet) { Snd.thud(.6); A.FX.dust(s.x, 0, 12, 4); S.cam.trauma = .3 } Snd.step(440 + j * 120, .1) }
    });
    Q.shots.forEach((s, j) => { if (Q.t < s.T) return; A.tag(S.sx(s.x), S.sy(1.8) - (n - 1 - j) * 30 * f, `${label(s)}　${num1(s.x)} 公尺`, { size: 19, bg: COL[j] }) });
    if (Q.t < 0) for (const g of new Set(Q.shots.map(s => s.deg))) A.tag(S.sx(0) + 5.6 * S.S * V.E * Math.cos(g * Phys.DEG), S.sy(0) - 5.6 * S.S * V.E * Math.sin(g * Phys.DEG), g + '°', { size: 20 });
    if (Q.t >= 0 && !Q.fin && Q.t > max(...Q.shots.map(s => s.T)) + .5) whyDone(); drawArea();
  }
  const label = s => s.air ? Y.withAir : Q.d.shots.some(o => o.air) ? Y.noAir : Q.d.shots.some(o => o.k) ? say(Y.force, { v: num1(s.v) }) : s.deg + '°';
  function drawArea() { // 長方形：寬＝橫向速度，高＝飛行時間
    const c = $('area'), w = c.clientWidth, h = c.clientHeight, k = min(2, devicePixelRatio || 1); if (!w) return; if (c.width !== round(w * k) || c.height !== round(h * k)) { c.width = round(w * k); c.height = round(h * k) } const g = c.getContext('2d'), n = Q.shots.length, u = parseFloat(getComputedStyle($('whyT')).fontSize) / 18.7, port = w < 520, fs = max(15, 17 * u), tm = max(3.6, ...Q.shots.map(s => s.T)) * 1.04, lines = port ? fs * 5.3 : 8, py = (h - lines - 10) / tm, ws = Q.shots.reduce((a, s) => a + s.vx[0][0], 0), cw = w / n, side = port ? 0 : (g.font = `${fs}px Gauge, Label, "Microsoft JhengHei", sans-serif`, g.measureText(say(Y.wide, { v: '14.1' })).width + 30 * u), px = min(port ? (cw - 18) / 18 : (w - 24 - n * side) / ws, py / 5 * 1.25), base = h - lines; let x0 = 12;
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); g.textBaseline = 'alphabetic';
    Q.shots.forEach((s, j) => {
      const W0 = s.vx[0][0] * px, x = port ? cw * j + (cw - W0) / 2 : x0, t = clamp(Q.t, 0, s.T), done = Q.t >= s.T; x0 += W0 + side;
      const shape = T1 => { g.beginPath(); g.moveTo(x, base); let last = s.vx[0]; g.lineTo(x + last[0] * px, base); for (const q of s.vx) { if (q[1] > T1) break; last = q; g.lineTo(x + q[0] * px, base - q[1] * py) } g.lineTo(x + last[0] * px, base - T1 * py); g.lineTo(x, base - T1 * py); g.closePath() };
      if (s.air) { g.save(); g.setLineDash([5, 5]); g.strokeStyle = '#7fa3ad'; g.lineWidth = 1.5; g.strokeRect(x, base - Q.shots[0].T * py * clamp(Q.t / Q.shots[0].T), W0, Q.shots[0].T * py * clamp(Q.t / Q.shots[0].T)); g.restore() }
      if (t > 0) {
        shape(t); g.fillStyle = COL[j]; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(13,36,49,.42)'; g.lineWidth = 1; g.beginPath(); for (let v = 5; v * px < W0 + 1; v += 5) { g.moveTo(x + v * px, base); g.lineTo(x + v * px, 0) } for (let q = 1; q < s.T; q++) { g.moveTo(x, base - q * py); g.lineTo(x + W0, base - q * py) } g.stroke();
        if (Q.i === 1 && j === 1 && Q.fin) { g.strokeStyle = A.INK; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(x + W0 / 2, base); g.lineTo(x + W0 / 2, base - s.T * py); g.moveTo(x, base - s.T * py / 2); g.lineTo(x + W0, base - s.T * py / 2); g.stroke() } g.restore(); shape(t); g.strokeStyle = A.INK; g.lineWidth = 2; g.stroke();
      } else { g.fillStyle = A.INK; g.fillRect(x, base - 2, W0, 2) }
      g.fillStyle = A.INK; const tx = port ? cw * (j + .5) : x + W0 + 9 * u, put = (str, i, big, col) => { g.font = `${big ? fs * 1.22 : fs}px Gauge, Label, "Microsoft JhengHei", sans-serif`; g.textAlign = port ? 'center' : 'left'; g.fillStyle = col || A.INK; g.fillText(str, tx, port ? base + fs * (1.35 + i * 1.2) : base - fs * 1.3 * (3 - i) - 4) }, vEnd = s.vx.at(-1)[0];
      put(label(s), 0, true); put(s.air && done ? say(Y.wideAir, { v: num1(s.vx[0][0]), w: num1(vEnd) }) : say(Y.wide, { v: num1(s.vx[0][0]) }).replace(port ? /公尺\/秒/ : /^$/, ''), 1, false, '#4a6875'); if (t > 0) { put(say(Y.tall, { t: t.toFixed(1) }), 2, false, '#4a6875'); const d = s.path[min(s.path.length - 1, round(t * 120))].x; put(say(Y.dist, { x: num1(done ? s.x : d) }), 3, true) }
    });
    c.setAttribute('aria-label', Q.shots.map(s => `${label(s)}：${say(Y.wide, { v: num1(s.vx[0][0]) })}，${say(Y.tall, { t: num1(s.T) })}` + (Q.fin ? `，${num1(s.x)} 公尺` : '')).join('。'));
  }

  // ---- 自由試射場 ----
  function free() {
    Snd.init(); closeEnd(); clearTimers(); G.wipeTo = 1; G.moving = true; G.onWipe = () => { G.moving = false; G.wipeTo = 0; Chart.clear(); enter(5); G.freeTrails = []; L.goal = L.limit = null; Chart.line = null; G.mode = 'free'; body('free'); G.light = .8; lock('dAngle', false); lock('dSpeed', false); $('rSpeed').min = 5; $('rSpeed').max = 25; G.deg = 45; G.speed = 20; $('freeBar').hidden = false; $('bShadow').hidden = $('bFold').hidden = $('bErase').hidden = false; $('legend').textContent = ''; $('lv').textContent = T.free; planet(0); text(W.freeSay, W.freeSub); acts([W.leave, () => title(), 'alt']); controls() };
  }
  function planet(i) { G.planet = T.planets[i]; if (!G.planet.airDensity) G.air = false; site({ ...L.d, dusk: [.35, .3, 1][i], rain: 0 }, { planet: G.planet.sky }); $('planets').replaceChildren(...T.planets.map((p, j) => { const b = document.createElement('button'); b.textContent = `${p.name} ${p.g}`; b.setAttribute('aria-pressed', j === i); b.onclick = () => { if (sim && after <= 0) return; Snd.ui(); planet(j) }; return b })); airBtn(); if (box) clearShot(); controls() }
  function airBtn() { const b = $('bAir'), no = !G.planet.airDensity; b.disabled = no; b.textContent = no ? `${G.planet.name}沒有空氣` : '空氣阻力'; b.setAttribute('aria-pressed', G.air) }
  function freeDone(d, crash, river) { const c = G.cur, t = c.T; c.label = `${c.deg}° ${G.planet.name}${c.rho ? ' 空氣' : ''}`; const x = d.x; Chart.add({ deg: c.deg, v: c.v, h: 0, y: x, guess: null, kind: crash ? 'x' : '', main: !c.rho && c.v === 20 && c.g === 9.8, trail: c }); Chart.fit(); text(crash ? `撞到了，在 ${f1(x)} 公尺。` : `落在 ${f1(x)} 公尺，飛了 ${f1(t)} 秒。`, `${G.planet.name}，${c.deg} 度，每秒 ${c.v} 公尺${c.rho ? '，有空氣阻力' : ''}。${c.strobe}　秒閃一次。`.replace('　', ' ')); const p = projInit(c); p.quick = true; p.hTo = p.vTo = 0; wait(after, () => { G.freeTrails.push(c); if (G.freeTrails.length > 4) G.freeTrails.shift(); after = 0; sim?.free(); sim = null; box = null; G.recoil = null; const pr = projInit(c); pr.quick = true; pr.hTo = pr.vTo = c.strobes.length; shadowsBtn(true); G.old = c; G.cur = null; controls() }) }

  // ---- 開始 ----
  function setRun() { const n = (+store.get('run') || 0) % T.runs.length; run = T.runs[n]; k0 = (run.speed / 20) ** 2 }
  function title() { G.endK = null; closeEnd(); clearTimers(); setRun(); Chart.clear(); enter(0); G.mode = 'title'; body('title'); G.light = G.lit = 0; $('bStart').focus({ preventScroll: true }) }
  function start() { Snd.init(); closeEnd(); setRun(); Object.assign(G, { shots: [], lost: 0, light: 0, lit: 0, all: 0, allTo: 0, finalTry: 0, freeTrails: [], cheer: 0 }); Chart.clear(); $('freeBar').hidden = true; if (G.mode === 'title') { enter(0); G.hint = 2 } else { G.moving = false; go(0) } }

  // ---- 每一格 ----
  let rate = 1, last = 0, slowN = 0, frames = 0, acc = 0; const fps = { v: 60 };
  function frame(now) {
    requestAnimationFrame(frame); const real = min(.1, (now - last) / 1000 || .016), dt = min(.05, real) * rate; last = now; G.t += dt; perf(real);
    for (const t of [...timers]) if ((t.t -= dt) <= 0) { timers.splice(timers.indexOf(t), 1); t.fn() }
    if (after > 0) after = max(0, after - dt); if (G.hint > 0) G.hint -= dt;
    if (G.wipeTo != null) { G.wipe += Math.sign(G.wipeTo - G.wipe) * min(abs(G.wipeTo - G.wipe), dt * 2.3); if (G.wipe >= 1 && G.onWipe) { const f = G.onWipe; G.onWipe = null; f() } if (G.wipe === G.wipeTo && !G.onWipe) G.wipeTo = null }
    if (G.press) { const p = G.press, k0 = p.t; p.t += dt; G.wind = ss(min(1, p.t / .42)); const n = floor(p.t / .055); if (n > p.n && p.t < .44) { p.n = n; Snd.crank(p.t) } if (p.t >= .42 && !p.held) fire() } else if (G.recoil != null) { G.recoil += dt; G.wind = 0 } else G.wind = max(0, G.wind - dt * 5);
    $('ndl').setAttribute('transform', `rotate(${(-90 + 180 * G.wind * G.speed / 25).toFixed(1)} 60 60)`);
    step(dt); projStep(dt); G.all = lerp(G.all, G.allTo || 0, 1 - Math.exp(-dt * .75)); if (G.allTo && G.all > .985) G.all = 1;
    const n = S.windows, target = min(1, G.light) * n, w0 = floor(G.lit); G.lit = G.lit > target + .5 ? target : min(target, G.lit + dt * 3.2); if (floor(G.lit) > w0 && (G.mode === 'won')) Snd.lamp(floor(G.lit));
    draw(dt); Chart.draw(dt);
  }
  function step(dt) {
    if (sim && box && G.mode !== 'freeze') {
      let k = G.fast || 1; if (box.mode === 'fly' && L.d.once && sim.vy < 0 && sim.x > L.goal.x - 5) k = S.still ? 1 : .34; // 最後一箱，落地前慢下來
      if (box.mode === 'fly' && L.d.once) { S.cam.fx = .62; S.cam.pushTo = .05 } if (box.mode !== 'net' && box.mode !== 'sunk') sim.step(dt * k); G.now = sim.t; if (sim && box.mode === 'tumble' && !box.hit2 && sim.vy > 1.5) { box.hit2 = true } if (box.mode === 'fly' && G.flag && abs(sim.x - G.flag.x) < netHalf() + .8 && sim.y - L.h < A.netH() && sim.vy < 0 && G.mode === 'fly') { A.net.hold = true; A.net.sag = clamp(A.netH() - (sim.y - L.h), 0, A.netH()) }
      if (box.mode === 'net') { box.t += dt; box.x = lerp(box.x, G.flag.x, 1 - Math.exp(-dt * 2.2)) }
    }
    if (L) { const h = netHalf(), t = G.mode === 'why' ? A.crew.map((c, i) => L.gx + (1 + i * 1.15) * k0) : G.flag && !G.drag?.flag ? (small ? [-1, 0, 0, 1].map(k => G.flag.x + k * h) : [-1, -.42, .42, 1].map(k => G.flag.x + k * h)) : A.crew.map((c, i) => G.drag?.flag ? c.x : home(i)); A.crewUpdate(dt, t, G.cheer) } if (G.flag) G.flag.drop = max(0, G.flag.drop - dt * 4.5);
    G.fog = lerp(G.fog, L?.d.fog && !['won', 'after'].includes(G.mode) && !(G.mode === 'aim' && L.fails) ? (G.mode === 'fly' && L.frozen ? .25 : 1) : 0, 1 - Math.exp(-dt * 2.4)); G.aim = lerp(G.aim, canAim() ? 1 : 0, 1 - Math.exp(-dt * 9)); if (G.err) G.err.k = min(1, G.err.k + dt * 1.8);
  }
  function draw(dt) {
    const V = S.V, d = L.d, title = G.mode === 'title', fr = G.mode === 'free', gy = L.h - .45; S.begin(dt, { lit: G.lit, all: G.all, far: G.best ? G.all : 0 });
    const cinematic = G.allTo; if (!title && !cinematic) A.cable(); if (L.goal && !['won', 'end', 'title'].includes(G.mode) && !cinematic) A.goal(L.goal, G.t);
    if (!cinematic) { if (G.old && G.old !== G.recall?.trail && !d.once && !G.reveal && !(G.proj && G.proj.of === G.old)) A.trail(G.old, { old: 1, alpha: fr ? .5 : .85 }); if (fr) G.freeTrails.forEach((t, i) => { if (t !== G.old) A.trail(t, { old: 1, alpha: .55 }); if (t.end || t.level) { const e = t.end || t.level; const X0 = S.sx(e.x), up = !small && X0 > S.size.W - 610 * V.f; A.tag(X0, S.sy(-.45) + (up ? -20 - i * 25 : 42 + i * 25) * V.f, t.label, { size: 15, alpha: .92 }) } }); if (G.recall) A.trail(G.recall.trail, { alpha: .92, k: .72 }); if (G.proj && G.proj.of === G.old && G.old) A.trail(G.old) }
    if (G.fog > .02) S.fogBank(G.fog, 18.6 * k0, 36 * k0);
    if (!title) { if (G.cur && !cinematic) A.trail(G.cur, { now: box?.mode === 'fly' ? sim.t : null, alpha: G.reveal ? .25 : 1 }) } drawReveal(dt); if (G.mode === 'why' && Q) drawWhy(dt);
    if (G.proj && !cinematic) A.shadows(G.proj.of || G.cur, G.proj);
    if (!title) A.people({ net: !!G.flag && !G.drag?.flag && (G.mode !== 'won' || !G.cheer) && A.crewReady(small ? [-1, 0, 0, 1].map(k => G.flag.x + k * netHalf()) : [-1, -.42, .42, 1].map(k => G.flag.x + k * netHalf())), cheer: G.cheer, cx: box?.mode === 'net' ? box.x : box?.mode === 'fly' && A.net.hold ? sim.x : null }); else A.people({});
    // 旗子
    if (!title && !fr) { if (G.drag?.flag && G.drag.x < L.gx) A.flag(G.drag.x, G.drag.y - 1.6, { alpha: .9 }); else if (G.flag) A.flag(G.flag.x, gy, { drop: G.flag.drop ** 2, text: G.drag?.flag || (['aim', 'freeze'].includes(G.mode) && !G.err) ? flagText() : '' }); else if (canFlag()) { const rx = S.cliffX() - .75, b = G.hint > 0 && !S.still ? abs(Math.sin(G.t * 9)) * .5 : 0; A.flag(rx, S.nearTop() + b, { ring: 1 }); guide(rx) } }
    if (G.mode === 'why' && Q) for (const g of [...new Set(Q.shots.map(s => s.deg))]) A.launcher({ deg: g, speed: G.speed, wind: Q.t < 0 ? .8 : 0, recoil: Q.t < 0 ? null : Q.t, load: Q.t < 0, aim: Q.t < 0 ? 1 : 0 }); else A.launcher({ deg: G.deg, speed: G.speed, wind: G.wind, recoil: G.recoil, load: !box && !sim, aim: title ? 0 : G.aim, label: 1, med: !!d.cross, grab: (canAim() && (fr || d.angle === 'free') && !G.press && after <= 0) ? .85 : 0 });
    if (box && sim) { if (box.mode === 'fly' || box.mode === 'tumble') { const o = { med: !!d.cross, cracked: box.cracked }; if (box.mode === 'fly' && G.mode === 'freeze') { X.save(); X.globalCompositeOperation = 'lighter'; const R = 60 * V.f * (1 + .08 * Math.sin(G.t * 4)); X.drawImage(S.L.cool, S.sx(sim.x) - R, S.sy(sim.y) - R, 2 * R, 2 * R); X.restore() } A.crate(S.sx(sim.x), S.sy(sim.y), sim.a, o); A.debris(sim.debris.map(sim.debrisAt)) } else if (box.mode === 'net') { const y = L.h + A.netH() - A.net.sag; A.crate(S.sx(box.x), S.sy(y), Math.round(box.a / (Math.PI / 2)) * Math.PI / 2 + Math.sin(box.t * 9) * .12 * Math.exp(-box.t * 3), { med: !!d.cross }) } }
    if (G.landed && G.err && !cinematic) { A.landMark(G.landed.x); if (G.flag && !['tree', 'cliff'].includes(G.landed.kind) && !G.reveal) A.errTape(G.err.a, G.err.b, '差 ' + f1(abs(G.err.a - G.err.b)) + ' 公尺', G.err.k); if (L.limit && G.landed.speed && G.landed.kind !== 'river') A.tag(S.sx(G.landed.x), S.sy(gy + 4.5 * lerp(1, V.E, .75)) - 56 * V.f, `落地 ${f1(G.landed.speed)}　上限 ${f1(L.limit)}`, { size: 18 }) }
    A.particles(dt); S.end({ rain: fr ? 0 : d.rain, wipe: G.wipe });
  }
  function flagText() { const x = G.flag.x; if (G.mode === 'freeze' && sim) { const w = sim.strobes[1].x; return `${f1(x)} 公尺＝${f1(x / w)} 格` } return f1(x) + ' 公尺' }
  function guide(rx) { if (G.lv > 1 && !(G.hint > 0)) return; const t = (G.t * .42) % 1.35; if (t > 1) return; const a = [S.sx(rx), S.sy(S.nearTop()) - 40], b = [S.sx(L.gx + 9 * k0), S.sy(L.h) - 30], e = ss(t), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - Math.sin(e * Math.PI) * 60; X.save(); X.globalAlpha = Math.sin(t * Math.PI) * .95; X.translate(x, y); X.fillStyle = '#fff'; X.strokeStyle = A.INK; X.lineWidth = 2; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 23); X.lineTo(6, 18); X.lineTo(10, 27); X.lineTo(14, 25); X.lineTo(10, 16); X.lineTo(18, 16); X.closePath(); X.fill(); X.stroke(); X.restore() }
  function perf(dt) { acc += dt; frames++; if (acc > 1.5) { fps.v = frames / acc; if (fps.v < 38 && !document.hidden) { if (++slowN >= 2 && S.quality > .55) { S.quality = S.quality > .8 ? .75 : .55; slowN = 0; layout() } } else slowN = 0; acc = frames = 0 } }

  // ---- 滑鼠、觸控、鍵盤 ----
  function thaw() { if (!G.flag) return; Snd.thaw(); Snd.hush(1); G.mode = 'fly'; text($('say').textContent); controls() }
  function input() {
    const c = $('cv'), wp = e => S.toWorld(e.clientX, e.clientY), pa = p => { const a = p.x < .2 || p.y < -.6 ? Math.atan2(-p.y, -p.x) : Math.atan2(p.y, p.x); return a / Phys.DEG };
    c.addEventListener('pointerdown', e => {
      Snd.init(); if (G.mode === 'title') return; const p = wp(e), E = S.V.E, nearL = Math.hypot(p.x, p.y) < 5.6 * E, rack = abs(p.x - S.cliffX() + .2) < 2.1 * E && abs(p.y - S.nearTop() - 2 * E) < 2.8 * E; c.setPointerCapture(e.pointerId);
      if (canFlag() && !G.flag && rack && p.x > 1) { G.drag = { flag: 1, x: p.x, y: p.y }; Snd.ui() } else if (nearL && canAim() && p.x < 5 * E) G.drag = { aim: 1, off: G.deg - pa(p) }; else if (canFlag() && p.x > L.gx - 3) { G.drag = { flag: 1, x: p.x, y: p.y }; touched(); setFlag(p.x) } e.preventDefault();
    });
    c.addEventListener('pointermove', e => { const p = wp(e), d = G.drag; if (!d) { if (G.mode === 'title') { c.style.cursor = ''; return } c.style.cursor = canAim() && (G.mode === 'free' || L.d.angle === 'free') && Math.hypot(p.x, p.y) < 5 ? 'grab' : canFlag() && p.x > L.gx - 1 ? 'crosshair' : canFlag() && !G.flag && p.x > 1 && p.x < 5 && p.y < 0 ? 'grab' : ''; return } if (d.aim) setDeg(pa(p) + d.off); if (d.flag) { d.x = p.x; d.y = p.y; if (p.x >= L.gx) setFlag(p.x); else if (G.flag) { G.flag = null; controls() } } });
    const up = () => { const d = G.drag; G.drag = null; if (d?.flag && G.flag) { G.flag.drop = .8; Snd.plant(); A.FX.dust(G.flag.x, L.h - .3, 5, 1.6); controls() } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    $('rAngle').oninput = e => setDeg(+e.target.value); $('rSpeed').oninput = e => setSpeed(+e.target.value); document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => setDeg(G.deg + +b.dataset.a)); document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => setSpeed(G.speed + +b.dataset.v));
    const F = $('fire'); F.addEventListener('pointerdown', e => { e.preventDefault(); F.setPointerCapture(e.pointerId); press() }); F.addEventListener('pointerup', release); F.addEventListener('pointercancel', release); F.onclick = e => { if (!e.detail) { press(); release() } };
    addEventListener('keydown', e => { if (G.mode === 'title' || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target, btn = t.closest?.('button,a'), rng = t.matches?.('input'), k = e.key; if (k === ' ' && !btn) { e.preventDefault(); if (!e.repeat) press(); return } if (rng) return; const m = { ArrowUp: () => setDeg(G.deg + 1), ArrowDown: () => setDeg(G.deg - 1), ArrowLeft: () => flagBy(e.shiftKey ? -.1 : -.5), ArrowRight: () => flagBy(e.shiftKey ? .1 : .5), w: () => setSpeed(G.speed + .5), s: () => setSpeed(G.speed - .5), p: toggleShadows }[k.length === 1 ? k.toLowerCase() : k]; if (m) { e.preventDefault(); Snd.init(); m() } });
    addEventListener('keyup', e => { if (e.key === ' ') release() });
    const flagBy = v => { if (canFlag()) { touched(); setFlag(G.flag ? G.flag.x + v : L.gx + 8 * k0) } };
    $('scrub').oninput = e => { if (G.proj) { G.proj.hand = true; G.proj.demo = e.target.value / 1000 * (G.proj.of || G.cur).T } };
    $('bShadow').onclick = () => { Snd.ui(); toggleShadows() }; $('bFold').onclick = () => { Snd.ui(); Chart.fold = !Chart.fold; $('bFold').setAttribute('aria-pressed', Chart.fold) }; $('bErase').onclick = () => { Snd.ui(); Chart.erase() };
    $('bSound').onclick = () => document.body.classList.toggle('mute', !Snd.toggle()); $('bAgain').onclick = () => { Snd.ui(); store.set('run', (+store.get('run') || 0) + (G.lv > 2 ? 1 : 0)); title() }; $('bTeach').onclick = () => PG.openTeacher('airdrop'); $('bStart').onclick = start; $('bFree').onclick = free;
    $('bAir').onclick = () => { if (sim && after <= 0) return; G.air = !G.air; Snd.ui(); airBtn() }; $('bWipe').onclick = () => { Snd.ui(); G.freeTrails = []; G.old = null; G.proj = null; S.cam.zoomTo = 1; Chart.clear(); shadowsBtn(false) };
    Chart.init($('chart'), { pick(p) { if (!p) { G.recall = null; return } if (L.d.once || G.mode === 'end') { if (L.d.once && G.mode === 'aim') { $('sub').textContent = `那一次是 ${round(p.deg)}°，${p.kind === 'x' ? '撞到了' : '落在 ' + f1(p.y) + ' 公尺'}。${W.dark}`; } return } if (['aim', 'freeze', 'free'].includes(G.mode)) { G.recall = p; if (G.proj) { G.proj = null; shadowsBtn(false) } Snd.step(660, .06) } } });
    addEventListener('resize', () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 120) }); addEventListener('blur', release);
  }

  $('intro').replaceChildren(...T.intro.map(t => { const s = document.createElement('span'); s.textContent = t; return s })); $('bStart').textContent = T.start; $('bFree').textContent = T.free; $('ttl').textContent = document.title = T.title; $('seal').textContent = T.seal; $('cv').setAttribute('aria-label', T.picture); $('panel').setAttribute('aria-label', W.launcher); Chart.target = W.target;
  X = S.init($('cv')); A.init(X); input(); setRun(); layout(); title(); document.fonts?.ready.then(() => { layout(); Chart.touch() }); requestAnimationFrame(t => { last = t; frame(t) });
  if (location.hash === '#why') { location.hash = ''; why() } // 「給老師」裡的「直接看」

  // 測試用：看狀態、算理論值、切換關卡
  window.__test = { set rate(v) { rate = v }, G, why, get Q() { return Q }, get L() { return L }, get run() { return run }, fps, go, enter, free, ending, stats, world, setDeg, setSpeed, setFlag, theoryRange: (deg, v = G.speed) => Phys.range(v, deg, T.gravity, L.h), setRun(n) { store.set('run', n) }, state: () => ({ mode: G.mode, lv: G.lv, deg: G.deg, speed: G.speed, flag: G.flag?.x, light: G.light, lost: G.lost, shots: G.shots.map(s => ({ deg: s.deg, x: s.y, err: s.err, ok: s.ok, kind: s.kind })), after, k0, say: $('say').textContent, sub: $('sub').textContent }) };
})();
