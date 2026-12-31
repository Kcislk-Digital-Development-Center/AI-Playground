// 手勢判斷：從 21 個關節點看出「這隻手長什麼樣子」。意思不在這裡，意思由遊戲情境決定。
// 內建模型只當輔助；OK、手掌左右晃、揮手、頭頂大 OK、自訂手勢都用關節點自己算。
window.DiveGesture = (() => {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(nrm(a), nrm(b))))) * 57.2958, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  // P：[x 右, y 上, z 朝鏡頭]。回傳每根手指彎了多少、手掌朝哪、拇指朝哪
  function measure(P) {
    const s = len(sub(P[9], P[0])) || 1, f = nrm(sub([(P[9][0] + P[13][0]) / 2, (P[9][1] + P[13][1]) / 2, (P[9][2] + P[13][2]) / 2], P[0])), bend = [], curl = [];
    for (const m of [5, 9, 13, 17]) { const a = sub(P[m + 1], P[m]), b = sub(P[m + 2], P[m + 1]), c = sub(P[m + 3], P[m + 2]); bend.push(ang(a, b) + ang(b, c) + Math.max(0, ang(f, a) - 25)); curl.push(len(sub(P[m + 3], P[0])) / len(sub(P[m + 1], P[0]))) }
    const ext = bend.map((b, i) => b < 88 && curl[i] > 1.12), fold = bend.map((b, i) => b > 112 || curl[i] < 1.02);
    const thumbOut = Math.min(len(sub(P[4], P[5])), len(sub(P[4], P[6]))) / s, thumbFar = len(sub(P[4], P[10])) / s, td = nrm(sub(P[4], P[2]));
    const n = nrm(crs(sub(P[5], P[0]), sub(P[17], P[0]))), pinch = len(sub(P[4], P[8])) / s, thumb = thumbOut > .52 && thumbFar > .74 && ang(sub(P[3], P[2]), sub(P[4], P[3])) < 60;
    return { s, f, n, bend, curl, ext, fold, thumb, thumbOut, td, pinch, nExt: ext.filter(Boolean).length, nFold: fold.filter(Boolean).length };
  }
  class Reader {
    constructor() { this.reset() }
    reset() { this.hist = []; this.m = null; this.probT = -1e9 }
    // h：鏡頭模組給的手；回傳 { id 長相, hint, m, big }
    read(h, t, aspect = 4 / 3) {
      if (!h) { this.hist = []; this.m = null; return { id: null } }
      const P = h.w.map(p => [p.x, -p.y, -p.z]), m = this.m = measure(P), L = h.lm, cx = (L[0].x + L[5].x + L[17].x) / 3, cy = (L[0].y + L[5].y + L[17].y) / 3, size = Math.hypot((L[9].x - L[0].x) * aspect, L[9].y - L[0].y, .25 * (L[5].x - L[17].x) * aspect) || .1;
      // 手掌繞手指方向的翻轉角：手放平時，左右晃就是這個角度在變
      let u = [0, 1, 0]; const k = dot(u, m.f); u = nrm([u[0] - m.f[0] * k, u[1] - m.f[1] * k, u[2] - m.f[2] * k]); const sd = crs(m.f, u); let n = m.n; if (dot(n, u) < 0) n = n.map(v => -v); const roll = Math.atan2(dot(n, sd), dot(n, u)) * 57.2958;
      this.hist.push({ t, roll, x: L[12].x * aspect / Math.max(size, .12), y: cy }); while (this.hist.length && t - this.hist[0].t > 1150) this.hist.shift();
      const rock = swing(this.hist, 'roll', 9), wav = swing(this.hist, 'x', .3), out = { m, big: false, cx, cy, size };
      const g = h.g, gs = h.gs || 0, up = m.td[1];
      let id = null, hint = ''; const av = a => a.reduce((s, v) => s + v, 0) / a.length, reach = av(m.curl), bent = av(m.bend); // 手側過去時，模型常把被擋住的手指猜錯，所以也看四根手指的平均
      if (m.pinch < .46 && !m.ext.slice(0, 1).every(Boolean) || m.pinch < .3) { if (m.ext.slice(1).filter(Boolean).length >= 2 && av(m.curl.slice(1)) > 1.2) id = 'ok' }
      if (!id && m.nFold >= 3 && !m.ext[0] && !m.ext[3] || !id && /^Thumb/.test(g) && gs > .55) {
        if (m.thumb || /^Thumb/.test(g) && gs > .5) id = up > .62 ? 'up' : up < -.62 ? 'down' : 'side'; else if (m.nFold >= 3) id = 'air';
      }
      if (!id && !m.thumb && (g === 'Closed_Fist' && gs > .6 || m.nExt <= 1 && reach < 1.17 && Math.max(...m.curl) < 1.26 && bent > 85)) id = 'air';
      if (!id && (m.nExt >= 4 || g === 'Open_Palm' && gs > .6 && m.nExt >= 3 || m.f[1] < .5 && m.nExt >= 2 && m.nFold <= 2 && reach > 1.24 && bent < 98)) {
        if (m.f[1] > .60) id = wav.n >= 2 ? 'wave' : 'stop'; else { id = 'flat'; if (rock.n >= 2 && rock.range > 20) id = 'prob'; else hint = 'rock' }
      }
      if (!id && m.nExt === 1 && m.ext[0] && m.nFold >= 2) id = 'point';
      // 手舉到頭頂附近：手指往下或往旁指著頭，就是一隻手的大 OK
      if (cy < .44 && (m.f[1] < .25 || id === 'ok')) out.big = true;
      if (id === 'prob') this.probT = t; else if ((!id || id === 'flat') && t - this.probT < 420 && m.nFold < 3) { id = 'prob'; hint = '' } // 晃到側面那一瞬間看不清楚，不要因此重來
      out.id = id; out.hint = hint; out.vec = [m.thumb ? 1 : 0, ...m.bend.map(b => clamp((150 - b) / 110))]; return out;
    }
  }
  function swing(H, k, min) { if (H.length < 6) return { n: 0, range: 0 }; let lo = 1e9, hi = -1e9, n = 0, dir = 0, ref = H[0][k]; for (const h of H) { const v = h[k]; lo = Math.min(lo, v); hi = Math.max(hi, v); if (dir >= 0 && v < ref - min) { if (dir) n++; dir = -1; ref = v } else if (dir <= 0 && v > ref + min) { if (dir) n++; dir = 1; ref = v } else if (dir > 0) ref = Math.max(ref, v); else if (dir < 0) ref = Math.min(ref, v) } return { n, range: hi - lo } }
  const alike = (a, b) => { if (!a || !b) return false; let d = 0; for (let i = 0; i < 5; i++)d += Math.abs(a[i] - b[i]) * (i ? 1 : .6); return d < .95 && a.slice(1).every((v, i) => Math.abs(v - b[i + 1]) < .5) };
  // 穩定器：同一個手勢維持 0.6 秒才算數，中間容許瞬間跳掉；比完要放下手，才能再比同一個
  class Holder {
    constructor(need = 600) { this.need = need; this.reset() }
    reset() { this.id = null; this.p = 0; this.gap = 0; this.lock = null; this.free = 0 }
    // 回傳 {id, p 進度 0~1, fire 這一刻剛好完成}
    push(id, dt, open = true) {
      if (this.lock) { if (id === this.lock) { this.free = 0; return { id, p: 0, locked: true } } this.free += dt; if (this.free > (id ? 280 : 200)) { this.lock = null; this.free = 0 } else return { id, p: 0, locked: true } }
      if (!open) { this.p = 0; this.id = id; return { id, p: 0 } }
      if (id && id === this.id) { this.gap = 0; this.p = Math.min(1, this.p + dt / this.need); if (this.p >= 1) { this.lock = id; this.p = 0; this.free = 0; return { id, p: 1, fire: true } } }
      else if (this.id && this.p > 0 && this.gap < 280) { this.gap += dt } else { this.id = id; this.p = 0; this.gap = 0 }
      return { id: this.id, p: this.p };
    }
  }
  return { measure, Reader, Holder, alike };
})();
