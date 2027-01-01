// 對話、打字效果和聲音的共用小工具，《木馬進城之前》在用。直接改這個檔。
window.RPG = (() => {
  // ── 故事 ──
  function compile(src) { // 需要 ink-full.js（含編譯器）
    const msgs = [], c = new inkjs.Compiler(src, new inkjs.CompilerOptions(null, [], true, (m, type) => msgs.push({ raw: String(m), type }), null));
    let story = null; try { story = c.Compile() } catch (e) { if (!msgs.some(m => /ERROR/.test(m.raw))) msgs.push({ raw: 'ERROR: ' + e.message }) }
    const parse = m => { const r = /^(ERROR|WARNING|TODO|AUTHOR)?:?\s*(?:'[^']*'\s*)?(?:line (\d+):)?\s*([\s\S]*)$/.exec(m.raw) || []; return { level: r[1] || 'ERROR', line: +r[2] || 0, msg: r[3] || m.raw } };
    const all = msgs.map(parse); return { ok: !!story, story, errors: all.filter(x => x.level === 'ERROR'), warnings: all.filter(x => x.level === 'WARNING') };
  }
  const tags = list => (list || []).map(s => { const m = /^\s*([^:：\s]+)\s*[:：]?\s*([\s\S]*)$/.exec(s) || []; return { k: (m[1] || '').toLowerCase(), v: (m[2] || '').trim() } });
  class Play { // 一次一行，畫面想停就停
    constructor(story) { this.s = typeof story === 'string' || !story.Continue ? new inkjs.Story(story) : story; this.path = []; this.error = null; this.s.onError = m => { this.error = String(m) } }
    next() {
      const s = this.s; while (s.canContinue) { const text = (s.Continue() || '').trim(), t = tags(s.currentTags); if (this.error) return { type: 'error', text: this.error }; if (text || t.length) return { type: 'line', text, tags: t } }
      const ch = s.currentChoices; if (ch.length) return { type: 'choices', choices: ch.map((c, i) => ({ i, text: c.text.trim(), tags: tags(c.tags) })) }; return { type: 'end' };
    }
    choose(i) { const c = this.s.currentChoices[i]; this.path.push({ text: c.text.trim(), at: c.sourcePath, i }); this.s.ChooseChoiceIndex(i) }
    get(k) { return this.s.variablesState[k] } set(k, v) { this.s.variablesState[k] = v }
    bind(name, fn) { try { this.s.BindExternalFunction(name, fn, true) } catch { } }
    save() { return JSON.stringify({ s: this.s.state.ToJson(), p: this.path }) }
    load(j) { const o = JSON.parse(j); this.s.state.LoadJson(o.s); this.path = o.p }
  }

  // ── 聲音：全部即時合成 ──
  const Sound = (() => {
    let ac, master, bed, bedName = '', mus, musT, on = true; const KEY = 'pg.sound'; try { on = localStorage.getItem(KEY) !== '0' } catch { }
    const now = () => ac.currentTime; let noiseBuf;
    function init() { if (ac) { ac.state === 'suspended' && ac.resume(); return } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); master = ac.createGain(); master.gain.value = on ? .55 : 0; const cp = ac.createDynamicsCompressor(); master.connect(cp); cp.connect(ac.destination); noiseBuf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
    const env = (g, t, a, p, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d) };
    function tone(f, { t = 0, d = .4, v = .2, type = 'sine', a = .005, to, out } = {}) { if (!ac || !on) return; const o = ac.createOscillator(), g = ac.createGain(), s = now() + t; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); env(g, s, a, v, d); o.connect(g); g.connect(out || master); o.start(s); o.stop(s + a + d + .05) }
    function hiss({ t = 0, d = .3, v = .2, f = 1200, q = 1, type = 'bandpass', to, a = .005, out } = {}) { if (!ac || !on) return; const n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), s = now() + t; n.buffer = noiseBuf; n.loop = true; b.type = type; b.frequency.setValueAtTime(f, s); if (to) b.frequency.exponentialRampToValueAtTime(to, s + d); b.Q.value = q; env(g, s, a, v, d); n.connect(b); b.connect(g); g.connect(out || master); n.start(s, Math.random() * 2); n.stop(s + a + d + .05) }
    const pluck = (f, t = 0, v = .13) => { tone(f, { t, d: 1.5, v, type: 'triangle' }); tone(f * 2.001, { t, d: .7, v: v * .4 }); tone(f * 3, { t, d: .3, v: v * .2 }) };
    const fx = {
      tap: () => tone(520, { d: .05, v: .05, type: 'triangle' }), page: () => { hiss({ d: .16, v: .09, f: 2400, to: 900 }) }, pick: () => { pluck(440, 0, .08) },
      stamp: () => { tone(150, { d: .16, v: .5, to: 55 }); hiss({ d: .09, v: .28, f: 700 }) }, crack: () => { for (let i = 0; i < 6; i++) hiss({ t: i * .035 + Math.random() * .02, d: .05, v: .3, f: 1800 + Math.random() * 2600, q: 3 }); tone(210, { d: .2, v: .2, to: 80, type: 'square' }) },
      stone: () => { tone(105, { d: .26, v: .5, to: 46 }); hiss({ d: .12, v: .2, f: 420 }) }, bell: () => { for (const [m, v] of [[1, .2], [2.01, .1], [2.76, .08], [5.4, .04]]) tone(392 * m, { d: 2.4 / m + .4, v }) },
      gong: () => { for (const [m, v] of [[1, .32], [1.48, .16], [2.1, .12], [2.9, .07]]) tone(98 * m, { d: 3.2, v, a: .02 }) }, whoosh: () => hiss({ d: .7, v: .2, f: 260, to: 1400, a: .16, q: .7 }), spin: () => { hiss({ d: 1.1, v: .16, f: 180, to: 420, a: .3, q: 1.6 }); tone(72, { d: 1.1, v: .12, a: .3, to: 58, type: 'triangle' }) },
      snuff: () => { hiss({ d: .7, v: .16, f: 3200, to: 500, a: .01 }); tone(180, { d: .5, v: .1, to: 60 }) }, good: () => [392, 494, 587, 784].forEach((f, i) => pluck(f, i * .1, .13)), bad: () => { pluck(196, 0, .16); pluck(185, .16, .16); pluck(147, .36, .16) },
      metal: () => { for (const f of [1830, 2740, 3910]) tone(f, { d: .9, v: .06 }); hiss({ d: .06, v: .14, f: 5200, q: 5 }) }, knock: () => { for (const t of [0, .2]) { tone(126, { t, d: .22, v: .4, to: 70 }); hiss({ t, d: .05, v: .16, f: 900 }) } }, snake: () => hiss({ d: 1.7, v: .2, f: 6200, to: 3000, a: .3, q: 2 }),
      crowd: () => { for (let i = 0; i < 9; i++) { const f = 150 + Math.random() * 190; tone(f, { t: Math.random() * .5, d: .5 + Math.random() * .5, v: .035, type: 'sawtooth', to: f * (1 + Math.random() * .3), a: .1 }) } hiss({ d: 1.1, v: .1, f: 760, a: .2, q: 1.2 }) }, sad: () => [440, 392, 349, 294].forEach((f, i) => pluck(f, i * .3, .12)), win: () => [294, 370, 440, 587, 740, 880].forEach((f, i) => pluck(f, i * .13, .14)),
    };
    // 環境聲：noise 為連續底噪，ev 為偶發的小聲音
    const BED = {
      sea: { n: [[420, .8, .09, .11], [1400, .6, .03, .17]] }, wind: { n: [[340, 1.4, .07, .07], [900, 2.4, .02, .13]] }, fire: { n: [[260, .7, .05, .3]], ev: () => hiss({ d: .03, v: .1, f: 1500 + Math.random() * 3000, q: 4 }), gap: .22 },
      crowd: { n: [[420, 1.5, .055, .5], [820, 2, .03, .8]], ev: () => tone(140 + Math.random() * 130, { d: .3, v: .012, type: 'sawtooth', a: .08 }), gap: .35 }, night: { n: [[260, .8, .02, .05]], ev: () => { for (let i = 0; i < 3; i++) tone(4100 + Math.random() * 200, { t: i * .06, d: .035, v: .012 }) }, gap: .9 },
      rain: { n: [[2600, .5, .06, .02], [700, .5, .04, .05]], ev: () => hiss({ d: .02, v: .04, f: 3600, q: 6 }), gap: .12 }, forest: { n: [[500, .7, .025, .08]], ev: () => { const f = 2100 + Math.random() * 1500; for (let i = 0; i < 2 + Math.random() * 3; i++) tone(f * (1 + Math.random() * .12), { t: i * .12, d: .08, v: .022, to: f * 1.2 }) }, gap: 2.4 },
      room: { n: [[180, .7, .02, .03]] }, city: { n: [[240, .7, .05, .09], [600, .9, .02, .2]], ev: () => tone(330 + Math.random() * 90, { d: .24, v: .008, type: 'square' }), gap: 5 }, space: { n: [[90, 2, .09, .03], [180, 6, .03, .05]], ev: () => tone(700 + Math.random() * 900, { d: 1.6, v: .012, a: .4 }), gap: 3.4 }, hum: { n: [[120, 4, .07, .02], [240, 8, .02, .03]], ev: () => tone(980, { d: .06, v: .016 }), gap: 2 },
    };
    function ambient(name) { if (name === bedName && bed) return; bedName = name; if (!ac) return; if (bed) { const b = bed; clearInterval(b.iv); b.g.gain.linearRampToValueAtTime(0, now() + 1); setTimeout(() => b.stop(), 1300); bed = null } const d = BED[name]; if (!d) return; const g = ac.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(1, now() + 1.6); g.connect(master); const src = []; for (const [f, q, v, l] of d.n) { const n = ac.createBufferSource(), b = ac.createBiquadFilter(), v1 = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain(); n.buffer = noiseBuf; n.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; v1.gain.value = v; lf.frequency.value = l; lg.gain.value = v * .6; lf.connect(lg); lg.connect(v1.gain); n.connect(b); b.connect(v1); v1.connect(g); n.start(0, Math.random() * 2); lf.start(); src.push(n, lf) } bed = { g, stop: () => src.forEach(s => { try { s.stop() } catch { } }), iv: d.ev && setInterval(() => { if (on && !document.hidden && Math.random() < .6) d.ev() }, d.gap * 1000) } }
    // 配樂：依心情從音階裡慢慢撥弦
    const MODE = { calm: [[0, 2, 4, 7, 9], 262, 1.5], bright: [[0, 2, 4, 5, 7, 9], 330, .72], tense: [[0, 1, 3, 5, 6], 196, .62], mystery: [[0, 2, 3, 6, 7, 11], 220, 1.25], sad: [[0, 2, 3, 7, 8], 247, 1.6], lyre: [[0, 1, 3, 5, 7, 8, 10], 220, 1.1], war: [[0, 1, 5, 7, 8], 147, .46] };
    function music(name) { if (mus === name) return; mus = name; clearTimeout(musT); if (!MODE[name]) return; let k = 0; const go = () => { const [sc, base, gap] = MODE[mus] || []; if (!sc) return; if (ac && on && !document.hidden) { k = Math.max(0, Math.min(sc.length * 2 - 1, k + Math.floor(Math.random() * 5) - 2)); const f = base * 2 ** ((sc[k % sc.length] + 12 * Math.floor(k / sc.length)) / 12); pluck(f, 0, .045); if (Math.random() < .3) pluck(base / 2, 0, .05); if (name === 'war') tone(70, { d: .16, v: .16, to: 48 }) } musT = setTimeout(go, gap * 1000 * (.7 + Math.random() * .8)) }; go() }
    document.addEventListener('visibilitychange', () => { if (ac && master) master.gain.linearRampToValueAtTime(on && !document.hidden ? .55 : 0, now() + .2) });
    return { init: () => { const first = !ac; init(); if (first && ac && bedName) { const n = bedName; bedName = ''; ambient(n) } }, play: n => { if (on && ac && fx[n]) fx[n]() }, add: (n, f) => { fx[n] = () => f({ tone, hiss, pluck }) }, duck: (v, d = .4) => { if (ac && on) master.gain.linearRampToValueAtTime(.55 * v, now() + d) }, ambient, music, get on() { return on }, set(v) { on = v; try { localStorage.setItem(KEY, v ? '1' : '0') } catch { } init(); if (ac) master.gain.linearRampToValueAtTime(v ? .55 : 0, now() + .15) } };
  })();
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 逐字顯示，點一下就全部出來
  function type(el, text, done, ms = 26) { let i = 0, t; const cs = [...text]; el.textContent = ''; const fin = () => { clearInterval(t); t = null; el.textContent = text; done && done(); done = null }; if (calm() || ms <= 0) { fin(); return { skip() { }, get busy() { return false } } } t = setInterval(() => { i++; el.textContent = cs.slice(0, i).join(''); if (i % 3 === 1) Sound.play('tap'); if (i >= cs.length) fin() }, ms); return { skip: () => t && fin(), get busy() { return !!t } } }
  return { compile, tags, Play, Sound, type, calm };
})();
