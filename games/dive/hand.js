// 手：21 個關節點（和 MediaPipe 同一套編號）→ 戴潛水手套的手。
// 玩家的手（鏡頭）、潛伴的手（預設姿勢）、你們自己約定的手勢，全部走同一條路。
// 座標：右手、手指朝 +y、手心朝 +z、拇指在 +x，手掌長 = 1。
window.DiveHand = (() => {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), D = Math.PI / 180;
  const MCP = [[.3, .96, 0], [.08, 1, 0], [-.14, .95, 0], [-.34, .84, 0]], LEN = [[.43, .26, .2], [.48, .29, .21], [.45, .27, .21], [.35, .2, .18]];
  const CMC = [.24, .22, .06], TLEN = [.41, .32, .25];
  // 手指 [掌指彎, 中節彎, 末節彎, 張開]；拇指三節各自的方向 [往拇指側幾度, 往手心側幾度]
  const straight = [4, 6, 4], curl = [82, 100, 62];
  const F = {
    open: { th: [[46, 10], [40, 6], [36, 2]], f: [[...straight, 10], [...straight, 2], [...straight, -6], [...straight, -15]] },
    flat: { th: [[52, 14], [50, 10], [48, 8]], f: [[5, 6, 4, 8], [5, 6, 4, 2], [6, 7, 4, -5], [7, 8, 5, -13]] },
    fist: { th: [[38, 42], [2, 66], [-42, 60]], f: [[...curl, 3], [...curl, 1], [...curl, -1], [...curl, -3]] },
    thumb: { th: [[60, 18], [80, 2], [88, -8]], f: [[80, 100, 60, 3], [82, 100, 60, 1], [82, 100, 60, -1], [80, 100, 60, -3]] },
    ok: { th: [[41, 45], [14, 42], [-7, 41]], f: [[51, 64, 26, 22], [16, 12, 8, 1], [6, 8, 6, -10], [-4, 6, 5, -21]] },
    point: { th: [[36, 42], [4, 64], [-38, 58]], f: [[2, 4, 3, 2], [...curl, 1], [...curl, -1], [...curl, -3]] },
    two: { th: [[30, 44], [-4, 64], [-44, 54]], f: [[2, 4, 3, 12], [2, 4, 3, -9], [...curl, -1], [...curl, -3]] },
    look: { th: [[30, 44], [-4, 64], [-44, 54]], f: [[12, 22, 12, 9], [12, 22, 12, -6], [...curl, -1], [...curl, -3]] },
    horns: { th: [[56, 10], [62, 4], [66, 0]], f: [[3, 5, 4, 8], [...curl, 1], [...curl, -1], [3, 6, 5, -14]] },
    shaka: { th: [[58, 8], [70, 0], [76, -6]], f: [[...curl, 3], [...curl, 1], [...curl, -1], [3, 6, 5, -20]] },
    three: { th: [[26, 46], [-8, 62], [-48, 50]], f: [[3, 5, 4, 12], [3, 5, 4, 1], [3, 6, 4, -11], [...curl, -3]] },
    relax: { th: [[42, 26], [34, 22], [28, 18]], f: [[24, 30, 16, 5], [30, 34, 18, 1], [34, 38, 20, -3], [38, 40, 22, -8]] },
    cup: { th: [[40, 34], [30, 34], [20, 34]], f: [[34, 36, 20, 3], [36, 38, 20, 1], [36, 38, 20, -1], [36, 38, 22, -4]] },
  };
  const dir = (az, el) => V(Math.sin(az * D) * Math.cos(el * D), Math.cos(az * D) * Math.cos(el * D), Math.sin(el * D));
  function joints(shape) { // 角度 → 21 點
    const s = typeof shape === 'string' ? F[shape] : shape, J = [V(0, 0, 0)]; let p = V(...CMC); J.push(p);
    s.th.forEach((a, i) => { p = p.clone().addScaledVector(dir(a[0], a[1]), TLEN[i]); J.push(p) });
    s.f.forEach((a, k) => { p = V(...MCP[k]); J.push(p); let b = 0; for (let i = 0; i < 3; i++) { b += a[i]; const d = V(0, Math.cos(b * D), Math.sin(b * D)).applyAxisAngle(V(0, 0, 1), -a[3] * D); p = p.clone().addScaledVector(d, LEN[k][i]); J.push(p) } });
    return J;
  }
  // 骨頭長度固定成標準手，動作取自來源：鏡頭抓到的手再歪也畫得好看
  const CH = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
  const t1 = V(), t2 = V(), t3 = V();
  function normalize(J, out) {
    out = out || J.map(() => V()); out[0].set(0, 0, 0);
    CH.forEach((c, k) => { const L = k ? LEN[k - 1] : TLEN, root = k ? MCP[k - 1] : CMC; const src = c.map(i => J[i].clone()); out[c[0]].set(...root); for (let i = 0; i < 3; i++) { t1.subVectors(src[i + 1], src[i]); if (t1.lengthSq() < 1e-8) t1.set(0, 1, 0); out[c[i + 1]].copy(out[c[i]]).addScaledVector(t1.normalize(), L[i]) } });
    return out;
  }
  const basis = (x, y, z) => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  function frame(J, left) { const f = V().addVectors(J[9], J[13]).multiplyScalar(.5).sub(J[0]).normalize(), l = V().subVectors(J[5], J[17]); if (left) l.negate(); l.addScaledVector(f, -l.dot(f)).normalize(); return { f, l, n: V().crossVectors(l, f) } }
  // 真人的 3D 關節 → { q 手掌方向, J 手掌座標系裡的 21 點 }。左手鏡射成右手資料，另記 left
  function fromWorld(P, left) {
    const J = P.map(p => V(p.x, p.y, p.z)); if (left) J.forEach(p => p.x *= -1);
    const { f, l, n } = frame(J, false), q = basis(l, f, n), iq = q.clone().invert(), o = J[0].clone(), s = 1 / J[9].distanceTo(o);
    const loc = J.map(p => p.clone().sub(o).multiplyScalar(s).applyQuaternion(iq));
    return { q, J: normalize(loc), left: !!left };
  }
  // 由「手指方向」與「拇指方向」決定手掌朝向
  function orient(fingers, thumb) { const y = V(...fingers).normalize(), x = V(...thumb); x.addScaledVector(y, -x.dot(y)).normalize(); return basis(x, y, V().crossVectors(x, y)) }

  /* ---------- 手套網格 ---------- */
  const S = 12, FR = 17, PR = 9, PS = 22, AR = 12, AS = 16;
  const RAD = [[.2, .172, .146, .13], [.155, .138, .128, .114], [.158, .143, .131, .118], [.154, .137, .126, .113], [.138, .121, .112, .102]];
  const PALM = [[-.12, .25, .19], [.02, .275, .195], [.18, .32, .2], [.36, .37, .19], [.55, .405, .172], [.73, .425, .155], [.87, .425, .142], [.96, .4, .12], [1.0, .32, .07]];
  function geometry() {
    const n = 5 * (FR * S + 1) + PR * PS + 1 + AR * AS, g = new T.BufferGeometry(), idx = []; let o = 0;
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage));
    const part = new Float32Array(n * 4); // x 部位 0 掌 1 指 2 拇指 3 手臂，y 沿長度 0~1，z 手心側 1／手背側 -1，w 側面
    const tube = (R, s, kind, cap) => { for (let i = 0; i < R; i++)for (let j = 0; j < s; j++) { const a = j / s * Math.PI * 2, k = (o + i * s + j) * 4; part[k] = kind; part[k + 1] = i / (R - 1); part[k + 2] = Math.cos(a); part[k + 3] = Math.sin(a); if (i < R - 1) { const a0 = o + i * s + j, a1 = o + i * s + (j + 1) % s, b0 = a0 + s, b1 = a1 + s; idx.push(a0, a1, b0, a1, b1, b0) } } o += R * s; if (cap) { part[o * 4] = kind; part[o * 4 + 1] = 1; for (let j = 0; j < s; j++)idx.push(o - s + j, o - s + (j + 1) % s, o); o++ } };
    for (let k = 0; k < 5; k++)tube(FR, S, k ? 1 : 2, true); tube(PR, PS, 0, true); tube(AR, AS, 3, false);
    g.setAttribute('part', new T.BufferAttribute(part, 4)); g.setIndex(idx); g.boundingSphere = new T.Sphere(V(0, 0, 0), 1e4); return g;
  }
  const cr = (a, b, c, d, t, out) => { const t2_ = t * t, t3_ = t2_ * t; for (const k of ['x', 'y', 'z']) out[k] = .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2_ + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3_); return out };
  class Glove {
    constructor(o = {}) {
      this.J = joints('relax'); this.group = new T.Group(); this.geo = geometry(); this.left = false;
      this.mat = o.material; this.mesh = new T.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; this.group.add(this.mesh);
      this.elbow = V(0, -2.4, 0); this.q = new T.Quaternion(); this._c = Array.from({ length: FR }, () => V()); this.update();
    }
    // J：手掌座標的 21 點。elbow：手肘在手掌座標的位置（畫手腕與手臂）
    update(J, elbow) {
      if (J) this.J = J; if (elbow) this.elbow.copy(elbow); J = this.J;
      const P = this.geo.attributes.position.array, N = this.geo.attributes.normal.array; let o = 0;
      const put = (p, n) => { P[o * 3] = p.x; P[o * 3 + 1] = p.y; P[o * 3 + 2] = p.z; N[o * 3] = n.x; N[o * 3 + 1] = n.y; N[o * 3 + 2] = n.z; o++ };
      const pt = V(), nn = V(), Tn = V(), Ls = V(), Ps = V();
      const sweep = (C, R, rad, s, refL, flat, cap) => {
        for (let i = 0; i < R; i++) {
          Tn.subVectors(C[Math.min(i + 1, R - 1)], C[Math.max(i - 1, 0)]).normalize(); Ls.copy(refL).addScaledVector(Tn, -refL.dot(Tn)); if (Ls.lengthSq() < .02) Ls.set(0, 0, 1).addScaledVector(Tn, -Tn.z); Ls.normalize(); Ps.crossVectors(Ls, Tn); refL = Ls.clone();
          const r = rad(i / (R - 1)); for (let j = 0; j < s; j++) { const a = j / s * Math.PI * 2; nn.set(0, 0, 0).addScaledVector(Ps, Math.cos(a)).addScaledVector(Ls, Math.sin(a)); pt.copy(C[i]).addScaledVector(Ps, Math.cos(a) * r * flat).addScaledVector(Ls, Math.sin(a) * r); if (cap && i > R - 5) nn.addScaledVector(Tn, Math.pow((i - R + 5) / 4, 2) * 1.6).normalize(); put(pt, nn) }
        } if (cap) { pt.copy(C[R - 1]).addScaledVector(Tn, rad(1) * .25); put(pt, Tn) }
      };
      for (let k = 0; k < 5; k++) {
        const c = CH[k], a = J[c[0]], base = k ? V(a.x * .86, a.y - .3, 0) : V(.06, .02, .02), pts = [base, a, J[c[1]], J[c[2]], J[c[3]]], R = RAD[k];
        const u0 = k ? .55 : .1; // 從掌內開始，看不到接縫
        for (let i = 0; i < FR; i++) { const w = i < FR - 4 ? i / (FR - 4) : 1 + (Math.sin((i - FR + 4) / 3 * Math.PI / 2)) * 0, u = u0 + w * (4 - u0), s = Math.min(3, Math.floor(u)), f = u - s; cr(pts[Math.max(0, s - 1)], pts[s], pts[s + 1], pts[Math.min(4, s + 2)], f, this._c[i]) }
        // 指尖圓頭：最後 4 圈往前推並收小
        const tip = J[c[3]].clone(), td = V().subVectors(J[c[3]], J[c[2]]).normalize(), rt = R[3]; for (let i = 0; i < 4; i++) { const a = (i + 1) / 4 * Math.PI / 2 * .92; this._c[FR - 4 + i].copy(tip).addScaledVector(td, Math.sin(a) * rt * .8) }
        const rad = t => { const i = t * (FR - 1); if (i > FR - 4.5) { const a = (i - (FR - 5)) / 4 * Math.PI / 2 * .92; return rt * Math.cos(a) } const u = u0 + i / (FR - 4) * (4 - u0) - 1; const s = Math.max(0, Math.min(2, Math.floor(u))), f = Math.max(0, Math.min(1, u - s)); return R[s] + (R[s + 1] - R[s]) * f + (k ? .008 : .006) * Math.exp(-Math.pow((f - .5) * 5, 2)) * -1 };
        let L; if (k) L = V(1, 0, 0).applyAxisAngle(V(0, 0, 1), 0); else { const d = V().subVectors(J[4], J[2]).normalize(), pad = V(-.1, .75, .55).sub(J[3]); pad.addScaledVector(d, -pad.dot(d)); L = V().crossVectors(d, pad.normalize()) }
        sweep(this._c, FR, rad, S, L, .94, true);
      }
      // 手掌：圓角厚片，指根那側順著關節線斜下去
      for (let i = 0; i < PR; i++) { const [y, w, th] = PALM[i], up = i / (PR - 1); for (let j = 0; j < PS; j++) { const a = j / PS * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = .62, sx = Math.sign(s) * Math.pow(Math.abs(s), e), sz = Math.sign(c) * Math.pow(Math.abs(c), .85); const x = sx * w - .02 * up, thenar = c > 0 ? .05 * Math.exp(-Math.pow((x - .2) / .16, 2) - Math.pow((y - .3) / .24, 2)) : 0; pt.set(x, y + (x > 0 ? .06 : .2) * x * up * up, sz * th * (1 - .22 * Math.pow(Math.abs(sx), 3)) + thenar); nn.set(sx * .75, i > PR - 3 ? .9 : 0, c * 1.25).normalize(); put(pt, nn) } }
      pt.set(-.02, 1.0, 0); put(pt, V(0, 1, 0));
      // 手腕到手臂
      const w0 = V(0, .1, 0), e = this.elbow, mid = V(0, -.55, 0), C = []; for (let i = 0; i < AR; i++) { const t = i / (AR - 1), u = 1 - t; C.push(V().addScaledVector(w0, u * u).addScaledVector(mid, 2 * u * t).addScaledVector(e, t * t)) }
      sweep(C, AR, t => { const cuff = t < .3; return cuff ? .265 + t * .22 : t < .345 ? .345 : .285 + t * .1 }, AS, V(1, 0, 0), .86, false);
      this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true;
      this.mesh.scale.x = this.left ? -1 : 1;
    }
  }
  const lerpJ = (A, B, t, out) => { for (let i = 0; i < 21; i++)out[i].lerpVectors(A[i], B[i], t); return normalize(out, out) };
  return { F, joints, normalize, fromWorld, frame, orient, Glove, lerpJ, CH };
})();
