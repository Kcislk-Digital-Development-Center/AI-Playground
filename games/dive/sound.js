// 聲音全部即時合成：海的低鳴、呼吸、氣泡、敲氣瓶、螺旋槳。沒有聲音也能過關。
window.DiveSound = (() => {
  let ac, master, sea, seaF, wet, noise, on = localStorage.getItem('dive.sound') !== '0', started = false, breathT = 0, inhale = false, air, hum, humG, ring, ringG, pad = [], G = { depth: 0, ear: 0, air: 200, above: 1, boat: 0 };
  const now = () => ac.currentTime;
  function start() {
    if (started) { ac.resume?.(); return } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; started = true; ac = new C(); master = ac.createGain(); master.gain.value = on ? .8 : 0; const cp = ac.createDynamicsCompressor(); master.connect(cp).connect(ac.destination);
    wet = ac.createBiquadFilter(); wet.type = 'lowpass'; wet.frequency.value = 18000; wet.connect(master);
    noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = w * .35 + b * 6 }
    const s = src(true); seaF = ac.createBiquadFilter(); seaF.type = 'lowpass'; seaF.frequency.value = 900; sea = ac.createGain(); sea.gain.value = .05; s.connect(seaF).connect(sea).connect(master); s.start();
    hum = ac.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 62; const h2 = ac.createOscillator(); h2.type = 'square'; h2.frequency.value = 93; const hf = ac.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 340; humG = ac.createGain(); humG.gain.value = 0; hum.connect(hf); h2.connect(hf); hf.connect(humG).connect(master); hum.start(); h2.start();
    ring = ac.createOscillator(); ring.frequency.value = 3400; ringG = ac.createGain(); ringG.gain.value = 0; ring.connect(ringG).connect(master); ring.start();
    for (const [f, g] of [[110, .030], [164.8, .022], [220, .014], [277.2, .010], [329.6, .008]]) { const o = ac.createOscillator(), a = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = f; a.gain.value = 0; l.frequency.value = .04 + Math.random() * .07; lg.gain.value = g * .5; l.connect(lg).connect(a.gain); o.connect(a).connect(wet); o.start(); l.start(); pad.push([a, g, o, f]) }
  }
  const src = loop => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = !!loop; return s };
  const to = (p, v, t = .3) => p.setTargetAtTime(v, now(), t);
  function puff(f0, f1, t, vol, q = 1.2, type = 'bandpass', at = 0) { if (!started) return; const s = src(), f = ac.createBiquadFilter(), g = ac.createGain(), T = now() + at; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, T); f.frequency.exponentialRampToValueAtTime(f1, T + t); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(vol, T + t * .25); g.gain.linearRampToValueAtTime(0, T + t); s.connect(f).connect(g).connect(wet); s.start(T, Math.random() * 2); s.stop(T + t + .05) }
  function tone(f, t, vol, type = 'sine', at = 0, f1) { if (!started) return; const o = ac.createOscillator(), g = ac.createGain(), T = now() + at; o.type = type; o.frequency.setValueAtTime(f, T); if (f1) o.frequency.exponentialRampToValueAtTime(f1, T + t); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(vol, T + .012); g.gain.exponentialRampToValueAtTime(.0004, T + t); o.connect(g).connect(wet); o.start(T); o.stop(T + t + .05) }
  const fx = {
    bubble(n = 7, v = .05) { for (let i = 0; i < n; i++) { const f = 260 + Math.random() * 620; tone(f, .07 + Math.random() * .08, v * (.4 + Math.random() * .6), 'sine', i * .055 + Math.random() * .05, f * 1.9) } },
    pick() { tone(520, .09, .05, 'triangle') }, sign() { tone(392, .18, .05); tone(587, .26, .05, 'sine', .07) }, read() { tone(294, .16, .035, 'triangle') }, odd() { tone(220, .5, .05, 'sine', 0, 185); tone(233, .5, .035, 'sine', .02, 190) },
    good() { [392, 494, 587, 784].forEach((f, i) => tone(f, .7, .045, 'sine', i * .09)) }, wonder() { [220, 277, 330, 415, 554, 659].forEach((f, i) => tone(f, 2.6, .035, 'sine', i * .22)) },
    clank() { for (const a of [0, .42, .84]) for (const [f, v] of [[1180, .09], [2210, .05], [3340, .03]]) tone(f, .5, v, 'sine', a) }, beep() { for (const a of [0, .16, .32]) tone(2050, .09, .035, 'square', a) }, pop() { tone(180, .12, .16, 'sine', 0, 520); puff(900, 300, .25, .08) },
    splash() { puff(2600, 300, 1.5, .5, .5, 'lowpass'); for (let i = 0; i < 4; i++)setTimeout(() => fx.bubble(9, .06), i * 220) }, whoosh() { puff(300, 1400, 1.4, .3, .6) }, horn() { tone(233, .9, .06, 'sawtooth'); tone(294, .9, .05, 'sawtooth') }, snip() { puff(3800, 2400, .09, .12, 4); puff(4200, 2800, .09, .12, 4, 'bandpass', .22) }, shutter() { puff(5200, 2600, .05, .14, 3); puff(3200, 1800, .07, .1, 3, 'bandpass', .08) },
  };
  function tick(dt, st) { // 每格更新：越深越悶，耳痛時更悶並耳鳴，空氣越少呼吸越費力
    Object.assign(G, st); if (!started) return; const w = G.above ? 18000 : 2600 - G.depth * 90; to(wet.frequency, Math.max(300, w * (1 - G.ear * .82)), .12); to(seaF.frequency, G.above ? 1400 : 420 - G.depth * 14, .4); to(sea.gain, G.above ? .035 : .05 + G.ear * .03, .4); to(ringG.gain, G.ear > .3 ? (G.ear - .3) * .016 : 0, .15); to(humG.gain, G.boat * .16, .12); to(hum.frequency, 56 + G.boat * 22, .1);
    for (const [a, g, o, f] of pad) { to(a.gain, G.pad ? g * (1 - G.ear * .8) : 0, .9); to(o.frequency, f * (1 - G.depth * .0022), 1) }
    if (G.above || G.quiet) return false; breathT -= dt; if (breathT <= 0) { inhale = !inhale; const hard = Math.max(0, (70 - G.air) / 50); if (inhale) { breathT = 1.5 + hard * .5; puff(700 - hard * 260, 1300 - hard * 500, 1.3 + hard * .5, .09 + hard * .05, 1.5) } else { breathT = 2.6 - hard * .9 - G.ear * .8; fx.bubble(9, .045); return true } } return false;
  }
  return { start, tick, fx, get on() { return on }, toggle() { on = !on; try { localStorage.setItem('dive.sound', on ? '1' : '0') } catch { } if (started) to(master.gain, on ? .8 : 0, .05); return on } };
})();
