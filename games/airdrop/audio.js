// 聲音全部即時合成：溪水、風、雨、棘輪、彈簧、閃頻、點燈。關掉也能玩。
window.Snd = (() => {
  let A, out, on = true, amb = {}, noise; try { on = localStorage.getItem('airdrop.sound') !== '0' } catch { }
  function init() {
    if (A) { A.state === 'suspended' && A.resume(); return } const K = window.AudioContext || window.webkitAudioContext; if (!K) return; A = new K(); out = A.createGain(); out.gain.value = on ? .75 : 0; const c = A.createDynamicsCompressor(); out.connect(c); c.connect(A.destination);
    noise = A.createBuffer(1, A.sampleRate * 3, A.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = w * .35 + b * 2.4 }
    const loop = (type, f, q, g) => { const s = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(); s.buffer = noise; s.loop = true; F.type = type; F.frequency.value = f; F.Q.value = q; G.gain.value = g; s.connect(F); F.connect(G); G.connect(out); s.start(0, Math.random() * 2); return { G, F } };
    amb.river = loop('lowpass', 420, .3, .1); amb.wind = loop('bandpass', 380, 1.4, .05); amb.rain = loop('highpass', 3800, .2, 0);
    const l = A.createOscillator(), lg = A.createGain(); l.frequency.value = .09; lg.gain.value = 170; l.connect(lg); lg.connect(amb.wind.F.frequency); l.start();
  }
  const now = () => A.currentTime;
  function tone(f, t = .2, { type = 'sine', g = .12, d = 0, to, a = .004 } = {}) { if (!A || !on) return; const o = A.createOscillator(), G = A.createGain(), s = now() + d; o.type = type; o.frequency.setValueAtTime(f, s); to && o.frequency.exponentialRampToValueAtTime(to, s + t); G.gain.setValueAtTime(0, s); G.gain.linearRampToValueAtTime(g, s + a); G.gain.exponentialRampToValueAtTime(.0001, s + t); o.connect(G); G.connect(out); o.start(s); o.stop(s + t + .02) }
  function hiss(t, { type = 'bandpass', f = 1000, to, q = .8, g = .2, d = 0, a = .003 } = {}) { if (!A || !on) return; const o = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(), s = now() + d; o.buffer = noise; F.type = type; F.Q.value = q; F.frequency.setValueAtTime(f, s); to && F.frequency.exponentialRampToValueAtTime(to, s + t); G.gain.setValueAtTime(0, s); G.gain.linearRampToValueAtTime(g, s + a); G.gain.exponentialRampToValueAtTime(.0001, s + t); o.connect(F); F.connect(G); G.connect(out); o.start(s, Math.random() * 2); o.stop(s + t + .02) }
  const penta = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
  return {
    init, get on() { return on }, toggle() { on = !on; try { localStorage.setItem('airdrop.sound', on ? '1' : '0') } catch { } init(); if (out) out.gain.setTargetAtTime(on ? .75 : 0, now(), .08); return on },
    ambient(rain) { if (A) amb.rain.G.gain.setTargetAtTime(rain * .028, now(), .6) }, hush(k) { if (A) { amb.river.G.gain.setTargetAtTime(.1 * k, now(), .25); amb.wind.G.gain.setTargetAtTime(.05 * k, now(), .25) } },
    tick() { tone(1500, .03, { type: 'square', g: .025 }); hiss(.02, { f: 3200, g: .07 }) }, ui() { tone(520, .09, { type: 'triangle', g: .08 }) },
    crank(k) { tone(150 + k * 190, .05, { type: 'sawtooth', g: .035 }); hiss(.03, { f: 1800 + k * 1500, g: .09 }) },
    fire(k = .8) { tone(150, .34, { type: 'sine', g: .5, to: 42 }); tone(86, .22, { type: 'square', g: .1, to: 40 }); hiss(.09, { type: 'highpass', f: 1500, g: .4 }); hiss(.75, { f: 900 + k * 700, to: 260, q: .7, g: .2, d: .03 }); for (let i = 0; i < 6; i++) tone(620 - i * 52, .1, { type: 'triangle', g: .05 / (1 + i * .5), d: .05 + i * .055 }) },
    flash() { tone(2300, .05, { type: 'sine', g: .035 }) }, step(f, g = .11) { tone(f, .16, { type: 'triangle', g }) },
    plant() { hiss(.07, { f: 500, g: .28 }); tone(240, .1, { type: 'triangle', g: .13, to: 140 }) },
    caught() { tone(120, .3, { g: .32, to: 70 }); hiss(.24, { f: 700, to: 300, g: .22 }); tone(330, .2, { type: 'triangle', g: .07, d: .09, to: 440 }) },
    thud(k = 1) { tone(100, .2, { g: .32 * k, to: 45 }); hiss(.13, { f: 420, g: .3 * k }) }, crack() { for (let i = 0; i < 5; i++) hiss(.05, { f: 1300 + Math.random() * 1800, q: 3, g: .24, d: i * .035 }); tone(180, .15, { type: 'square', g: .07, to: 70 }) },
    leaves() { hiss(.5, { type: 'highpass', f: 2600, g: .16 }); tone(130, .16, { g: .3, to: 60 }) }, splash() { hiss(1, { f: 1300, to: 340, q: .5, g: .36 }); tone(210, .25, { g: .16, to: 60 }); hiss(1.3, { type: 'highpass', f: 2600, g: .06, d: .1 }) },
    lamp(i) { const f = penta[i % penta.length]; tone(f, .8, { g: .075 }); tone(f * 2, .5, { g: .025, d: .01 }) }, cheer() { for (let i = 0; i < 3; i++) hiss(.22, { f: 900 + i * 240, q: 4, g: .07, d: i * .14 }) }, freeze() { tone(620, .7, { g: .08, to: 200 }); hiss(.5, { f: 2000, to: 300, g: .08 }) }, thaw() { tone(200, .4, { g: .08, to: 640 }) }, radio() { hiss(.09, { f: 2100, q: 3, g: .07 }); tone(1080, .05, { type: 'square', g: .018, d: .08 }) },
    engine() { if (!A || !on) return; for (let i = 0; i < 26; i++) tone(46 + Math.min(i, 14) * 1.6, .1, { type: 'sawtooth', g: .05, d: Math.log2(1 + i * .5) * .62 }) },
    finale() { if (!A || !on) return; const ch = [[196, 293.66, 392, 493.88], [174.61, 261.63, 349.23, 440], [220, 329.63, 440, 523.25], [196, 293.66, 392, 587.33]]; ch.forEach((c, i) => c.forEach((f, j) => { for (const det of [.997, 1.003]) tone(f * det, 4.6, { type: j ? 'triangle' : 'sine', g: j ? .026 : .06, d: i * 3, a: 1.1 }) })); [783.99, 880, 1046.5, 1174.66, 1318.5, 1046.5, 1174.66, 1567.98].forEach((f, i) => tone(f, 1.5, { g: .045, d: .8 + i * 1.35 })) },
  };
})();
