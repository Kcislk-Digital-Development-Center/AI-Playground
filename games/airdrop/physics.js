// 物理：Matter.js 負責飛行、碰撞與翻滾。單位一律是公尺、秒、度，y 往上為正，拋投器出口是 (0,0)。
window.Phys = (() => {
  const { Engine, Bodies, Body, Composite, Events } = Matter;
  const M = 40, DT = 1 / 120, BASE = 1000 / 60, R = .45, DEG = Math.PI / 180; // 1 公尺 = 40 單位；每秒算 120 步；箱子邊長 0.9 公尺
  const CRATE = { mass: 40, area: .81, cd: 1.05 };                              // 自由試射場的空氣阻力用

  // ---- 理論值（沒有空氣阻力的拋物線），用來畫參考線和驗證 Matter 的結果 ----
  const at = (v, deg, g, t) => ({ x: v * Math.cos(deg * DEG) * t, y: v * Math.sin(deg * DEG) * t - g * t * t / 2 });
  const timeTo = (v, deg, g, h = 0) => { const u = v * Math.sin(deg * DEG), d = u * u - 2 * g * h; return d < 0 ? null : (u + Math.sqrt(d)) / g };
  const range = (v, deg, g, h = 0) => { const t = timeTo(v, deg, g, h); return t == null ? null : v * Math.cos(deg * DEG) * t };
  const bestAngle = (v, g, h = 0) => Math.atan(v / Math.sqrt(Math.max(1e-6, v * v - 2 * g * h))) / DEG;

  /* 一次發射。world: { solids:[{label,x0,x1,top,bottom}], land:落地面高度(箱子中心), waterY }
     回傳的物件每次呼叫 step(dt) 前進，事件用 on(type, data) 通知。 */
  function shot({ v, deg, g = 9.8, rho = 0, strobe = .25, world, spin = 2.2, on = () => { } }) {
    const engine = Engine.create({ enableSleeping: false, positionIterations: 10, velocityIterations: 8 });
    engine.gravity.x = 0; engine.gravity.y = g; engine.gravity.scale = M / 1e6;   // 換算成 Matter 的「單位／毫秒平方」
    const solids = world.solids.map(s => { const h = (s.top - s.bottom) * M, w = (s.x1 - s.x0) * M; return Bodies.rectangle((s.x0 + s.x1) / 2 * M, -(s.top + s.bottom) / 2 * M, w, h, { isStatic: true, label: s.label, friction: .75, restitution: .1 }) });
    // 飛行時用圓形碰撞體，落地判定不受箱子轉到哪個角度影響；碰到東西才換成方箱翻滾
    let body = Bodies.circle(0, 0, R * M, { frictionAir: 0, friction: .5, restitution: 0, label: 'crate' });
    Body.setMass(body, CRATE.mass);
    const u = v * Math.cos(deg * DEG), w = v * Math.sin(deg * DEG);
    // Matter 用 Verlet 積分，重力一開始就多算半步，先扣回來，軌跡才會剛好落在拋物線上
    Body.setVelocity(body, { x: u * M / 1000 * BASE, y: -(w - 0) * M / 1000 * BASE - g * DT / 2 * M / 1000 * BASE });
    Composite.add(engine.world, [...solids, body]);
    const S = { t: 0, x: 0, y: 0, a: 0, vx: u, vy: w, flying: true, done: false, strobes: [{ t: 0, x: 0, y: 0, a: 0 }], path: [{ x: 0, y: 0 }], apex: { x: 0, y: 0, t: 0 }, level: null, debris: [], body };
    let nextFlash = strobe, hit = null;
    Events.on(engine, 'collisionStart', e => { for (const p of e.pairs) { const o = p.bodyA === body ? p.bodyB : p.bodyB === body ? p.bodyA : null; if (o && o.isStatic) hit = o.label } });
    const kd = .5 * rho * CRATE.cd * CRATE.area / CRATE.mass;
    const toBox = () => { // 換成方箱，保留位置、速度和角度
      Composite.remove(engine.world, body);
      const b = Bodies.rectangle(S.x * M, -S.y * M, 2 * R * M, 2 * R * M, { frictionAir: .004, friction: .7, restitution: .22, angle: S.a, label: 'crate', chamfer: { radius: 2 } });
      Body.setMass(b, CRATE.mass); Body.setVelocity(b, { x: S.vx * M / 1000 * BASE, y: -S.vy * M / 1000 * BASE }); Body.setAngularVelocity(b, spin / 1000 * BASE);
      Composite.add(engine.world, b); body = S.body = b;
    };
    const speed = () => Math.hypot(S.vx, S.vy);
    function sub() {
      const ax = -kd * speed() * S.vx, ay = -g - kd * speed() * S.vy;
      if (S.flying) {
        // 這一步之內會不會通過落地高度？用這一刻的位置和速度解出準確的時間點
        const y1 = S.y + S.vy * DT + ay * DT * DT / 2;
        if (S.vy + ay * DT < 0 && S.y > world.land && y1 <= world.land) {
          const q = S.vy * S.vy + 2 * ay * (world.land - S.y), tt = (-S.vy - Math.sqrt(Math.max(0, q))) / ay;
          const L = { x: S.x + S.vx * tt + ax * tt * tt / 2, y: world.land, t: S.t + tt, vx: S.vx + ax * tt, vy: S.vy + ay * tt }; L.speed = Math.hypot(L.vx, L.vy);
          S.level = L; on('level', L);
          const ground = world.solids.find(s => s.ground && L.x >= s.x0 - R * .4 && L.x <= s.x1);
          if (ground) { S.t = L.t; S.x = L.x; S.y = L.y; S.vx = L.vx; S.vy = L.vy; S.path.push({ x: L.x, y: L.y }); S.flying = false; const keep = on('land', { ...L, label: ground.label }); if (keep === 'caught') { S.done = true; return } toBox() }
        }
      }
      if (kd && S.flying) { body.force.x += body.mass * -kd * speed() * S.vx * M / 1e6; body.force.y -= body.mass * -kd * speed() * S.vy * M / 1e6 }
      hit = null; Engine.update(engine, DT * 1000);
      const p = body.position, pv = body.velocity;
      const px = p.x / M, py = -p.y / M, k = 1000 / BASE / M; // Matter 0.20 的 velocity 固定以 1/60 秒計
      const nvx = pv.x * k, nvy = -pv.y * k;
      S.t += DT;
      if (S.flying && hit) { // 飛行途中撞到側面
        const before = { x: S.x, y: S.y, vx: S.vx, vy: S.vy, t: S.t, speed: speed(), label: hit };
        S.flying = false; on('crash', before); S.vx = before.vx * -.18; S.vy = before.vy * .5; toBox(); return;
      }
      S.x = px; S.y = py; S.vx = nvx; S.vy = nvy - (S.flying ? g * DT / 2 : 0); // Verlet 的速度是半步前的平均，補回這一刻的速度
      if (S.flying) {
        S.a += spin * DT; S.path.push({ x: px, y: py }); if (py > S.apex.y) S.apex = { x: px, y: py, t: S.t };
        if (S.t >= nextFlash - 1e-6) { const f = { t: S.t, x: px, y: py, a: S.a }; S.strobes.push(f); nextFlash += strobe; on('flash', f) }
      } else S.a = body.angle;
      if (world.waterY != null && S.y < world.waterY) { S.done = true; on('splash', { x: S.x, y: world.waterY, level: S.level }) }
      if (S.y < -60) S.done = true;
    }
    let acc = 0;
    S.step = dt => { acc += dt; while (acc >= DT && !S.done) { acc -= DT; sub(); if (S.pauseAt && S.t >= S.pauseAt - 1e-6) { S.pauseAt = null; acc = 0; on('pause'); break } } };
    S.burst = (n = 5) => { // 箱子摔破，木板和罐頭飛出來
      for (let i = 0; i < n; i++) {
        const can = i % 3 === 2, b = can ? Bodies.circle(S.x * M + (i - n / 2) * 6, -S.y * M - 8, 5, { restitution: .4, friction: .4 }) : Bodies.rectangle(S.x * M + (i - n / 2) * 8, -S.y * M - 10, 30, 6, { restitution: .25, friction: .6 });
        Body.setVelocity(b, { x: (S.vx * .25 + (i - n / 2) * 1.5) * M / 1000 * BASE, y: -(3 + i % 3 * 1.6) * M / 1000 * BASE }); Body.setAngularVelocity(b, (i % 2 ? .2 : -.24)); b.can = can; Composite.add(engine.world, b); S.debris.push(b);
      }
    };
    S.debrisAt = b => ({ x: b.position.x / M, y: -b.position.y / M, a: b.angle, can: b.can });
    S.free = () => { Events.off(engine); Engine.clear(engine) };
    return S;
  }
  // 不經過畫面，直接算完一發。測試用
  function run(o) { let land = null, crash = null; const s = shot({ ...o, on: (k, d) => { if (k === 'land') { land = d; return 'caught' } if (k === 'crash') crash = d } }); for (let i = 0; i < 120 * 60 && !s.done && !crash; i++) s.step(DT * 1.0001); return { s, land, crash } }
  return { shot, run, at, timeTo, range, bestAngle, R, DEG };
})();
