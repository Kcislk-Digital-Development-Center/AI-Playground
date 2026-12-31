// 物理：Matter.js 負責飛行、碰撞與彈跳。單位是格、秒，y 往上為正，球從 (0,c) 出手。
window.Phys = (() => {
  const { Engine, Bodies, Body, Composite, Events } = Matter;
  const M = 40, DT = 1 / 120, BASE = 1000 / 60, R = .45; // 1 格＝40 單位；每秒算 120 步；球的半徑 0.45 格

  // y＝ax²＋bx＋c 的幾個位置
  const f = (p, x) => p.a * x * x + p.b * x + p.c, axis = p => -p.b / 2 / p.a, top = p => p.c - p.b * p.b / 4 / p.a;
  const cross = (p, y) => { const d = p.b * p.b - 4 * p.a * (p.c - y); return d < 0 ? null : (-p.b - Math.sqrt(d)) / (2 * p.a) }; // 往下掉到高度 y 時的 x
  // 係數換成出手的速度：水平方向一直是 √(g÷(−2a))，垂直方向是它的 b 倍
  const velocity = (p, g) => { const vx = Math.sqrt(g / (-2 * p.a)); return { vx, vy: vx * p.b, v: vx * Math.hypot(1, p.b) } };

  /* 投一球。world: { solids:[{label,x0,x1,top,bottom}], rim:籃框高度, hoop:{x,half} }
     每次呼叫 step(dt) 前進，事件用 on(type, data) 通知：flash 殘影、level 落回籃框高度、in 進籃、hit 撞到東西 */
  function shot({ p, g, strobe, world, on = () => { } }) {
    const engine = Engine.create({ positionIterations: 10, velocityIterations: 8 }), k = M / 1000 * BASE;
    engine.gravity.x = 0; engine.gravity.y = g; engine.gravity.scale = M / 1e6; // 換算成 Matter 的「單位／毫秒平方」
    const solids = world.solids.map(s => Bodies.rectangle((s.x0 + s.x1) / 2 * M, -(s.top + s.bottom) / 2 * M, (s.x1 - s.x0) * M, (s.top - s.bottom) * M, { isStatic: true, label: s.label, friction: .5, restitution: .1 }));
    const { vx, vy } = velocity(p, g), make = (o, x, y, u, w) => { const b = Bodies.circle(x * M, -y * M, R * M, o); Body.setVelocity(b, { x: u * k, y: -w * k }); return b };
    // Matter 用 Verlet 積分，重力一開始就多算半步，先扣回來，球才會剛好落在拋物線上
    let ball = make({ frictionAir: 0, friction: 0, restitution: 0 }, 0, p.c, vx, vy + g * DT / 2), hit = null, next = strobe, acc = 0;
    Composite.add(engine.world, [...solids, ball]);
    Events.on(engine, 'collisionStart', e => { for (const q of e.pairs) { const o = q.bodyA === ball ? q.bodyB : q.bodyB === ball ? q.bodyA : null; if (o?.isStatic) hit = o.label } });
    const S = { t: 0, x: 0, y: p.c, a: 0, vx, vy, flying: true, done: false, strobes: [{ t: 0, x: 0, y: p.c, a: 0 }], path: [{ x: 0, y: p.c }], apex: { x: 0, y: p.c, t: 0 } };

    function sub() {
      if (S.flying && S.vy < g * DT && S.y > world.rim) { // 這一步會不會落到籃框高度？用這一刻的位置和速度解出準確的時間
        const y1 = S.y + S.vy * DT - g * DT * DT / 2;
        if (y1 <= world.rim) {
          const t = (S.vy + Math.sqrt(S.vy * S.vy + 2 * g * (S.y - world.rim))) / g, L = { x: S.x + S.vx * t, y: world.rim, t: S.t + t };
          on('level', L); if (Math.abs(L.x - world.hoop.x) <= world.hoop.half) { Object.assign(S, L, { flying: false, done: true }); S.path.push({ x: L.x, y: L.y }); on('in', L); return }
        }
      }
      hit = null; Engine.update(engine, DT * 1000); S.t += DT;
      if (S.flying && hit) { // 飛行途中撞到東西：換成會彈跳的球
        S.flying = false; on('hit', { x: S.x, y: S.y, t: S.t, label: hit }); const flat = hit === 'floor' || hit === 'beam';
        Composite.remove(engine.world, ball); ball = make({ frictionAir: .004, friction: .4, restitution: .72 }, S.x, hit === 'floor' ? Math.max(S.y, R) : S.y, S.vx * (flat ? .7 : -.4), S.vy * (flat ? -.62 : .5)); Body.setAngularVelocity(ball, -.08); Composite.add(engine.world, ball); return;
      }
      S.x = ball.position.x / M; S.y = -ball.position.y / M; S.vx = ball.velocity.x / k; S.vy = -ball.velocity.y / k - (S.flying ? g * DT / 2 : 0);
      if (!S.flying) { S.a = ball.angle; return }
      S.a -= 5 * DT; S.path.push({ x: S.x, y: S.y }); if (S.y > S.apex.y) S.apex = { x: S.x, y: S.y, t: S.t };
      if (S.t >= next - 1e-6) { S.strobes.push({ t: S.t, x: S.x, y: S.y, a: S.a }); next += strobe; on('flash') }
    }
    S.step = dt => { acc += dt; while (acc >= DT && !S.done) { acc -= DT; sub() } };
    S.free = () => { Events.off(engine); Engine.clear(engine) };
    return S;
  }
  // 不經過畫面，直接算完一球：回傳 'in' 或撞到什麼。測試用
  function run(o) { let r = null; const s = shot({ ...o, on: (k, d) => { if (k === 'in') r = { in: true, x: d.x }; if (k === 'hit') r = { in: false, label: d.label } } }); for (let i = 0; i < 7200 && !r; i++) s.step(DT * 1.0001); s.free(); return { ...r, path: s.path } }
  return { shot, run, f, axis, top, cross, velocity, R };
})();
