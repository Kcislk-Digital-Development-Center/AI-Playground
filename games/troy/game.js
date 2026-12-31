// 《木馬進城之前》主程式：故事交給 Ink（data.js），畫面交給 scenes.js，這裡負責流程、蓋印、議事。
(() => {
  const $ = s => document.querySelector(s), T = TROY, { Sound, calm } = RPG, { min, max, sin, PI } = Math;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const U = T.ui, fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m); // 把 {who} 這類記號換成真正的內容
  { // 封面的字；換了故事以後，內嵌字型沒有的字就整組改用系統字型
    const N = T.title; document.title = N.name + '｜AI 教學遊樂場'; $('#title h1').append(...N.big.map(s => el('span', '', esc(s)))); $('#title p').innerHTML = N.intro.map(esc).join('<br>') + `<br><b>${esc(N.question)}</b>`; $('#start').textContent = N.start; $('#t-sheet').textContent = U.sheet;
    const has = getComputedStyle(document.documentElement).getPropertyValue('--title-chars'), used = [...N.big, N.start, U.again, T.compare.open, T.compare.whyAsk, U.sheetTitle, ...Object.values(T.endings).map(e => e.name)].join(''); document.documentElement.classList.toggle('sys', [...used].some(c => c > '~' && !has.includes(c)));
  }
  const SAVE = 'troy.v1', saved = () => { try { return JSON.parse(localStorage.getItem(SAVE)) || {} } catch { return {} } };
  const ICON = { // 三枚印：眼睛、耳朵（渦紋）、沒畫完的圈
    see: '<svg viewBox="0 0 24 24"><path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><circle cx="12" cy="12" r="3.4"/><circle cx="12" cy="12" r=".8"/></svg>',
    hear: '<svg viewBox="0 0 24 24"><path d="M7 10c0-8 11-8 11-.5 0 5-5 4.5-5 8.5 0 3.5-4.5 4-5.5 1M10 10.5c0-4 5-4 5-.5 0 2.5-2.5 2-3 4.5"/></svg>',
    guess: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 1 9 9M20 16a9 9 0 0 1-5 4.5M11 21a9 9 0 0 1-6-3.5M3 13a9 9 0 0 1 3-7.5"/><path d="M9.5 9.5c0-3.5 5.5-3.5 5.5 0 0 2.2-2.7 2.2-2.7 4.5M12.3 17v.2"/></svg>',
  };

  // ── 畫面 ──
  const cvS = $('#scene'), cvV = $('#vase'), ctx = cvS.getContext('2d', { alpha: false }), wrapCv = document.createElement('canvas'); wrapCv.width = 2048; wrapCv.height = 1024; const wctx = wrapCv.getContext('2d');
  let W, H, port, tb, q = 1, gyT = .7, gy = .7, gl = Vase.make(cvV, cvS, wrapCv); if (!gl) cvV.style.display = 'none';
  const view = { cur: null, prev: null, p: 1, slot: 0, slotT: 0, night: false, flip: 0, rotX: 0, z: 0, zT: 0, cam: 0, camT: 0, dark: 0, shake: 0, flash: 0, torch: 0, tondo: null, offx: 0, focus: null, fz: 0 };
  const slow = calm(); let t0 = performance.now(), now = 0, last = 0, acc = 0, nf = 0, bad = 0, paused = false;
  function size() { W = innerWidth; H = innerHeight; port = W / H < .8 || W < 760; tb = Math.round(port ? 52 : max(44, min(84, H * .072))); const d = min((devicePixelRatio || 1) * 1.25, 1.6) * q, k = min(1, Math.sqrt(2.9e6 / (W * H * d * d))); cvS.width = Math.round(W * d * k); cvS.height = Math.round(H * d * k); cvV.width = cvS.width; cvV.height = cvS.height; css() }
  const css = () => { document.documentElement.style.setProperty('--tb', tb + 'px'); document.documentElement.style.setProperty('--gy', Math.round(gyT * H) + 'px') };
  const setGy = v => { gyT = v; css() };
  const PALS = [Art.PAL.dawn, Art.PAL.morning, Art.PAL.noon, Art.PAL.dusk], palAt = s => { const i = max(0, min(3, Math.floor(s))), f = s - i; return f < .01 || i > 2 ? PALS[i] : Art.mix(PALS[i], PALS[i + 1], f) };

  function drawView(v, dx, pal, night) {
    const c = ctx, gp = gy * H, s = port ? min((gp - tb) / 760, W / 900) : (gp - tb) / 735, hw = W / 2 / s; Art.use(c, pal);
    c.save(); c.beginPath(); c.rect(dx, tb, W, gp - tb); c.clip(); const g = c.createLinearGradient(0, tb, 0, gp); g.addColorStop(0, pal.bg2); g.addColorStop(1, pal.bg); c.fillStyle = g; c.fillRect(dx, tb, W, gp - tb);
    const sh = view.shake > 0 && !slow ? sin(now * 70) * view.shake * 9 : 0; c.translate(dx + W / 2 + sh, gp); c.scale(s, s); if (view.fz > .001 && view.focus) { const z = 1 + .28 * view.fz; c.translate(-view.focus[0] * view.fz * .8, -view.focus[1] * (z - 1)); c.scale(z, z) }
    const e = { t: now, px: s * cvS.width / W, age: now - v.t0, W: hw, H: (gp - tb) / s, slot: view.slot, night, kept: S.kept, cam: slow ? 0 : view.cam, st: v.st }; Scenes.S[v.name](e);
    if (view.tondo && v === view.cur) { const u = min(1, (now - view.tondo.t) / .5), o = view.tondo; const cape = v.name === 'cape', x = port ? hw - 150 : cape ? 70 : hw * .68, y = port ? -(gp - tb) / s + 235 : cape ? -505 : -440; c.save(); if (o.out) { const k = min(1, (now - o.out) / .5); c.translate(0, k * k * 500); c.globalAlpha = 1 - k } Scenes.tondo(e, o.id, x, y, port ? 120 : 172, u); c.restore() } c.restore();
  }
  function borders(pal) { const c = ctx, gp = gy * H, x = -((view.rotX % 900) + 900) % 900; Art.use(c, pal); const h = tb; c.fillStyle = '#1a100d'; c.fillRect(0, 0, W, h); c.fillStyle = pal.bg; c.fillRect(0, h * .16, W, h * .62); c.save(); c.translate(x, 0); Art.band.meander(-900, h * .24, W + 2700, h * .46, 'ink', h * .072); c.restore(); c.fillStyle = Art.P.ink; c.fillRect(0, h * .78, W, h * .1); c.fillStyle = pal.bg; c.fillRect(0, h * .88, W, 2);
    c.fillStyle = '#1a100d'; c.fillRect(0, gp, W, H - gp); c.fillStyle = Art.P.ink; c.fillRect(0, gp, W, 4); c.fillStyle = pal.bg; c.fillRect(0, gp + 4, W, 25); c.save(); c.translate(x, 0); Art.band.circles(-900, gp + 7, W + 2700, 19, 'ink'); c.restore(); c.fillStyle = pal.bg; c.fillRect(0, gp + 33, W, 2.5);
    if (H - gp > 120) { c.save(); c.translate(x, 0); c.globalAlpha = .13; Art.use(c, { ...pal, ink: '#eaa869' }); Art.band.rays(-900, H - 46, W + 2700, 46, 'ink'); c.restore(); c.globalAlpha = 1 } }
  function seam(dx, pal) { const c = ctx, gp = gy * H, w = 96; Art.use(c, pal); c.fillStyle = pal.bg; c.fillRect(dx - w / 2, tb, w, gp - tb); c.fillStyle = pal.ink; for (const a of [-w / 2, -w / 2 + 9, w / 2 - 14, w / 2 - 5]) c.fillRect(dx + a, tb, 5, gp - tb); for (let y = tb + 60; y < gp + 30; y += 62) Art.palmette(dx, y, 46) }
  function paint(pal, night) { const c = ctx; if (!view.cur) { c.fillStyle = '#1a100d'; c.fillRect(0, 0, W, H); return } if (view.p < 1 && view.prev) { const u = view.p, e = u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, d = W + 96; drawView(view.prev, -e * d, pal, night); drawView(view.cur, d - e * d, pal, night); seam(W + 48 - e * d, pal) } else drawView(view.cur, 0, pal, night); borders(pal) }
  function frame(ts) {
    requestAnimationFrame(frame); if (ts - last < 12 && ts > last) return; const dt = min(.05, (ts - last) / 1000 || .016); if (ts - last > 0) { acc += ts - last; nf++ } last = ts; if (paused) return; now += dt;
    if (nf >= 60) { const ms = acc / nf; bad = ms > 24 && ts > 4000 ? bad + 1 : 0; if (bad >= 2 && q > .6 && !/hq/.test(location.search) && !document.hidden) { q = max(.6, q * .82); bad = 0; size() } acc = nf = 0 } // 連續兩次量到太慢才降畫質
    gy += (gyT - gy) * min(1, dt * 7); view.slot += (view.slotT - view.slot) * min(1, dt * 1.6); view.cam += (view.camT - view.cam) * min(1, dt * 3); view.z += (view.zT - view.z) * min(1, dt * (slow ? 60 : 2.6)); if (Math.abs(view.zT - view.z) < .004) view.z = view.zT;
    if (view.p < 1) { const o = view.p; view.p = min(1, view.p + dt / (slow ? .01 : 1.25)); view.rotX += (view.p - o) * W } view.shake = max(0, view.shake - dt * 2.4); view.flash = max(0, view.flash - dt * 2.6); view.fz += ((view.focus ? 1 : 0) - view.fz) * min(1, dt * 6); view.torch += ((view.night && view.z > .9 ? 1 : 0) - view.torch) * min(1, dt * 2); view.dark = max(0, view.dark - dt * .9);
    const C = S.c; if (C) { const tg = max(-.3, min(.3, (sum(C.R) - sum(C.L)) * (C.gain || .04))); C.v += ((tg - C.tilt) * 26 - C.v * 3.2) * dt; C.tilt += C.v * dt; C.mood += (max(-1, min(1, (sum(C.R) - sum(C.L)) / 7)) - C.mood) * min(1, dt * 1.4); for (const st of [...C.L, ...C.R]) if (st.drop > 0) { st.vy += 1900 * dt; st.drop = max(0, st.drop - st.vy * dt); if (st.drop === 0) { Sound.play('stone'); C.v += (C.L.includes(st) ? -1 : 1) * .35 * st.size / 3; view.shake = max(view.shake, .14 * st.size) } } }
    const full = !gl || gl.lost || view.z > .55; if (full) { ctx.setTransform(cvS.width / W, 0, 0, cvS.height / H, 0, 0); const dayPal = palAt(view.slot); if (view.flip > 0 && now - view.flip < 1.9 && !slow) { paint(dayPal, false); ctx.save(); const u = (now - view.flip) / 1.9, r = u * u * Math.hypot(W, H); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * PI * 2, rr = r * (1 + .06 * sin(a * 7 + now * 5)); ctx.lineTo(W / 2 + Math.cos(a) * rr, gy * H + sin(a) * rr) } ctx.clip(); paint(Art.PAL.night, true); ctx.restore() } else paint(view.night ? Art.PAL.night : dayPal, view.night) }
    if (gl && !gl.lost) { let dirty = false; if (view.z < 1 && now - (frame.w || -9) > (q < .8 ? .12 : .045)) { frame.w = now; Scenes.wrap(wctx, 2048, 1024, slow ? 1 : now); dirty = true } gl.draw({ t: now, z: view.z, rot: slow ? .16 : now * .014 + .12, torch: view.torch, dark: view.dark, flash: view.flash * .5, offx: view.offx, offy: port ? .16 : -.01, wrapDirty: dirty }) }
  }
  const sum = a => a.reduce((n, s) => n + s.size, 0);
  addEventListener('resize', size); addEventListener('pointermove', e => { view.camT = -(e.clientX / W - .5) * 46 });
  document.addEventListener('visibilitychange', () => { last = performance.now(); acc = nf = 0 });

  // ── 狀態 ──
  let S, play, run = 0, fast = false; const fresh = () => ({ slot: 0, kept: false, cards: [], trust: 4, visited: [], ending: null, c: null, log: [] }); S = fresh();
  const wait = ms => new Promise(r => setTimeout(r, fast ? 0 : ms));
  class Stop extends Error { }
  const guard = id => { if (id !== run) throw new Stop() };
  function go(name, st = {}) { view.prev = view.cur; view.cur = { name, st, t0: now + (view.prev ? .9 : 0) }; view.tondo = null; view.focus = null; if (view.prev && view.zT === 1 && view.z > .9) { view.p = 0; Sound.play('spin') } else view.p = 1 }

  // ── 對話 ──
  let adv = null, typing = null; const band = $('#band');
  const press = () => { if (typing?.busy) { typing.skip(); return } if (adv) { const f = adv; adv = null; band.classList.remove('ready'); $('#claim').classList.remove('ready'); f() } };
  const typed = (node, text, ms) => new Promise(r => { typing = RPG.type(node, text, r, fast ? 0 : ms) });
  const click = box => new Promise(r => { box.classList.add('ready'); adv = r });
  async function say(who, text) { const id = run; band.hidden = false; band.classList.remove('pick', 'ready'); $('#choices').innerHTML = ''; $('#who').textContent = who || ''; await typed($('#text'), text, 34); guard(id) }
  const more = async () => { const id = run; await click(band); guard(id); Sound.play('page') };
  let keys = []; const pick = (nodes, fns) => { keys = nodes }; // 數字鍵對應目前的按鈕
  function options(list, box = $('#choices')) { return new Promise(r => { const id = run; box.innerHTML = ''; band.classList.add('pick'); const bs = list.map((o, i) => { const b = el('button', 'ch', `<span>${esc(o.text)}${o.note ? `<small>${esc(o.note)}</small>` : ''}</span>`); b.dataset.n = U.numbers[i]; b.disabled = !!o.off; b.onclick = e => { e.stopPropagation(); if (id !== run) return; Sound.play('pick'); keys = []; box.innerHTML = ''; band.classList.remove('pick'); r(i) }; return b }); box.append(...bs); keys = bs }) }

  // ── 陶片 ──
  const mark = k => { const s = T.seals[k].name, w = [...s].reduce((n, c) => n + (c > '~' ? 1 : .66), 0); return `<i style="font-size:${min(1, 2.1 / w).toFixed(2)}em">${esc(s)}</i>` }; // 印名太長時自動縮小
  const artOf = (id, w = 300, h = 200, sl) => { const c = el('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), pal = PALS[sl ?? min(3, Math.round(view.slot))]; Art.use(x, pal); x.fillStyle = pal.bg; x.fillRect(0, 0, w, h); x.translate(w / 2, h / 2); const s = id.startsWith('m_') ? w / 200 : max(w, h) / 200; x.scale(s, s); if (Scenes.art[id]) Scenes.art[id](1.3); else if (id === 'altar') { Art.at(0, 84, 1.1, () => Art.altar(0, 0, 1, 1.3)) } c.setAttribute('aria-hidden', 'true'); return c };
  function sherd(card, tag = 'div') { const C = T.cards[card.id], e = el(tag, 'sherd'); e.append(artOf(card.id, 300, 200, card.slot)); e.append(el('b', '', esc(C.fact))); if (card.stamp) e.append(el('span', 'mark', mark(card.stamp))); return e }
  const tray = () => { const t = $('#tray'); t.hidden = !S.cards.length; t.innerHTML = S.cards.map(c => `<span>${c.stamp ? T.seals[c.stamp].short : ''}</span>`).join('') };
  const sealBtns = (box, names) => new Promise(r => { box.innerHTML = ''; const id = run, bs = ['see', 'hear', 'guess'].map(k => { const b = el('button', 'seal', `<i>${ICON[k]}</i><span><b>${T.seals[k].name}</b>${names ? names[k] : T.seals[k].full}</span>`); b.dataset.k = k; b.onclick = () => { if (id !== run) return; bs.forEach(x => x.disabled = true); keys = []; r(k) }; return b }); box.append(...bs); keys = bs });
  async function gain(cardId, ctxText) { // 拿到一塊陶片，蓋上印
    const id = run, card = { id: cardId, stamp: null, slot: S.slot, result: null, note: '' }; if (S.cards.some(c => c.id === cardId)) return; if (view.tondo) { view.tondo.out = now; Sound.play('crack'); view.shake = .5 } await wait(430); guard(id); band.hidden = true; $('#stamp').hidden = false; const box = $('#ssherd'), n = sherd(card); n.className = 'sherd big'; n.id = 'ssherd'; box.replaceWith(n); $('#sctx').textContent = ctxText; $('#sask').textContent = T.lines.askStamp; Sound.play('stone');
    const k = await sealBtns($('#seals')); guard(id); card.stamp = k; n.append(el('span', 'mark in', mark(k))); Sound.play('stamp'); view.shake = .35; S.cards.push(card); tray(); await wait(880); guard(id); $('#stamp').hidden = true;
  }

  // ── 地圖 ──
  function showMap(choices) { return new Promise(r => {
    const id = run; band.hidden = true; $('#map').hidden = false; setGy(1.02); $('#mapq').textContent = fill(U.map, { slot: T.slots[S.slot], left: U.left[S.slot] }); const box = $('#metopes'); box.innerHTML = ''; const bs = [];
    choices.forEach(c => { const p = T.places[c.text], b = el('button', 'met'); b.append(artOf(p.art, 260, 348)); b.append(el('span', '', p.name)); b.dataset.p = c.text; b.dataset.done = U.done; if (S.visited.includes(c.text)) { b.classList.add('done'); b.disabled = true } else { bs.push(b); b.onclick = () => { if (id !== run) return; Sound.play('pick'); keys = []; $('#map').hidden = true; setGy(port ? .55 : .7); S.visited.push(c.text); r(c.i) } } box.append(b) }); keys = bs }) }
  Scenes.S.sky = e => { // 地圖背景：太陽一天走四步
    const { W: hw, H: hh } = e, A = Art, X = min(hw * .8, 560), at = u => [-X + 2 * X * u, -hh + (port ? 92 : 128) - sin(u * PI) * (port ? 26 : 44)]; A.path(() => { for (let i = 0; i <= 40; i++) A.c.lineTo(...at(i / 40)) }); A.line('w2', 3); for (let i = 0; i < 4; i++) { const [x, y] = at(i / 3); A.disc(x, y, 13); A.fill('bg'); A.line('w2', 4) } const [x, y] = at(min(1, e.slot / 3)); A.sunDisc(x, y, port ? 24 : 38, e.t); A.birds(-hw * .5 + sin(e.t * .2) * 60, -hh + 210, .55, 5, e.t); A.at(0, -hh * .5, 1, () => 0) };

  // ── 主線 ──
  async function story() {
    const id = run; const res = story.json || (story.json = RPG.compile(T.story).story.ToJson()); play = new RPG.Play(res); let lastWho = '';
    for (; ;) {
      const x = play.next(); guard(id);
      if (x.type === 'error') { console.error(x.text); return }
      if (x.type === 'line') {
        let who = '', card = null, doit = null, map = false, sc = false;
        for (const { k, v } of x.tags) { if (k === 'scene') { S.kept = play.get('kept'); band.hidden = true; $('#stamp').hidden = true; go(v); sc = true; if (v.startsWith('e_')) { S.c = null; $('#claim').hidden = true; $('#act').hidden = true; setGy(port ? .58 : .72) } else setGy(v === 'gate' ? (port ? .55 : .7) : (port ? .55 : .7)) } else if (k === 'who') who = v; else if (k === 'card') card = v; else if (k === 'do') doit = v; else if (k === 'map') map = true; else if (k === 'trust') S.trust += +v; else if (k === 'sound') Sound.ambient(v); else if (k === 'music') Sound.music(v); else if (k === 'sfx') Sound.play(v); else if (k === 'night') { view.night = true; view.flip = now + (view.p < 1 ? .5 : 0) } else if (k === 'day') { view.night = false; view.flip = 0; view.slot = view.slotT = 0 } else if (k === 'council') { S.ending = await council(); guard(id); play.set('ending', S.ending) } }
        if (sc) { await wait(slow ? 60 : 1150); guard(id); if (view.cur.name === 'e_opened') view.focus = [90, -400]; if (view.cur.name === 'e_legend') view.focus = [20, -300] } if (doit) { view.cur.st[doit] = now; if (doit === 'patrol') await wait(900) }
        if (x.text && x.text !== '……') { if (card) { view.tondo = { id: card, t: now + (doit === 'spear' ? 1.4 : .5) }; if (doit === 'spear') setTimeout(() => { Sound.play('knock'); view.shake = .8 }, 560) } await say(who, x.text); const nx = play.s.canContinue || !play.s.currentChoices.length; if (nx || card) await more(); guard(id); if (card) await gain(card, who ? fill(U.quote, { who, text: x.text }) : x.text); guard(id); lastWho = who }
      } else if (x.type === 'choices') {
        if (x.choices.some(c => T.places[c.text])) { S.slot = play.get('slot'); view.slotT = S.slot; go('sky'); const i = await showMap(x.choices); guard(id); play.choose(i) } else { const i = await options(x.choices); guard(id); play.choose(i) }
      } else break;
    }
    await finish();
  }

  // ── 議事 ──
  const LV = { see: 3, hear: 2, guess: 1 }; const claim = $('#claim');
  async function speak(who, text, cls = '') { const id = run; claim.hidden = false; claim.className = cls; $('#cwho').textContent = who; await typed($('#csay'), text, 22); guard(id) }
  async function speakOn(who, text, cls) { const id = run; await speak(who, text, cls); await click(claim); guard(id) }
  const drop = (arr, size, k) => { const st = { size, k, drop: 330, vy: 0, seed: 1 + arr.length * 3 + size, rot: (Math.random() - .5) * .4 }; arr.push(st); return st };
  function lose() { S.trust = max(0, S.trust - 1); S.c.torch = S.trust; Sound.play('snuff'); view.dark = .5 } function regain() { if (S.trust < 4) { S.trust++; S.c.torch = S.trust; Sound.play('good') } }
  async function council() {
    const id = run, C = S.c = view.cur.st.c = { L: [], R: [], tilt: 0, v: 0, mood: 0, torch: S.trust, speaker: null, sprite: null }; const hand = [...S.cards]; band.hidden = true; $('#tray').hidden = true; setGy(port ? .45 : .6); await wait(500); guard(id); const wide = port ? .64 : .76, narrow = port ? .45 : .6, L = T.lines, seedN = (saved().plays || 0) + (fast ? 0 : Math.floor(Math.random() * 3));
    for (const R of T.council) {
      const pool = R.variants.filter(v => v.if && (v.if === 'threw' ? play.get('threw') : S.cards.some(c => c.id === v.if))), rest = R.variants.filter(v => !v.if), V = pool[0] || rest[seedN % rest.length];
      if (R.id === 'omen') { C.speaker = null; setGy(wide); if (R.snakes !== false) { Sound.play('snake'); C.snakes = now } view.focus = port ? [150, -260] : [560, -260]; setTimeout(() => { view.shake = 1; Sound.play('bad') }, 900); await speakOn('', L.snakes); guard(id); C.laoGone = true; view.focus = null; const ls = S.laoStone; if (ls && !ls.backed && !(ls.known && ls.src === 'see')) { C.R.splice(C.R.indexOf(ls), 1); Sound.play('stone'); await speakOn('', L.laoFall); guard(id) } Sound.play('crowd') }
      C.speaker = R.id === 'omen' ? 'crowd' : R.id; C.sprite = V.sprite || (R.id === 'omen' ? 'man' : null); const own = R.side === 1, stone = drop(own ? C.R : C.L, 4, own ? 'white' : 'red'); stone.src = V.src; if (R.id === 'lao') S.laoStone = stone; view.focus = R.id === 'lao' ? [port ? 250 : 420, -300] : [port ? -290 : R.id === 'sinon' ? -400 : -250, -300]; if (R.id !== 'lao') Sound.play('crowd'); await speak(V.who, V.say); guard(id); await wait(260); view.focus = null;
      // 一、質問來源
      const act = $('#act'), box = $('#abox'); setGy(narrow); act.hidden = false; $('#aask').textContent = L.askSeal; box.innerHTML = ''; const sb = el('div', 'seals'); box.append(sb); const skip = el('button', 'skip', U.skipAsk); box.append(skip); let k = await Promise.race([sealBtns(sb, U.sealsAsk), new Promise(r => skip.onclick = () => { keys = []; r(null) })]); guard(id); act.hidden = true; setGy(wide);
      if (k) { Sound.play('stamp'); view.shake = .4; if (k === V.src) { stone.size = LV[V.src]; stone.crack = 1; stone.known = true; setTimeout(() => Sound.play('crack'), 160); if (own) regain(); claim.classList.add('hit'); S.log.push({ r: R.id, ok: 1 }); await speakOn(V.who, V.yes, 'hit') } else if (R.id === 'omen' && k === 'see') { stone.size = 5; Sound.play('crowd'); lose(); await speakOn(V.who, V.no) } else { lose(); await speakOn(V.who, V.no2 && k === 'hear' ? V.no2 : V.no) } guard(id); if (S.trust <= 0) return 'prisoner' }
      // 二、打出陶片
      if (hand.length) {
        await speak(V.who, V.say); guard(id); setGy(narrow); act.hidden = false; $('#aask').textContent = L.askCard; box.innerHTML = ''; const chosen = await new Promise(r => { const bs = hand.map(c => { const b = sherd(c, 'button'); b.dataset.id = c.id; b.onclick = () => { keys = []; r([c, b]) }; return b }); const sk = el('button', 'skip', U.keepCard); sk.onclick = () => { keys = []; r(null) }; box.append(...bs, sk); keys = bs }); guard(id);
        if (chosen) { const [card, node] = chosen; hand.splice(hand.indexOf(card), 1); setGy(wide); await playCard(card, node, R, V, stone, C); guard(id); if (S.trust <= 0) return 'prisoner' } act.hidden = true; setGy(wide)
      }
      await wait(350); guard(id)
    }
    // 國王發問
    C.speaker = 'king'; view.focus = null; Sound.play('gong'); await speak(L.finalWho, L.final); guard(id); const good = t => S.cards.some(c => c.won && c.stamp === 'see' && t(c)), canTrap = good(c => T.cards[c.id].topic === 'belly') && good(c => c.id === 'masts') && sum(C.R) > sum(C.L) && S.trust >= 2;
    const act = $('#act'); setGy(narrow); act.hidden = false; $('#aask').textContent = ''; const list = el('div', 'list'); $('#abox').replaceChildren(list); const i = await options(T.choices.map(c => ({ text: c.text, off: c.id === 'trap' && !canTrap, note: c.id === 'trap' && !canTrap ? U.trapNote : '' })), list); guard(id); act.hidden = true; claim.hidden = true; const d = T.choices[i].id, win = sum(C.R) > sum(C.L) && S.trust >= 2; S.decision = d; S.score = [sum(C.L), sum(C.R)];
    return d === 'open' ? 'legend' : d === 'trap' ? 'trap' : !win ? 'unbelieved' : { shut: 'year11', chop: 'opened', cliff: 'cliff' }[d];
  }
  async function playCard(card, node, R, V, stone, C) {
    C.speaker = 'me';
    const id = run, D = T.cards[card.id], L = T.lines, over = LV[card.stamp] > LV[D.src], against = D.lean !== R.side, crit = !over && card.stamp === 'see' && V.crit.includes(card.id); $('#aask').textContent = ''; const rc = node.getBoundingClientRect(); for (const x of node.querySelectorAll('canvas,b,.mark')) { const g = getComputedStyle(x); Object.assign(x.style, { fontSize: g.fontSize, padding: g.padding, height: x.matches('b') ? 'auto' : g.height, width: x.matches('b') ? 'auto' : g.width }) } node.style.padding = getComputedStyle(node).padding; node.classList.add('fly'); // 離開原來的版面以後，大小要照舊，字才不會被裁掉
    node.style.cssText += `left:${rc.left}px;top:${rc.top}px;width:${rc.width}px;height:${rc.height}px`; document.body.append(node); $('#act').hidden = true; Sound.play('whoosh'); node.offsetWidth; node.style.left = W / 2 - rc.width / 2 + (over ? 0 : D.lean * W * .1) + 'px'; node.style.top = H * (port ? .22 : .28) + 'px';
    await speak(U.me, fill(U.claim, { say: T.seals[card.stamp].say, fact: D.fact }), 'me'); guard(id); await wait(420); guard(id);
    if (over) { node.classList.add('shatter'); Sound.play('crack'); view.flash = .5; view.shake = 1; lose(); card.result = 'bust'; card.note = U.notes.bust; await speakOn(D.lean < 0 || R.id === 'lao' ? U.crowd : V.who, D.bust); node.remove(); return }
    node.style.transform = 'scale(.2) rotate(40deg)'; node.style.opacity = 0; node.style.top = H * (port ? .36 : .5) + 'px'; setTimeout(() => node.remove(), 600); let w = LV[card.stamp], msg = null; const rel = R.topic === 'any' || D.topic === R.topic || V.crit.includes(card.id);
    if (LV[card.stamp] < LV[D.src]) msg = card.stamp === 'hear' ? L.confused : L.guessOnly; else if (card.stamp === 'guess') msg = L.guessOnly; if (D.weak) { w = 1; msg = L.cassandra } else if (!rel) { w = 1; msg = L.offTopic } else if (against && V.src === 'see' && card.stamp !== 'see') { w = 1; msg = L.weaker }
    drop(D.lean > 0 ? C.R : C.L, w, 'white'); await wait(520); guard(id); card.won = true;
    if (crit) { Sound.play('good'); view.flash = .8; view.shake = 1.1; claim.classList.add('hit'); if (against) { stone.size = 0; const a = C.L.includes(stone) ? C.L : C.R; a.splice(a.indexOf(stone), 1); Sound.play('crack'); C.v += .8; card.note = fill(U.notes.crit, { who: V.who }); C.shock = R.id } else { stone.backed = true; card.note = U.notes.back } card.result = 'crit'; C.speaker = R.id === 'omen' ? 'crowd' : R.id; await speakOn(V.who, V.reply, 'hit'); C.shock = null }
    else if (msg) { card.result = 'weak'; card.note = msg === L.weaker ? U.notes.weaker : msg === L.offTopic ? U.notes.offTopic : msg === L.cassandra ? U.notes.cassandra : card.stamp === D.src ? U.notes.honest : U.notes.under; await speakOn(msg === L.weaker ? V.who : U.crowd, msg) }
    else { card.result = 'ok'; card.note = D.lean > 0 ? U.notes.careful : U.notes.open; Sound.play(D.lean > 0 ? 'good' : 'crowd'); await speakOn('', D.lean > 0 ? L.agree[C.R.length % 3] : L.toOpen) }
  }

  // ── 結尾 ──
  async function finish() {
    const id = run, E = T.endings[S.ending], sv = saved(); sv.seen = { ...(sv.seen || {}), [S.ending]: 1 }; sv.plays = (sv.plays || 0) + 1; try { localStorage.setItem(SAVE, JSON.stringify(sv)) } catch { } PG.stamp('troy', { ending: S.ending }); band.hidden = true; $('#tray').hidden = true; view.zT = 0; view.offx = port ? 0 : -.62 * W / H * .62; Sound.play(['trap', 'opened', 'cliff'].includes(S.ending) ? 'win' : 'sad'); await wait(900); guard(id);
    const box = $('#end .in'); box.innerHTML = ''; box.append(el('h2', '', E.name), el('p', 'you', E.you), el('p', 'why', E.why)); box.append(el('div', 'vs', `<div><b>${esc(U.legend)}</b>${esc(T.legend)}</div><div><b>${esc(U.now)}</b>${esc(E.now)}<br>${esc(summary())}</div>`)); box.append(el('h3', '', esc(U.record))); const ul = el('ul', 'rec'); ul.style.padding = 0;
    for (const c of S.cards) { const D = T.cards[c.id], ok = c.stamp === D.src, li = el('li'); li.append(artOf(c.id, 176, 140, c.slot)); li.append(el('p', '', `<b>${esc(D.fact)}</b>${esc(D.from)} <em>${esc(c.note || U.notes.unused)}</em>`)); li.append(el('div', 'two', `<span><span class="mark">${mark(c.stamp)}</span>${esc(U.yours)}</span><span><span class="mark ${ok ? 'ok' : ''}">${mark(D.src)}</span>${esc(U.truth)}</span>`)); ul.append(li) } box.append(ul); const again = el('div', 'reweigh', `<p>${esc(T.compare.lead)}</p>`), rb = el('button', 'go', esc(T.compare.open)); rb.onclick = () => reweigh(false); again.append(rb); box.append(again);
    box.append(el('h3', '', esc(U.endings))); box.append(el('div', 'alls', Object.entries(T.endings).map(([k, v]) => `<span class="${sv.seen[k] ? 'on' : ''}">${sv.seen[k] ? v.name : U.unseen}</span>`).join(''))); const miss = Object.keys(T.places).filter(p => !S.visited.includes(p)).map(p => T.places[p].name); if (miss.length) box.append(el('p', 'hint', esc(fill(U.missed, { places: miss.join(U.comma) }))));
    const bt = el('div', 'btns'), a = el('button', 'go', esc(U.again)), b = el('button', 'lnk', esc(U.sheet)); a.onclick = () => restart(true); b.onclick = sheet; bt.append(a, b); box.append(bt); $('#end').hidden = false; $('#end').scrollTop = 0; a.focus({ preventScroll: true }); keys = [];
  }
  // ── 再秤一次：同一件事，一次只換一個條件（文字在 data.js 的 compare）──
  let keep = null; const M = T.compare, sleep = ms => new Promise(r => setTimeout(r, fast ? 0 : ms));
  const pans = d => `<svg viewBox="0 0 44 26" aria-hidden="true"><path d="M22 4v20M14 24h16"/><g transform="rotate(${max(-17, min(17, d * 6))} 22 6)"><path d="M5 6h34M5 6l-4 9h8zM39 6l-4 9h8z"/></g></svg>`;
  function reweigh(direct) { // direct：從「給老師」直接打開，看完回到開頭
    run++; adv = null; keys = []; keep = { direct, z: view.zT, offx: view.offx, night: view.night, slot: view.slotT, cur: view.cur, res: {}, first: {} }; $('#end').hidden = true; $('#title').hidden = true; view.zT = 1; if (direct) view.z = 1; Sound.init(); Sound.music(''); setGy(port ? .46 : .6); $('#cmp').hidden = false; view.cur = null; weighSet(M.sets[0]);
  }
  function weighEnd() { run++; const k = keep; keep = null; typing?.skip?.(); if (k.direct) { restart(false); return } S.c = null; keys = []; $('#cmp').hidden = true; view.tondo = null; Object.assign(view, { zT: k.z, offx: k.offx, night: k.night, slotT: k.slot, cur: k.cur, prev: null, p: 1 }); Sound.ambient(''); $('#end').hidden = false; $('#end .reweigh .go').focus({ preventScroll: true }) }
  async function tell(who, text) { const id = run; $('#c-who').textContent = who; await typed($('#c-text'), text, 20); guard(id) }
  function weighSet(X) {
    run++; typing?.skip?.(); const cape = X.id === 'time', C = S.c = { L: [], R: [], tilt: 0, v: 0, mood: 0, torch: 4, speaker: null, sprite: null, laoGone: true, gain: .1, folk: cape ? null : [] }; view.night = !cape; view.flip = 0; view.slotT = cape ? 1.5 : 3; if (X.other || cape) drop(C.L, cape ? LV.see : LV[X.other], 'red'); if (!cape) view.slot = 3; go(cape ? 'cape' : 'gate', { c: C, look: 1 }); Sound.ambient(cape ? 'sea' : 'fire'); keep.res[X.id] ||= []; tell(M.guess, X.ask).catch(() => { });
    const box = $('#c-rows'), bs = X.rows.map((o, i) => { const b = el('button', 'cnd'); b.append(o.seal ? el('i', '', ICON[o.seal]) : o.folk ? el('i', 'n', esc(fill(M.count, { n: o.folk.length }))) : artOf('m_cape', 132, 88, o.slot)); b.append(el('span', '', `<b>${esc(o.name)}</b><small></small>`)); b.dataset.i = i; b.onclick = () => weighOne(X, i, bs).catch(e => { if (!(e instanceof Stop)) throw e }); return b }); box.replaceChildren(...bs); keys = bs; marks(X, bs); nav(X)
  }
  function marks(X, bs) { X.rows.forEach((o, i) => { const r = keep.res[X.id][i], b = bs[i]; b.querySelector('small').innerHTML = r ? pans(r[0] - r[1]) + esc(r[0] || o.card || X.card ? fill(M.score, { me: r[0], you: X.you, other: r[1] }) : M.none) : ''; if (keep.first[X.id] === i && !b.querySelector('em')) b.append(el('em', '', esc(M.guessed))) }) }
  function nav(X) { const n = $('#c-nav'), done = s => X.rows.every((_, i) => keep.res[s.id]?.[i]), all = done(X); n.replaceChildren(); if (all && !keep.told?.[X.id]) { const y = el('button', 'go', esc(M.whyAsk)); y.onclick = () => { run++; typing?.skip?.(); (keep.told ||= {})[X.id] = 1; Sound.play('good'); tell(M.whyAsk, X.why).catch(() => { }); nav(X) }; n.append(y) } const t = el('div', 'sets'); for (const s of M.sets) { const b = el('button', s === X ? 'on' : keep.told?.[X.id] && !keep.told[s.id] ? 'next' : '', esc(s.name)); b.onclick = () => { Sound.play('page'); weighSet(s) }; t.append(b) } const k = el('button', 'lnk', esc(keep.direct ? M.home : M.back)); k.onclick = weighEnd; n.append(t, k) }
  async function weighOne(X, i, bs) {
    const id = ++run, o = X.rows[i], C = S.c, D = T.cards[o.card || X.card], seal = o.seal || D?.src, over = D && LV[seal] > LV[D.src], first = keep.first[X.id] == null; typing?.skip?.(); if (first) keep.first[X.id] = i; Sound.play('pick'); bs.forEach((b, j) => b.classList.toggle('on', j === i)); marks(X, bs); C.L.length = C.R.length = 0; C.torch = 4; C.speaker = null; view.dark = 0; view.tondo = null; $('#c-who').textContent = X.rows[i].name; $('#c-text').textContent = '';
    // 另一邊先放好
    if (o.folk) { C.folk = o.folk; Sound.play('crowd'); await tell(X.you, X.say); for (const _ of o.from) { drop(C.L, LV.hear, 'red'); await sleep(230); guard(id) } } else drop(C.L, X.id === 'time' ? LV.see : LV[X.other], 'red'); if (o.slot != null) { view.slotT = o.slot; await sleep(1500); guard(id) } else await sleep(420); guard(id);
    // 換你放
    if (D) { view.tondo = { id: o.card || X.card, t: now }; if (!o.slot) C.speaker = 'me'; await tell(U.me, fill(U.claim, { say: T.seals[seal].say, fact: D.fact })); await sleep(260); guard(id); if (over) { const st = drop(C.R, LV[seal], 'white'); await sleep(620); guard(id); C.R.splice(C.R.indexOf(st), 1); view.tondo.out = now; Sound.play('crack'); view.flash = .5; view.shake = 1; C.torch = 3; Sound.play('snuff'); view.dark = .4 } else drop(C.R, LV[seal], 'white'); await sleep(620); guard(id); C.speaker = null } else await sleep(300);
    if (o.win) { C.L.length = 0; Sound.play('crack'); view.shake = .8; C.v += .5 }
    const same = o.from && new Set(o.from).size; if (same < o.from?.length) { await sleep(500); guard(id); const ex = C.L.slice(same); Sound.play('whoosh'); for (let u = 1; u > 0 && !fast; u -= .06) { ex.forEach(s => s.size = LV.hear * u); await sleep(22); guard(id) } C.L.length = same; Sound.play('crack'); view.shake = .5 }
    keep.res[X.id][i] = [sum(C.R), sum(C.L)]; marks(X, bs); await tell(o.name, o.text); await sleep(500); guard(id); const left = X.rows.filter((_, j) => !keep.res[X.id][j]).length; if (left) $('#c-text').append(el('small', '', esc(left > 1 ? M.more : M.last))); nav(X);
  }

  function summary() { const b = S.cards.filter(c => c.result === 'bust').length, k = S.cards.filter(c => c.result === 'crit').length, u = S.cards.filter(c => c.stamp === T.cards[c.id].src).length; return fill(U.sum, { n: S.cards.length, ok: u, crit: k ? fill(U.sumCrit, { n: k }) : '', bust: b ? fill(U.sumBust, { n: b }) : '' }) }
  function sheet() { const box = $('#sheet .in'); box.innerHTML = `<button class="x" aria-label="${esc(U.close)}">×</button><h2>${esc(U.sheetTitle)}</h2><p class="lead">${esc(U.sheetLead)}</p><table><thead><tr>${U.sheetHead.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.sheet.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`; $('#sheet').hidden = false; $('#sheet').scrollTop = 0; const back = document.activeElement; box.querySelector('.x').onclick = () => { $('#sheet').hidden = true; back?.focus?.({ preventScroll: true }) }; box.querySelector('.x').focus() }

  // ── 開始與重來 ──
  function reset() { run++; adv = null; typing?.skip?.(); typing = null; keys = []; document.querySelectorAll('.fly').forEach(n => n.remove()); for (const i of ['#band', '#map', '#stamp', '#claim', '#act', '#end', '#tray', '#cmp']) $(i).hidden = true; keep = null; S = fresh(); Object.assign(view, { cur: null, prev: null, p: 1, slot: 0, slotT: 0, night: false, flip: 0, tondo: null, focus: null, dark: 0 }) }
  async function begin() { reset(); $('#title').classList.add('out'); setTimeout(() => $('#title').hidden = true, 500); view.zT = 1; setGy(port ? .55 : .7); Sound.init(); Sound.play('whoosh'); try { await story() } catch (e) { if (!(e instanceof Stop)) throw e } }
  function restart(direct) { reset(); Sound.music(''); if (direct) { view.offx = port ? 0 : .27 * W / H * .78; begin() } else { view.zT = 0; view.offx = port ? 0 : .27 * W / H * .78; $('#title').hidden = false; requestAnimationFrame(() => $('#title').classList.remove('out')) } }
  $('#start').onclick = begin; $('#t-sheet').onclick = sheet; $('#b-again').onclick = () => restart(false); $('#b-teacher').onclick = () => PG.openTeacher('troy');
  const snd = () => $('#b-sound').setAttribute('aria-pressed', Sound.on); snd(); $('#b-sound').onclick = () => { Sound.set(!Sound.on); snd() }; addEventListener('pointerdown', () => Sound.init(), { once: true });
  addEventListener('pg:teacher', e => { paused = e.detail }); band.addEventListener('click', press); claim.addEventListener('click', press); cvV.addEventListener('click', press); cvS.addEventListener('click', press);
  addEventListener('keydown', e => { if (!$('#sheet').hidden) { if (e.key === 'Escape') $('#sheet .x').click(); return } const n = +e.key; if (n >= 1 && keys[n - 1] && !keys[n - 1].disabled) { e.preventDefault(); keys[n - 1].click(); return } if ((e.key === ' ' || e.key === 'Enter') && !(document.activeElement?.closest('button,a,summary') && !document.activeElement.disabled && document.activeElement.offsetParent)) { e.preventDefault(); if (!$('#title').hidden && !$('#title').classList.contains('out')) begin(); else press() } });
  size(); view.offx = port ? 0 : .27 * W / H * .78; requestAnimationFrame(frame); if (location.hash === '#why') { history.replaceState(null, '', location.pathname + location.search); reweigh(true) } // 「給老師」的直接看
  window.__test = { get state() { return S }, view, fast: v => fast = v, get keys() { return keys }, press, get fps() { return nf ? 1000 / (acc / nf) : 0 }, get q() { return q } };
})();
