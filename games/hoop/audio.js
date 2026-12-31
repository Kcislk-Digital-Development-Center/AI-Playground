// 聲音全部即時合成：體育館的空調、齒輪、彈簧、球落地、籃網、歡呼。關掉也能玩。
window.Snd = (() => {
  let A, out, noise, on = true; try { on = localStorage.getItem('hoop.sound') !== '0' } catch { }
  function init() {
    if (A) { if (A.state === 'suspended') A.resume(); return } const K = window.AudioContext || window.webkitAudioContext; if (!K) return;
    A = new K(); out = A.createGain(); out.gain.value = on ? .75 : 0; const c = A.createDynamicsCompressor(); out.connect(c); c.connect(A.destination);
    noise = A.createBuffer(1, A.sampleRate * 3, A.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = w * .35 + b * 2.4 }
    const s = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(); s.buffer = noise; s.loop = true; F.type = 'lowpass'; F.frequency.value = 170; G.gain.value = .045; s.connect(F); F.connect(G); G.connect(out); s.start();
  }
  function shape(G, s, t, g, a) { G.gain.setValueAtTime(0, s); G.gain.linearRampToValueAtTime(g, s + a); G.gain.exponentialRampToValueAtTime(.0001, s + t) }
  function tone(f, t = .2, { type = 'sine', g = .12, d = 0, to, a = .004 } = {}) { if (!A || !on) return; const o = A.createOscillator(), G = A.createGain(), s = A.currentTime + d; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + t); shape(G, s, t, g, a); o.connect(G); G.connect(out); o.start(s); o.stop(s + t + .05) }
  function hiss(t, { type = 'bandpass', f = 1000, to, q = .8, g = .2, d = 0, a = .003 } = {}) { if (!A || !on) return; const o = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(), s = A.currentTime + d; o.buffer = noise; F.type = type; F.Q.value = q; F.frequency.setValueAtTime(f, s); if (to) F.frequency.exponentialRampToValueAtTime(to, s + t); shape(G, s, t, g, a); o.connect(F); F.connect(G); G.connect(out); o.start(s, Math.random() * 2); o.stop(s + t + .05) }
  return {
    init, get on() { return on }, toggle() { on = !on; try { localStorage.setItem('hoop.sound', on ? '1' : '0') } catch { } init(); if (out) out.gain.setTargetAtTime(on ? .75 : 0, A.currentTime, .08); return on },
    tick() { tone(1500, .03, { type: 'square', g: .025 }); hiss(.02, { f: 3200, g: .07 }) }, ui() { tone(520, .09, { type: 'triangle', g: .08 }) }, step(f, g = .11) { tone(f, .16, { type: 'triangle', g }) },
    crank(k) { tone(150 + k * 190, .05, { type: 'sawtooth', g: .035 }); hiss(.03, { f: 1800 + k * 1500, g: .09 }) }, plant() { hiss(.07, { f: 500, g: .22 }); tone(240, .1, { type: 'triangle', g: .12, to: 140 }) },
    fire(k) { tone(150, .3, { g: .42, to: 46 }); hiss(.09, { type: 'highpass', f: 1500, g: .3 }); hiss(.6, { f: 800 + k * 700, to: 260, q: .7, g: .14, d: .03 }) }, flash() { tone(2300, .05, { g: .03 }) },
    whistle() { for (const d of [0, .16]) { tone(2350, .12, { type: 'triangle', g: .035, d, a: .02 }); tone(2480, .12, { g: .025, d, a: .02 }) } },
    swish() { hiss(.32, { type: 'highpass', f: 2400, to: 5200, g: .26, a: .03 }); tone(660, .25, { type: 'triangle', g: .07, d: .05, to: 880 }) }, bounce(k = 1) { tone(118, .17, { g: .34 * k, to: 62 }); hiss(.05, { f: 700, g: .2 * k }) },
    clang() { for (const f of [410, 655, 1130]) tone(f, .5, { type: 'triangle', g: .06 }); hiss(.08, { f: 1500, g: .25 }) },
    cheer(k = 1) { for (let i = 0; i < 5; i++) hiss(.9, { f: 700 + i * 260, q: 1.6, g: .07 * k, d: i * .07, a: .18 }); for (let i = 0; i < 7; i++) hiss(.05, { f: 1700, q: 1, g: .1 * k, d: .1 + Math.random() * .8 }) },
    finale() { [[196, 293.66, 392, 493.88], [220, 329.63, 440, 523.25], [261.63, 329.63, 392, 659.25]].forEach((c, i) => c.forEach(f => tone(f, 2.4, { type: 'triangle', g: .045, d: i * 1.1, a: .25 }))); [783.99, 880, 1046.5, 1318.5].forEach((f, i) => tone(f, .9, { g: .05, d: 2.2 + i * .16 })) },
  };
})();
