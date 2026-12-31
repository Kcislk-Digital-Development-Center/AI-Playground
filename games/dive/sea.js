// 海底：礁坡、珊瑚、魚群、浮游微粒、光束、氣泡。形狀全部由程式長出來，沒有外部圖檔。
window.DiveSea = (() => {
  const T = THREE, W = DiveWater, V = (x, y, z) => new T.Vector3(x, y, z);
  const R0 = W.rng(11), lat = Float32Array.from({ length: 65536 }, R0);
  const vn = (x, y) => { const ix = Math.floor(x), iy = Math.floor(y); let u = x - ix, v = y - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const g = (a, b) => lat[((b & 255) << 8) | (a & 255)]; return (g(ix, iy) * (1 - u) + g(ix + 1, iy) * u) * (1 - v) + (g(ix, iy + 1) * (1 - u) + g(ix + 1, iy + 1) * u) * v };
  const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) };
  // 小路沿 -z 前進：左邊是礁壁，右邊往深藍掉下去
  function floor(x, z) {
    const wob = (vn(z * .09 + 3, 1) - .5) * 5; x += wob;
    let y = -14.3 + ss(-2.6, -11, x) * 9.9 * (.8 + .4 * vn(z * .13, 9)) - ss(3.2, 15, x) * 13;
    y += (vn(x * .35, z * .35) - .5) * 1.5 + (vn(x * .9 + 40, z * .9) - .5) * .7; y += ss(-2, -7, x) * (vn(z * .33, x * .2) - .5) * 3.4; return y;
  }
  const merge = parts => { let n = 0, m = 0; for (const g of parts) { n += g.p.length; m += g.i.length } const P = new Float32Array(n), N = new Float32Array(n), A = new Float32Array(n / 3), I = new (n / 3 > 65535 ? Uint32Array : Uint16Array)(m); let o = 0, k = 0; for (const g of parts) { P.set(g.p, o); N.set(g.n, o); A.set(g.a, o / 3); for (const i of g.i) I[k++] = i + o / 3; o += g.p.length } const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(P, 3)); b.setAttribute('normal', new T.BufferAttribute(N, 3)); b.setAttribute('tone', new T.BufferAttribute(A, 1)); b.setIndex(new T.BufferAttribute(I, 1)); return b };
  // 一段錐管；tone 0 根部 → 1 尖端，給顏色漸層與搖擺用
  function limb(a, b, r0, r1, t0, t1, s = 6, cap = true) {
    const d = V().subVectors(b, a).normalize(), x = Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), u = V().crossVectors(d, x).normalize(), v = V().crossVectors(d, u), p = [], n = [], A = [], i = [];
    for (let k = 0; k < 2; k++)for (let j = 0; j < s; j++) { const q = j / s * 6.2832, c = Math.cos(q), e = Math.sin(q), r = k ? r1 : r0, o = k ? b : a; p.push(o.x + (u.x * c + v.x * e) * r, o.y + (u.y * c + v.y * e) * r, o.z + (u.z * c + v.z * e) * r); n.push(u.x * c + v.x * e, u.y * c + v.y * e, u.z * c + v.z * e); A.push(k ? t1 : t0) }
    for (let j = 0; j < s; j++) { const j1 = (j + 1) % s; i.push(j, j + s, j1, j1, j + s, j1 + s) } if (cap) { p.push(b.x + d.x * r1 * .8, b.y + d.y * r1 * .8, b.z + d.z * r1 * .8); n.push(d.x, d.y, d.z); A.push(t1); for (let j = 0; j < s; j++)i.push(s + j, 2 * s, s + (j + 1) % s) }
    return { p, n, a: A, i };
  }
  const blob = (c, r, t, sy = 1, w = 7, h = 5) => { const p = [], n = [], A = [], i = []; for (let y = 0; y <= h; y++)for (let x = 0; x <= w; x++) { const a = x / w * 6.2832, b = y / h * Math.PI, nx = Math.cos(a) * Math.sin(b), ny = Math.cos(b), nz = Math.sin(a) * Math.sin(b); p.push(c.x + nx * r, c.y + ny * r * sy, c.z + nz * r); n.push(nx, ny, nz); A.push(t) } for (let y = 0; y < h; y++)for (let x = 0; x < w; x++) { const a = y * (w + 1) + x, b = a + w + 1; i.push(a, a + 1, b, b, a + 1, b + 1) } return { p, n, a: A, i } };

  const make = {
    staghorn(R) { const out = []; const grow = (p, d, l, r, n) => { const q = p.clone().addScaledVector(d, l), t = 1 - n / 4; out.push(limb(p, q, r, r * .72, t, Math.min(1, t + .28), 5)); if (n <= 0) return; const k = 2 + (R() < .55 ? 1 : 0); for (let i = 0; i < k; i++)grow(q, d.clone().add(V((R() - .5) * 1.5, .25 + R() * .4, (R() - .5) * 1.5)).normalize(), l * (.72 + R() * .22), r * .72, n - 1) }; for (let i = 0; i < 5; i++)grow(V((R() - .5) * .3, -.1, (R() - .5) * .3), V((R() - .5) * 1.5, .7, (R() - .5) * 1.5).normalize(), .34, .062, 3); return merge(out) },
    table(R) { const out = [limb(V(0, -.3, 0), V(.03, .42, 0), .2, .12, 0, .3, 8, false)], N = 30, M = 7, p = [], n = [], A = [], i = []; const rim = Array.from({ length: N }, (_, k) => 1 + .14 * Math.sin(k / N * 6.28 * 3 + 1) + .09 * R()); for (let s = 0; s < 2; s++)for (let m = 0; m < M; m++)for (let k = 0; k < N; k++) { const f = m / (M - 1), a = k / N * 6.2832, r = f * rim[k]; p.push(Math.cos(a) * r, .44 + f * f * .10 + (s ? 0 : .045 * (1 - f * .8) + .018 * Math.sin(k * 2.4 + m * 1.9)), Math.sin(a) * r); const up = s ? -1 : 1; n.push(Math.cos(a) * .25 * up + .22 * Math.sin(k * 2.4 + m), up, Math.sin(a) * .25 * up); A.push(.25 + f * .75) } for (let s = 0; s < 2; s++)for (let m = 0; m < M - 1; m++)for (let k = 0; k < N; k++) { const o = s * M * N, a = o + m * N + k, b = o + m * N + (k + 1) % N, c = a + N, d = b + N; s ? i.push(a, c, b, b, c, d) : i.push(a, b, c, b, d, c) } out.push({ p, n, a: A, i }); for (let k = 0; k < 46; k++) { const a = R() * 6.28, r = Math.sqrt(R()) * .98, c = V(Math.cos(a) * r, .47 + r * r * .1, Math.sin(a) * r); out.push(limb(c, c.clone().add(V((R() - .5) * .05, .07 + R() * .05, (R() - .5) * .05)), .026, .016, .7, 1, 4)) } return merge(out) },
    fan(R) { const out = []; const grow = (p, a, l, r, n, t) => { const q = p.clone().add(V(Math.sin(a) * l, Math.cos(a) * l, (R() - .5) * .03)); out.push(limb(p, q, r, r * .8, t, t + .12, 4, false)); if (n <= 0 || p.length() > 1.45) return; if (R() < .82) grow(q, a - (.22 + R() * .36), l * .93, r * .78, n - 1, t + .12); if (R() < .82) grow(q, a + (.22 + R() * .36), l * .93, r * .78, n - 1, t + .12) }; for (let i = 0; i < 4; i++)grow(V(0, -.05, 0), (i - 1.5) * .42 + (R() - .5) * .2, .25, .026, 6, .1); return merge(out) },
    soft(R) { const out = []; const grow = (p, d, l, r, n) => { const q = p.clone().addScaledVector(d, l), t = 1 - n / 3; out.push(limb(p, q, r, r * .75, t * .5, t * .5 + .2, 6, false)); if (n <= 0) { for (let i = 0; i < 4; i++)out.push(blob(q.clone().add(V((R() - .5) * .13, R() * .09, (R() - .5) * .13)), .045 + R() * .035, .8 + R() * .2, 1, 6, 4)); return } for (let i = 0; i < 3; i++)grow(q, d.clone().add(V((R() - .5) * 1.7, .35 * R(), (R() - .5) * 1.7)).normalize(), l * .7, r * .66, n - 1) }; grow(V(0, -.1, 0), V(0, 1, 0), .36, .1, 2); grow(V(.05, -.1, .05), V(.4, 1, .2).normalize(), .3, .08, 2); return merge(out) },
    brain(R) { const g = new T.SphereGeometry(1, 26, 16, 0, 6.2832, 0, 1.75), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + (vn(x * 2 + 9, z * 2 + y) - .5) * .3; p.setXYZ(i, x * k, y * k * .72, z * k) } g.computeVertexNormals(); g.setAttribute('tone', new T.BufferAttribute(new Float32Array(p.count).fill(.5), 1)); g.deleteAttribute('uv'); return g },
    sponge(R) { const out = []; for (let k = 0; k < 4; k++) { const h = .5 + R() * .7, a = k * 1.7 + R(), o = V(Math.cos(a) * .2, -.1, Math.sin(a) * .2), t = o.clone().add(V(Math.cos(a) * .2, h, Math.sin(a) * .2)); out.push(limb(o, t, .09, .14, 0, .8, 9, false)); out.push(limb(t, t.clone().add(V(0, -.22, 0)), .115, .07, .1, 0, 9, false)) } return merge(out) },
    weed(R) { const out = []; for (let k = 0; k < 9; k++) { let p = V((R() - .5) * .5, -.05, (R() - .5) * .5), a = R() * 6.28, h = .5 + R() * .6; for (let i = 0; i < 4; i++) { const q = p.clone().add(V(Math.cos(a) * .06 * i, h / 4, Math.sin(a) * .06 * i)); out.push(limb(p, q, .02 * (1 - i / 5), .02 * (1 - (i + 1) / 5), i / 4, (i + 1) / 4, 3, false)); p = q } } return merge(out) },
  };
  const coralMat = kind => W.material({
    side: T.DoubleSide, vHead: 'attribute float tone;attribute vec3 aCol;varying float vT;varying vec3 vP;',
    vert: `vT=tone;vC=aCol;vP=position;${{ fan: 'float sw=tone*(sin(uTime*1.1+instanceMatrix[3].x*2.)*.10+uFlow*.55);p.z+=sw*tone;p.y-=abs(sw)*tone*.25;', soft: 'float sw=tone*(sin(uTime*1.3+instanceMatrix[3].z*2.)*.05+uFlow*.62);vec3 fl=normalize(vec3(1.,0.,.12)*mat3(instanceMatrix));p.xz+=fl.xz*sw;p.y-=abs(sw)*.35;', weed: 'float sw=tone*tone*(sin(uTime*1.5+instanceMatrix[3].z*1.7+position.x*3.)*.16+uFlow*.8);vec3 fl=normalize(vec3(1.,0.,.12)*mat3(instanceMatrix));p.xz+=fl.xz*sw;p.y-=abs(sw)*.5;' }[kind] || ''}`,
    fHead: 'varying float vT;varying vec3 vP;',
    frag: { brain: 'float g=texture2D(uNoise,vP.xz*.9+vP.y*.4).b;g=abs(fract(g*7.)-.5)*2.;base=mix(base*.45,base*1.15,smoothstep(.1,.7,g));glow=.03;', table: 'base*=mix(.35,1.15,vT);base=mix(base,vec3(.86,.93,.82),smoothstep(.9,1.,vT)*.55);', staghorn: 'base*=mix(.38,1.08,vT);base=mix(base,vec3(.94,.96,.9),smoothstep(.86,1.,vT)*.7);glow=.05;', sponge: 'base*=mix(.4,1.1,vT);', soft: 'base*=mix(.7,1.15,vT);base=mix(vec3(.92,.86,.9),base,smoothstep(.2,.7,vT));glow=.12;', fan: 'base*=mix(.6,1.1,vT);glow=.10;', weed: 'base*=mix(.4,1.2,vT);' }[kind]
  });
  const PAL = { staghorn: ['#c99a4e', '#a8b06a', '#7f8fd0', '#d8a873'], table: ['#7d8f55', '#a5824f', '#6f9a86', '#b48a68'], fan: ['#e2577a', '#f08a3c', '#c04a9a', '#ffb347'], soft: ['#f27fa0', '#c777d6', '#ff9a76', '#f5b9c8'], brain: ['#8b9a52', '#b08d57', '#5f9486', '#9a7f9f'], sponge: ['#d9b03a', '#8c5fb0', '#c96a4a'], weed: ['#5d8f4a', '#86a04c'] };
  function reef(q) {
    const g = new T.Group(), R = W.rng(5), nx = q > 0 ? 130 : 90, nz = q > 0 ? 230 : 160, geo = new T.PlaneGeometry(64, 118, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate(-2, 0, -40); const p = geo.attributes.position; for (let i = 0; i < p.count; i++)p.setY(i, floor(p.getX(i), p.getZ(i))); geo.computeVertexNormals(); geo.deleteAttribute('uv');
    const ground = new T.Mesh(geo, W.material({ frag: `float sl=smoothstep(.82,.55,n.y);vec2 q=vW.xz,w=vec2(vW.z+vW.x*.3,vW.y*1.1);float a=mix(texture2D(uNoise,q*.11).r,texture2D(uNoise,w*.11).r,sl),b=mix(texture2D(uNoise,q*.33).b,texture2D(uNoise,w*.33).b,sl),c=mix(texture2D(uNoise,q*.05+.3).g,texture2D(uNoise,w*.05+.3).g,sl);float sand=smoothstep(.80,.95,n.y)*smoothstep(-10.5,-13.,vW.y)*smoothstep(.40,.62,c+.15*b);
vec3 rock=mix(vec3(.24,.22,.26),vec3(.52,.42,.40),b);rock=mix(rock,vec3(.60,.36,.48),smoothstep(.52,.75,a)*.55);rock=mix(rock,vec3(.36,.44,.26),smoothstep(.55,.8,c)*.6);rock*=.55+.75*b;
vec3 sd=vec3(.93,.88,.74)*(.86+.14*sin(vW.x*9.+vW.z*3.+a*14.))*(.86+.2*b);base=mix(rock,sd,sand);n=normalize(n+vec3(b-.5,0.,a-.5)*(1.-sand)*.7);` })); ground.frustumCulled = false; g.add(ground);
    const spec = [['staghorn', 90, .8, 1.7], ['table', 46, .8, 1.9], ['fan', 46, .9, 1.7], ['soft', 90, .7, 1.7], ['brain', 60, .3, .95], ['sponge', 34, .8, 1.5], ['weed', 60, .7, 1.4]]; const m4 = new T.Matrix4(), qt = new T.Quaternion(), e = new T.Euler();
    for (const [kind, cnt0, s0, s1] of spec) {
      const cnt = Math.round(cnt0 * (q > 0 ? 1 : .55)), geos = make[kind](W.rng(kind.length * 31 + 3)), mesh = new T.InstancedMesh(geos, coralMat(kind), cnt), col = new Float32Array(cnt * 3), c = new T.Color(); let k = 0, guard = 0;
      while (k < cnt && guard++ < cnt * 60) {
        const x = -14 + Math.pow(R(), .8) * 22, z = 8 - R() * 92, y = floor(x, z); if (vn(x * .28 + 7, z * .28) < .42) continue; if (y < -20) continue; const tall = { fan: 1.7, staghorn: 1.3, soft: 1.3, weed: 1.2, sponge: 1.4, table: .8 }[kind] || .5; if (Math.abs(x + .1) < 2.5 && y + tall * s1 > (kind === 'brain' || kind === 'table' ? -12.6 : -13.4)) continue; // 潛水路線上留空，鏡頭不會撞進珊瑚
        if (kind === 'weed' && y < -14.5) continue;
        const s = s0 + R() * (s1 - s0) * (Math.abs(x) < 3 ? .6 : 1), sx = kind === 'fan' ? .25 + R() * .5 : 0; e.set((R() - .5) * .3, kind === 'fan' ? (R() - .5) * 1.1 : R() * 6.28, (R() - .5) * .3 - ss(-2, -6, x) * .25 * (kind === 'table' ? 0 : 1)); m4.compose(V(x, y - .06 * s, z), qt.setFromEuler(e), V(s, s * (.85 + R() * .3), s)); mesh.setMatrixAt(k, m4); c.set(PAL[kind][Math.floor(R() * PAL[kind].length)]); c.offsetHSL((R() - .5) * .03, 0, (R() - .5) * .08); c.toArray(col, k * 3); k++
      }
      mesh.count = k; mesh.geometry.setAttribute('aCol', new T.InstancedBufferAttribute(col, 3)); mesh.frustumCulled = false; g.add(mesh);
    } return g;
  }

  /* ---------- 魚群：位置與游動全在顯示卡上算 ---------- */
  function fishGeo(kind) { // 朝 +z 游
    const p = [], n = [], a = [], i = [], N = 9, S = 8, H = { jack: [.02, .13, .2, .235, .22, .17, .1, .045, .035], anthias: [.02, .13, .19, .2, .18, .14, .09, .05, .045], butter: [.02, .2, .38, .46, .45, .36, .2, .08, .06] }[kind], w = .42;
    for (let k = 0; k < N; k++)for (let j = 0; j < S; j++) { const t = j / S * 6.2832, z = .5 - k / (N - 1) * .82, r = H[k]; p.push(Math.sin(t) * r * w, Math.cos(t) * r, z); n.push(Math.sin(t), Math.cos(t) * .6, k < 2 ? .5 : 0); a.push(k / (N - 1)) }
    for (let k = 0; k < N - 1; k++)for (let j = 0; j < S; j++) { const q = k * S + j, r = k * S + (j + 1) % S; i.push(q, q + S, r, r, q + S, r + S) }
    const tri = (...v) => { const o = p.length / 3; for (const [y, z] of v) { p.push(0, y, z); n.push(1, .2, 0); a.push(1.3) } for (let k = 1; k < v.length - 1; k++)i.push(o, o + k, o + k + 1) }, h = H[4];
    kind === 'jack' ? tri([0, -.3], [.2, -.55], [.05, -.4], [-.05, -.4], [-.2, -.55]) : tri([0, -.28], [.17, -.52], [.03, -.44], [-.03, -.44], [-.17, -.52]);
    tri([h * .75, .22], [h * 1.5, .06], [h * 1.05, -.22], [h * .5, -.2]); tri([-h * .75, .02], [-h * 1.35, -.06], [-h * .5, -.22]);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('tone', new T.Float32BufferAttribute(a, 1)); g.setIndex(i); return g;
  }
  // 路徑：封閉的利薩如曲線；每條魚有自己的時間差與偏移
  function school({ kind, count, center, r, freq = [1, 2, 1], phase = [0, .6, 1.57], speed = .1, spread = [1, .6, 1], size = .3, tail = 1, colors, span = 6.28, seed = 1 }) {
    const g = new T.InstancedBufferGeometry(), b = fishGeo(kind); g.index = b.index; for (const k in b.attributes) g.setAttribute(k, b.attributes[k]); g.instanceCount = count;
    const R = W.rng(seed), s = new Float32Array(count * 4), o = new Float32Array(count * 4), c = new Float32Array(count * 3), col = new T.Color(); for (let i = 0; i < count; i++) { s.set([R() * span, R() * 6.28, .75 + R() * .5, R()], i * 4); const a = R() * 6.28, rr = Math.sqrt(R()); o.set([Math.cos(a) * rr * spread[0], (R() * 2 - 1) * spread[1], Math.sin(a) * rr * spread[2], .85 + R() * .35], i * 4); col.set(colors[Math.floor(R() * colors.length)]).toArray(c, i * 3) }
    g.setAttribute('aS', new T.InstancedBufferAttribute(s, 4)); g.setAttribute('aO', new T.InstancedBufferAttribute(o, 4)); g.setAttribute('aCol', new T.InstancedBufferAttribute(c, 3));
    const uni = { uC: { value: V(...center) }, uR: { value: V(...r) }, uFr: { value: V(...freq) }, uPh: { value: V(...phase) }, uSp: { value: speed }, uSz: { value: size }, uTail: { value: tail }, uScare: { value: 0 } };
    const m = new T.Mesh(g, W.material({
      side: T.DoubleSide, uniforms: uni, vHead: 'attribute vec4 aS,aO;attribute vec3 aCol;attribute float tone;uniform vec3 uC,uR,uFr,uPh;uniform float uSp,uSz,uTail,uScare;varying float vT;varying vec3 vP;vec3 path(float u){return uC+uR*sin(u*uFr+uPh);}',
      vert: `float u=aS.x+uTime*uSp*(1.+uScare*.6);vec3 f=normalize(path(u+.02)-path(u-.02));vec3 q=aO.xyz*(1.+uScare*1.3)+vec3(sin(uTime*.7*aS.z+aS.y),sin(uTime*.9*aS.z+aS.y*2.),cos(uTime*.6*aS.z+aS.y))*.12;f=normalize(f+vec3(cos(uTime*.7*aS.z+aS.y),cos(uTime*.9+aS.y*2.)*.5,-sin(uTime*.6*aS.z+aS.y))*.16);
vec3 rt=normalize(cross(vec3(0.,1.,0.),f)),up=cross(f,rt);p.x+=sin(uTime*(8.+4.*aS.z)+aS.y-tone*3.6)*.085*tone*tone*uTail;vT=tone;vP=position;float sz=uSz*aO.w;vec3 cc=path(u)+q,dv=cc-uCam;float cl=length(dv);cc+=dv/max(cl,.01)*max(0.,2.3-cl)*.92;vec3 ww=cc+(rt*p.x+up*p.y+f*p.z)*sz;n=rt*n.x+up*n.y+f*n.z;p=ww;M=mat4(1.);vC=aCol;`,
      fHead: 'varying float vT;varying vec3 vP;', frag: { jack: 'float b=smoothstep(-.12,.14,vP.y);base=mix(vec3(.93,.97,.97),base,b);spec=.9;glow=.08;if(length(vP.yz-vec2(.03,.40))<.022)base=vec3(.05);', anthias: 'base=mix(base,vec3(1.,.72,.62),smoothstep(.02,-.14,vP.y)*.6);glow=.14;', butter: 'float s=smoothstep(.035,.02,abs(vP.z-.32));base=mix(base,vec3(.08),max(s,step(1.2,vT)*.5));base=mix(base,vec3(.98,.97,.88),smoothstep(.1,-.2,vP.y)*.6);glow=.12;' }[kind]
    })); m.frustumCulled = false; m.uni = uni; return m;
  }

  /* ---------- 微粒、氣泡、光束 ---------- */
  function snow(n) {
    const g = new T.BufferGeometry(), s = new Float32Array(n * 3), R = W.rng(9); for (let i = 0; i < n * 3; i++)s[i] = R(); g.setAttribute('position', new T.BufferAttribute(s, 3));
    const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...W.U, uPx: { value: 1 } }, vertexShader: `${W.common}uniform float uPx;varying float vA;void main(){vec3 B=vec3(9.,6.,9.);vec3 q=position*B+vec3(uTime*.05+uDrift*1.5,-uTime*.03,uTime*.03+uDrift*.2)+.15*sin(uTime*.4+position.zxy*20.);vec3 w=mod(q-uCam+B*.5,B)-B*.5+uCam;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float z=-v.z;gl_PointSize=uPx*(1.4+position.x*position.y*4.)/max(z,.6);vA=smoothstep(4.6,1.4,z)*smoothstep(.4,1.1,z)*(.25+.6*position.z)*step(w.y,-.05);}`, fragmentShader: `precision highp float;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.97,.94,vA*smoothstep(.5,.1,d));}` })); m.frustumCulled = false; return m;
  }
  class Bubbles {
    constructor(n = 520) {
      this.n = n; this.i = 0; const g = this.g = new T.BufferGeometry(); this.p = new T.BufferAttribute(new Float32Array(n * 3), 3); this.b = new T.BufferAttribute(new Float32Array(n * 4).fill(-99), 4); g.setAttribute('position', this.p); g.setAttribute('aB', this.b);
      this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...W.U, uPx: { value: 1 } }, vertexShader: `${W.common}uniform float uPx;attribute vec4 aB;varying float vA;void main(){float t=uTime-aB.x,l=t/aB.w;vec3 w=position;w.y+=t*(.55+aB.y*5.)+t*t*.12;w.x+=sin(t*5.+aB.z)*.05*min(t*2.,1.5);w.z+=cos(t*4.3+aB.z)*.05*min(t*2.,1.5);vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(150.,uPx*760.*aB.y*(1.+t*.12)/max(-v.z,.25));vA=(l<0.||l>1.||w.y>-.02)?0.:smoothstep(1.,.75,l)*smoothstep(.2,.7,-v.z);if(vA<=0.)gl_Position=vec4(9.,9.,9.,1.);}`, fragmentShader: `precision highp float;varying float vA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float e=smoothstep(.55,.98,r)*smoothstep(1.,.93,r);float h=smoothstep(.34,.0,length(q-vec2(-.36,-.42)));float k=smoothstep(.3,.0,length(q-vec2(.3,.45)))*.4;gl_FragColor=vec4(vec3(.82,.98,1.),(e*.75+h*.95+k+.10)*vA);}` });
      this.mesh = new T.Points(g, this.mat); this.mesh.frustumCulled = false;
    }
    emit(pos, k = 6, spread = .06, size = .018, life = 4) { const t = W.U.uTime.value; for (let j = 0; j < k; j++) { const i = this.i = (this.i + 1) % this.n; this.p.setXYZ(i, pos.x + (Math.random() - .5) * spread * 2, pos.y + (Math.random() - .5) * spread * 2, pos.z + (Math.random() - .5) * spread * 2); this.b.setXYZW(i, t + Math.random() * .25, size * (.35 + Math.random() * Math.random() * 1.6), Math.random() * 6.28, life * (.7 + Math.random() * .5)) } this.p.needsUpdate = this.b.needsUpdate = true }
  }
  function shafts(n = 9) { // 丁達爾光束：斜向太陽的長條，跟著鏡頭換位置
    const g = new T.InstancedBufferGeometry(), b = new T.PlaneGeometry(1, 1, 1, 8); g.index = b.index; g.setAttribute('position', b.attributes.position); const s = new Float32Array(n * 4), R = W.rng(3); for (let i = 0; i < n; i++)s.set([(i + .5) / n, R(), R(), R()], i * 4); g.setAttribute('aS', new T.InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    const m = new T.Mesh(g, new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: W.U, vertexShader: `${W.common}attribute vec4 aS;varying vec2 vQ;varying float vA;void main(){float X=mod(aS.x*22.+aS.y*3.-uCam.x*.0,22.)-11.;float Z=-(5.+aS.z*13.)+mod(uCam.z,0.);vec3 top=vec3(uCam.x+X,.0,uCam.z+Z);float len=9.+aS.w*8.;vec3 d=-uSun/uSun.y;vec3 c=top+d*(.5-position.y)*len;vec3 side=normalize(cross(d,uCam-top));float w=(.35+aS.y*.9)*(1.+(.5-position.y)*1.1);vec4 wp=vec4(c+side*position.x*w,1.);vQ=vec2(position.x+.5,.5-position.y);gl_Position=projectionMatrix*viewMatrix*wp;vA=(.45+.55*sin(uTime*(.25+aS.w*.3)+aS.y*20.))*step(uCam.y,-.25);}`, fragmentShader: `precision highp float;${W.common}varying vec2 vQ;varying float vA;void main(){float e=smoothstep(0.,.5,vQ.x)*smoothstep(1.,.5,vQ.x);float n=texture2D(uNoise,vec2(vQ.x*.35+uTime*.01,vQ.y*.05+uTime*.006)).b;float a=e*e*(.35+n)*pow(1.-vQ.y,1.3)*vA*.17*exp(uCam.y*.045)*(1.-uDim);gl_FragColor=vec4(vec3(.55,.95,.86)*a,1.);}`
    })); m.frustumCulled = false; return m;
  }
  // 海鞭：平常直直站著，有海流就全部倒向同一邊
  function whips(n) {
    const g = new T.CylinderGeometry(.35, 1, 1, 6, 16).translate(0, .5, 0), R = W.rng(77), col = new Float32Array(n * 3), c = new T.Color(); const mesh = new T.InstancedMesh(g, W.material({
      side: T.DoubleSide, vHead: 'attribute vec3 aCol;varying float vT;',
      vert: 'vC=aCol;vT=position.y;float L=length(instanceMatrix[1].xyz),Wd=length(instanceMatrix[0].xyz),id=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7,fl=min(uFlow,1.7),k=fl*(1.25+.12*sin(uTime*6.+id))+(1.-min(fl,1.))*.25*sin(uTime*1.1+id)+.002,a=k*position.y;p.x=position.x+(1.-cos(a))/k*L/Wd;p.y=sin(a)/k;',
      fHead: 'varying float vT;', frag: 'base*=mix(.55,1.2,vT)*(.85+.3*step(.5,fract(vW.y*26.)));glow=.16;'
    }), n); mesh.set = (x0, z0) => { const m = new T.Matrix4(); for (let i = 0; i < n; i++) { const x = x0 + .9 + R() * 4.4, z = z0 - 2.7 - R() * 5.5, w = .014 + R() * .012; m.compose(V(x, floor(x, z) - .05, z), new T.Quaternion(), V(w, 1.7 + R() * 1.5, w)); mesh.setMatrixAt(i, m) } mesh.instanceMatrix.needsUpdate = true };
    for (let i = 0; i < n; i++) { c.set(['#ff5a3a', '#ff8a3a', '#f2c23a', '#ff6f6a'][i % 4]).toArray(col, i * 3) } g.setAttribute('aCol', new T.InstancedBufferAttribute(col, 3)); mesh.frustumCulled = false; return mesh;
  }

  return { whips, floor, reef, school, snow, Bubbles, shafts, limb, blob, merge, vn, ss };
})();
