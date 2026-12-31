// 《潛伴》主程式。台詞在 data.js，手勢長相在 hand.js，判斷在 gesture.js，這裡只管「比了之後世界怎麼變」。
(() => {
  const D = window.DIVE_DATA, UI = D.ui, LG = D.log, HW = D.hisWords, fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m), T = THREE, $ = s => document.querySelector(s), body = document.body, Q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - Math.exp(-dt * r), pick = a => a[Math.floor(Math.random() * a.length)];
  const canvas = $('#sea'), snd = DiveSound; let R3;
  // 把 data.js 的字放進頁面
  document.documentElement.lang = UI.lang; document.title = document.title.replace(/^[^｜]*/, UI.title); document.querySelectorAll('[data-t]').forEach(e => e.textContent = UI[e.dataset.t]); document.querySelectorAll('[data-l]').forEach(e => { e.setAttribute('aria-label', UI[e.dataset.l]); if (e.title) e.title = UI[e.dataset.l] + (e.title.match(/ \(.\)$/) || [''])[0] }); $('#log').setAttribute('aria-label', LG.title);
  try { R3 = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); if (!R3.capabilities.isWebGL2) throw 0 } catch { const d = document.createElement('div'); d.className = 'nogl'; d.textContent = UI.noGL; body.append(d); body.classList.add('no3d'); return }
  R3.outputColorSpace = T.LinearSRGBColorSpace; R3.autoClear = false;

  /* ---------- 場景 ---------- */
  const U = DiveWater.U, world = new T.Scene(), sky = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .07, 150); const bgm = new T.Mesh(new T.PlaneGeometry(2, 2), DiveWater.bg); bgm.frustumCulled = false; sky.add(bgm); world.add(cam);
  const under = new T.Group(); world.add(under); under.add(DiveSea.reef(innerWidth < 700 ? 0 : 1)); const snow = DiveSea.snow(620), bub = new DiveSea.Bubbles(), rays = DiveSea.shafts(9); under.add(snow, bub.mesh, rays);
  const SC = DiveSea.school, schools = {
    jack: SC({ kind: 'jack', count: 230, center: [9.5, -7, -17], r: [4.6, 1.6, 4.6], phase: [0, .5, 1.57], spread: [1.6, 1.7, 1.6], size: .62, speed: .16, colors: ['#5c8fa8', '#4f7f9c', '#6ea3b5'], seed: 3 }),
    a1: SC({ kind: 'anthias', count: 150, center: [-3.4, -9.9, -10], r: [1.8, .5, 3], freq: [1, 3, 2], spread: [1.2, .8, 1.5], size: .2, speed: .07, colors: ['#ff8a2a', '#ff6a3c', '#ffa53a', '#f2578a'], seed: 4 }),
    a2: SC({ kind: 'anthias', count: 170, center: [-2.2, -11.6, -31], r: [2.4, .5, 4], freq: [1, 3, 2], spread: [1.5, .8, 1.8], size: .2, speed: .06, colors: ['#ff7a2a', '#ffb23a', '#f2578a'], seed: 8 }),
    butter: SC({ kind: 'butter', count: 8, center: [-1.2, -11.6, -9], r: [1.8, .3, 1.8], freq: [1, 2, 1], spread: [.7, .3, .7], size: .3, speed: .12, colors: ['#ffd83a'], seed: 6 }),
    deep: SC({ kind: 'jack', count: 190, center: [3.2, -16.2, -46], r: [2.6, .9, 2.6], phase: [0, .5, 1.57], spread: [1.3, 1.1, 1.3], size: .5, speed: .2, colors: ['#d8b65a', '#c99a3f', '#e8d08a'], seed: 12 }),
  }; for (const k in schools) under.add(schools[k]);
  const A = DiveActors, turtle = A.turtle(), net = A.net(), whips = DiveSea.whips(46), buddy = A.buddy(), captain = A.captain(), boat = A.boat(), ship = A.boat(); under.add(turtle, net, whips); whips.visible = false; world.add(buddy.root, captain.root, boat, ship); net.visible = ship.visible = false;
  const rope = new T.Mesh(new T.CylinderGeometry(.018, .018, 14, 7), A.paint('#e9e2c8', 'base*=.8+.2*step(.5,fract(vL.y*3.));')); under.add(rope);
  // 玩家的手：掛在鏡頭前。先轉半圈，因為潛伴看到手心，你看到的是手背
  const gmat = DiveWater.gloveMaterial('#ffd23f', '#1d2b3a', '#17394f'); const me = { root: new T.Group(), flip: new T.Group(), side: new T.Group(), gl: new DiveHand.Glove({ material: gmat }), show: 0, want: 0, pos: V(.4, -.6, -.95), to: V(.42, -.2, -.95), q: new T.Quaternion(), q1: new T.Quaternion(), J: DiveHand.joints('relax'), J1: DiveHand.joints('relax'), left: false, move: null, t: 0 };
  me.flip.rotation.y = Math.PI; me.side.add(me.gl.group); me.flip.add(me.side); me.root.add(me.flip); cam.add(me.root); me.root.visible = false;
  const cover = new DiveHand.Glove({ material: DiveWater.gloveMaterial('#ffd23f', '#1d2b3a', '#17394f', true) }); world.add(cover.group); // 標題畫面的那隻手

  /* ---------- 手勢圖（卡片、日誌共用同一雙手套） ---------- */
  const P = A.Person.P; const Icons = (() => {
    let r, sc, oc, hands = {}, fig; const cache = {};
    function init() { r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setSize(240, 240); sc = new T.Scene(); oc = new T.OrthographicCamera(-1, 1, 1, -1, -20, 20); for (const [k, c, s] of [['me', '#ffd23f', '#17394f'], ['bud', '#ff7b3e', '#17394f']]) { hands[k] = new DiveHand.Glove({ material: DiveWater.gloveMaterial(c, '#1d2b3a', s) }); sc.add(hands[k].group) } }
    function get(sign, who = 'me') { const y = U.uCam.value.y; U.uCam.value.y = -9; try { return draw1(sign, who) } finally { U.uFlat.value = 0; U.uCam.value.y = y } }
    function draw1(sign, who) {
      const key = sign + who + (sign === 'mine' ? G.mine.key : ''); if (cache[key]) return cache[key]; if (!r) init(); const big = sign === 'bigok' || sign === 'wave'; let def = sign === 'mine' ? mineDef() : P[sign] || { f: [0, 1, 0], t: [.8, 0, -.4], shape: sign }; for (const k in hands) hands[k].group.visible = !big && k === who; if (fig) fig.root.visible = big; U.uFlat.value = 1;
      if (big) { if (!fig) { fig = A.buddy(); fig.o.handScale = .15; sc.add(fig.root) } fig.root.visible = true; fig.pose({ r: sign, l: 'rest' }, true); fig.update(0); fig.root.position.y = -.40; const z = .47; Object.assign(oc, { left: -z - .10, right: z - .10, top: z, bottom: -z }) }
      else { const h = hands[who], q = def.q ? def.q.clone() : DiveHand.orient(def.f, def.t), J = def.J || DiveHand.joints(def.shape); h.left = false; h.group.scale.x = def.left ? -1 : 1; h.mesh.quaternion.copy(q); const el = V(-.5, -1.9, -.5); if (def.left) el.x *= -1; h.update(J, el.applyQuaternion(q.clone().invert())); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of J) { const w = p.clone().applyQuaternion(q); if (def.left) w.x *= -1; x0 = Math.min(x0, w.x); x1 = Math.max(x1, w.x); y0 = Math.min(y0, w.y); y1 = Math.max(y1, w.y) } y0 -= .35; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, z = Math.max(x1 - x0, y1 - y0, 1.7) / 2 + .24; Object.assign(oc, { left: cx - z, right: cx + z, top: cy + z, bottom: cy - z }) }
      oc.updateProjectionMatrix(); r.render(sc, oc); U.uFlat.value = 0; const c = document.createElement('canvas'); c.width = c.height = 240; const x = c.getContext('2d'); x.drawImage(r.domElement, 0, 0); x.strokeStyle = '#d9451a'; x.lineWidth = 8; x.lineCap = x.lineJoin = 'round'; const arrow = (ax, ay, bx, by, k) => { x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2 + k, (ay + by) / 2, bx, by); x.stroke(); const a = Math.atan2(by - (ay + by) / 2, bx - ((ax + bx) / 2 + k)); x.beginPath(); x.moveTo(bx - 17 * Math.cos(a - .6), by - 17 * Math.sin(a - .6)); x.lineTo(bx, by); x.lineTo(bx - 17 * Math.cos(a + .6), by - 17 * Math.sin(a + .6)); x.stroke() };
      if (sign === 'prob') { arrow(196, 78, 214, 32, 26); arrow(178, 168, 202, 208, -22) } if (sign === 'air') { arrow(212, 36, 160, 36, 0) } if (sign === 'wave') { arrow(38, 40, 12, 72, -14); arrow(94, 16, 126, 30, 4) }
      return cache[key] = c.toDataURL();
    } return { get };
  })();

  /* ---------- 狀態 ---------- */
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('dive.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('dive.' + k, JSON.stringify(v)) } catch { } } };
  const S = {}, B = { rel: V(), to: V(), yaw: 0, yawTo: 0, pit: 0, pitTo: 0, kick: 0, rate: 2, at: null }, Tt = { on: false, p: V(), d: V(0, 0, -1), way: [], sp: .8, i: 0 }, G = { mode: 'btn', run: store.get('runs', 0), log: [], miss: 0, mine: { shape: 'horns', key: 'horns' } };
  let epoch = 0, clock = 0, waits = [], paused = false, speed = 1, listen_ = null, cards = [], shakeOff = V();
  function resetState() { Object.assign(S, { mode: 'title', d: 0, dv: 0, tgt: null, rate: .8, z: -3, x: 0, xt: 0, vx: 0, vz: 0, zt: null, zr: .8, yaw: 0, yawTo: 0, pitch: 0, pitTo: 0, lookAt: null, lookW: 0, air: 200, airTo: null, drain: .16, ear: 0, eq: 1.4, earOn: false, side: 1, shake: 0, roll: 0, flow: 0, flowTo: 0, dim: 0, dimTo: 0, boat: 0, stop: 0, max: 0, bob: 1, snap: null }); G.log = []; G.miss = 0; G.photo = null; Tt.on = false; net.visible = ship.visible = whips.visible = false; schools.jack.uni.uScare.value = 0; buddy.given = false; me.want = 0; listen_ = null; waits = []; B.at = null; setCards([]); body.classList.remove('low', 'under') }

  /* ---------- 時間、台詞、手勢 ---------- */
  const alive = e => new Promise((ok, no) => e === epoch ? ok() : 0);
  const wait = (s, skip) => { const e = epoch; return new Promise(ok => waits.push({ t: clock + s, ok, e, skip })) };
  const until = (f, max = 30) => { const e = epoch; return new Promise(ok => waits.push({ f, t: clock + max, ok, e })) };
  const skipWait = () => { const w = waits.find(w => w.skip); if (w) w.t = 0 };
  function say(text, who) { const l = $('#line'); l.innerHTML = ''; if (who) { const b = document.createElement('b'); b.textContent = who; l.append(b) } l.append(text || ''); l.classList.remove('new'); void l.offsetWidth; l.classList.add('new') }
  const tell = (t, who, s = 2.6) => { say(t, who); return wait(s, true) };
  const hint = t => { if ($('#hint').textContent !== (t || '')) $('#hint').textContent = t || '' };
  const mineDef = () => G.mine.J ? { ...G.mine, pos: [.28, .14, .5] } : { ...{ horns: { f: [.02, 1, .1], t: [.95, 0, -.3] }, shaka: { f: [.05, 1, .1], t: [.9, 0, -.42] }, three: { f: [0, 1, .1], t: [1, 0, 0] }, two: { f: [0, 1, .1], t: [1, 0, .1] } }[G.mine.shape], pos: [.28, .14, .5], shape: G.mine.shape };
  const defOf = id => id === 'mine' ? mineDef() : P[id] || { ...P.ok, shape: id };
  // 潛伴比手勢。meaning 給結尾日誌；沒給就用 short
  function sign(id, log = true, meaning) {
    if (id === 'mine') { const d = mineDef(); buddy.pose({ r: d.q ? { pos: d.pos, qRaw: d.q, left: d.left, J: d.J, f: [0, 1, 0], t: [1, 0, 0] } : d }) ; buddy.hand[-1].name = 'mine' } else buddy.pose({ r: id });
    if (id === 'rest') return; snd.fx.read(); $('#sr').textContent = fmt(UI.theirHand, { x: D.signs[id]?.shape || '' }); if (log) G.log.push({ who: 'bud', sign: id, d: S.d, text: meaning || D.signs[id].short })
  }
  // key 是 data.js 裡的欄位；日誌畫的是玩家真的比出來的那個手勢（S.last）
  function told(ev, key) { const id = S.last || key, r = D.read[id] || ['', ''], e = D.events[ev]?.[key] || { said: r[0], heard: r[1] }; G.log.push({ who: 'me', sign: id, d: S.d, said: e.said, heard: e.heard, miss: !!e.miss }); if (e.miss) { G.miss++; snd.fx.odd() } return e }
  function setCards(list) {
    cards = list; const c = $('#cards'); c.innerHTML = ''; if (G.mode !== 'btn') return; list.forEach((id, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.setAttribute('aria-label', (D.signs[id]?.shape || D.blankShape[id])); b.innerHTML = `<img alt="" src="${Icons.get(id)}"><kbd>${i + 1}</kbd>`; b.onclick = () => fire(id); c.append(b) }); c.classList.add('shut')
  }
  // 等玩家比手勢。回傳手勢 id；until 成立就回傳 null（事情等不了你）
  function listen({ again, idle = 7.5, until: u, raw } = {}) { const e = epoch; $('#cards').classList.remove('shut'); return new Promise(ok => { listen_ = { t: 0, idle, again, u, raw, ok: v => { if (e !== epoch) return; listen_ = null; $('#cards').classList.add('shut'); hint(''); ok(v) } } }) }
  function fire(id) { // 玩家比完一個手勢
    if (!listen_ || paused) return; if (G.mode === 'btn') { showHand(id); snd.fx.pick() } snd.fx.sign(); const l = listen_; listen_ = { t: -99, lock: true }; S.last = D.blanks.includes(id) ? 'mine' : id; $('#cards').classList.add('shut'); ringDone = 1; const e = epoch; if (D.blanks.includes(id)) id = { shape: id, key: id }; // 還沒有意思的手勢：交給劇情決定
    wait(G.mode === 'btn' ? .75 : .3).then(() => { if (e === epoch) l.ok(id) })
  }
  function showHand(id) { const d = P[id] && id !== 'mine' ? P[id] : id === 'mine' ? mineDef() : { ...mineDefOf(id) }; me.J1 = d.J || DiveHand.joints(d.shape); me.q1.copy(d.q || DiveHand.orient(d.f, d.t)); me.left = !!d.left; me.move = d.move; me.t = 0; me.want = 1; me.until = clock + 1.35; if (me.show < .05) { me.J = me.J1.map(v => v.clone()); me.q.copy(me.q1); me.pos.set(.46, -.75, -.95) } me.to.set(portrait() ? .13 : id === 'bigok' ? .40 : .47, id === 'bigok' ? .25 : S.mode === 'top' ? -.04 : portrait() ? -.17 : -.19, -.95) }
  const mineDefOf = s => { const m = G.mine; G.mine = { shape: s, key: s }; const d = mineDef(); G.mine = m; return d };
  const portrait = () => innerWidth < innerHeight;

  /* ---------- 潛伴的位置與心情 ---------- */
  function place(o0, now) { const o = { ...o0 }; if (o.d !== undefined && portrait() && S.mode === 'dive') o.d *= 1.34;  if (o.x !== undefined) B.to.set(o.x, o.y ?? B.to.y, o.d ?? B.to.z); else { if (o.y !== undefined) B.to.y = o.y; if (o.d !== undefined) B.to.z = o.d } if (o.yaw !== undefined) B.yawTo = o.yaw; if (o.pitch !== undefined) B.pitTo = o.pitch; if (o.kick !== undefined) B.kick = o.kick; B.rate = o.rate ?? 2; if (now) { B.rel.copy(B.to); B.yaw = B.yawTo; B.pit = B.pitTo } }
  const face = (o = {}) => place({ x: portrait() ? -.02 : -.12, y: -.17, d: 1.62, yaw: 0, pitch: .2, kick: 0, ...o });
  const mood = (wide = 0, worry = false) => { buddy.wide = wide; buddy.worry = worry };
  const look = (x = 0, y = 0) => buddy.look.set(x, y, 0);
  async function shake() { for (const a of [.38, -.38, .3, -.2, 0]) { look(a, 0); await wait(.2) } }
  async function nod() { for (const a of [-.3, .1, -.25, 0]) { look(0, a); await wait(.2) } }
  const go = (d, rate = .8) => { S.tgt = d; S.rate = rate }, hold = () => { S.tgt = null };
  const swim = (dz, rate = 1) => { S.zt = S.z - dz; S.zr = rate };
  const spend = n => S.airTo = Math.max(12, (S.airTo ?? S.air) - n);

  // 沒有特別安排的回應：潛伴照水下的約定讀，然後做給你看
  async function plain(ev, id) {
    const e = told(ev, id), d0 = S.d; if (id === 'up') { sign('up', false); go(d0 - 1.6, .7); await wait(2.4); sign('stop', false); hold(); await wait(1); go(d0, .7); await wait(1.4) }
    else if (id === 'down') { sign('down', false); go(Math.min(d0 + 1, 15.5), .6); await wait(2); go(d0, .6) }
    else if (id === 'stop') { sign('stop', false); hold(); await wait(1.7) }
    else if (id === 'air') { face({ d: 1.35 }); look(.2, -.5); sign('gaugeP', false); await wait(1.7); look(); await shake(); face() }
    else if (id === 'mine') { mood(1); place({ yaw: 2.6 }); await wait(1.3); place({ yaw: -2.2 }); await wait(1.2); face(); sign('shrug', false); await wait(1); mood() }
    else if (id === 'prob') { mood(.6, true); face({ d: 1.3 }); look(.15, -.3); await wait(1.7); look(); mood(); face() }
    else if (id === 'wave') { sign('wave', false); await wait(1.4) } else { sign('ok', false); await wait(1.3) }
    if (e.then) say(e.then); return e;
  }

  /* ---------- 船上：把手勢說好 ---------- */
  const DECK = V(0, 1.98, 1.95), ALL = ['ok', 'down', 'up', 'stop', 'prob', 'air'], SEA = [...ALL, 'mine'], TOP = ['ok', 'up', 'wave', 'bigok'];
  function onDeck() {
    S.mode = 'deck'; body.classList.add('briefing'); body.classList.toggle('can-skip', G.run > 0); boat.visible = true; boat.position.set(1.9, 0, 1.2); boat.rotation.y = 0; buddy.maskUp = true; buddy.sit = true; buddy.root.position.set(portrait() ? 0 : -.18, 1.36, .22); buddy.root.rotation.set(.04, 0, 0); for (const e of [-1, 1]) { buddy.leg[e].foot.set(e * .13, -.74, .36); buddy.leg[e].knee.set(0, .7, 1) }
    captain.root.visible = true; captain.sit = false; captain.root.position.set(portrait() ? .62 : 1.02, 1.34, -.02); captain.root.rotation.set(0, -.42, 0); captain.pose({ r: 'hang', l: 'hang' }, true); buddy.pose({ r: 'rest', l: 'rest' }, true); mood(); look()
  }
  async function brief() {
    const b = D.brief, who = D.names.buddy, cap = D.names.captain; onDeck(); await wait(1.1); captain.pose({ r: { ...P.up, pos: [.3, .2, .42] } }); captain.look.set(-.2, 0, 0); await tell(b.captainHi, cap, 2.6); look(.5, .05); await wait(.4); look(); captain.pose({ r: 'hang' }); await tell(b.open, who, 3.2);
    setCards(ALL);
    for (const [id, text] of b.lessons) { sign(id, false); say(text, who); await teach(id); sign('rest'); snd.fx.good(); hint(''); await nod() }
    // 一個還沒有意思的手勢：你們自己說好
    setCards(D.blanks); sign('shrug', false); say(b.mine, who); let set = false;
    while (!set) {
      const r = await listen({ raw: true, idle: 9, again: () => say(b.mine, who) }); if (r.taken) { say(fmt(b.taken, { x: D.signs[r.taken]?.short.replace(/[？?]/, '') || b.takenOther }), who); await shake(); continue }
      if (r.shape || r.J) { G.mine = r; await wait(.2); sign('mine', false); mood(1); say(b.again, who); setCards(['ok', ...D.blanks]); const a = await listen({ raw: true, okToo: true }); if (a === 'ok' || a.taken === 'ok' || a.ok) set = true; else if (a.shape || a.J) { G.mine = a; sign('mine', false); snd.fx.pick(); await wait(1.4); const c = await listen({ raw: true }); if (c === 'ok' || c.taken === 'ok') set = true; else if (c.shape || c.J) { G.mine = c; sign('mine', false); await wait(1); set = true } } }
    }
    const m = G.mine; store.set('mine', m.J ? { J: m.J.map(v => v.toArray().map(x => +x.toFixed(3))), q: m.q.toArray(), left: m.left, vec: m.vec, key: m.key } : m); snd.fx.good(); mood(); await tell(b.agreed, who, 3.2); sign('rest'); await tell(b.plan, who, 4.2);
    setCards(['ok', 'bigok']); look(.45, .1); captain.look.set(-.25, 0, 0); captain.pose({ r: 'bigok' }); say(b.captain, cap); await teach('bigok', () => captain.pose({ r: 'bigok' })); captain.pose({ r: { ...P.up, pos: [.3, .2, .42] } }); snd.fx.good(); hint(''); await wait(1.3);
    setCards([]); look(); buddy.maskUp = false; await tell(b.ready, '', 2.2); await tell(b.go, '', 2.6);
  }
  async function teach(id, demo) { // 照著比；比錯他搖頭再示範一次
    for (; ;) { const r = await listen({ again: () => demo ? demo() : buddy.pose({ r: id }) }); if (r === id) return; if (demo) { captain.look.set(-.25, 0, .15); await wait(.6); captain.look.set(-.25, 0, 0); demo() } else { await shake(); buddy.pose({ r: id }) } }
  }

  /* ---------- 下水 ---------- */
  function intoWater() {
    epochGuard(); const f = $('#foam'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); snd.fx.splash(); body.classList.remove('briefing'); body.classList.add('under'); S.mode = 'dive'; S.d = 1.1; S.dv = 1.9; go(2.3, 1.1); S.z = -2.2; S.pitch = -.1; captain.root.visible = false; buddy.sit = false; buddy.maskUp = false; for (const e of [-1, 1]) { buddy.leg[e].foot.set(e * .13, -.98, -.42); buddy.leg[e].knee.set(0, 0, 1) } boat.position.set(2.4, 0, .4); face(); B.rel.set(-.3, .5, 2.2); buddy.pose({ r: 'rest', l: 'rest' }, true); for (let i = 0; i < 22; i++)bub.emit(V((Math.random() - .5) * 2.4, -1.4 - Math.random() * 1.4, S.z - .7 - Math.random() * 1.8), 12, .16, .02, 2.8)
  }
  const epochGuard = () => { };
  async function enter() {
    const E = D.events.enter; await wait(2.4); setCards(SEA); sign('ok', true, HW.ask); say(D.events.ear.ask); let id = await listen({ again: () => sign('ok', false) }); if (id !== 'ok') { await plain('enter', id) } else { told('enter', 'okPop' in E ? 'ok' : 'ok'); await nod() }
    for (; ;) {
      sign('down'); say(E.think); id = await listen({ again: () => sign('down', false) }); if (id === 'down' || id === 'ok') { told('enter', id); sign('down', false); return }
      if (id === 'up') { const e = told('enter', id); sign('up', false); go(.55, .9); await wait(1.6); say(e.then); mood(.8); await wait(1.4); await shake(); mood(); go(2.3, .9); await wait(1.2) } else await plain('enter', id)
    }
  }

  // 耳壓：反射性地回 OK，就會被帶著繼續往下
  async function ear() {
    const E = D.events.ear, both = G.vary.guess ? ['gaugeP', 'ear'] : ['ear', 'gaugeP']; S.side = G.vary.side; S.earOn = true; S.eq = S.d + .8; go(9.6, .62); S.zt = -8.5; S.zr = .55; await until(() => S.ear > .34); say(E.feel); await wait(1.7); const ask = () => sign('ok', false); sign('ok', true, HW.ask); say(E.ask); let oks = 0, id;
    for (; ;) {
      id = await listen({ again: ask, idle: 6 });
      if (id === 'ok' || id === 'down') { told('ear', id); oks++; sign('down', id === 'ok'); go(Math.min(S.d + 1.7, 9.6), .8); await wait(1.5); say(E.worse); await wait(1.5); if (oks > 1) { spend(14); hold(); mood(1, true); face({ d: 1.25 }); sign('stop'); await tell(E.rescue, '', 2.4); if (await guess()) break } else { sign('ok', true, HW.ask); mood(.5, true) } continue }
      hold(); if (id === 'prob') { told('ear', id); sign('stop', false); mood(.7, true); face({ d: 1.3 }); await wait(1); if (await guess()) break; continue }
      if (id === 'up') { told('ear', id); if (await rise()) break; continue }
      if (id === 'stop') { told('ear', id); sign('stop', false); await wait(1.7) } else await plain('ear', id); sign('ok', true, HW.ask); mood(.4, true)
    }
    S.earOn = false; mood(); face(); await wait(.6);
    for (; ;) { sign('ok', true, HW.better); say(E.calm); id = await listen({ again: ask }); if (id === 'ok') { told('ear', 'okPop'); break } if (id === 'down') { told('enter', 'down'); break } await plain('ear', id) }
    sign('down'); go(10.4, 1.05); await wait(1.2); say('');
    async function guess() { // 他猜哪裡不對，你要確認
      for (let i = 0; ; i++) {
        const g = both[i % 2]; sign(g); if (g === 'gaugeP') look(.2, -.45); else look(); say(E.guess); const r = await listen({ again: () => sign(g, false) }); look();
        if (r === 'ok') { if (g === 'ear') { told('ear', 'yes'); snd.fx.good(); sign('up'); go(S.d - 1.7, .5); await relief(); return true } told('ear', 'yesWrong'); look(.2, -.5); await wait(1.5); look(); await shake(); say(E.wrong); await wait(.8); continue }
        if (r === 'up') { told('ear', 'up'); if (await rise()) return true; continue } if (r === 'prob' || r === 'stop' || r === 'mine') { told('ear', 'no'); say(E.wrong); await wait(1); continue } if (r === 'air' && g === 'gaugeP') { told('ear', 'yesWrong'); await shake(); continue } await plain('ear', r)
      }
    }
    async function relief() { await until(() => S.ear < .06 || S.d < 2.3, 7); S.eq = S.d; snd.fx.pop(); bub.emit(cam.position.clone().add(V(S.side * .3, -.1, -.6)), 14, .1, .012, 2); say(E.pop); mood(0); await wait(1.6) }
    async function rise() { // 比了「上升」：耳朵會通，但他以為你要結束
      sign('up'); go(1.9, .62); await relief(); say(E.stillUp); for (; ;) { const r = await listen({ again: () => sign('up', false), until: () => S.d < 2.2 && S.tgt !== null && S.d - S.tgt < .25 }); if (r === 'stop' || r === 'down') { told('ear', r === 'down' ? 'x' : 'stop'); hold(); sign(r, false); await wait(1.4); return true } if (r === null) { sign('shrug', false); hold(); await wait(1.6); return true } if (r === 'ok') { told('turtle', 'okRise'); say(D.events.turtle.okUp); sign('up', false) } else await plain('ear', r) }
    }
  }

  // 海龜：先用你們約定的手勢叫他，再把心情講對
  function turtlePath(way, sp, at) { Tt.on = true; Tt.way = way; Tt.i = 0; Tt.sp = sp; if (at) { Tt.p.copy(at); Tt.d.copy(way[0]).sub(at).normalize() } }
  const rel = (x, y, d) => V(x, -S.d + y, S.z - d);
  async function turtleEv() {
    const E = D.events.turtle; await until(() => S.d > 9.9 || S.tgt === null, 9); face({ d: 1.75, x: portrait() ? -.1 : -.42 }); sign('rest'); look(-.3, -.35); say(''); const d0 = S.d; const circle = () => turtlePath([rel(1.5, .30, 4.2), rel(-.7, .55, 4.6), rel(-3.6, .7, 6), rel(-1, .8, 9), rel(4, .5, 8)], .85, Tt.on ? null : rel(6.2, .1, 7.5)); circle(); schools.jack.uni.uScare.value = .5; snd.fx.wonder(); await wait(3.2); say(E.see); S.lookAt = () => Tt.p; S.lookW = .16;
    let seen = false, tries = 0;
    while (!seen) {
      const id = await listen({ idle: 99, until: () => listen_ && listen_.t > 11 }); tries++;
      if (id === 'mine') { told('turtle', 'mine'); seen = true } else if (id === null) { say(tries > 2 ? E.near : E.miss); if (tries > 2) seen = true; else circle() }
      else if (id === 'prob') { const e = told('turtle', 'prob'); say(e.then); mood(.5, true); face({ d: 1.2, x: -.25 }); look(.2, -.4); await wait(2.4); look(); await shake(); mood(); face({ d: 1.75, x: -.42 }); say(E.miss); circle() }
      else if (id === 'up') { told('turtle', 'upFirst'); seen = await wrongRise(d0); circle(); say(E.back) }
      else if (id === 'ok') { const e = told('turtle', 'ok'); sign('ok', false); say(e.then); await wait(2); circle(); say(E.miss) } else { await plain('turtle', id); circle(); if (tries > 3) { say(E.near); seen = true } else say(E.see) }
    }
    // 他轉身，看見
    if (Tt.p.distanceTo(cam.position) > 7.5) turtlePath([rel(1.2, .3, 4), rel(-1, .5, 4.6), rel(-3, .7, 7)], .85, rel(4.6, .2, 5.4)); place({ yaw: 2.75, x: portrait() ? -.3 : -.75, d: 1.95 }); mood(1); snd.fx.wonder(); await wait(2.9); face({ x: portrait() ? -.12 : -.42, d: 1.75 }); mood(1); await wait(.7); sign('mine'); say(E.joy);
    for (; ;) {
      const id = await listen({ again: () => sign('mine', false), idle: 9 });
      if (id === 'up') { told('turtle', 'up'); await wrongRise(d0); mood(1); say(E.back); sign('mine', false); continue }
      if (id === 'ok' || id === 'mine' || id === 'stop') { told('turtle', id === 'ok' ? 'okJoy' : id === 'stop' ? 'stopJoy' : 'mine'); sign(id, false); break } await plain('turtle', id); sign('mine', false); say(E.joy)
    }
    // 靜下來，牠游近
    S.quiet = true; say(''); mood(.8); await wait(.8); sign('rest'); place({ x: portrait() ? -.34 : -1.12, y: -.25, d: 2.05, yaw: .75, pitch: .25 }); look(.5, .15); turtlePath([rel(1.7, -.10, 4.4), rel(.72, .0, 2.3), rel(-.5, .55, 1.9), rel(-2.6, 1.9, 2.6), rel(-6, 4.6, 5)], .78, rel(4.6, -.5, 7.5)); S.lookAt = () => Tt.p; S.lookW = .62; snd.fx.wonder(); await until(() => Tt.i >= 1 && Tt.p.distanceTo(cam.position) < 2.75, 9); await wait(.35); S.snap = 'photo'; snd.fx.shutter(); await wait(3.6); S.lookW = .3; await wait(1.4); S.lookAt = null; S.quiet = false; schools.jack.uni.uScare.value = 0; mood(); look();
    async function wrongRise(d) { // 「讚」被讀成上升：海龜在腳下越來越小
      const dn = S.d; sign('up'); mood(0); Tt.sp = .5; turtlePath([V(1.2, -dn - .8, S.z - 4), V(-1.5, -dn - 1.3, S.z - 6), V(1.5, -dn - 1.2, S.z - 7)], .5); S.lookAt = () => Tt.p; S.lookW = .75; go(5.1, .85); await wait(1.7); say(E.rising); await wait(1.4); if (!G.photo2) S.snap = 'photo2'; const s = clock; let stage = 0;
      for (; ;) {
        const id = await listen({ idle: 99, until: () => stage === 0 && (S.d < 5.6) }); if (stage === 0 && clock - s > 3) say(E.far);
        if (id === null) { stage = 1; hold(); sign('stop'); spend(8); say(E.hold); continue } if (id === 'ok' && stage === 0) { told('turtle', 'okRise'); say(E.okUp); sign('up', false); go(5.1, 1); continue } if (id === 'up') { told('turtle', 'okRise'); sign(stage ? 'stop' : 'up', false); continue }
        if (id === 'stop') { told('turtle', 'stop'); hold(); sign('stop', false); stage = 1; say(E.stopped); continue } if (id === 'down' || id === 'mine') { told('turtle', id); sign('down', false); spend(8); go(d, 1.15); turtlePath([V(1.6, -d + .2, S.z - 4), V(-.9, -d + .4, S.z - 4.4), V(-3, -d + .7, S.z - 7), V(3, -d + .5, S.z - 7)], .7); await until(() => S.d > d - .5, 9); S.lookW = .16; return id === 'mine' } await plain('turtle', id)
      }
    }
  }

  async function travel(dz, d, rate = 1.15) { sign('rest'); buddy.pose({ l: 'rest' }); look(); place({ x: portrait() ? .1 : -.35, y: -.05, d: 2.6, yaw: Math.PI * .94, pitch: 1.18, kick: 1, rate: 1.5 }); await wait(.8); swim(dz, rate); if (d) go(d, .5) }

  // 廢棄漁網：他手掌晃了晃。在陸地上，那叫「還好啦」
  async function netEv() {
    const E = D.events.net; await travel(8.5, 11.4); say(''); await wait(4.4); const nz = S.zt - 3.3, nx = portrait() ? -.42 : -.8, ny = DiveSea.floor(nx, nz), by = ny + 1.62; net.visible = true; net.position.set(nx, by - 1.12, nz); net.u.uFall.value = 0; net.u.uPull.value = 0; await until(() => S.zt === null || Math.abs(S.z - S.zt) < 1.4, 8); go(-by - .02, .7); S.pitTo = -.1; caught(true); B.at = V(nx, by, nz + .15); B.yawTo = 0; B.pitTo = .12; B.kick = .15; net.u.uPull.value = 1; snd.fx.odd(); spend(4); await wait(1.7); mood(.5, true); sign('prob'); say(E.see); let far = false, wrong = false, id, tries = 0;
    for (; ;) {
      id = await listen({ again: () => sign(tries ? 'legP' : 'prob', false) }); tries++;
      if (id === 'ok' && tries === 1 && !far) { told('net', 'ok'); wrong = true; far = true; say(''); swim(6.6, 1.35); S.yawTo = 0; await wait(3.6); say(E.gone); await wait(1.1); snd.fx.clank(); say(E.clank); await wait(1.3); S.yawTo = -Math.PI; snd.fx.clank(); await wait(1.8); S.zt = B.at.z - 3.1; B.yawTo = Math.PI; mood(1, true); sign('prob'); await wait(1); continue }
      if (id === 'ok' || (tries > 1 && (id === 'stop' || id === 'prob' || id === 'down'))) { told('net', id === 'ok' ? 'okGo' : id); break } if (id === 'up') { const e = told('net', 'up'); say(e.then); net.u.uPull.value = 2.2; B.at.y += .35; await wait(.5); B.at.y -= .35; net.u.uPull.value = 1; spend(5); await shake(); sign('legP'); say(E.leg); continue }
      if (id === 'stop' || id === 'prob') { told('net', id); if (id === 'prob') await shake(); sign('legP'); look(0, -.4); say(E.leg); await wait(.8); look(); continue } await plain('net', id); sign('legP'); say(E.leg)
    }
    // 游過去解開
    sign('rest'); const s = far ? -1 : 1; S.zt = B.at.z + 1.25 * s; S.zr = .8; S.lookAt = () => V(net.position.x, net.position.y + .62, net.position.z); S.lookW = .8; say(E.caught); await wait(2); me.auto = 'work'; me.want = 1; for (let i = 0; i < 4; i++) { snd.fx.snip(); net.u.uPull.value = 1 - i * .25; await wait(.55) } for (let k = 0; k < 20; k++) { net.u.uFall.value = k / 20; await wait(.03) } caught(false); S.pitTo = 0; me.want = 0; me.auto = null; snd.fx.good(); say(E.free); S.lookAt = null; S.lookW = 0; B.at.y += .35; await wait(1.1); B.at = null; S.yawTo = 0; if (far) { place({ x: -.4, y: -.1, d: -1.4 }, false); B.rel.set(B.rel.x, B.rel.y, -1.4) } await wait(.5); face(); S.zt = null; mood(.4); await wait(far ? 1.6 : .8); sign('ok', true, HW.thanks); if (wrong) say(E.aha); await wait(2.4); mood();
  }
  const caught = on => { for (const e of [-1, 1]) buddy.leg[e].foot.set(e * .13, on ? -1.05 : -.98, on ? (e < 0 ? -.05 : -.3) : -.42) };

  // 海流：他要往那邊去，前面的軟珊瑚卻全倒了
  async function currentEv() {
    const E = D.events.current; await travel(8.5, 12.2); say(''); whips.set(0, S.zt); whips.visible = true; await wait(3.6); S.flowTo = 1; await wait(2.6); face({ x: portrait() ? -.12 : -.42, d: 1.85 }); await wait(1.2); const side = log => { sign('side', log); buddy.pose({ r: 'rest', l: 'sideL' }) }; side(true); look(.9, 0); say(E.see); let id, n = 0;
    for (; ;) {
      id = await listen({ again: () => { side(false); say(E.hint) }, idle: 5.5 });
      if (id === 'ok' || id === 'down' || id === 'up') { told('current', id === 'ok' ? 'ok' : id); if (id !== 'ok') { await plain('x', id); side(false); continue } buddy.pose({ l: 'rest', r: 'rest' }); place({ x: 1.1, d: 2.4, yaw: 1.8, pitch: 1, kick: 1 }); await wait(.9); say(E.swept); S.flowTo = 2.6; S.shake = 1; S.rollTo = .32; snd.fx.whoosh(); swim(7, 3.2); spend(18); mood(1, true); await wait(2.4); sign('stop'); S.flowTo = .5; S.shake = 0; S.rollTo = 0; await tell(E.safe, '', 2.4); break }
      told('current', id === 'prob' ? 'prob' : id); buddy.pose({ l: 'rest' }); sign('stop', false); look(1, .1); mood(1); await wait(1.5); look(); say(E.saw); await nod(); sign('ok', true, HW.notGo); await wait(1.4); break
    } buddy.pose({ l: 'rest' }); S.flowTo = .1; mood(); face(); await wait(1)
  }

  // 殘壓：沒有人會來問你，要記得下水前說好的事
  async function airEv() {
    const E = D.events.air, mine = !G.vary.buddyLow; await travel(8, 12.2); say(''); S.airTo = Math.min(S.airTo ?? S.air, mine ? 73 : 104); await wait(5.2); face({ d: 1.75, x: portrait() ? -.1 : -.4 }); await wait(1.2); let id;
    if (!mine) { mood(.6, true); look(.2, -.5); await wait(1); look(); sign('air'); say(E.buddy); for (; ;) { id = await listen({ again: () => sign('air', false) }); if (id === 'up') { told('air', 'upBuddy'); break } if (id === 'ok') { told('air', 'okBuddy'); await nod(); sign('up'); say(E.thumb); id = await listen({ again: () => sign('up', false) }); if (id === 'up' || id === 'ok') { told('boat', id + 'Safe'); break } } else if (id === 'down') { told('air', 'downBuddy'); await shake() } else if (id === 'air') { told('air', 'air'); await wait(.6); break } else await plain('air', id); sign('air') } mood(); return }
    place({ yaw: .9 }); look(.7, -.5); await wait(1); face({ d: 1.75, x: -.4 }); look(); S.drain = .75; sign('down'); say(E.see); let hinted = 0;
    for (; ;) {
      id = await listen({ idle: 6, again: () => { if (S.air < 71 && !hinted++) { say(E.hint) } else sign('down', false) } });
      if (id === 'air') { told('air', 'air'); await checked(); return } if (id === 'up') { told('air', 'up'); sign('up', false); await tell(E.knows, '', 2.4); return }
      if (id === 'prob') { told('air', 'prob'); mood(.5, true); face({ d: 1.3 }); sign('ear'); say(D.events.ear.guess); const r = await listen({}); if (r === 'air') { told('air', 'air'); await checked(); return } if (r !== 'ok') told('ear', 'no'); else { told('ear', 'yesWrong'); await shake() } sign('gaugeP'); look(.2, -.5); await wait(1); told('ear', 'x'); G.log.pop(); await checked(); return }
      if (id === 'ok' || id === 'down') { told('air', id); break } await plain('air', id); sign('down', false)
    }
    // 跟著往下：更深、更暗、空氣掉得更快
    sign('down', false); place({ x: -.1, y: -.5, d: 2.3, yaw: 2.9, pitch: 1.5, kick: 1 }); go(15.4, .85); S.zt = S.z - 3; S.xt = 9.5; S.yawTo = -.34; S.dimTo = .45; S.airTo = 49; S.drain = 1.2; await wait(1.6); say(E.deep); await wait(3.4); hold(); S.zt = null; S.yawTo = 0; face(); snd.fx.beep(); await wait(.8); sign('ok', true, HW.ask); say(E.heavy);
    for (; ;) { id = await listen({ again: () => sign('ok', false) }); if (id === 'air' || id === 'prob') { told('air', id); await checked(); break } if (id === 'up') { told('air', 'up'); sign('up', false); await wait(1); break } if (id === 'ok' || id === 'down') { told('air', id === 'ok' ? 'okLow' : 'down'); S.airTo = 28; snd.fx.beep(); await wait(1.6); snd.fx.beep(); mood(1, true); face({ d: 1.2 }); look(.2, -.5); say(E.alarm); await wait(2.6); look(); sign('hold', false); S.airTo = 28; S.share = true; await tell(E.share, '', 2.8); buddy.given = true; sign('up'); id = await listen({ again: () => sign('up', false) }); told('boat', id === 'ok' ? 'okSafe' : 'upSafe'); break } await plain('air', id); sign('ok', false) }
    S.dimTo = 0; mood();
    async function checked() { S.drain = .1; mood(1, true); face({ d: 1.3 }); look(.2, -.5); sign('gaugeP', false); say(E.got); await wait(1.9); look(); mood(.2); sign('up'); say(E.thumb); for (; ;) { const r = await listen({ again: () => sign('up', false) }); if (r === 'up' || r === 'ok') { told('boat', r + 'Safe'); return } if (r === 'down') { told('air', 'downBuddy'); await shake(); sign('up', false) } else { await plain('air', r); sign('up', false) } } }
  }

  // 上升、5 公尺停留、頭上的船
  async function rise() {
    const E = D.events.stop5, C = D.events.boat; S.drain = .08; S.xt = 0; S.dimTo = 0; S.flowTo = 0; say(''); mood(); sign('up', false); face({ y: -.1 }); go(5, 1.05); S.pitTo = .13; await until(() => S.d < 5.35, 15); S.pitTo = 0; hold(); go(5, .5); let id;
    for (; ;) { sign('stop'); say(E.see); id = await listen({ again: () => sign('stop', false) }); if (id === 'stop' || id === 'ok') { told('stop5', id); break } if (id === 'up') { told('stop5', 'up'); go(3.7, .8); await wait(1); mood(1, true); face({ d: 1.15 }); go(5, 1.1); say(E.pull); await shake(); mood(); face(); await wait(.6); continue } await plain('stop5', id) }
    say(E.rest); sign('rest'); S.stopOn = true; for (let k = 0; k <= 40; k++) { S.stop = k / 40; await wait(.13) } S.stopOn = false; snd.fx.good();
    const late = G.vary.lateBoat; let gone = false; const pass = (z = S.z - 2.6) => { ship.visible = true; ship.position.set(-30, .05, z); ship.rotation.y = 0; S.ship = { v: 4.1 }; }; const passed = () => !S.ship || ship.position.x > 9;
    if (!late) { pass(); await wait(1.2) } look(-.1, -.4); await wait(.8); look(); sign('up'); say(late ? C.go : C.hum);
    for (; ;) {
      id = await listen({ again: () => sign('up', false), idle: 6, until: () => S.ship && !gone && ship.position.x > -7 });
      if (gone || (late && !S.ship)) { if (id === 'up' || id === 'ok') { told('boat', id + 'Safe'); if (late && !gone) { sign('up', false); go(1.6, .42); await wait(1.4); pass(S.z - 2.2); ship.position.x = -26; say(C.hum); const r = await listen({ idle: 99, until: () => ship.position.x > -7 }); if (r === 'stop' || r === 'down') { told('boat', r); sign(r === 'down' ? 'down' : 'stop', false); hold(); go(5.2, 1.3); await watch() } else { if (r) told('boat', r === 'ok' ? 'ok' : r === 'up' ? 'up' : 'x'); await near() } gone = true; sign('up'); say(C.go); continue } break } if (id === null) continue; await plain('boat', id); sign('up', false); continue }
      if (id === 'up' || id === 'ok') { told('boat', id); sign('up', false); go(2.1, 1.5); await until(() => ship.position.x > -7, 9); await near() } else if (id === null) { await watch() } else { told('boat', id); sign(id === 'down' ? 'down' : 'stop', false); if (id === 'down') go(6.4, 1); await watch(); go(5, .8) }
      gone = true; await wait(1.2); say(C.quiet); look(-.6, .7); await wait(1.1); look(.6, .7); await wait(.9); look(); sign('up'); say(C.go)
    }
    async function watch() { S.lookAt = () => V(ship.position.x * .8, -.2, ship.position.z); S.lookW = .7; mood(1); look(0, .7); say(C.safe); await until(passed, 9); await wait(.8); S.lookAt = null; S.lookW = 0; look(); mood() }
    async function near() { S.shake = 1; mood(1, true); snd.fx.whoosh(); say(C.near); S.lookAt = () => V(ship.position.x * .8, -.1, ship.position.z); S.lookW = .8; go(5.4, 2.6); spend(12); for (let i = 0; i < 9; i++) { bub.emit(V(ship.position.x - 3.4, -.6, ship.position.z), 14, .5, .03, 1.8); await wait(.12) } await until(passed, 9); S.shake = 0; sign('stop'); await wait(1); S.lookAt = null; S.lookW = 0; mood(); go(5, .8) }
    say(''); sign('rest'); face({ y: -.05 }); go(.0, .85); S.pitTo = .2; await until(() => S.d < .75, 14);
  }

  // 水面：小手勢看不到；揮手是求救
  function atSurface() {
    const f = $('#foam'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); snd.fx.splash(); buddy.given = S.share = false; S.mode = 'top'; S.x = S.xt = S.vx = 0; S.tgt = null; S.d = 0; S.dv = 0; S.yawTo = S.yaw = 0; S.pitTo = .02; S.pitch = .02; body.classList.remove('under'); S.lookAt = null; S.roll = 0; hint(''); ship.visible = false; S.ship = null; boat.visible = true; boat.position.set(portrait() ? .5 : 1.6, 0, S.z - 11.5); boat.rotation.y = .32; captain.root.visible = true; captain.root.position.set(boat.position.x + (portrait() ? .1 : .5), 1.36, boat.position.z + .95); captain.root.rotation.set(0, 0, 0); captain.pose({ r: 'brow', l: 'hang' }, true); buddy.root.rotation.set(0, 0, 0); place({ x: portrait() ? -.33 : -1.0, y: .10, d: 2.0, yaw: Math.PI * .86, pitch: .05, kick: .4 }, true); buddy.pose({ r: 'rest' }, true) }
  async function surface() {
    const E = D.events.surface; atSurface(); setCards(TOP); await wait(1.8); say(E.see); let id, came = false, n = 0;
    for (; ;) {
      id = await listen({ again: () => captain.pose({ r: 'brow' }) }); if (id === 'stop') id = 'wave'; if (id === 'bigok') { told('surface', id); break }
      if (id === 'wave') { if (came) { told('surface', 'wave'); await wait(.5) } else { told('surface', 'wave'); came = true; snd.fx.horn(); captain.wide = 1; captain.pose({ r: 'wave', l: 'wave' }); await wait(.8); say(E.rescue); S.boatGo = V(boat.position.x * .8, 0, S.z - 6.4); throwRing(); await wait(3.6); captain.wide = 0; captain.pose({ r: 'brow', l: 'hang' }) } say(E.shout); continue }
      n++; told('surface', id === 'ok' || id === 'up' ? id : 'ok'); captain.pose({ r: 'brow' }); captain.root.rotation.x = .22; say(E.small); await wait(2); captain.root.rotation.x = 0; if (n > 1) { captain.pose({ r: 'bigok' }); await wait(1.2) }
    }
    place({ yaw: Math.PI * .8 }); buddy.pose({ r: 'bigok' }); await wait(.9); captain.pose({ r: 'bigok', l: 'hang' }); snd.fx.horn(); say(E.done); await wait(1); snd.fx.good(); if (!G.photo) S.snap = 'photo'; S.boatGo = V(boat.position.x * .8, 0, S.z - 6.8); await wait(3.4)
  }
  const ringT = new T.Mesh(new T.TorusGeometry(.34, .1, 12, 30), A.paint('#ff6a3c', 'float a=atan(vL.y,vL.x);base=mix(base,vec3(1.),step(.72,abs(sin(a*2.))));')); ringT.visible = false; world.add(ringT);
  function throwRing() { ringT.visible = true; S.ringT = { t: 0, a: V(captain.root.position.x, 1.6, captain.root.position.z), b: V(.55, .03, S.z - 2.7) } }

  /* ---------- 整趟潛水 ---------- */
  async function play(skip) {
    epoch++; resetState(); const run = G.run; G.vary = run === 0 ? { guess: false, side: 1, buddyLow: false, lateBoat: false, mid: [turtleEv, netEv] } : { guess: Math.random() < .6, side: pick([-1, 1]), buddyLow: Math.random() < .5, lateBoat: Math.random() < .5, mid: pick([[netEv, turtleEv], [turtleEv, currentEv], [currentEv, turtleEv]]) }; if (window.__test?.vary) Object.assign(G.vary, window.__test.vary);
    if (G.vary.names) G.vary.mid = G.vary.names.map(n => ({ turtle: turtleEv, net: netEv, current: currentEv })[n]);
    body.classList.remove('at-title', 'at-log'); $('#log').hidden = true; body.classList.add('playing'); cover.group.visible = false; S.last = null; loadMine();
    const e = epoch, steps = [skip ? null : brief, async () => { S.mode === 'title' && onDeck(); await wait(skip ? .4 : .2); intoWater() }, enter, ear, ...G.vary.mid, airEv, rise, surface]; const from = window.__test?.from || 0;
    for (let i = from; i < steps.length; i++) { if (e !== epoch) return; if (from && i === from) { onDeck(); intoWater(); S.d = [0, 1, 2, 6, 10.4, 11, 12, 12, 5][i] || 10; setCards(SEA); if (i > 3) S.z = -8 - (i - 4) * 9; S.air = 150 - i * 8; S.tgt = null; S.dv = 0 } G.step = i; if (steps[i]) await steps[i](); if (e !== epoch) return } finish();
  }
  function finish() { G.run++; store.set('runs', G.run); window.PG?.stamp('dive', { miss: G.miss }); showLog() }
  function home() { epoch++; why = null; $('#why').hidden = true; resetState(); $('#log').hidden = true; body.className = 'at-title' + (G.mode === 'cam' ? ' by-cam' : ''); cover.group.visible = true; captain.root.visible = false; boat.visible = true; boat.position.set(7.5, 0, -21); boat.rotation.y = .35; buddy.root.position.set(0, -50, 0); turtlePath([V(2.4, -1.55, -7.6), V(-1.6, -1.35, -7), V(-6, -1.9, -9), V(-2, -2.4, -13), V(6, -2.2, -11)], .62, V(4.4, -1.7, -8.6)); $('#cam-msg').textContent = ''; DiveCamera.stop(); G.mode = 'btn'; body.classList.remove('by-cam') }

  /* ---------- 潛水日誌 ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function showLog() {
    body.classList.remove('playing', 'briefing', 'under'); body.classList.add('at-log'); const L = $('#log'), W = 152, list = G.log.filter((x, i) => !(x.who === 'bud' && G.log[i - 1]?.who === 'bud' && G.log[i - 1].sign === x.sign)), w = Math.max(list.length * W + 40, innerWidth), max = Math.max(S.max, 12), y = d => 62 + clamp(d / max) * 190; let path = `M0,40`; list.forEach((x, i) => { const px = 20 + i * W + W / 2; path += i ? ` S${px - W / 2},${y(x.d)} ${px},${y(x.d)}` : ` Q${px - 50},40 ${px},${y(x.d)}` }); const n = G.miss, C = D.compare, E = D.end;
    const st = list.map((x, i) => `<div class="st ${x.miss ? 'miss' : ''} ${x.who === 'bud' ? 'bd' : ''}" style="left:${20 + i * W}px"><div class="im" style="top:${y(x.d)}px"><img alt="${esc(D.signs[x.sign]?.shape)}" src="${Icons.get(x.sign, x.who)}"></div><div class="tx">${x.who === 'bud' ? esc(fmt(LG.his, { x: x.text })) : `<i class="said">${esc(fmt(LG.said, { x: x.said }))}</i><i class="heard">${esc(x.heard)}</i>`}</div></div>`).join('');
    L.innerHTML = `<div class="pg"><header class="lh"><h2>${esc(LG.title)}</h2><p>${esc(fmt(LG.line, { n: G.run, place: D.place, d: S.max.toFixed(1), air: Math.round(S.air) }))}</p><p class="verdict">${esc((n === 0 ? E.zero : n < 6 ? E.some : E.many).replace('{n}', n))}</p></header>
<p class="legend"><span style="--c:#ffd23f">${esc(LG.you)}</span><span style="--c:#ff7b3e">${esc(LG.him)}</span><span style="--c:#0a5a72">${esc(LG.read)}</span>${n ? `<span style="--c:#d9451a">${esc(LG.off)}</span>` : ''}</p>
<div class="strip" tabindex="0" aria-label="${esc(LG.strip)}"><div class="in" style="width:${w}px"><svg class="prof" width="${w}" height="300"><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6d8"/><stop offset="1" stop-color="#0a5f7e"/></linearGradient></defs><rect y="40" width="${w}" height="260" fill="url(#dg)"/><path d="M0,40H${w}" stroke="#fff" stroke-width="3"/>${[5, 10].map(d => `<path d="M0,${y(d)}H${w}" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 9"/><text x="8" y="${y(d) - 6}" fill="#fff" font-size="17">${esc(fmt(LG.metre, { n: d }))}</text>`).join('')}<path d="${path}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="4"/></svg>${st}</div></div>
<div class="two">${G.photo ? `<figure class="photo"><img alt="${esc(LG.photoAlt)}" src="${G.photo}"><figcaption>${esc(G.photo2 ? LG.photoBack : LG.photo)}</figcaption></figure>` : ''}<div class="world" role="slider" tabindex="0" aria-label="${esc(LG.level)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><div class="sea2"><svg viewBox="0 0 400 14" preserveAspectRatio="none"><path d="M0 8Q25 0 50 8T100 8T150 8T200 8T250 8T300 8T350 8T400 8V14H0z" fill="#19a3b5"/></svg></div><div class="row" style="--n:${C.length}">${C.map(c => `<div class="c"><p class="l">${esc(c.land)}</p><img alt="${esc(D.signs[c.sign].shape)}" src="${Icons.get(c.sign)}"><p class="w">${esc(c.water)}</p></div>`).join('')}</div><button class="grip" type="button" tabindex="-1" aria-hidden="true"></button></div></div>
<div class="redo"><p>${esc(D.again.lead)}</p><button class="hot" id="redo">${esc(D.again.open)}</button></div><p class="note">${esc(E.note)}</p><div class="log-btns"><button class="hot" id="more">${esc(LG.again)}</button><button id="tt2">${esc(UI.teacher)}</button><a href="../../index.html">${esc(UI.home)}</a></div></div>`;
    L.hidden = false; L.scrollTop = 0; snd.fx.wonder(); const strip = L.querySelector('.strip'), fm = list.findIndex(x => x.miss); if (20 + (fm + 1) * W > strip.clientWidth) setTimeout(() => strip.scrollTo({ left: Math.max(0, 20 + (fm - 2) * W), behavior: calm ? 'auto' : 'smooth' }), 1500);
    const wd = L.querySelector('.world'), setW = k => { k = clamp(k, .04, .96); wd.querySelector('.sea2').style.height = (1 - k) * 100 + '%'; wd.querySelector('.grip').style.top = k * 100 + '%'; wd.querySelectorAll('.l').forEach(e => e.style.opacity = k > .62 ? 1 : k < .38 ? .12 : .55); wd.querySelectorAll('.w').forEach(e => e.style.opacity = k < .38 ? 1 : k > .62 ? .12 : .55); wd.dataset.k = k; wd.setAttribute('aria-valuenow', Math.round(100 - k * 100)) }; setW(.5); const mv = e => { const b = wd.getBoundingClientRect(); setW((e.clientY - b.top) / b.height) }; wd.onpointerdown = e => { wd.setPointerCapture(e.pointerId); mv(e); wd.onpointermove = mv }; wd.onpointerup = wd.onpointercancel = () => wd.onpointermove = null; wd.onkeydown = e => { const k = +wd.dataset.k; if (e.key === 'ArrowUp') setW(k - .12); else if (e.key === 'ArrowDown') setW(k + .12); else return; e.preventDefault() };
    if (!calm) { let a = 0; const id = setInterval(() => { a += .05; if (!wd.isConnected || wd.matches(':active') || a > 6.3) return clearInterval(id); setW(.5 + Math.sin(a) * .34) }, 40) }
    L.querySelector('#more').onclick = () => { play(true) }; L.querySelector('#tt2').onclick = () => PG.openTeacher('dive'); L.querySelector('#redo').onclick = () => whyOpen(false)
  }

  /* ---------- 再比一次：手勢不變，一次只換一個條件（文字在 data.js 的 again） ---------- */
  const Y = D.again; let why = null;
  function loadMine() { const m = store.get('mine'); if (m) G.mine = m.J ? { ...m, J: m.J.map(a => V(...a)), q: new T.Quaternion(...m.q) } : m }
  function whyOpen(direct) { // direct：從「給老師」直接打開，看完回到標題
    why = { direct, mode: G.mode, cls: body.className, G: { log: G.log, miss: G.miss, photo: G.photo, photo2: G.photo2 }, res: {}, first: {}, told: {} }; G.mode = 'btn'; loadMine(); snd.start(); body.classList.remove('at-title', 'at-log', 'playing', 'by-cam'); $('#log').hidden = true; $('#why').hidden = false; cover.group.visible = false; whySet(Y.sets[0]);
  }
  function whyClose() { const k = why; if (k.direct) { home(); return } epoch++; resetState(); why = null; Object.assign(G, k.G, { mode: k.mode }); $('#why').hidden = true; body.className = k.cls; $('#log').hidden = false; $('#redo').focus({ preventScroll: true }) }
  function stage(p) { // 換到船上、水裡或水面
    resetState(); Object.assign(G, why.G); S.boatGo = null; S.drain = 0; S.air = 140; ringT.visible = false; S.ringT = null; why.at = p; if (p === 'deck') { const f = $('#foam'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); onDeck(); body.classList.remove('briefing', 'can-skip') } else if (p === 'top') { S.z = -3; atSurface() } else { intoWater(); S.d = 7.4; S.dv = 0; S.tgt = null; S.z = -12; S.pitch = 0; face({ d: 1.85 }); B.rel.copy(B.to) }
  }
  const swimBy = far => turtlePath(far ? [rel(-2.4, .8, 5.6), rel(-6, 1.6, 8), rel(-14, 3, 14)] : [rel(1.5, .30, 4.2), rel(-.7, .55, 4.6), rel(-2.2, .6, 6), rel(1, .7, 8), rel(3, .5, 6)], far ? 1.1 : .6, far && Tt.on ? null : rel(3.4, .25, 4.8));
  function whyLine(who, text, more) { say(''); const l = $('#w-line'); l.innerHTML = `<b>${esc(who)}</b>${esc(text)}${more ? `<small>${esc(more)}</small>` : ''}`; l.classList.remove('new'); void l.offsetWidth; l.classList.add('new') }
  function whySet(X) {
    epoch++; stage(X.id === 'place' ? 'deck' : 'sea'); why.X = X; why.res[X.id] ||= []; if (X.id === 'deal') swimBy(); whyLine(Y.guess, X.ask);
    const bs = X.rows.map((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cd'; b.innerHTML = `<i class="pic ${o.place || 'sea'} ${o.act || ''}"><img alt="" src="${X.id === 'before' ? Icons.get(o.sign, 'bud') : Icons.get(X.id === 'deal' ? 'mine' : 'up')}"></i><span><b>${esc(o.name)}</b><small></small></span>`; b.onclick = () => whyOne(X, i); return b }); $('#w-rows').replaceChildren(...bs); whyMarks(); whyNav()
  }
  function whyMarks(on) { const X = why.X; [...$('#w-rows').children].forEach((b, i) => { const o = X.rows[i], sm = b.querySelector('small'); sm.textContent = why.res[X.id][i] ? fmt(Y.read, { x: o.read }) : ''; sm.className = o.miss ? 'miss' : ''; if (on !== undefined) b.classList.toggle('on', on === i); if (why.first[X.id] === i && !b.querySelector('em')) b.insertAdjacentHTML('beforeend', `<em>${esc(Y.guessed)}</em>`) }) }
  function whyNav() {
    const X = why.X, n = $('#w-nav'), mk = (cls, text, f) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.onclick = f; return b }, all = X.rows.every((_, i) => why.res[X.id][i]), t = document.createElement('div'); t.className = 'sets'; n.replaceChildren();
    if (all && !why.told[X.id]) n.append(mk('hot', Y.whyAsk, () => { why.told[X.id] = 1; snd.fx.good(); whyLine(Y.whyAsk, X.why); whyNav() })); for (const s of Y.sets) t.append(mk(s === X ? 'on' : why.told[X.id] && !why.told[s.id] ? 'next' : '', s.name, () => { snd.fx.pick(); whySet(s) })); n.append(t, mk('back', why.direct ? Y.home : Y.back, whyClose))
  }
  async function whyOne(X, i) {
    epoch++; waits = []; const o = X.rows[i], p = portrait(); why.first[X.id] ??= i; me.want = 0; snd.fx.pick(); whyMarks(i); whyLine(o.name, '');
    if (o.place) { if (why.at !== o.place || o.place === 'sea') stage(o.place); else if (o.place === 'top') captain.root.rotation.x = 0; await wait(why.at === 'deck' ? 1 : 1.7) } else { sign('rest'); buddy.pose({ l: 'rest' }); mood(); look(); face({ d: 1.85 }); S.xt = 0; S.zt = null; S.yawTo = 0; go(7.4, 1.8); if (X.id === 'deal') { swimBy(); if (o.act === 'away') { place({ yaw: .8 }); buddy.pose({ r: 'gaugeP' }); look(.5, -.55) } } await wait(1.5) }
    if (o.sign) { if (o.sign === 'side') { sign('side', false); buddy.pose({ r: 'rest', l: 'sideL' }); look(.9, 0) } else sign(o.sign, false); await wait(1.7) }
    showHand(X.id === 'place' ? 'up' : X.id === 'before' ? 'ok' : 'mine'); me.until = 1e9; if (S.mode === 'dive') me.to.y += p ? .13 : .1; else if (p) me.to.x = .2; snd.fx.sign(); await wait(1.3); // 你比的手勢，每一種都一樣，留在畫面上不收
    if (o.place === 'deck') { mood(.5); sign('up', false); await nod() }
    else if (o.place === 'sea') { await nod(); sign('up', false); go(4.4, .85); await wait(1.2) }
    else if (o.place === 'top') { captain.pose({ r: 'brow', l: 'hang' }); captain.root.rotation.x = .24; snd.fx.odd(); await wait(.9) }
    else if (o.sign === 'ok') { await nod(); sign('down', false); go(9.8, .9); await wait(1.2) }
    else if (o.sign === 'ear') { await nod(); sign('up', false); go(5.6, .7); await wait(1.2) }
    else if (o.sign === 'side') { look(); buddy.pose({ l: 'rest', r: 'rest' }); place({ x: p ? .5 : 1.15, d: 2.7, yaw: 1.75, pitch: 1.05, kick: 1 }); S.xt = 3.2; await wait(1.5) }
    else if (o.act === 'none') { mood(.8); look(.85, .1); await wait(.8); look(-.85, .1); await wait(.8); look(); sign('shrug', false); swimBy(true); snd.fx.odd(); await wait(1) }
    else if (o.act === 'said') { place({ yaw: 2.75, x: p ? -.3 : -.7, d: 2 }); mood(1); snd.fx.wonder(); await wait(2.1); face({ x: p ? -.12 : -.4, d: 1.85 }); mood(1); await wait(.8); sign('mine', false) }
    else if (o.act === 'away') { swimBy(true); snd.fx.odd(); await wait(1.5) }
    why.res[X.id][i] = 1; whyMarks(i); const left = X.rows.filter((_, j) => !why.res[X.id][j]).length; whyLine(o.name, o.text, left > 1 ? Y.more : left ? Y.last : ''); whyNav(); if (o.act === 'none') { await wait(1.6); sign('rest'); mood() }
  }

  /* ---------- 手寫板、工具列、鍵盤 ---------- */
  function notes(open) { const n = $('#notes'); if (!open) { n.hidden = true; paused = false; return } n.innerHTML = `<div class="bd"><ul>${D.slate.map(([s, t]) => `<li><img alt="${esc(D.signs[s].shape)}" src="${Icons.get(s)}">${esc(t)}</li>`).join('')}</ul><p class="pl">${D.slatePlan.map(t => `<span>${esc(t)}</span>`).join('')}</p><button type="button">${esc(UI.close)}</button></div>`; n.hidden = false; paused = true; n.querySelector('button').onclick = () => notes(false); n.onclick = e => { if (e.target === n) notes(false) }; n.querySelector('button').focus() }
  $('#t-slate').onclick = () => notes($('#notes').hidden); $('#t-teach').onclick = () => PG.openTeacher('dive'); $('#t-again').onclick = () => home(); const sb = $('#t-sound'); sb.classList.toggle('off', !snd.on); sb.onclick = () => { snd.start(); sb.classList.toggle('off', !snd.toggle()) }; addEventListener('pg:teacher', e => paused = e.detail);
  $('#go-btn').onclick = () => { camReq++; $('#go-cam').disabled = false; $('#cam-msg').textContent = ''; snd.start(); G.mode = 'btn'; body.classList.remove('by-cam'); play() }; $('#go-cam').onclick = startCam; $('#to-btn').onclick = toButtons; $('#skip').onclick = () => play(true); $('#line').onclick = skipWait;
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (k === 'escape' && !$('#notes').hidden) return notes(false); if (k === 'm') return sb.click(); if (why && !paused) { if (k === 'escape') return whyClose(); if (/^[1-3]$/.test(k)) $('#w-rows').children[k - 1]?.click(); return } if (body.classList.contains('playing')) { if (k === 'h') return $('#t-slate').click(); if (/^[1-9]$/.test(k) && cards[k - 1] && !paused) { const b = $('#cards').children[k - 1]; b && b.click() } if (k === 'enter' && e.target === body) skipWait() } });

  /* ---------- 鏡頭 ---------- */
  const reader = new DiveGesture.Reader(), holder = new DiveGesture.Holder(620), poseHold = new DiveGesture.Holder(1000); let camReq = 0, camT = 0, camHand = null, noHand = 0, ringP = 0, ringDone = 0;
  async function startCam() {
    snd.start(); const my = ++camReq, m = $('#cam-msg'); m.textContent = UI.camAsk; $('#go-cam').disabled = true;
    try { await DiveCamera.start({ hand: onHand, lost: toButtons, error: () => { } }, p => { if (my === camReq) m.textContent = p < 1 ? UI.camLoad : '' }); if (my !== camReq) { DiveCamera.stop(); return } G.mode = 'cam'; body.classList.add('by-cam'); m.textContent = ''; play() }
    catch (e) { if (my !== camReq) return; const t = UI.camError[e.name] || UI.camError.other; m.textContent = t; G.camError = e.name + ' ' + e.message }
    if (my === camReq) $('#go-cam').disabled = false;
  }
  function toButtons() { DiveCamera.stop(); G.mode = 'btn'; if (why) { why.mode = 'btn'; why.cls = why.cls.replace('by-cam', ''); return } body.classList.remove('by-cam'); camHand = null; me.want = 0; setCards(cards.length ? cards : SEA); if (listen_ && !listen_.lock) $('#cards').classList.remove('shut') }
  function onHand(h, t, aspect) {
    if (why) return;
    const dt = Math.min(200, t - camT); camT = t; const r = reader.read(h, t, aspect); camHand = h ? r : null; drawFinder(h);
    if (h) {
      const m = r.m; let left = h.side === 'Left'; if (m.nFold >= 2) { let s = 0; const w = h.w.map(p => [p.x, -p.y, -p.z]), l = w[5].map((v, i) => v - w[17][i]), f = w[9].map((v, i) => v - w[0][i]), n = [l[1] * f[2] - l[2] * f[1], l[2] * f[0] - l[0] * f[2], l[0] * f[1] - l[1] * f[0]]; for (const k of [9, 13, 17]) for (let i = 0; i < 3; i++)s += (w[k + 3][i] - w[k][i]) * n[i]; left = s < 0 }
      const c = DiveHand.fromWorld(h.w.map(p => ({ x: p.x, y: -p.y, z: -p.z })), left); me.J1 = c.J; me.q1.copy(c.q); me.left = left; me.move = null; me.want = 1; const p = portrait(); me.to.set(p ? mix(-.18, .2, 1 - r.cx) : mix(-.12, .68, 1 - r.cx), mix(.30, -.42, r.cy), -.95); noHand = 0; if (me.show < .05) { me.J = c.J.map(v => v.clone()); me.q.copy(c.q); me.pos.copy(me.to) }
    } else { me.want = 0; noHand += dt }
    const L = listen_, open = !!L && !L.lock && !paused; let id = r.id;
    if (open && L.raw) { // 約定海龜手勢：任何還沒有意思的形狀都可以
      const known = { side: 'up', flat: 'prob', wave: 'stop', point: 'ear' }[id] || id, k = h && r.m ? (known || 'free') : null, o = poseHold.push(k, dt); ringP = o.p; if (o.fire) { if (k === 'free') { const c = { J: me.J1.map(v => v.clone()), q: me.q1.clone(), left: me.left, vec: r.vec, key: 'cam' + Math.round(t) }; ringDone = 1; snd.fx.sign(); L.ok(c) } else { ringDone = 1; L.ok(k === 'ok' ? { taken: 'ok', ok: 1 } : { taken: k }) } } return
    }
    const top = cards.includes('bigok'); if (top) id = r.big ? 'bigok' : id === 'stop' || id === 'wave' ? (cards.includes('wave') ? 'wave' : null) : id; else { if (id !== 'stop' && id !== 'air' && id !== 'ok' && id !== 'up' && id !== 'down' && id !== 'prob' && r.vec && G.mine.vec && DiveGesture.alike(r.vec, G.mine.vec)) id = 'mine'; if (['side', 'point'].includes(id)) id = null }
    if (id === 'flat') id = null; if (!top && id && !cards.includes(id) && id !== 'wave') id = null; const o = holder.push(id, dt, open); ringP = o.p; if (o.fire) fire(id); else if (open) hint(noHand > 2600 ? UI.handUp : r.hint === 'rock' ? UI.rock : '')
  }
  function drawFinder(h) { const s = $('#finder svg'); if (!h) { s.innerHTML = ''; return } const p = h.lm.map(q => [(1 - q.x) * 160, q.y * 120]), l = a => 'M' + a.map(i => p[i].map(v => v.toFixed(0)).join()).join('L'); s.innerHTML = `<path d="${l([0, 1, 2, 3, 4])}${l([0, 5, 6, 7, 8])}${l([5, 9, 10, 11, 12])}${l([9, 13, 14, 15, 16])}${l([13, 17, 18, 19, 20])}${l([0, 17])}"/>` }

  /* ---------- 潛水電腦錶 ---------- */
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', ' ': '' }, SP = { a: '4,1 24,1 20,5 8,5', b: '25,2 25,21 21,19 21,6', c: '25,23 25,42 21,38 21,25', d: '4,43 24,43 20,39 8,39', e: '3,23 3,42 7,38 7,25', f: '3,2 3,21 7,19 7,6', g: '5,22 8,20 20,20 23,22 20,24 8,24' };
  const seg = (s, x, y, k) => { let o = ''; for (const ch of s) { if (ch === '.') { o += `<rect x="${x - 1 * k}" y="${y + 39 * k}" width="${5 * k}" height="${5 * k}"/>`; x += 6 * k; continue } o += `<g transform="translate(${x},${y})scale(${k})skewX(-4)">` + Object.keys(SP).map(c => `<polygon points="${SP[c]}" ${SEG[ch].includes(c) ? '' : 'opacity=".07"'}/>`).join('') + '</g>'; x += 31 * k } return o };
  let hudKey = ''; function hud() {
    const d = Math.max(0, S.d).toFixed(1).padStart(4, ' '), a = String(Math.round(S.air)).padStart(3, ' '), low = S.air <= D.tellAir + .5, v = clamp(-S.dv / .9, -1, 1), key = d + a + low + Math.round(v * 5) + Math.round(S.stop * 24) + !!S.stopOn; if (key === hudKey) return; hudKey = key; body.classList.toggle('low', low); if (low && !S.beeped && body.classList.contains('under')) { S.beeped = true; snd.fx.beep() }
    $('#hud').innerHTML = `<svg viewBox="0 0 206 206"><rect x="58" y="0" width="90" height="206" rx="10" fill="#0c161d"/><rect x="66" y="0" width="74" height="206" fill="#17252e"/><path d="M66 10h74M66 196h74" stroke="#2b3f4b" stroke-width="3" stroke-dasharray="6 5"/><rect x="4" y="18" width="198" height="170" rx="36" fill="#0e1a21"/><rect x="9" y="23" width="188" height="160" rx="32" fill="none" stroke="#ff7b3e" stroke-width="3.5"/><rect x="198" y="62" width="8" height="26" rx="3" fill="#2b3f4b"/><rect x="198" y="112" width="8" height="26" rx="3" fill="#2b3f4b"/><rect x="21" y="35" width="164" height="136" rx="20" fill="#c5d6bf"/><rect x="21" y="35" width="164" height="136" rx="20" fill="none" stroke="#8fa38c" stroke-width="2"/><g fill="#15242a" font-family="Microsoft JhengHei,sans-serif" font-weight="700">
<text x="34" y="54" font-size="15">${esc(UI.depth)}</text>${seg(d, 40, 60, 1.02)}<g transform="translate(168,82)"><path d="M0 ${-6} l7 9h-14z" opacity="${v > .12 ? 1 : .1}"/><path d="M0 ${22} l7 -9h-14z" opacity="${v < -.12 ? 1 : .1}"/></g><path d="M30 111h146" stroke="#15242a" stroke-opacity=".35" stroke-width="1.5"/>
${S.stopOn ? `<text x="34" y="131" font-size="17">${esc(UI.stop)}</text><rect x="34" y="141" width="138" height="15" fill="none" stroke="#15242a" stroke-width="2.5"/><rect x="37" y="144" width="${132 * S.stop}" height="9"/>` : `<text x="34" y="132" font-size="15">${esc(UI.air)}</text><text x="34" y="150" font-size="14">${esc(UI.airUnit)}</text><g class="air-row">${seg(a, 82, 119, .92)}</g>`}</g></svg>`
  }

  /* ---------- 每一格 ---------- */
  const tmp = V(), tq = new T.Quaternion(), look3 = V(); let last = performance.now(), fps = { n: 0, t: 0, q: 0 }, PR = [1.5, 1.25, 1, .82, .66], pr = 0;
  function size() { const w = innerWidth, h = innerHeight, r = Math.min(PR[pr], Math.max(1, devicePixelRatio) * (PR[pr] < 1 ? PR[pr] : 1)); R3.setPixelRatio(Math.min(r, Math.sqrt(2.6e6 / (w * h)))); R3.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 62 : 50; cam.updateProjectionMatrix(); const px = h * R3.getPixelRatio() / 768; snow.material.uniforms.uPx.value = px * 4; bub.mat.uniforms.uPx.value = px }
  addEventListener('resize', size); while (pr < PR.length - 1 && innerWidth * innerHeight * PR[pr] ** 2 > 2.7e6) pr++; size();
  function tick(t) {
    requestAnimationFrame(tick); if (G.mode === 'cam' && t - last < 13) return; /* 鏡頭模式留一點顯示卡給手勢辨識 */ const real = Math.min(.25, (t - last) / 1000); last = t; if (!paused && document.visibilityState === 'visible') { fps.n++; fps.t += real; if (fps.t > 1.6) { const f = fps.n / fps.t; window.__fps = f; if (f < 47 && real < .2) { if (++fps.q > 1 && pr < PR.length - 1) { pr++; fps.q = 0; size(); if (pr > 2) rays.visible = false } } else fps.q = 0; fps.n = fps.t = 0 } }
    let dt = Math.min(.05, real) * speed; if (paused) dt = 0; const steps = speed > 1 ? Math.ceil(dt / .05) : 1; for (let i = 0; i < steps; i++)update(dt / steps); draw();
  }
  function update(dt) {
    clock += dt; for (const w of waits.slice()) { if (w.e !== epoch) { waits.splice(waits.indexOf(w), 1); continue } if (clock >= w.t || w.f?.()) { waits.splice(waits.indexOf(w), 1); w.ok() } }
    if (listen_ && !listen_.lock && dt) { listen_.t += dt; if (listen_.u?.()) listen_.ok(null); else if (listen_.again && listen_.t > listen_.idle) { listen_.t = 0; listen_.again() } }
    U.uTime.value += dt; const dive = S.mode === 'dive';
    // 深度與前進
    const want = S.tgt === null ? 0 : clamp((S.tgt - S.d) * 1.3, -S.rate, S.rate); S.dv += (want - S.dv) * ease(2.4, dt); if (dive) { S.d = Math.max(.02, S.d + S.dv * dt); S.max = Math.max(S.max, S.d) } if (S.zt !== null) { const dz = clamp((S.zt - S.z) * 1.1, -S.zr, S.zr); S.vz = (S.vz || 0) + (dz - (S.vz || 0)) * ease(2, dt); S.z += S.vz * dt } else if (S.vz) { S.vz *= 1 - ease(2, dt); S.z += S.vz * dt }
    { const dx = clamp((S.xt - S.x) * .9, -1.9, 1.9); S.vx += (dx - S.vx) * ease(1.6, dt); S.x += S.vx * dt } S.flow += (S.flowTo - S.flow) * ease(1.2, dt); S.dim += (S.dimTo - S.dim) * ease(1, dt); U.uFlow.value = S.flow; U.uDrift.value += S.flow * dt * 1.6; U.uDim.value = S.dim;
    // 身體狀態
    if (dive) { const p = clamp((S.d - S.eq - .9) / 4.2); S.ear += ((S.earOn ? p : 0) - S.ear) * ease(1.7, dt); S.air -= S.drain * (1 + S.d / 10) * dt * .55; if (S.airTo !== null) { S.air += (S.airTo - S.air) * ease(.7, dt); if (Math.abs(S.air - S.airTo) < .6) S.airTo = null } S.air = Math.max(8, S.air) } body.style.setProperty('--ache', (S.ear * .95).toFixed(3)); body.style.setProperty('--side', S.side);
    // 鏡頭
    const tt = clock, bob = calm ? .3 : 1; let base; if (S.mode === 'title') base = V(0, .004 + Math.sin(tt * .7) * .008 * bob, -3); else if (S.mode === 'deck') base = DECK.clone().add(V(0, Math.sin(tt * .8) * .018 * bob, 0)); else if (S.mode === 'top') base = V(S.x, .15 + Math.sin(tt * 1.1) * .055 * bob, S.z); else base = V(S.x + Math.sin(tt * .5) * .05 * bob, -S.d + Math.sin(tt * .9) * .045 * bob, S.z); if (S.shake) base.add(V((Math.random() - .5), (Math.random() - .5), 0).multiplyScalar(.09 * bob));
    if (S.lookAt) { look3.copy(S.lookAt()).sub(base); const yw = Math.atan2(-look3.x, -look3.z), pt = Math.atan2(look3.y, Math.hypot(look3.x, look3.z)); let dy = yw - S.yawTo; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); S.ly = clamp(dy, -1.1, 1.1) * S.lookW; S.lp = clamp(pt, -.95, .85) * S.lookW } else S.ly = S.lp = 0; const k = ease(1.9, dt); S.yaw += (S.yawTo + S.ly - S.yaw) * k; S.pitch += (S.pitTo + S.lp - S.pitch) * k; S.roll += ((S.rollTo || 0) - S.roll) * ease(1.6, dt);
    cam.position.copy(base); cam.rotation.set(S.pitch + (S.mode === 'deck' ? -.12 : 0) + Math.sin(tt * .6) * .008 * bob, S.yaw + Math.sin(tt * .37) * .012 * bob, S.roll + Math.sin(tt * .45) * .008 * bob, 'YXZ');
    // 潛伴
    if (dive || S.mode === 'top') { const r = ease(B.rate, dt); B.rel.lerp(B.to, r); let dy = B.yawTo - B.yaw; B.yaw += dy * ease(2.3, dt); B.pit += (B.pitTo - B.pit) * r; const p = tmp.set(S.x + B.rel.x + Math.sin(tt * .7 + 1) * .03, -S.d + B.rel.y + Math.sin(tt * .85) * .035, S.z - B.rel.z); if (S.mode === 'top') p.y = B.rel.y - .12 + Math.sin(tt * 1.1 + .6) * .05; if (B.at) { buddy.root.position.lerp(B.at, ease(2.2, dt)); B.rel.set(buddy.root.position.x - S.x, buddy.root.position.y + S.d, S.z - buddy.root.position.z) } else buddy.root.position.copy(p); buddy.root.rotation.set(B.pit, B.yaw, Math.sin(tt * .6) * .03, 'YXZ'); buddy.kick += (B.kick - buddy.kick) * ease(2, dt) } if (S.mode !== 'title') buddy.update(dt); if (captain.root.visible) captain.update(dt);
    // 海龜、船、救生圈
    if (Tt.on) { const w = Tt.way[Tt.i]; tmp.copy(w).sub(Tt.p); if (tmp.length() < .75) { Tt.i++; if (Tt.i >= Tt.way.length) Tt.i = S.mode === 'title' ? 0 : Tt.way.length - 1 } tmp.normalize(); const side = tmp.x * -Tt.d.z + tmp.z * Tt.d.x; Tt.d.lerp(tmp, ease(.85, dt)).normalize(); Tt.p.addScaledVector(Tt.d, Tt.sp * dt * (1 + .28 * Math.max(0, -Math.cos(turtle.ph)))); Tt.bank = mix(Tt.bank || 0, clamp(side * .9, -.6, .6), ease(1.4, dt)); turtle.position.copy(Tt.p); turtle.rotation.set(-Math.asin(clamp(Tt.d.y, -1, 1)), Math.atan2(Tt.d.x, Tt.d.z), Tt.bank, 'YXZ'); turtle.u.uSteer.value = Tt.bank; turtle.swim(dt, clamp(Tt.sp)); tmp.copy(cam.position).sub(Tt.p); const a = Math.atan2(tmp.x, tmp.z) - Math.atan2(Tt.d.x, Tt.d.z); turtle.u.uHead.value.x = mix(turtle.u.uHead.value.x, tmp.length() < 4 ? clamp(Math.atan2(Math.sin(a), Math.cos(a)) * .4, -.4, .4) : 0, ease(1.2, dt)) } turtle.visible = Tt.on;
    if (S.ship) { ship.position.x += S.ship.v * dt * (1 + clamp((ship.position.x + 24) / 14) * .5); ship.prop.rotation.x += dt * 40; const dist = Math.abs(ship.position.x); S.boat = clamp(1.25 - dist / 24); if (dist < 16) for (let i = 0; i < 2; i++)if (Math.random() < dt * 26) bub.emit(V(ship.position.x - 3.7 - Math.random(), -.25 - Math.random() * .4, ship.position.z + (Math.random() - .5) * .5), 5, .22, .03, 1.7); if (ship.position.x > 34) { S.ship = null; ship.visible = false } } else S.boat *= 1 - ease(1, dt);
    if (S.boatGo) boat.position.lerp(S.boatGo, ease(.55, dt)); if (S.mode !== 'deck') boat.position.y = Math.sin(tt * .9) * .05; boat.rotation.z = Math.sin(tt * .7) * .02; if (S.mode === 'top') { captain.root.position.set(boat.position.x + (portrait() ? .1 : .5), 1.38 + boat.position.y, boat.position.z + .95) } if (ringT.visible) { const r = S.ringT; if (!r) ringT.visible = false; else { r.t = Math.min(1, r.t + dt * .62); ringT.position.lerpVectors(r.a, r.b, r.t); ringT.position.y += Math.sin(r.t * Math.PI) * 2.2 + (r.t >= 1 ? Math.sin(tt * 1.3) * .04 : 0); ringT.rotation.set(Math.PI / 2 * r.t - .16, 0, r.t * 5) } }
    rope.visible = dive; rope.position.set(1.25, -7, -2.6);
    // 玩家的手
    me.t += dt; if (G.mode === 'btn' && me.want && !me.auto && clock > me.until) me.want = 0; if (me.auto === 'work') { me.J1 = DiveHand.joints('cup'); me.q1.copy(DiveHand.orient([.2, .3, -.9], [.3, .9, .3])); me.to.set(.12 + Math.sin(tt * 9) * .04, -.2 + Math.cos(tt * 7) * .03, -.8) } me.show += (me.want - me.show) * ease(me.want ? 9 : 5, dt); me.root.visible = me.show > .02 && S.mode !== 'title'; if (me.root.visible) { const kk = ease(G.mode === 'cam' ? 20 : 11, dt); me.q.slerp(me.q1, kk); DiveHand.lerpJ(me.J, me.J1, kk, me.J); tmp.copy(me.to); tmp.y -= (1 - me.show) * .55; const w = clamp((me.t - .15) * 3), q = tq.copy(me.q); if (me.move === 'rock') q.multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.sin(me.t * 9) * .5 * w)); if (me.move === 'lift' || me.move === 'sink') tmp.y += Math.sin(me.t * 6) * .02 * w; if (me.move === 'chest') tmp.z += (Math.sin(me.t * 7) * .5 + .5) * .1 * w; if (me.move === 'wave') { q.premultiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.sin(me.t * 8) * .4)) } me.pos.lerp(tmp, ease(12, dt)); me.root.position.copy(me.pos); const sc = portrait() ? .085 : .112; me.root.scale.setScalar(sc); me.side.scale.x = me.left ? -1 : 1; me.gl.mesh.quaternion.copy(q); const el = V(-(.30 - me.pos.x * .1), -.62 - me.pos.y, -.18).multiplyScalar(1 / sc * .72); if (G.mode === 'cam') { const d = me.J[0].clone().sub(me.J[9]).normalize().applyQuaternion(q); el.x = (-.08 + (me.left ? -d.x : d.x) * .5) / sc * .8 } /* 前臂從畫面下方伸進來，偏向手腕那一側，才不會蓋住拇指 */ if (me.left) el.x *= -1; el.applyQuaternion(q.clone().invert()); me.gl.update(me.J, el) }
    if (S.mode === 'title') { const q = DiveHand.orient([-.80, .05, .60], [.08, 1, .02]); cover.mesh.quaternion.copy(q); cover.group.scale.setScalar(portrait() ? .19 : .30); cover.group.position.set(portrait() ? .27 : .80, .0 + Math.sin(tt * .8) * .015, -3 - 1.75); if (!cover.ok) { cover.ok = 1; cover.update(DiveHand.joints('thumb'), V(1.1, -3.4, -.9).applyQuaternion(q.clone().invert())) } }
    const above = S.mode === 'title' || S.mode === 'deck' || S.mode === 'top'; if (snd.tick(dt, { depth: S.d, ear: S.ear, air: S.share ? 120 : S.air, above, quiet: S.quiet, boat: S.boat, pad: S.mode !== 'deck' })) { if (dive) { bub.emit(cam.position.clone().add(V(.05, -.28, -.42).applyQuaternion(cam.quaternion)), 7, .05, .011, 2.2) } }
    if (dive) { S.exh = (S.exh || 0) - dt; if (S.exh < 0) { S.exh = 3.4 + Math.random(); S.exn = 5 } if (S.exn > 0 && (S.ext = (S.ext || 0) - dt) < 0) { S.ext = .13; S.exn--; bub.emit(buddy.regWorld(tmp), 7, .045, .017, 5) } }
  }
  function ringUI() { const r = $('#ring'), on = G.mode === 'cam' && ringP > .04 || ringDone > 0; r.classList.toggle('on', on && me.root.visible); r.classList.toggle('done', ringDone > 0); if (on) { me.gl.group.localToWorld(tmp.set(0, .55, 0)); tmp.project(cam); r.style.transform = `translate(${(tmp.x * .5 + .5) * innerWidth}px,${(.5 - tmp.y * .5) * innerHeight}px) scale(${1 + ringDone * .16})`; r.lastElementChild.style.strokeDashoffset = 326.8 * (1 - (ringDone > 0 ? 1 : ringP)) } ringDone = Math.max(0, ringDone - .05) }
  function draw() {
    const lift = S.mode === 'title' ? 0 : why ? (portrait() ? .24 : .19) : portrait() ? .16 : (G.mode === 'btn' ? .15 : .07), w = innerWidth, h = innerHeight; S.lift = mix(S.lift ?? 0, S.mode === 'title' ? 0 : lift, why ? .2 : .06); if (S.lift > .002) cam.setViewOffset(w, h, 0, S.lift * h, w, h); else cam.clearViewOffset();
    cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); cam.getWorldDirection(U.uFwd.value); DiveWater.bg.uniforms.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); under.visible = cam.position.y < .4 && S.mode !== 'deck'; R3.clear(); R3.render(sky, cam); R3.render(world, cam);
    if (S.snap) { const c = document.createElement('canvas'), k = S.snap; c.width = 960; c.height = 600; const s = Math.max(960 / canvas.width, 600 / (canvas.height * .8)), sw = 960 / s, sh = 600 / s; c.getContext('2d').drawImage(canvas, (canvas.width - sw) / 2, 0, sw, sh, 0, 0, 960, 600); G[k] = c.toDataURL('image/jpeg', .86); S.snap = null } ringUI(); hud()
  }
  window.__test = { G, S, B, Tt, D, get listening() { return !!listen_ && !listen_.lock }, get cards() { return cards }, fire, play, home, showLog, sign, get why() { return why }, set speed(v) { speed = v }, get speed() { return speed }, Icons, onHand, vary: null, from: 0, info: R3.info };
  home(); if (location.hash === '#why') { history.replaceState(null, '', location.pathname + location.search); whyOpen(true) } // 「給老師」的直接看
  setTimeout(() => { for (const id of [...ALL, ...D.blanks]) Icons.get(id) }, 400); body.classList.add('ready'); requestAnimationFrame(tick);
})();
