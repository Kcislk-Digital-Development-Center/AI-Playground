// 紀錄表：每投一球自動寫一列。點一列可以叫回那一球的軌跡。
window.Chart = (() => {
  let box, pts = [], sel = null, pick = () => { }; const f = (v, n) => v.toFixed(n).replace('-', '−');
  function draw() {
    const rows = pts.map((p, i) => [p, i]).reverse().map(([p, i]) => `<tr data-i="${i}" tabindex="0" class="${p === sel ? 'sel ' : ''}${p.kind === 'ok' ? 'ok' : ''}"><td>${f(p.a, 3)}</td><td>${f(p.b, 2)}</td><td>${f(p.c, 1)}</td><td>x＝${f(p.ax, 1)}</td><td>${f(p.k, 1)}</td><td>${DATA.marks[p.kind]}${p.x == null ? '' : `<i>${f(p.x, 1)}</i>`}</td></tr>`).join('');
    box.innerHTML = `<table><thead><tr><th>a</th><th>b</th><th>c</th><th>對稱軸</th><th>最高</th><th>落到籃框高度時</th></tr></thead><tbody>${rows}</tbody></table>${rows ? '' : '<p>投一球，這裡就會記一列。</p>'}`;
  }
  const hit = t => { const r = t.closest?.('tr[data-i]'); if (!r) return; const p = pts[+r.dataset.i]; sel = sel === p ? null : p; draw(); pick(sel) };
  return {
    init(el, onPick) { box = el; pick = onPick; el.addEventListener('click', e => hit(e.target)); el.addEventListener('keydown', e => { if (e.key === 'Enter') hit(e.target) }); draw() },
    add(p) { pts.push(p); draw(); box.scrollTop = 0 }, clear() { pts = []; sel = null; draw() }, select(p) { if (p === sel) return; sel = p; draw() },
  };
})();
