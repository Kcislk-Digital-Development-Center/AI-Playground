// 物理：Matter.js 算箭的飛行、碰撞，還有吊在滑輪下面會晃的貨箱。單位一律是公尺、秒、度，y 往上為正，弓的位置是 (0,0)。
window.Phys = (() => {
  const { Engine, Bodies, Body, Composite, Constraint, Events } = Matter;
  const M = 40, DT = 1 / 120, BASE = 1000 / 60, R = .12, DEG = Math.PI / 180; // 1 公尺 = 40 單位，每秒算 120 步
  // ---- 理論值（沒有空氣阻力），用來畫參考線，也拿來驗證 Matter 的結果 ----
  const at = (v, deg, g, t) => ({ x: v * Math.cos(deg * DEG) * t, y: v * Math.sin(deg * DEG) * t - g * t * t / 2 });
  const timeTo = (v, deg, g, h = 0) => { const u = v * Math.sin(deg * DEG), d = u * u - 2 * g * h; return d < 0 ? null : (u + Math.sqrt(d)) / g };
  const range = (v, deg, g, h = 0) => { const t = timeTo(v, deg, g, h); return t == null ? null : v * Math.cos(deg * DEG) * t };

  /* 射一支箭。world：{ solids:[{label,x0,x1,top,bottom}], land: 落地高度, bank: 對岸從幾公尺開始, waterY }
     air 是空氣阻力係數（每公尺），0 就是不算。每次呼叫 step(dt) 往前走，事件用 on(type, data) 通知 */
  function shot({ v, deg, g = 9.8, air = 0, strobe = .25, y0 = 0, world, on = () => { } }) {
    const engine = Engine.create({ enableSleeping: false, positionIterations: 10, velocityIterations: 8 }); engine.gravity.x = 0; engine.gravity.y = g; engine.gravity.scale = M / 1e6; // 換算成 Matter 的「單位／毫秒平方」
    const solids = (world.solids || []).map(s => Bodies.rectangle((s.x0 + s.x1) / 2 * M, -(s.top + s.bottom) / 2 * M, (s.x1 - s.x0) * M, (s.top - s.bottom) * M, { isStatic: true, label: s.label, friction: .75, restitution: .1 }));
    let body = Bodies.circle(0, -y0 * M, R * M, { frictionAir: 0, friction: .5, restitution: 0, label: 'arrow' }); Body.setMass(body, 1); const u = v * Math.cos(deg * DEG), w = v * Math.sin(deg * DEG);
    // Matter 用 Verlet 積分，重力一開始就多算半步，先扣回來，軌跡才會剛好落在拋物線上
    Body.setVelocity(body, { x: u * M / 1000 * BASE, y: -w * M / 1000 * BASE - g * DT / 2 * M / 1000 * BASE }); Composite.add(engine.world, [...solids, body]);
    const S = { t: 0, x: 0, y: y0, a: deg * DEG, vx: u, vy: w, flying: true, done: false, strobes: [{ t: 0, x: 0, y: y0, a: deg * DEG }], path: [{ t: 0, x: 0, y: y0 }], apex: { x: 0, y: y0, t: 0 }, end: null }; let nextFlash = strobe, hit = null;
    Events.on(engine, 'collisionStart', e => { for (const p of e.pairs) { const o = p.bodyA === body ? p.bodyB : p.bodyB === body ? p.bodyA : null; if (o && o.isStatic) hit = o.label } });
    const speed = () => Math.hypot(S.vx, S.vy);
    const tumble = k => { Composite.remove(engine.world, body); const b = Bodies.rectangle(S.x * M, -S.y * M, .8 * M, .06 * M, { frictionAir: .01, friction: .7, restitution: .2, angle: -S.a }); Body.setMass(b, 1); Body.setVelocity(b, { x: S.vx * k * M / 1000 * BASE, y: -S.vy * .4 * M / 1000 * BASE }); Body.setAngularVelocity(b, .12); Composite.add(engine.world, b); body = b };
    function sub() { const ax = -air * speed() * S.vx, ay = -g - air * speed() * S.vy;
      if (S.flying) { const y1 = S.y + S.vy * DT + ay * DT * DT / 2; // 這一步之內會不會通過落地高度？解出準確的時間點
        if (S.vy + ay * DT < 0 && S.y > world.land && y1 <= world.land && S.x > world.bank - 1) { const q = S.vy * S.vy + 2 * ay * (world.land - S.y), tt = (-S.vy - Math.sqrt(Math.max(0, q))) / ay, L = { x: S.x + S.vx * tt + ax * tt * tt / 2, y: world.land, t: S.t + tt, vx: S.vx + ax * tt, vy: S.vy + ay * tt };
          if (L.x >= world.bank) { Object.assign(S, { t: L.t, x: L.x, y: L.y, vx: L.vx, vy: L.vy, flying: false, done: true, end: { kind: 'land', x: L.x, t: L.t } }); S.a = Math.atan2(S.vy, S.vx); S.path.push({ t: L.t, x: L.x, y: L.y }); on('land', L); return } } }
      if (air && S.flying) { body.force.x += body.mass * -air * speed() * S.vx * M / 1e6; body.force.y -= body.mass * -air * speed() * S.vy * M / 1e6 }
      hit = null; Engine.update(engine, DT * 1000); const p = body.position, pv = body.velocity, px = p.x / M, py = -p.y / M, k = 1000 / BASE / M; S.t += DT;
      if (S.flying && hit) { const b = { kind: hit, x: S.x, y: S.y, t: S.t }; S.flying = false; S.end = b; on('crash', b); tumble(-.12); return }
      S.x = px; S.y = py; S.vx = pv.x * k; S.vy = -pv.y * k - (S.flying ? g * DT / 2 : 0); // Verlet 的速度是半步前的平均，補回這一刻的速度
      if (S.flying) { S.a = Math.atan2(S.vy, S.vx); S.path.push({ t: S.t, x: px, y: py }); if (py > S.apex.y) S.apex = { x: px, y: py, t: S.t }; if (S.t >= nextFlash - 1e-6) { const f = { t: S.t, x: px, y: py, a: S.a }; S.strobes.push(f); nextFlash += strobe; on('flash', f) } } else S.a = -body.angle;
      if (world.waterY != null && S.y < world.waterY) { S.done = true; if (!S.end) S.end = { kind: 'water', x: S.x, t: S.t }; on('splash', { x: S.x, y: world.waterY }) } if (S.y < -40 || S.t > 60 || S.end && S.t - S.end.t > 1.8) S.done = true } // 撞到以後可能卡在樹梢，最多再看 1.8 秒
    let acc = 0; S.step = dt => { acc += dt; while (acc >= DT && !S.done) { acc -= DT; sub(); if (S.pauseAt && S.t >= S.pauseAt - 1e-6) { S.pauseAt = null; acc = 0; on('pause'); break } } };
    S.free = () => { Events.off(engine); Engine.clear(engine) }; return S }
  // 不經過畫面，直接算完一支。測試用
  function run(o) { const s = shot(o); for (let i = 0; i < 120 * 60 && !s.done; i++) s.step(DT * 1.0001); return s }

  /* 吊在滑輪下面的貨箱。每一步告訴它滑輪在哪裡，它自己會晃。len 是繩長 */
  function hang({ len = 1.6, x = 0, y = 0, g = 9.8 } = {}) {
    const engine = Engine.create({ positionIterations: 12, velocityIterations: 10, constraintIterations: 12 }); engine.gravity.y = g; engine.gravity.scale = M / 1e6; const box = Bodies.circle(x * M, (len - y) * M, .3 * M, { frictionAir: .0035 }); Body.setMass(box, 20); const c = Constraint.create({ pointA: { x: x * M, y: -y * M }, bodyB: box, length: len * M, stiffness: 1 }); Composite.add(engine.world, [box, c]);
    const H = { a: 0, w: 0, len, step(dt, X, Y) { const n = Math.max(1, Math.round(dt / DT)), x0 = c.pointA.x, y0 = c.pointA.y; for (let i = 1; i <= n; i++) { c.pointA.x = x0 + (X * M - x0) * i / n; c.pointA.y = y0 + (-Y * M - y0) * i / n; Engine.update(engine, dt / n * 1000) } const a = Math.atan2(box.position.x - c.pointA.x, box.position.y - c.pointA.y); H.w = (a - H.a) / dt; H.a = a; return a }, push(k) { Body.applyForce(box, box.position, { x: k * box.mass * M / 1e6, y: 0 }) }, free() { Engine.clear(engine) } }; return H }
  return { shot, run, hang, at, timeTo, range, R, DEG };
})();
