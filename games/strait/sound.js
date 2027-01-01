// 聲音全部用 WebAudio 合成：海、風、撥弦、木板、鑼、墨線、鳥。
window.SND = (() => {
  let c, out, sea, seaG, wind, windG, windF, on = localStorage.getItem('strait.sound') !== '0'; const buf = {};
  const init = () => {
    if (c) return; try { c = new (window.AudioContext || window.webkitAudioContext)() } catch { return }
    out = c.createGain(); out.gain.value = on ? .55 : 0; const lim = c.createDynamicsCompressor(); out.connect(lim); lim.connect(c.destination);
    const n = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = b * 3 + w * .05 }
    const loop = () => { const s = c.createBufferSource(); s.buffer = n; s.loop = true; s.start(0, Math.random() * 3); return s };
    sea = loop(); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; seaG = c.createGain(); seaG.gain.value = 0; const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .13; lg.gain.value = .07; lfo.connect(lg); const sw = c.createGain(); sw.gain.value = .2; lg.connect(sw.gain); lfo.start(); sea.connect(f); f.connect(sw); sw.connect(seaG); seaG.connect(out);
    wind = loop(); windF = c.createBiquadFilter(); windF.type = 'bandpass'; windF.Q.value = 1.6; windF.frequency.value = 500; windG = c.createGain(); windG.gain.value = 0; wind.connect(windF); windF.connect(windG); windG.connect(out);
  };
  const env = (node, v, a, r, t0) => { const g = c.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(.0001, t0 + a + r); node.connect(g); g.connect(out); return g };
  const pluckBuf = f => { if (buf[f]) return buf[f]; const sr = c.sampleRate, N = Math.round(sr / f), L = Math.round(sr * 2.4), b = c.createBuffer(1, L, sr), d = b.getChannelData(0), ring = new Float32Array(N); let lp = 0; for (let i = 0; i < N; i++) { lp += .45 * ((Math.random() * 2 - 1) - lp); ring[i] = lp } for (let i = 0; i < L; i++) { const j = i % N, v = ring[j]; d[i] = v * 1.4; ring[j] = (.5 * v + .5 * ring[(j + 1) % N]) * .9965 } return buf[f] = b };
  const N5 = [146.8, 164.8, 196, 220, 246.9, 293.7, 329.6, 392, 440, 493.9, 587.3, 659.3];
  const pluck = (i, v = .4, dt = 0) => { if (!c || !on) return; const s = c.createBufferSource(); s.buffer = pluckBuf(N5[i % N5.length]); const g = c.createGain(); g.gain.value = v; s.connect(g); g.connect(out); s.start(c.currentTime + dt) };
  const noise = (f0, q, v, a, r, type = 'bandpass', f1) => { if (!c || !on) return; const s = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * (a + r + .1), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; s.buffer = b; const f = c.createBiquadFilter(); f.type = type; f.Q.value = q; const t = c.currentTime; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + a + r); s.connect(f); env(f, v, a, r, t); s.start() };
  const tone = (f, v, a, r, type = 'sine', f1) => { if (!c || !on) return; const o = c.createOscillator(); o.type = type; const t = c.currentTime; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + a + r); env(o, v, a, r, t); o.start(t); o.stop(t + a + r + .1) };
  let mt = 0, mi = 5;
  return {
    get on() { return on }, start() { init(); c?.resume?.() },
    toggle() { init(); on = !on; localStorage.setItem('strait.sound', on ? '1' : '0'); if (out) out.gain.setTargetAtTime(on ? .55 : 0, c.currentTime, .1); c?.resume?.(); return on },
    amb(s, w) { if (!c) return; const t = c.currentTime; seaG.gain.setTargetAtTime(s, t, .8); windG.gain.setTargetAtTime(w * .5, t, .8); windF.frequency.setTargetAtTime(380 + w * 520 + Math.random() * 90, t, .6) },
    music(t) { if (!c || !on || t < mt) return; mt = t + 2.6 + Math.random() * 3.4; mi = Math.max(0, Math.min(9, mi + Math.round(Math.random() * 4 - 2))); pluck(mi, .16); if (Math.random() < .35) pluck(mi + 2, .12, .28) },
    pluck, tick: () => noise(1800, 6, .12, .002, .05), wood() { noise(320, 5, .5, .003, .12); tone(150, .22, .003, .1, 'triangle', 90) }, snap() { noise(2600, 2, .5, .001, .07); pluck(8, .3) },
    gong() { for (const [f, v] of [[98, .3], [147, .16], [211, .13], [278, .08], [361, .05]]) tone(f, v, .01, 3.2, 'sine', f * .985); noise(900, 1, .1, .005, .7) }, bird() { tone(1500, .05, .04, .16, 'sine', 2100); setTimeout(() => tone(1700, .04, .03, .2, 'sine', 1200), 190) }, scrape() { noise(240, 1.2, .7, .02, .6, 'lowpass', 90) }, thunder() { noise(110, .7, 1.2, .05, 2.6, 'lowpass', 45) }, rope(k) { noise(k ? 520 : 380, 2.4, k ? .42 : .16, .02, k ? .28 : .08, 'bandpass', 260); if (k) tone(118, .12, .02, .2, 'sawtooth', 92) }, creak() { tone(96 + Math.random() * 40, .05, .05, .34, 'sawtooth', 70); noise(700, 9, .1, .04, .3, 'bandpass', 520) }, drum() { tone(112, .34, .004, .22, 'sine', 62); noise(260, 1.4, .16, .002, .07) }, plop() { tone(420, .2, .003, .12, 'sine', 130); noise(900, .8, .3, .004, .3, 'lowpass', 300) }, swish() { noise(700, 1.2, .16, .06, .26, 'bandpass', 1500) }, step() { noise(210, 2.6, .26, .002, .06) }, splash() { noise(1300, .6, .5, .01, .6, 'lowpass', 260) },
    bell() { for (const [f, v] of [[523, .12], [1046, .06], [1570, .03]]) tone(f, v, .004, 2.2) }
  };
})();
