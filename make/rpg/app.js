// 故事工具箱：把 AI 的回覆整理成能用的 Ink、讀出故事結構、找出問題、改一句話。只在工坊裡用，匯出的遊戲不需要。
window.Kit = (() => {
  const ID = '[A-Za-z_\\u4e00-\\u9fff][\\w\\u4e00-\\u9fff]*', KNOWN = 'title|subtitle|cast|bg|who|clue|ending|why|mood|sfx|author|result|name|scene|theme';
  const KNOTLINE = /^\s*={2,}\s*(function\s+)?([^\s=(]+(?:[ \-][^\s=(]+)*)\s*(\([^)]*\))?\s*=*\s*$/;
  const uniq = a => [...new Set(a)];

  // ── 1. 整理貼上的回覆 ──
  function clean(raw) {
    const fixes = [], say = t => { if (!fixes.includes(t)) fixes.push(t) }; let s = String(raw || '').replace(/\r\n?/g, '\n').replace(/[\u200b-\u200d\ufeff\u2060]/g, '').replace(/[\u00a0\u3000]/g, ' ');
    if (/&(gt|lt|amp|quot);/.test(s)) { s = s.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); say('還原了被網頁換掉的符號') }
    const fences = [...s.matchAll(/^[ \t]*(`{3,}|~{3,})[^\n]*\n([\s\S]*?)(?:^[ \t]*\1[ \t]*$|(?![\s\S]))/gm)].map(m => m[2]).filter(b => /={2,}|＝{2,}|->|－＞|→/.test(b));
    if (fences.length) { const main = fences.filter(b => /^\s*[=＝]{2,}/m.test(b)); s = (main.length ? main : fences).join('\n'); say('拿掉了程式碼框和前後的說明文字') } else if (/^[ \t]*`{3,}.*$/m.test(s)) { s = s.replace(/^[ \t]*`{3,}.*$/gm, ''); say('拿掉了程式碼框') }
    // 全形和常見的替代符號
    const before = s; s = s.split('\n').map(l => {
      let x = l.replace(/^(\s*)[＝═]{2,}/, (m, a) => a + '===').replace(/[＝═]{2,}\s*$/, '===').replace(/^(\s*)＝\s*(?=[A-Za-z])/, '$1= ').replace(/[－—–-]\s?[＞>›](?=\s*[\w\u4e00-\u9fff])/g, '->').replace(/[→➔➜⇒➡]\uFE0F?\s*(?=[A-Za-z_]\w*|END|DONE|結束)/g, '-> ')
        .replace(/^(\s*)[＊•●∗]\s*/, '$1* ').replace(/^(\s*)＋\s*/, '$1+ ').replace(/^(\s*)～\s*(?=[A-Za-z_])/, '$1~ ').replace(/^(\s*)[＃]\s*/, '$1# ').replace(new RegExp('[＃#]\\s*(' + KNOWN + ')\\s*[：:]', 'gi'), (m, k) => '# ' + k.toLowerCase() + ':')
        .replace(/｛/g, '{').replace(/｝/g, '}').replace(/＞＝|≥/g, '>=').replace(/＜＝|≤/g, '<=').replace(/＝＝/g, '==').replace(/＆＆/g, '&&').replace(/｜｜/g, '||');
      if (/^\s*[*+]/.test(x)) x = x.replace(/^(\s*[*+\s]+(?:\([\w]+\)\s*)?(?:\{[^}]*\}\s*)*)[［【〔]([^］】〕]*)[］】〕]/, '$1[$2]');
      if (/\{[^}]*\}/.test(x)) x = x.replace(/\{([^}]*)\}/g, (m, a) => /[：]/.test(a) && !/:/.test(a) ? '{' + a.replace('：', ':') + '}' : m).replace(/\{([^}:]*[^}:\w])?(\w+)\s*＝\s*/g, m => m.replace('＝', '='));
      if (/^\s*(VAR|CONST|~)\s/.test(x)) x = x.replace(/＝/g, '=').replace(/[“”]/g, '"');
      return x }).join('\n'); if (s !== before) say('把全形符號換回半形');
    const md = s; s = s.replace(/^[ \t]*(?:#{1,6}[ \t]+|[-*][ \t]+)?\**(={2,}[^*\n]*?)\**[ \t]*$/gm, '$1').replace(/\\([*[\]_#{}~>+=-])/g, '$1').replace(/^(\s*[*+].*?)\*\*(.+?)\*\*/gm, '$1$2').replace(/([^\s*+])\*\*(.+?)\*\*/g, '$1$2').replace(/^(\s*)\*\*([^*\n]+)\*\*/gm, '$1$2'); if (s !== md) say('拿掉了粗體之類的排版符號');
    // 開頭和結尾的說明文字
    let L = s.split('\n'); const okStart = l => /^\s*(#\s*\w|VAR\s|CONST\s|LIST\s|INCLUDE\s|===|==|->|\/\/|\/\*)/.test(l); const i0 = L.findIndex(okStart); if (i0 > 0) { if (L.slice(0, i0).some(l => l.trim())) say('拿掉了開頭的說明文字'); L = L.slice(i0) }
    let iE = -1; L.forEach((l, i) => { if (/->\s*(END|DONE|結束|end|\w+)\s*(#.*)?$/.test(l) || /^\s*#/.test(l)) iE = i }); if (iE > 0 && iE < L.length - 1 && L.slice(iE + 1).some(l => l.trim())) { const tail = L.slice(iE + 1); if (!tail.some(l => /^\s*(===|[*+~]|\{|->|#)/.test(l))) { L = L.slice(0, iE + 1); say('拿掉了結尾的說明文字') } }
    return { src: L.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n', fixes, found: i0 >= 0 && /={2,}\s*\S/.test(s) };
  }

  // ── 2. 自動修理常見的寫法問題 ──
  function repair(src) {
    const fixes = [], say = t => { if (!fixes.includes(t)) fixes.push(t) }; let L = src.split('\n');
    // 結點名稱：不合規定的換掉，去向跟著換
    const names = new Map(), used = new Set(); L.forEach((l, i) => { const m = KNOTLINE.exec(l); if (!m || m[1]) return; let id = m[2].trim(), n = id; if (!new RegExp('^' + ID + '$').test(id) || /^(END|DONE|VAR|not|and|or|else|true|false|function|return|temp)$/.test(id)) { n = id.replace(/[^\w\u4e00-\u9fff]+/g, '_').replace(/^(\d)/, 's$1').replace(/^_+|_+$/g, '') || 'part_' + i; if (/^(END|DONE|VAR|not|and|or|else|true|false|function|return|temp)$/.test(n)) n += '_part'; names.set(id, n); say('改掉了不能用的段落名稱') } if (used.has(n)) return; used.add(n); L[i] = '=== ' + n + ' ' + (m[3] || '') + '===' });
    if (names.size) { const ks = [...names.keys()].sort((a, b) => b.length - a.length); L = L.map(l => { for (const k of ks) { const e = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); l = l.replace(new RegExp('(->\\s*)' + e + '(?![\\w])', 'g'), '$1' + names.get(k)).replace(/\{[^}]*\}/g, m => m.replace(new RegExp('(^|[^\\w])' + e + '(?![\\w])', 'g'), '$1' + names.get(k))) } return l }) }
    const lower = new Map([...used].map(n => [n.toLowerCase().replace(/_/g, ''), n]));
    // 文字裡的直線、選項和指令擠在同一行、條件寫在選項前面
    const out = []; for (let l of L) {
      if (/^\s*\/\//.test(l)) { out.push(l); continue }
      let m = /^(\s*)(\{[^{}:]+\})\s*([*+])\s*(.*)$/.exec(l); if (m) { l = `${m[1]}${m[3]} ${m[2]} ${m[4]}`; say('把條件移到選項符號後面') }
      const h = l.search(/(^|\s)#/); if (h >= 0 && /[|｜]/.test(l.slice(h))) { l = l.slice(0, h) + l.slice(h).replace(/\s*[|｜]\s*/g, '／'); say('換掉標籤裡的直線符號') }
      if (/\|/.test(l) && !/\{[^}]*\|/.test(l) && !/\|\|/.test(l)) { l = l.replace(/\|/g, '｜'); say('換掉文字裡的直線符號') }
      if (/^\s*#/.test(l) === false) l = l.replace(/\]\s*(#[^\n]*?)\s*(->\s*[\w\u4e00-\u9fff.]+)\s*$/, '] $2 $1');
      m = /^(\s*[*+][^~\n]*?)\s+~\s*([^\n>]+?)\s*(->\s*[\w\u4e00-\u9fff.]+)?\s*$/.exec(l); if (m && /[=+\-]/.test(m[2])) { out.push(m[1], '    ~ ' + m[2].trim()); if (m[3]) out.push('    ' + m[3]); say('把擠在同一行的指令拆開'); continue }
      m = /^(\s*)(?!\s*[*+~#=-])([^\n{}]*\S)\s+~\s*(\w+\s*(?:=|\+=|-=|\+\+|--)[^\n>]*?)\s*(->\s*[\w.]+)?\s*$/.exec(l); if (m) { out.push(m[1] + m[2], m[1] + '~ ' + m[3]); if (m[4]) out.push(m[1] + m[4]); say('把擠在同一行的指令拆開'); continue }
      out.push(l) } L = out;
    // 去向：大小寫、結束、少一條線
    L = L.map(l => l.replace(/->\s*([\w\u4e00-\u9fff]+)(\.[\w\u4e00-\u9fff]+)?/g, (m, a, b) => { if (used.has(a) || /^(END|DONE)$/.test(a)) return '-> ' + a + (b || ''); if (/^(end|結束|the_end|fin)$/i.test(a)) { say('把結束的寫法改成 END'); return '-> END' } if (/^done$/i.test(a)) return '-> DONE'; const n = lower.get(a.toLowerCase().replace(/_/g, '')); if (n) { say('對齊了段落名稱的大小寫'); return '-> ' + n + (b || '') } const c = near(a, [...used]); if (c) { say('修正了拼錯的段落名稱'); return '-> ' + c + (b || '') } return m }));
    // 變數：和段落同名的改名、沒宣告的補宣告
    const vars = new Map(); L.forEach(l => { const m = /^\s*(?:VAR|CONST)\s+([\w\u4e00-\u9fff]+)\s*=/.exec(l); if (m) vars.set(m[1], 1) }); for (const v of [...vars.keys()]) if (used.has(v)) { const n = 'v_' + v; L = L.map(l => /^\s*(VAR|CONST|~)/.test(l) ? l.replace(new RegExp('(^|[^\\w])' + v + '(?![\\w])', 'g'), '$1' + n) : l.replace(/\{[^}]*/g, m => m.replace(/(->\s*)?([A-Za-z_][\w]*)/g, (q, d, w) => !d && w === v ? n : q))); vars.delete(v); vars.set(n, 1); say('變數和段落撞名，改了變數的名字') }
    const seen = new Set(), dup = new Set(); L = L.filter(l => { const m = /^\s*VAR\s+([\w\u4e00-\u9fff]+)\s*=/.exec(l); if (!m) return true; if (seen.has(m[1])) { dup.add(m[1]); return false } seen.add(m[1]); return true }); if (dup.size) say('拿掉重複宣告的變數');
    const temps = new Set(), stitch = new Set(), need = new Map(); L.forEach(l => { let m = /~\s*temp\s+(\w+)/.exec(l); if (m) temps.add(m[1]); m = /^\s*=\s*(\w+)\s*$/.exec(l); if (m) stitch.add(m[1]); m = /^\s*[*+-]\s*\((\w+)\)/.exec(l); if (m) stitch.add(m[1]) });
    const known = w => vars.has(w) || seen.has(w) || used.has(w) || temps.has(w) || stitch.has(w) || /^(true|false|not|and|or|mod|else|has|hasnt|TURNS_SINCE|CHOICE_COUNT|TURNS|RANDOM|SEED_RANDOM|stopping|cycle|shuffle|once|return|temp|END|DONE)$/.test(w);
    const note = (w, num) => { if (!known(w)) { const c = near(w, [...used, ...vars.keys()]); if (c) need.set(w, { as: c }); else if (!need.get(w)) need.set(w, { num }) } };
    L.forEach(l => { let m = /^\s*~\s*([A-Za-z_]\w*)\s*(=|\+=|-=|\+\+|--)\s*(.*)$/.exec(l); if (m) note(m[1], m[2] !== '=' || /^\d/.test(m[3])); for (const c of conds(l)) for (const w of c.replace(/"[^"]*"/g, '').matchAll(/([A-Za-z_]\w*)(?:\.\w+)?\s*(>=|<=|>|<|==|!=)?\s*(\d)?/g)) note(w[1], !!w[3]) });
    if (need.size) { const add = []; for (const [w, o] of need) if (o.as) { L = L.map(l => /^\s*~/.test(l) ? l.replace(new RegExp('\\b' + w + '\\b', 'g'), o.as) : l.replace(/\{[^}]*/g, m => m.replace(new RegExp('\\b' + w + '\\b', 'g'), o.as))); say('修正了拼錯的線索名稱') } else { add.push(`VAR ${w} = ${o.num ? 0 : 'false'}`); say('補上忘記宣告的變數') } if (add.length) { const at = Math.max(0, L.findIndex(l => /^\s*(VAR|===|->)/.test(l))); L.splice(at, 0, ...add) } }
    // 開頭要有去處、結局要收尾
    const k0 = L.findIndex(l => KNOTLINE.test(l)); if (k0 >= 0 && !L.slice(0, k0).some(l => /->/.test(l))) { const first = /={2,}\s*([^\s=(]+)/.exec(L[k0])[1]; L.splice(k0, 0, '-> ' + first, ''); say('補上故事的起點') }
    const res = []; let cur = []; const flush = () => { if (!cur.length) return; const body = cur.join('\n'); if (/^\s*={2,}/.test(cur[0]) && !/={2,}\s*function/.test(cur[0])) { let k = cur.length - 1; while (k > 0 && !cur[k].trim()) k--; const last = cur[k]; if (!/->/.test(body) && !/^\s*[*+]/m.test(body)) { cur.splice(k + 1, 0, '-> END'); say('替沒有收尾的段落補上結束') } else if (/#\s*ending/i.test(body) && !/->/.test(last) && !/^\s*[*+]/m.test(body)) { cur.splice(k + 1, 0, '-> END'); say('替沒有收尾的段落補上結束') } } res.push(...cur); cur = [] };
    for (const l of L) { if (KNOTLINE.test(l)) flush(); cur.push(l) } flush(); return { src: res.join('\n'), fixes };
  }
  const conds = l => { const r = []; for (const m of l.matchAll(/\{([^{}]*)\}?/g)) { const a = m[1]; if (/^\s*[*+]/.test(l) && !/:/.test(a) && !/\|/.test(a)) r.push(a); else if (/:/.test(a)) r.push(a.slice(0, a.indexOf(':'))) } const q = /^\s*-\s+([\w\s><=!&|.()]+):\s*(->|~|$|[^/])/.exec(l); if (q && !/^else$/.test(q[1].trim())) r.push(q[1]); return r };
  const near = (a, list) => { let best = null, bd = 9; for (const b of list) { if (Math.abs(a.length - b.length) > 2 || a.length < 5) continue; const d = lev(a, b); if (d < bd) { bd = d; best = b } } return bd <= (a.length > 8 ? 2 : 1) ? best : null };
  const lev = (a, b) => { const p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let q = p[0]; p[0] = i; for (let j = 1; j <= b.length; j++) { const t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, q + (a[i - 1] === b[j - 1] ? 0 : 1)); q = t } } return p[b.length] };

  // ── 3. 讀出故事結構 ──
  const splitTags = l => { const i = l.search(/(^|\s)#/); if (i < 0) return [l, []]; return [l.slice(0, i), l.slice(i).split('#').slice(1).map(t => { const m = /^\s*([^:：\s]+)\s*[:：]?\s*([\s\S]*)$/.exec(t.trim()) || []; return { k: (m[1] || '').toLowerCase(), v: (m[2] || '').trim() } })] };
  const clueOf = v => { const m = /^\s*(看到的?|看見的?|親眼[^／/：:、|｜,，]*|聽說的?|聽到的?|轉述的?|推測的?|猜測的?|猜的|saw|seen?|I saw it|heard|told|I was told|guess|think|I think so)\s*[／/：:、|｜,，-]\s*([\s\S]+)$/i.exec(v); if (!m) return { type: '', text: v }; const t = m[1]; return { type: /看|親眼|saw|see/i.test(t) ? '看到的' : /聽|轉述|heard|told/i.test(t) ? '聽說的' : '推測', text: m[2].trim() } };
  function parse(src) {
    const meta = { title: '', cast: [] }, nodes = [], vars = []; let cur = { id: '_top', line: 1, texts: [], outs: [], clues: [], sets: [], conds: [], bg: '' }, ch = null, cm = false; nodes.push(cur); let knot = '';
    src.split('\n').forEach((raw, i) => {
      const line = i + 1; let l = raw; if (cm) { if (/\*\//.test(l)) cm = false; return } if (/^\s*\/\*/.test(l)) { cm = !/\*\//.test(l); return } l = l.replace(/(^|[^:])\/\/.*$/, '$1'); if (!l.trim()) return;
      let m = KNOTLINE.exec(l); if (m) { if (m[1]) { cur = { id: '_fn', line, texts: [], outs: [], clues: [], sets: [], conds: [], fn: 1 }; return } knot = m[2]; cur = { id: knot, line, texts: [], outs: [], clues: [], sets: [], conds: [], bg: '' }; nodes.push(cur); ch = null; return }
      m = /^\s*=\s*([\w\u4e00-\u9fff]+)\s*$/.exec(l); if (m) { const first = !cur.texts.length && !cur.outs.length && cur.id === knot, id = knot + '.' + m[1]; if (first) cur.outs.push({ to: id, text: '', line }); cur = { id, line, texts: [], outs: [], clues: [], sets: [], conds: [], bg: cur.bg }; nodes.push(cur); ch = null; return }
      if (/^\s*VAR\s/.test(l)) { m = /VAR\s+(\S+)\s*=\s*(.*)$/.exec(l); if (m) vars.push({ name: m[1], init: m[2].trim() }); return } if (/^\s*(CONST|LIST|INCLUDE|EXTERNAL)\s/.test(l)) return;
      const [body, tags] = splitTags(l); for (const t of tags) { if (t.k === 'title') meta.title = t.v; else if (t.k === 'subtitle') meta.subtitle = t.v; else if (t.k === 'cast') { const a = /^([^：:／/（(,，]+)\s*[：:／/（(,，]?\s*([\s\S]*?)[)）]?$/.exec(t.v); if (a) meta.cast.push({ name: a[1].trim(), role: a[2].trim(), line }) } else if (t.k === 'bg') cur.bg = cur.bg || t.v; else if (t.k === 'clue') cur.clues.push({ ...clueOf(t.v), line }); else if (t.k === 'ending') { cur.ending = t.v || '結局'; cur.endLine = line } else if (t.k === 'why' || t.k === 'result') { cur.why = t.v; cur.whyLine = line } }
      let b = body; for (const c of conds(b)) cur.conds.push({ c: c.trim(), line, choice: /^\s*[*+]/.test(b) }); m = /^\s*~\s*(\w+)\s*(=|\+=|-=|\+\+|--)/.exec(b); if (m) { cur.sets.push(m[1]); return } if (/^\s*~/.test(b)) return;
      const isCh = /^\s*[*+]/.test(b); if (isCh) { const c = conds(b)[0] || ''; let t = b.replace(/^\s*[*+\s]+/, '').replace(/^\(\w+\)\s*/, '').replace(/\{[^}]*\}/g, '').replace(/->[\s\S]*$/, '').trim(); const br = /^([^[]*)\[([^\]]*)\]/.exec(t); t = br ? (br[1] + br[2]).trim() : t; ch = { text: t, cond: c.trim(), line, sticky: /^\s*\+/.test(b) }; if (t) cur.texts.push({ line, text: t, choice: true, raw }) } else if (/^\s*-(?!>)/.test(b)) ch = null;
      for (const d of b.matchAll(/->\s*([\w\u4e00-\u9fff.]+)/g)) { let to = d[1]; if (!/^(END|DONE)$/.test(to) && !nodes.some(n => n.id === to)) to = to; cur.outs.push({ to, text: ch ? ch.text : '', cond: ch ? ch.cond : (conds(b)[0] || ''), line, choice: !!ch }) }
      if (!isCh) { const t = b.replace(/->[\s\S]*$/, '').replace(/^\s*-(?!>)\s*/, '').trim(); if (t && !/^\{?\s*$|^\}$|^else:?$|^\{[^:}]*:\s*$/.test(t)) cur.texts.push({ line, text: t, raw }) }
    });
    const ids = new Set(nodes.map(n => n.id)); for (const n of nodes) for (const o of n.outs) if (!ids.has(o.to)) { const s = n.id.split('.')[0] + '.' + o.to; if (ids.has(s)) o.to = s } const top = nodes[0], start = top.outs[0] ? top.outs[0].to : nodes[1] && nodes[1].id; if (!top.texts.length) nodes.shift(); return { meta, nodes, vars, start: top.texts.length ? '_top' : start };
  }
  // 給遊戲用的精簡地圖：每個段落的背景、結局、去向、線索
  function graph(p) {
    const by = new Map(p.nodes.map(n => [n.id, n])), seen = new Map([[p.start, 0]]), q = [p.start], bg = new Map(); while (q.length) { const id = q.shift(), n = by.get(id); if (!n) continue; if (n.bg) bg.set(id, n.bg); for (const o of n.outs) if (by.has(o.to) && !seen.has(o.to)) { seen.set(o.to, seen.get(id) + 1); if (!by.get(o.to).bg) bg.set(o.to, bg.get(id) || ''); q.push(o.to) } }
    const need = {}; const src = id => { const n = by.get(id); return n && n.clues.length ? n.clues.map(c => c.text) : p.nodes.filter(n => n.sets.includes(id) && n.clues.length).flatMap(n => n.clues.map(c => c.text)) }; for (const n of p.nodes) for (const o of n.outs) if (o.cond && o.text) { const w = uniq([...o.cond.replace(/\bnot\s+\w+/g, '').matchAll(/[A-Za-z_][\w]*/g)].map(m => m[0])).flatMap(src); if (w.length && w.length < 4) need[o.text] = uniq(w) }
    return { start: p.start, need, nodes: p.nodes.filter(n => seen.has(n.id)).map(n => ({ id: n.id, d: seen.get(n.id), bg: bg.get(n.id) || n.bg || '', e: n.ending || '', w: n.ending && n.why || '', c: n.clues.map(c => [c.type, c.text]), o: n.outs.filter(o => by.has(o.to) && !by.get(o.to).fn).map(o => [o.to, o.text || '']) })) };
  }

  // ── 4. 編譯與白話說明 ──
  const TELL = [[/target not found|Divert target|not found.*->|Could not find.*target/i, (m) => [`有一條路通往「${m}」，但故事裡沒有這一段`, '補寫這一段，或把去向改成已經有的段落。']], [/Unresolved variable: ?(\w+)/i, m => [`用到了「${m}」，但前面沒有這個名字`, '可能是線索名稱拼錯，或忘了在開頭宣告。']], [/already (?:exists|been|defined)|duplicate|name conflict|clash/i, () => ['有兩段（或兩個變數）用了同一個名字', '把其中一個改名，去向也要跟著改。']], [/Expected end of line/i, () => ['這一行後面多了不能放的符號', '通常是括號沒有成對，或把兩件事寫在同一行。']], [/Expected .*(\}|closing|\])/i, () => ['括號沒有成對', '檢查 { } 和 [ ] 有沒有漏掉一邊。']], [/Choice|choice/, () => ['這個選項的寫法有問題', '選項要寫成 * [選項文字] -> 段落名稱。']], [/logic|expression/i, () => ['這一行的條件寫法有問題', '條件只用 {段落名稱} 或 {變數 >= 數字}。']]];
  function explain(e, src) { const L = src.split('\n'), text = (L[e.line - 1] || '').trim(); let name = (/'(?:->\s*)?([\w.\u4e00-\u9fff]+)'/.exec(e.msg) || /->\s*([\w.]+)/.exec(e.msg) || /:\s*(\w+)\s*$/.exec(e.msg) || [])[1] || ''; for (const [r, f] of TELL) if (r.test(e.msg)) { const [a, b] = f(name); return { line: e.line, text, why: a, how: b, raw: e.msg } } return { line: e.line, text, why: '這一行看不懂', how: '請 AI 依照格式重寫這一行。', raw: e.msg } }
  function load(raw, { fix = true } = {}) { // 整理 → 編譯 → 讀結構 → 檢查
    const c = fix ? clean(raw) : { src: raw, fixes: [], found: true }; let src = c.src, fixes = c.fixes; if (!c.found) return { ok: false, empty: true, src, fixes, errors: [] }
    if (fix) { const r = repair(src); src = r.src; fixes = uniq([...fixes, ...r.fixes]) }
    let k = RPG.compile(src); if (!k.ok && fix) { const s2 = lastTry(src, k.errors); if (s2 !== src) { const k2 = RPG.compile(s2); if (k2.ok || k2.errors.length < k.errors.length) { k = k2; src = s2; fixes = uniq([...fixes, '重寫了幾行括號不成對的文字']) } } }
    const errs = []; for (const e of k.errors) { const x = explain(e, src); if (!errs.some(q => q.line === x.line)) errs.push(x) } const p = parse(src); if (!k.ok) return { ok: false, src, fixes, errors: errs, parsed: p };
    const json = k.story.ToJson(), g = graph(p), issues = check(src, p, k, json); return { ok: true, src, fixes, errors: [], story: k.story, json, parsed: p, graph: g, issues };
  }
  function lastTry(src, errors) { const L = src.split('\n'); for (const e of errors) { const i = e.line - 1; if (L[i] == null || !/Expected|end of line/i.test(e.msg)) continue; let l = L[i]; const n = (a, b) => l.split(a).length - 1 > l.split(b).length - 1; if (/^\s*[*+]/.test(l) && n('[', ']')) l = l.replace(/\s*(->.*)?$/, m => ']' + m); else if (!/^\s*[*+~={]/.test(l)) { const j = l.search(/\s#\s|->/); const a = j < 0 ? l : l.slice(0, j); if (n('{', '}') || n('}', '{')) l = a.replace(/\{/g, '（').replace(/\}/g, '）') + (j < 0 ? '' : l.slice(j)); if (/[[\]]/.test(a)) l = l.replace(/\[/g, '［').replace(/\]/g, '］') } L[i] = l } return L.join('\n') }

  // ── 5. 找出會讓學生卡住或白玩的地方 ──
  function walk(json, ms = 900, n = 400) { // 讓電腦自己玩很多次，優先走沒走過的路
    const t0 = performance.now(), used = new Map(), seen = new Set(), ends = new Map(), bad = []; let plays = 0, chars = 0, turns = 0, loops = 0; const story = new inkjs.Story(json);
    while (plays < n && performance.now() - t0 < ms) { story.ResetState(); let err = null; story.onError = m => { err = String(m) }; let c = 0, k = 0, last = '', tag = '', done = false; while (k < 60) { let guard = 0; while (story.canContinue && guard++ < 400) { const t = story.Continue(); c += (t || '').trim().length; if ((t || '').trim()) last = t.trim(); for (const g of story.currentTags || []) { const m = /^\s*ending\s*[:：]?\s*(.*)$/i.exec(g); if (m) tag = m[1] || '結局' } if (err) break } if (err || guard >= 400) { bad.push({ err: err || 'loop', last }); break } const ch = story.currentChoices; if (!ch.length) { done = true; break } let bi = 0, bv = 1e9; ch.forEach((x, i) => { const key = x.sourcePath + x.text, v = (used.get(key) || 0) + Math.random() * (plays % 3 ? 1.5 : 30); if (v < bv) { bv = v; bi = i } }); const key = ch[bi].sourcePath + ch[bi].text; used.set(key, (used.get(key) || 0) + 1); seen.add(ch[bi].text.trim()); story.ChooseChoiceIndex(bi); k++ } plays++; if (k >= 60) loops++; if (done) { ends.set(tag || '（沒有標結局）' + last.slice(0, 12), (ends.get(tag || '（沒有標結局）' + last.slice(0, 12)) || 0) + 1); chars += c; turns += k } }
    const ok = [...ends.values()].reduce((a, b) => a + b, 0) || 1; return { plays, ends, bad, loops, chars: Math.round(chars / ok), turns: +(turns / ok).toFixed(1), seen };
  }
  function check(src, p, k, json) {
    const out = [], add = (lv, t, how, line, id) => out.push({ lv, t, how, line, id }), by = new Map(p.nodes.map(n => [n.id, n])), reach = new Set([p.start]), q = [p.start]; while (q.length) { const n = by.get(q.shift()); if (n) for (const o of n.outs) if (!reach.has(o.to)) { reach.add(o.to); q.push(o.to); const b = o.to.split('.')[0]; if (!reach.has(b)) { reach.add(b) } } }
    const en = /[A-Za-z]{3,}/.test(p.nodes.map(n => n.texts.map(t => t.text).join('')).join('').replace(/[\u4e00-\u9fff].*/g, '').slice(0, 400)) && !/[\u4e00-\u9fff]{6}/.test(p.nodes.slice(1, 4).map(n => n.texts.map(t => t.text).join('')).join('')), nm = id => { const n = by.get(id), t = n && n.texts.find(x => !x.choice); return t ? `「${t.text.replace(/^[^：:]{1,10}[：:]\s*/, '').replace(/[「」]/g, '').slice(0, 14)}…」` : id };
    const w = walk(json); if (w.bad.length) { const b = w.bad[0]; add('bad', `有 ${uniq(w.bad.map(x => x.last)).length} 個地方會走到一半卡住`, `停在「${b.last.slice(0, 22)}」之後，沒有選項也沒有結局。`, find(src, b.last)) } if (w.loops) add('bad', '有一條路會一直繞圈，走不到結局', '替繞回去的地方加一個離開的選項。');
    for (const n of p.nodes) if (!reach.has(n.id) && n.id !== '_top' && !n.fn) add('warn', `有一段學生永遠看不到：${nm(n.id)}`, '沒有任何選項通往這裡。', n.line, n.id);
    const ends = p.nodes.filter(n => n.ending && reach.has(n.id)), got = [...w.ends.keys()].filter(e => !e.startsWith('（')); if (ends.length < 3) add('bad', ends.length ? `只有 ${ends.length} 種結局` : '沒有標出結局', '至少要三種，學生才會想再玩一次。'); else for (const e of ends) if (w.plays > 60 && !got.includes(e.ending)) add('warn', `結局「${e.ending}」很難走到`, '試玩四百次都沒出現，檢查通往它的條件。', e.line, e.id);
    const noTag = [...w.ends.keys()].find(e => e.startsWith('（')); if (noTag && ends.length) add('warn', '有一條路結束了，但沒有結局名稱', `停在「${noTag.replace(/^（.*?）/, '')}…」`, find(src, noTag.replace(/^（.*?）/, ''))); for (const e of ends) if (!e.why) add('tip', `結局「${e.ending}」沒有說明為什麼`, '加一句話，告訴學生哪個判斷帶來這個結果。', e.line, e.id);
    const cond = p.nodes.flatMap(n => n.conds.map(c => c.c)).join(' ; '), has = x => new RegExp('(^|[^\\w])' + x.replace(/\./g, '\\.') + '(?![\\w])').test(cond), clues = p.nodes.flatMap(n => n.clues.map(c => ({ ...c, n }))); if (clues.length < 3) add('warn', `線索只有 ${clues.length} 條`, '線索太少，學生只能用猜的。'); else { const idle = clues.filter(c => reach.has(c.n.id) && !has(c.n.id) && !c.n.sets.some(has)); if (clues.length - idle.length < 3) add('warn', `${idle.length} 條線索沒有派上用場`, `有沒有找到都一樣，例如「${idle[0].text.slice(0, 20)}」。讓後面的選項用到它。`, idle[0].line, idle[0].n.id) }
    const forks = p.nodes.filter(n => reach.has(n.id) && uniq(n.outs.filter(o => o.choice).map(o => o.to)).length > 1); if (forks.length < 2) add('warn', '真正會分岔的抉擇不到兩個', '選了不同選項，後面卻一樣，學生會覺得白選。');
    const lim = en ? 220 : 66; for (const n of p.nodes) for (const t of n.texts) if (t.text.replace(/\{[^}]*\}/g, '').length > lim) add('tip', `這句太長：${t.text.slice(0, 14)}…`, '投影時一次看不完，拆成兩句。', t.line, n.id);
    if (!p.meta.cast.length) add('tip', '沒有寫角色表', '人物會用預設的樣子。'); return { list: out.sort((a, b) => 'bad warn tip'.indexOf(a.lv) - 'bad warn tip'.indexOf(b.lv)), stat: { nodes: p.nodes.filter(n => reach.has(n.id)).length, ends: ends.length, clues: clues.length, chars: w.chars, turns: w.turns, plays: w.plays, dist: [...w.ends] } };
  }
  const find = (src, text) => { const t = String(text || '').slice(0, 16); const i = src.split('\n').findIndex(l => t && l.includes(t)); return i < 0 ? 0 : i + 1 };

  // ── 6. 改一句話 ──
  const plain = s => s.replace(/\|/g, '｜').replace(/#/g, '＃').replace(/\{/g, '（').replace(/\}/g, '）').replace(/\[/g, '［').replace(/\]/g, '］').replace(/->/g, '→').replace(/~/g, '～').replace(/\/\//g, '／／').replace(/\s*\n\s*/g, ' ').trim();
  function editable(raw) { // 把一行拆成：前面的符號、可以改的文字、後面的標籤和去向
    let m = /^(\s*[*+\s]+(?:\(\w+\)\s*)?(?:\{[^}]*\}\s*)*\[)([^\]]*)(\][\s\S]*)$/.exec(raw); if (m) return { a: m[1], t: m[2], b: m[3] };
    m = /^(\s*(?:[*+]\s*)+(?:\(\w+\)\s*)?(?:\{[^}]*\}\s*)*|\s*-(?!>)\s*|\s*)([\s\S]*?)(\s*(?:(?:->|\s#)[\s\S]*)?)$/.exec(raw); return m ? { a: m[1], t: m[2], b: m[3] } : { a: '', t: raw, b: '' };
  }
  function setLine(src, line, text) { const L = src.split('\n'), e = editable(L[line - 1] || ''); const logic = /\{/.test(e.t); L[line - 1] = e.a + (logic ? text.replace(/\n/g, ' ') : plain(text)) + e.b; return L.join('\n') }
  function setTag(src, line, k, v) { const L = src.split('\n'); L[line - 1] = L[line - 1].replace(new RegExp('(#\\s*' + k + '\\s*[:：]?\\s*)([^#]*)', 'i'), (m, a) => a + plain(v) + ' ').trimEnd(); return L.join('\n') }
  function setBg(src, id, v) { const p = parse(src), n = p.nodes.find(x => x.id === id), L = src.split('\n'); if (!n) return src; for (let i = n.line - 1; i < L.length; i++) { if (i >= n.line && KNOTLINE.test(L[i])) break; if (/#\s*bg\s*[:：]/i.test(L[i])) { L[i] = L[i].replace(/(#\s*bg\s*[:：]\s*)([^#]*)/i, (m, a) => a + v + ' ').trimEnd(); return L.join('\n') } } L.splice(n.line, 0, '# bg: ' + v); return L.join('\n') }
  const locate = (src, text, choice) => { // 畫面上的一句話在稿子的哪一行
    const p = parse(src), t = text.replace(/\s+/g, ''), all = p.nodes.flatMap(n => n.texts).filter(x => !!x.choice === !!choice); const n = s => s.replace(/\s+/g, ''); const hit = all.find(x => n(x.text) === t) || all.find(x => n(x.text).endsWith(t)) || all.find(x => /\{/.test(x.text) && x.text.split(/[{}|:]/).some(y => n(y).length > 3 && t.includes(n(y)))) || all.find(x => t.length > 6 && n(x.text).includes(t.slice(0, 12))); return hit ? hit.line : 0 };
  return { clean, repair, parse, graph, load, check, walk, explain, editable, setLine, setTag, setBg, locate, clueOf, KNOTLINE };
})();
// 指令：把準備單變成可以直接貼給 Codex 或 Claude 的一整段文字。
window.Prompt = (() => {
  const isEn = s => /英[文語]|English/i.test(s.subject || ''), v = (t, no) => (t || '').trim() || no;
  const RUN = `【這份故事會怎麼變成遊戲】讓你知道能寫什麼，不用寫程式
- Ink（互動故事語言）：你寫的內容，用 inkjs 2.4.1 在瀏覽器裡編譯和執行
- Canvas 2D：依照 cast 和 bg 標籤畫出紙偶人物和舞台
- Web Audio API：依照 mood 標籤合成環境音
- localStorage：記住進度
最後會存成一個雙擊就能開的 HTML。所以不要寫 JavaScript，也不要使用圖片和音檔。`;
  const RULES = `【Ink 寫法，只能用下面這幾種】
=== name ===          一個段落。名稱只用英文小寫、數字和底線，不能重複，也不能和變數同名。
-> name               前往另一個段落。故事結束寫 -> END。
* [選項文字] -> name   只能選一次的選項。
+ [選項文字] -> name   可以重複選的選項。學生可能走第二次的段落，一定用 +。
* {name} [選項文字] -> other     走過 name 那個段落，才會出現的選項。
+ {not name} [選項文字] -> name  還沒走過 name，才會出現的選項。
VAR trust = 0         變數，全部寫在最前面，只用數字。
~ trust += 1          改變數字，自己寫一行。
{trust >= 2: -> good_part}      條件成立就前往 good_part，自己寫一行。
-> bad_part                     接著寫條件不成立時的去處，這一行不能省略。
{name: 走過才顯示的句子|沒走過顯示的句子}   一行之內的兩種說法。
不要用 function、LIST、tunnel、thread、INCLUDE、巢狀選項（** 或 ++）和 // 註解。
段落的文字裡不要出現 { } | # ~ [ ] < > 這些符號，也不要用 Markdown。

【標籤，寫在 # 後面】
標籤名稱後面那一個冒號用半形，例如 # cast: 和 # clue:。冒號後面的內容，中文標點照平常用全形。
# title: 故事名稱               寫在最前面
# subtitle: 一句引起好奇的話     寫在最前面
# cast: 姓名：性別、年紀和身分    每個角色一行，寫在最前面。玩家那一行最後加上（玩家），這是給程式看的記號，用哪種語言寫故事都照樣寫（玩家）
# bg: 地點 時間 天氣            寫在段落的第一行，換地點或時間才寫
# mood: 平靜                  平靜、緊張、神祕、悲傷、歡樂，選一個
# clue: 看到的／線索內容        接在得到線索的那句話後面。開頭只能是「看到的」「聽說的」「推測」
# ending: 結局名稱             寫在每一個結局段落
# why: 一兩句話                寫在 ending 的下一行，說明是哪個判斷帶來這個結果
地點只能用：${Paper.names.join('、')}。選最接近的。
時間只能用：清晨、白天、黃昏、夜晚。天氣可以不寫，或用：晴、陰、雨、霧、雪、風。
角色說話寫成一行：姓名：「台詞」。姓名要和 cast 完全相同。沒有姓名的行就是旁白。`;
  const DEMO = `【格式範例，只學寫法，不要照抄內容】
# title: 失蹤的班費
# subtitle: 抽屜空了，每個人說的都不一樣。
# cast: 小安：國中女生，總務股長（玩家）
# cast: 阿哲：國中男生，坐在小安旁邊
# mood: 緊張

VAR proof = 0

-> classroom

=== classroom ===
# bg: 教室 清晨
抽屜被拉開了，裝班費的信封不見了。
阿哲：「我聽說昨天放學後，只有小光留在教室。」 # clue: 聽說的／阿哲說，只有小光留下來
* [先看抽屜和地板] -> look_desk
* [直接去找小光] -> ask_guang

=== look_desk ===
~ proof += 1
地上有一張便條，寫著「先拿去影印社付錢」，是老師的字。 # clue: 看到的／地上有老師留的便條
-> ask_guang

=== ask_guang ===
# bg: 校園 白天
小光抱著掃把，看起來很累。
* {look_desk} [「老師留了便條，你有看到誰來過嗎？」] -> truth
* [「大家都說是你拿的。」] -> check

=== check ===
{proof >= 1: -> truth}
-> hurt

=== truth ===
小光鬆了一口氣，指了指影印社的方向。
# ending: 一張便條
# why: 你先看現場留下的東西，才開口問人，沒有把聽說當成事實。
-> END

=== hurt ===
小光紅著眼睛走開了。中午，老師把信封放回你桌上。
# ending: 說出口的話
# why: 你手上只有別人說的話，卻用它來指責同學。
-> END`;
  function sheetText(s) {
    const no = '（沒有填，請你補上合理的設定）', r = (s.roles || []).map((x, i) => ({ ...x, i })).filter(x => (x.n || x.p || x.g || '').trim()), N = '一二三四';
    return `故事名稱與類型：${v(s.name, no)}
教學科目與適用年級：${v(s.subject, no)}
學習目標：${v(s.goal, no)}
故事背景：${v(s.scene, no)}
故事內容：${v(s.plot, no)}
角色：
${r.length ? r.map(x => `- 角色${N[x.i]}${x.i ? '' : '（玩家扮演）'}：${v(x.n, '（請你命名）')}；個性：${v(x.p, '（請你決定）')}；最想達成的目標：${v(x.g, '（請你決定）')}`).join('\n') : '- ' + no}
關鍵事件：${v(s.event, no)}
玩家選擇 A：${v(s.a, no)}
玩家選擇 B：${v(s.b, no)}
故事結局：${v(s.end, no)}
必須保留的設定：${v(s.keep, '（沒有填）')}
參考資料：${v(s.ref, '（沒有填）')}`;
  }
  const lang = s => isEn(s) ? `7. 這是英語課。title、subtitle、cast、旁白、台詞、選項、線索內容、ending、why 全部用英文，用字配合上面的年級。角色說話寫成 Name: "Line."。維持中文的只有三樣：bg 和 mood 的詞、線索開頭的「看到的／聽說的／推測」、玩家那一行最後的（玩家）。選項要用到這一課的句型或禮貌說法，不同的說法得到不同的回應。`
    : `7. 用臺灣國高中生看得懂的繁體中文。台詞要像真人說話，角色有自己的個性。旁白寫看得到、聽得到的東西，不說教，也不要解釋課本。`;
  function build(s) {
    return `請依照下面的準備單，寫出一份完整、可以直接執行的 Ink 互動故事，讓學生在課堂上玩。
我是老師，不會寫程式，會把你的回覆整段貼進「RPG 故事工坊」。請只回覆一個程式碼區塊，前後不要加說明，不要省略任何段落，也不要反問我。

【我的準備單】
${sheetText(s)}

【這個故事要做到】
1. 長度：全部 14 到 20 個段落。玩一次大約經過 8 到 12 個段落，3 到 5 分鐘讀得完。
2. 每一行只寫一句旁白或一句台詞，${isEn(s) ? '不超過 14 個英文單字' : '不超過 45 個字'}。每個段落 2 到 4 行。要寫長一點，就分成好幾行。
3. 抉擇：玩一次至少遇到 4 次選擇，每次 2 到 4 個選項。玩家選擇 A 和 B 都要寫進去，而且後面的發展真的不一樣。至少兩次選擇會改變結局。
4. 概念就是玩法：學生要用到「學習目標」才選得好。每個選項都要有人會想選，錯的選項也要有道理，不能一看就知道答案。不要在選項裡說哪個比較好。
5. 線索：至少 6 條，「看到的」「聽說的」「推測」都要有，其中兩條要互相矛盾。學生要自己決定先查什麼，有些線索會錯過。關鍵的選項用 {段落名稱} 檢查，拿到線索才會出現。每次選擇都要留至少兩個沒有條件的選項。
6. 結局：至少 3 種，後果各不相同，不要只分好壞。每個結局都寫 # ending 和 # why。why 要指出是哪個判斷造成這個結果，並連回學習目標。
${lang(s)}
8. 「必須保留的設定」照寫，不要更改。你沒有把握的年代、數字、人名、引文和出處，一律不要寫，也不要假裝有根據。真實人物不要編造惡行。
9. 內容適合學校使用，不要有血腥、歧視或真實的個人資料。

${RUN}

${RULES}

${DEMO}

【交出去以前，自己檢查一遍】
- 開頭有一行 -> 指向第一個段落，每個 -> 後面的名稱都真的有這個段落。
- 每個段落最後都有選項、-> 或 -> END，沒有走到一半就斷掉的地方。
- 會走第二次的段落，選項用 +，而且一定有離開的路。
- 每個 { } 裡的名稱，都是真的段落或開頭宣告過的變數。
- 只輸出一個程式碼區塊。`;
  }
  function fix(src, errors, issues) {
    const L = [...(errors || []).map(e => `- 第 ${e.line} 行：${e.why}。${e.how}\n  原文：${e.text || '（空白）'}\n  編譯訊息：${e.raw}`), ...(issues || []).map(i => `- ${i.line ? `第 ${i.line} 行：` : ''}${i.t}。${i.how || ''}`)].slice(0, 14);
    return `下面這份 Ink 故事有幾個地方要修正。請修好以後，把整份故事完整輸出一次，只回覆一個程式碼區塊，前後不要加說明，不要省略任何段落，也不要改動沒有問題的文字。

【要修正的地方】
${L.join('\n')}

${RULES}

【目前的故事】
\`\`\`ink
${src.trim()}
\`\`\``;
  }
  const change = (src, want) => `下面是一份可以執行的 Ink 故事。請照我的要求修改，然後把整份故事完整輸出一次，只回覆一個程式碼區塊，前後不要加說明，不要省略任何段落。沒有提到的地方維持原樣。

【我想改的地方】
${want.trim() || '（請在這裡寫下你想改什麼）'}

${RULES}

【目前的故事】
\`\`\`ink
${src.trim()}
\`\`\``;
  return { build, fix, change, isEn };
})();
// RPG 故事工坊：四個步驟的畫面。資料只存在這台電腦的瀏覽器。
(() => {
  const { Paper, Player } = window.RP, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'pg.rpg.v1', N = '一二三四', blank = () => ({ name: '', subject: '', goal: '', scene: '', plot: '', roles: [0, 1, 2, 3].map(() => ({ n: '', p: '', g: '' })), event: '', a: '', b: '', end: '', keep: '', ref: '', by: '' }), tidy = o => { const s = { ...blank(), ...JSON.parse(JSON.stringify(o || {})) }, r = Array.isArray(s.roles) ? s.roles : []; s.roles = blank().roles.map((e, i) => ({ ...e, ...(r[i] || {}) })); return s };
  let S = { step: 1, sheet: blank(), reply: '', src: '', ex: -1 }, R = null, game = null, tab = 'text', undo = [], redo = [], line = 0, more = false, badSrc = '';
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.sheet) S = { ...S, ...o, sheet: tidy(o.sheet) } } catch { }
  let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { } }, 250) };
  addEventListener('pagehide', () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { } });
  let sayT; function say(html, bad) { const e = $('#say'); e.innerHTML = html; e.className = 'on' + (bad ? ' bad' : ''); clearTimeout(sayT); sayT = setTimeout(() => e.className = bad ? 'bad' : '', bad ? 6000 : 3200) }
  const has = o => Object.entries(o).some(([k, v]) => k === 'roles' ? v.some(r => r.n || r.p || r.g) : v && k !== 'by');

  // ── 1 填準備單 ──
  const F = [['name', '故事名稱與類型', '例：桃花源的客人（奇幻）'], ['subject', '教學科目與適用年級', '例：國文／國中九年級'], ['goal', '學習目標', '學生玩完要能說明什麼？', 2], ['scene', '故事背景', '什麼時代、在哪裡、正在發生什麼事？', 2]], F2 = [['plot', '故事內容', '寫到需要做決定的地方就可以', 5]], F3 = [['event', '關鍵事件', '發生了什麼事，非做決定不可？', 2], ['a', '玩家選擇 A', '他可以先做什麼？', 2], ['b', '玩家選擇 B', '還能採取什麼做法？', 2], ['end', '故事結局（選填）', '原有的結局，或可能的後果', 2], ['keep', '必須保留的設定', '史實、原文或重要概念', 2], ['ref', '參考資料（選填）', '篇名、書名或網址', 1]];
  const fld = ([k, l, ph, rows]) => `<label class="f"><span>${l}</span>${rows > 1 ? `<textarea data-k="${k}" rows="${rows}" placeholder="${ph}">${esc(S.sheet[k])}</textarea>` : `<input data-k="${k}" value="${esc(S.sheet[k])}" placeholder="${ph}">`}</label>`;
  const role = i => { const r = S.sheet.roles[i]; return `<fieldset class="role"><legend>角色${N[i]}${i ? (i > 1 ? '（選填）' : '') : '（玩家）'}</legend><label class="f w"><span>姓名與身分</span><input data-r="${i}.n" value="${esc(r.n)}" placeholder="${['例：漁人，武陵的捕魚人', '例：村中老人，最年長的人', '', ''][i]}"></label><label class="f"><span>個性</span><input data-r="${i}.p" value="${esc(r.p)}"></label><label class="f"><span>最想達成的目標</span><input data-r="${i}.g" value="${esc(r.g)}"></label></fieldset>` };
  function drawForm() { const s = S.sheet, full = more || F2.concat(F3).some(f => s[f[0]]) || s.roles.slice(1).some(r => r.n); $('#fields').innerHTML = F.map(fld).join('') + role(0) + `<details class="more"${full ? ' open' : ''}><summary>再寫細一點，AI 會更照你的意思寫</summary>${F2.map(fld).join('')}${[1, 2, 3].map(role).join('')}${F3.map(fld).join('')}</details>`; $('#fields details').ontoggle = e => more = e.target.open; mini() }
  $('#fields').oninput = e => { const { k, r } = e.target.dataset; if (k) S.sheet[k] = e.target.value; else if (r) { const [i, f] = r.split('.'); S.sheet.roles[i][f] = e.target.value } save(); clearTimeout(mini.t); mini.t = setTimeout(mini, 200) };
  $('#clear').onclick = () => { if (has(S.sheet) && !confirm('清空準備單？已經做好的故事會留著。')) return; S.sheet = blank(); more = false; drawForm(); save(); $('#fields input').focus() };
  // 小舞台：背景和角色跟著準備單變
  const mst = Paper.Stage($('#mini canvas')); let mppl = [], mlast = 0; const split = n => { const m = /^\s*([^，,、（(：:／/]{1,16})\s*[，,、（(：:／/]?\s*([\s\S]*?)[)）]?$/.exec(n || '') || []; return { name: (m[1] || '').trim(), role: (m[2] || '').trim() } };
  function guessBg(t) { const p = Paper.pick(t); if (p.bg) return p; const full = String(t || ''); const nm = Paper.names.find(n => full.includes(n)); if (nm) return { bg: nm }; for (const [r, b] of [[/監獄|法官|律師|開庭/, '法庭'], [/桃花/, '桃花林'], [/海|島|港/, '海邊'], [/太空|星球|火箭/, '太空'], [/手機|網路|聊天/, '網路'], [/醫|病/, '醫院'], [/城/, '城門'], [/山/, '山路'], [/溪|河|圳/, '河邊'], [/村|田|農/, '田野'], [/校|班/, '校園'], [/車站|火車|捷運/, '車站'], [/街|倫敦|城市/, '街道'], [/房間|家/, '房間'], [/戰/, '戰場']]) if (r.test(full)) return { bg: b }; return {} }
  function mini() { const s = S.sheet, t = s.scene + ' ' + s.name, b = guessBg(t); mst.set({ bg: b.bg || '田野', time: /清晨|早晨|早上/.test(t) ? '清晨' : /黃昏|傍晚/.test(t) ? '黃昏' : /晚上|夜/.test(t) ? '夜晚' : '白天', wea: b.wea || '晴' }); const names = s.roles.map(r => split(r.n)).filter(r => r.name); mppl = names.map((r, i) => { const o = mppl.find(m => m.name === r.name); return { name: r.name, role: r.role, look: Paper.look(r.name, r.role), y: o ? o.y : 1.2, i } }); $('#mini b').textContent = s.name.replace(/[（(].*$/, '').trim(); $('#mini b').hidden = !$('#mini b').textContent; $('#mininote').hidden = has(s) }
  function miniFrame(ts) { requestAnimationFrame(miniFrame); if (S.step !== 1 || document.hidden) return; const dt = Math.min(.05, (ts - mlast) / 1000 || .016); mlast = ts; const c = $('#mini canvas'), r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); if (r.width < 9) return; if (Math.abs(c.width - r.width * d) > 2 || Math.abs(c.height - r.height * d) > 2) mst.size(r.width * d, r.height * d); const t = RPG.calm() ? 2 : ts / 1000; mst.draw(t, dt, (x, k) => { const n = mppl.length, z = k * .92, W = mst.W; mppl.forEach((a, i) => { a.y += (0 - a.y) * Math.min(1, dt * 6); Paper.actor(x, a.look, W * (n === 1 ? .5 : .17 + .66 * i / (n - 1)), mst.H * 1.02 + a.y * 560 * z, z, t + i * 2, 0, i > n / 2 - .5) }) }) } requestAnimationFrame(miniFrame);
  // Word 準備單
  async function readDoc(file) { if (!file) return; try { const rows = await PGDocx.rows(file), g = l => PGDocx.get(rows, l), s = blank(); Object.assign(s, { name: g('故事名稱'), subject: g('教學科目'), goal: g('學習目標'), scene: g('故事背景'), plot: g('故事內容'), event: g('關鍵事件'), a: g('玩家選擇 A'), b: g('玩家選擇 B'), end: g('故事結局'), keep: g('必須保留'), ref: g('參考資料'), by: S.sheet.by }); let used = new Set(); for (const r of rows) if (r.length >= 4) { const i = N.indexOf((r[0] || '').trim()[0]); if (i >= 0 && !used.has(i)) { used.add(i); s.roles[i] = { n: r[1].trim(), p: r[2].trim(), g: r[3].trim() } } } if (!has(s)) return say('這份準備單還是空白的。先在 Word 填好、存檔，再拖進來。', 1); if (has(S.sheet) && !confirm('用這份 Word 準備單取代目前填的內容？')) return; S.sheet = s; more = true; drawForm(); save(); say('準備單讀好了，看一下有沒有要補的。') } catch (e) { say(esc(e.message || '這個檔案讀不出來'), 1) } }
  $('#doc').onchange = e => { readDoc(e.target.files[0]); e.target.value = '' }; for (const t of ['dragover', 'dragleave', 'drop']) $('#drop').addEventListener(t, e => { e.preventDefault(); $('#drop').classList.toggle('on', t === 'dragover'); if (t === 'drop') readDoc(e.dataTransfer.files[0]) }); addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => e.preventDefault());
  // 範例
  function thumb(cv, ex) { const st = Paper.Stage(cv), g = Kit.graph(Kit.parse(ex.ink)), n = g.nodes.find(n => n.id === g.start), cast = Kit.parse(ex.ink).meta.cast; st.size(480, 300); const p = Paper.pick(n.bg); st.set({ bg: p.bg, time: p.time, wea: p.wea }); st.draw(2, .1, (x, k) => cast.slice(0, 3).forEach((c, i) => Paper.actor(x, Paper.look(c.name, c.role), 480 * [.5, .2, .8][i], 312, k * (i ? .78 : .9), i, 0, i === 2))) }
  function drawGal() { $('#gal').innerHTML = EXAMPLES.map((x, i) => `<button class="sm" data-x="${i}"><canvas></canvas><b>${esc(x.cat)}</b><span>${esc(x.sheet.name.replace(/[（(].*$/, ''))}</span><small>${esc(x.learn)}</small></button>`).join(''); $('#noai').innerHTML = EXAMPLES.map((x, i) => `<button class="sub" data-x="${i}">${esc(x.sheet.name.replace(/[（(].*$/, ''))}</button>`).join(''); const c = $$('#gal canvas'); let i = 0; const go = () => { if (i < c.length) { thumb(c[i], EXAMPLES[i]); i++; setTimeout(go, 30) } }; setTimeout(go, 60) }
  $('#gal').onclick = $('#noai').onclick = e => { const b = e.target.closest('[data-x]'); if (b) pickEx(+b.dataset.x, b.closest('#noai')) };
  function pickEx(i, direct) { const x = EXAMPLES[i]; const useIt = sheet => { if (S.src && S.src !== EXAMPLES[S.ex]?.ink && !confirm('換成範例？目前的故事會被取代，要留著請先存檔。')) return false; if (sheet) { S.sheet = { ...tidy(x.sheet), by: S.sheet.by } } S.ex = i; undo = []; redo = []; setSrc(x.ink, true); save(); return true };
    if (direct) { if (useIt(true)) { drawForm(); go(4) } return } const d = $('#dlg'); d.innerHTML = `<div class="in"><p class="cat">${esc(x.cat)}</p><h2>${esc(x.sheet.name)}</h2><p>${esc(x.sheet.scene)}</p><p><b>學生會學到：</b>${esc(x.learn)}</p><div class="row"><button class="go" data-d="play">先玩玩看</button><button class="sub" data-d="fill">看它的準備單</button><button class="txt" data-d="no">關閉</button></div><h3>用到的技術</h3><ul class="tk">${TECH.WORKS.rpg.uses.map(([q, t]) => `<li><a href="../../tech/index.html#${q}" target="_blank">${esc(TECH.by[q].name)}</a>${esc(t)}</li>`).join('')}</ul><h3>複製指令</h3><div class="cps"><div><button class="sub" data-d="p1">貼回工坊的指令</button><p>AI 回覆一份故事，貼回來就能玩。最快，也最不容易出錯。</p></div><div><button class="sub" data-d="p2">從零製作的指令</button><p>請 Codex 或 Claude 自己寫整個網頁。能做工坊沒有的功能，也要花更多時間修改。</p></div></div></div>`; d.showModal(); d.onclick = e => { const k = e.target.dataset.d; if (e.target === d || k === 'no') return d.close(); if (k === 'p1') return PG.copy(Prompt.build(tidy(x.sheet)), e.target); if (k === 'p2') return PG.copy(TECH.build('rpg', { subject: x.sheet.subject, topic: `${x.sheet.name}。${x.sheet.scene}`, task: x.sheet.plot, goal: x.sheet.goal }), e.target); if (k === 'play') { d.close(); if (useIt(true)) { drawForm(); go(4) } } else if (k === 'fill') { if (has(S.sheet) && !EXAMPLES.some(q => q.sheet.name === S.sheet.name) && !confirm('用範例取代目前填的準備單？')) return; d.close(); S.sheet = { ...tidy(x.sheet), by: S.sheet.by }; more = true; drawForm(); save(); scrollTo({ top: 0 }); say('範例的準備單填好了，改成你的內容就可以。') } } }

  // ── 2 複製指令 ──
  function drawPrompt() { const s = S.sheet, miss = [['name', '故事名稱'], ['subject', '科目年級'], ['goal', '學習目標'], ['scene', '故事背景']].filter(f => !s[f[0]].trim()).map(f => f[1]); if (!s.roles[0].n.trim()) miss.push('玩家角色'); $('#pm').textContent = miss.length ? `還沒填：${miss.join('、')}。AI 會自己補上，填了會更準。` : ''; $('#pv').textContent = Prompt.build(s) }
  $('#to2').onclick = () => go(2); $('#to3').onclick = () => go(3); $('#cp').onclick = async () => { const ok = await PG.copy(Prompt.build(S.sheet), $('#cp')); if (ok) say('複製好了。到 Codex 或 Claude 開新對話，貼上送出。') };

  // ── 3 貼回回覆 ──
  let good = null; $('#rep').oninput = e => { S.reply = e.target.value; save(); clearTimeout(readReply.t); readReply.t = setTimeout(readReply, 350) };
  function readReply() { const el = $('#res'); good = null; $('#to4').disabled = true; $('#to4').textContent = '開始試玩'; if (!S.reply.trim()) { el.className = ''; el.innerHTML = ''; return } const r = Kit.load(S.reply); const fixed = r.fixes.length ? `<p class="n">已經自動修好：${esc(r.fixes.join('、'))}。</p>` : '';
    if (r.empty) { el.className = 'bad'; el.innerHTML = `<h3>這裡面找不到故事</h3><p>請把 AI 回覆裡的程式碼整段複製過來，開頭會有 # title，中間有很多 === 記號。</p>${/chatgpt|抱歉|無法|sorry/i.test(S.reply) ? '<p class="n">AI 可能只回答了問題。再把指令貼一次，請它只輸出故事。</p>' : ''}`; return }
    if (!r.ok) { el.className = 'bad'; el.innerHTML = `<h3>有 ${r.errors.length} 個地方讀不懂</h3><p>不用自己修。複製下面的指令，貼回同一個對話，請 AI 改好，再把新的回覆貼到左邊。</p><button class="go" id="fx">複製修正指令</button><ul class="errs">${r.errors.slice(0, 6).map(e => `<li><b>第 ${e.line} 行：${esc(e.why)}</b>${e.text ? `<code>${esc(e.text.slice(0, 90))}</code>` : ''}<span>${esc(e.how)}</span></li>`).join('')}</ul>${fixed}`; $('#fx').onclick = async e => { if (await PG.copy(Prompt.fix(r.src, r.errors), e.target)) say('修正指令複製好了，貼回剛才的對話。') }; return }
    good = r; const st = r.issues.stat, bad = r.issues.list.filter(i => i.lv !== 'tip'), min = Math.max(1, Math.round((st.chars / (Prompt.isEn(S.sheet) ? 650 : 260) + st.turns * .12))); el.className = bad.some(i => i.lv === 'bad') ? 'mid' : 'good'; el.innerHTML = `<h3>${el.className === 'good' ? '故事可以玩了' : '可以玩，但有地方要注意'}</h3><p class="t">${esc(r.parsed.meta.title || '未命名的故事')}</p><p>${st.nodes} 個段落、${st.ends} 種結局、${st.clues} 條線索。玩一次大約做 ${Math.round(st.turns)} 個決定。</p>${bad.length ? `<ul class="errs">${bad.slice(0, 4).map(i => `<li><b>${esc(i.t)}</b><span>${esc(i.how)}</span></li>`).join('')}</ul><button class="sub" id="fx">複製指令，請 AI 補好</button>` : ''}${fixed}`; $('#to4').disabled = false; const f = $('#fx'); if (f) f.onclick = async e => { if (await PG.copy(Prompt.fix(r.src, [], bad), e.target)) say('複製好了，貼回剛才的對話。') } }
  $('#to4').onclick = () => { if (!good) return; if (S.src && S.src !== good.src && S.src !== EXAMPLES[S.ex]?.ink) undo.push(S.src); S.ex = -1; redo = []; setSrc(good.src, true); go(4) };

  // ── 4 試玩修改 ──
  const pack = r => ({ title: r.parsed.meta.title || S.sheet.name.replace(/[（(].*$/, '') || '未命名的故事', sub: r.parsed.meta.subtitle || '', by: S.sheet.by || '', cast: r.parsed.meta.cast.map(c => ({ name: c.name, role: c.role })), graph: r.graph, story: r.story, json: r.json, en: !/[\u4e00-\u9fff]/.test((r.parsed.meta.title || '') + (r.parsed.nodes.find(n => n.texts.length)?.texts.map(t => t.text).join('') || '中')) });
  function setSrc(src, fresh) { const r = Kit.load(src, { fix: false }); if (!r.ok) return r; R = r; S.src = src; badSrc = ''; save(); if (game) { if (fresh) { game.destroy(); game = null; if (S.step === 4) startGame() } else game.swap(pack(r)) } bar(); return r }
  function edit(src) { if (src === S.src) return true; const r = Kit.load(src, { fix: false }); if (!r.ok) { badSrc = src; side(); const e = r.errors[0]; say(`改完以後故事讀不懂：${esc(e ? e.why : '')}。已經保留原來的版本。`, 1); return false } undo.push(S.src); if (undo.length > 60) undo.shift(); redo = []; setSrc(src); side(); say('改好了。'); return true }
  const bar = () => { $('#un').disabled = !undo.length; $('#ro').disabled = !redo.length };
  $('#un').onclick = () => { if (!undo.length) return; redo.push(S.src); setSrc(undo.pop()); side(); say('回到上一步了。') }; $('#ro').onclick = () => { if (!redo.length) return; undo.push(S.src); setSrc(redo.pop()); side() };
  function startGame() { if (game || !R) return; const c = $('#stage'); c.style.position = 'relative'; game = Player.mount(c, pack(R), { onEdit: o => { document.body.classList.remove('wide'); hideTxt(); line = Kit.locate(S.src, o.text, o.choice); tab = 'text'; side(); focusLine() }, onEnd: () => { if (tab === 'check') side() } }) }
  function focusLine() { const e = $(`#body [data-l="${line}"]`); $$('#body .now').forEach(x => x.classList.remove('now')); if (!e) return say('這一句在右邊找不到，可以到「檢查」下面看整份稿子。', 1); const det = e.closest('details'); if (det) det.open = true; e.classList.add('now'); e.scrollIntoView({ block: 'center', behavior: RPG.calm() ? 'auto' : 'smooth' }); e.focus({ preventScroll: true }) }
  const KIND = { bad: '要修', warn: '注意', tip: '建議' };
  function side() {
    const b = $('#body'); $$('.tabs button').forEach(t => { t.setAttribute('aria-selected', t.dataset.t === tab); if (t.dataset.t === 'check' && R) { const n = R.issues.list.filter(i => i.lv !== 'tip').length; t.innerHTML = '檢查' + (n ? ` <em>${n}</em>` : '') } }); if (!R) { b.innerHTML = '<p>還沒有故事。先到第 3 步貼上 AI 的回覆，或在第 1 步選一個範例。</p>'; return } const top = b.scrollTop, keep = b.dataset.t === tab; b.dataset.t = tab;
    if (tab === 'text') { const open = new Set($$('#body details[open]').map(d => d.dataset.id)), g = new Map(R.graph.nodes.map(n => [n.id, n])), m = R.parsed.meta; b.innerHTML = `<p class="n">改完按 Enter 或點別的地方，遊戲會馬上更新。</p><label class="f"><span>故事名稱</span><input data-m="title" value="${esc(m.title)}"></label><label class="f"><span>開場的一句話</span><input data-m="subtitle" value="${esc(m.subtitle || '')}"></label>${m.cast.length ? `<details class="nd" data-id="_cast"${open.has('_cast') ? ' open' : ''}><summary>角色</summary><p class="n">改身分，人物的樣子會跟著變。</p>${m.cast.map(c => `<label class="f"><span>${esc(c.name)}</span><input data-c="${c.line}" data-n="${esc(c.name)}" value="${esc(c.role)}"></label>`).join('')}</details>` : ''}${R.parsed.nodes.filter(n => n.texts.length || n.ending).map((n, i) => { const f = n.texts.find(t => !t.choice), q = Paper.pick(n.bg); return `<details class="nd" data-id="${esc(n.id)}"${open.has(n.id) || (!keep && !line && i === 0) ? ' open' : ''}><summary>${n.ending ? `<i>結局</i>${esc(n.ending)}` : esc((f ? f.text : n.id).replace(/\{[^}]*\}/g, '…').slice(0, 22))}</summary><div class="bg"><select data-b="${esc(n.id)}" data-f="bg" aria-label="地點"><option value="">（沿用前一段）</option>${Paper.names.map(x => `<option${x === q.bg ? ' selected' : ''}>${x}</option>`).join('')}</select><select data-b="${esc(n.id)}" data-f="time" aria-label="時間">${Paper.times.map(x => `<option${x === (q.time || '白天') ? ' selected' : ''}>${x}</option>`).join('')}</select><select data-b="${esc(n.id)}" data-f="wea" aria-label="天氣">${Paper.weathers.map(x => `<option${x === (q.wea || '晴') ? ' selected' : ''}>${x}</option>`).join('')}</select></div>${n.texts.map(t => { const e = Kit.editable(t.raw); return `<div class="ln${t.choice ? ' ch' : ''}"><textarea data-l="${t.line}" rows="1" aria-label="${t.choice ? '選項' : '文字'}">${esc(e.t)}</textarea></div>` }).join('')}${n.clues.map(c => `<label class="f cl"><span>線索・${esc(c.type || '其他')}</span><input data-q="${c.line}" data-ty="${esc(c.type)}" value="${esc(c.text)}"></label>`).join('')}${n.ending ? `<label class="f"><span>結局名稱</span><input data-e="${n.endLine}" value="${esc(n.ending)}"></label>${n.whyLine ? `<label class="f"><span>為什麼會走到這裡</span><textarea data-w="${n.whyLine}" rows="3">${esc(n.why)}</textarea></label>` : ''}` : ''}</details>` }).join('')}`; grow() }
    else if (tab === 'check') { const st = R.issues.stat, tot = st.dist.reduce((a, d) => a + d[1], 0) || 1, L = R.issues.list, act = L.filter(i => i.lv !== 'tip'); b.innerHTML = `<p>電腦自己玩了 ${st.plays} 次。</p><h4>每個結局有多常出現</h4><ul class="dist">${st.dist.sort((a, b) => b[1] - a[1]).map(d => `<li><span>${esc(d[0])}</span><i style="--w:${Math.max(3, d[1] / tot * 100)}%"></i></li>`).join('')}</ul><h4>${L.length ? '可以改得更好的地方' : '沒有發現問題'}</h4>${L.length ? `<ul class="errs">${L.slice(0, 12).map((i, k) => `<li class="${i.lv}"><b><em>${KIND[i.lv]}</em>${esc(i.t)}</b><span>${esc(i.how)}</span>${i.line ? `<button class="txt" data-go="${i.line}" data-id="${esc(i.id || '')}">去改這裡</button>` : ''}</li>`).join('')}</ul>` : '<p>每一段都走得到，也都有結局。</p>'}${act.length ? '<button class="sub" id="fx4">複製指令，請 AI 改</button>' : ''}<details class="raw"${badSrc ? ' open' : ''}><summary>看整份稿子（Ink 語言）</summary><p class="n">看不懂可以跳過。改壞了不會影響遊戲，按「復原」就回來。</p><textarea id="raw" spellcheck="false" rows="16">${esc(badSrc || S.src)}</textarea><button class="sub" id="rawok">套用</button></details>`; $('#rawok').onclick = () => edit($('#raw').value.replace(/\r/g, '')); const f = $('#fx4'); if (f) f.onclick = async e => { if (await PG.copy(Prompt.fix(S.src, [], act), e.target)) say('複製好了。貼給 AI，再把新的回覆貼到第 3 步。') } }
    else if (tab === 'ai') { b.innerHTML = `<h3 class="h">想大改，就請 AI 動手</h3><p>寫下你想改什麼，複製指令貼給 Codex 或 Claude，再把新的回覆貼到第 3 步。</p><textarea id="want" rows="5" placeholder="例：讓第二個選擇更難判斷，多一條互相矛盾的線索。">${esc(S.want || '')}</textarea><div class="chips">${['抉擇太容易看出答案，請讓錯的選項也很有道理。', '多加一個結局：玩家的動機是好的，結果卻不好。', '把文字改得更短、更口語，每句不超過 30 個字。', '加一個和主角意見相反的角色，讓他說得有道理。'].map(t => `<button>${t}</button>`).join('')}</div><div class="row"><button class="go" id="cp4">複製修改指令</button><button class="txt" id="t3">到第 3 步貼上</button></div>`; $('#want').oninput = e => { S.want = e.target.value; save() }; b.querySelector('.chips').onclick = e => { if (e.target.tagName === 'BUTTON') { const w = $('#want'); w.value = (w.value.trim() ? w.value.trim() + '\n' : '') + e.target.textContent; S.want = w.value; save() } }; $('#cp4').onclick = async e => { if (!(S.want || '').trim()) { $('#want').focus(); return say('先寫下你想改什麼。', 1) } if (await PG.copy(Prompt.change(S.src, S.want), e.target)) say('複製好了，貼給 Codex 或 Claude。') }; $('#t3').onclick = () => { S.reply = ''; $('#rep').value = ''; readReply(); go(3); $('#rep').focus() } }
    else { b.innerHTML = `<h3 class="h">存成學生可以玩的網頁</h3><label class="f"><span>作者（會出現在開頭，可以不填）</span><input id="by" value="${esc(S.sheet.by)}" placeholder="例：林老師，國二國文"></label><button class="go wide" id="sv2">存成網頁</button><p>會存下一個 index.html。在電腦上點兩下就能玩，不用網路。</p><p>要讓學生用手機玩，照著<a href="../../publish/index.html" target="_blank">發布教學</a>放到 GitHub Pages，就會有網址。</p><h4>改到一半</h4><button class="sub" id="sj">存進度檔</button><p class="n">存下準備單和故事。下次用「打開舊檔」接著改。存好的 index.html 也能打開。</p>`; $('#by').oninput = e => { S.sheet.by = e.target.value; save(); if (game) game.data.by = S.sheet.by }; $('#sv2').onclick = saveHtml; $('#sj').onclick = saveJson } b.scrollTop = keep ? top : 0; bar()
  }
  const grow = () => $$('#body textarea[data-l]').forEach(fit), fit = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px' }; $('#body').addEventListener('toggle', grow, true); $('#body').addEventListener('input', e => { if (e.target.dataset.l) fit(e.target) });
  $('#body').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && (e.target.dataset.l || e.target.tagName === 'INPUT')) { e.preventDefault(); e.target.blur() } });
  $('#body').addEventListener('change', e => { const t = e.target, d = t.dataset, L = S.src.split('\n'); if (d.l) { line = 0; if (!t.value.trim()) { say('這一句不能空白。', 1); return side() } if (t.value === Kit.editable(L[d.l - 1]).t) return; if (!edit(Kit.setLine(S.src, +d.l, t.value))) badSrc = '' } else if (d.m) { const re = new RegExp('^\\s*#\\s*' + d.m + '\\s*:', 'i'), i = L.findIndex(x => re.test(x)); if (i < 0) L.unshift(`# ${d.m}: `); const s = L.join('\n'); edit(Kit.setTag(s, i < 0 ? 1 : i + 1, d.m, t.value)) } else if (d.c) { L[d.c - 1] = `# cast: ${d.n}：${t.value.replace(/[#|]/g, '')}`; edit(L.join('\n')) } else if (d.q) edit(Kit.setTag(S.src, +d.q, 'clue', (d.ty ? d.ty + '／' : '') + t.value)); else if (d.e) edit(Kit.setTag(S.src, +d.e, 'ending', t.value)); else if (d.w) edit(Kit.setTag(S.src, +d.w, /#\s*result/i.test(L[d.w - 1]) ? 'result' : 'why', t.value)); else if (d.b) { const g = f => $(`#body [data-b="${CSS.escape(d.b)}"][data-f=${f}]`).value; if (!g('bg')) return say('先選一個地點。', 1); edit(Kit.setBg(S.src, d.b, [g('bg'), g('time'), g('wea') === '晴' ? '' : g('wea')].filter(Boolean).join(' '))) } });
  $('#body').addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (!g) return; line = +g.dataset.go; tab = 'text'; side(); const p = R.parsed.nodes.find(n => n.id === g.dataset.id); if (!$(`#body [data-l="${line}"]`) && p && p.texts[0]) line = p.texts[0].line; focusLine() });
  $('.tabs').onclick = e => { const t = e.target.closest('[data-t]'); if (t) { tab = t.dataset.t; line = 0; side() } }; const hideTxt = () => { $('#hide').textContent = document.body.classList.contains('wide') ? '打開修改欄' : '收起修改欄' }; $('#hide').onclick = () => { document.body.classList.toggle('wide'); hideTxt() }; $('#re').onclick = () => { if (game) game.cover() };

  // ── 存檔 ──
  const fnName = () => (R.parsed.meta.title || '我的故事').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 30), dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3) };
  const LICENSE = `這個故事網頁由「AI 教學遊樂場」的 RPG 故事工坊製作。
故事文字的權利屬於作者。畫面和聲音都由程式即時產生，沒有使用外部圖片或音檔。

互動故事引擎：inkjs（JavaScript 版的 ink）
MIT License  Copyright (c) 2017-2023 Yannick Lohse
ink 語言：MIT License  Copyright (c) 2016 inkle Ltd.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;
  function boot() { // 這個函式只在匯出的網頁裡執行
    const D = JSON.parse(document.getElementById('rpg-data').textContent), P = rpgPlayer(), box = document.getElementById('game'), lic = document.getElementById('lic'); P.Player.mount(box, D, { credits: () => lic.showModal() }); lic.onclick = e => { if (e.target === lic || e.target.tagName === 'BUTTON') lic.close() }
  }
  function html() { const { story, ...d } = pack(R), data = { ...d, v: 1, ink: S.src, sheet: S.sheet }; return `<!DOCTYPE html>
<html lang="${d.en ? 'en' : 'zh-Hant-TW'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.title)}</title>
<meta name="description" content="${esc(d.sub || d.title)}">
<!-- 用「AI 教學遊樂場」RPG 故事工坊製作。要修改故事，把這個檔案拖回工坊的「打開舊檔」。故事引擎 inkjs，MIT License，Copyright (c) 2017-2023 Yannick Lohse -->
<style>html,body{margin:0;height:100%;background:#20393c;overflow:hidden}#game{position:fixed;inset:0}#lic{border:0;padding:24px 28px;max-width:min(720px,90vw);font:16px/1.7 "Microsoft JhengHei","PingFang TC",sans-serif;background:#fbf3e0;color:#2b2622}#lic pre{white-space:pre-wrap;font:inherit;margin:0 0 16px}#lic button{font:inherit;font-weight:700;padding:8px 22px;border:0;background:#c9402c;color:#fff;cursor:pointer}</style>
</head>
<body>
<div id="game"></div><noscript>請開啟瀏覽器的 JavaScript 才能玩。</noscript>
<dialog id="lic"><pre>${esc(LICENSE)}</pre><button>關閉</button></dialog>
<script type="application/json" id="rpg-data">${JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '')}</script>
<script>
${rpgInk.toString()}
rpgInk.call(window);
${rpgPlayer.toString()}
(${boot.toString()})();
</script>
</body>
</html>
` }
  function saveHtml() { if (!R) return say('還沒有故事可以存。', 1); dl('index.html', html(), 'text/html'); say('存好了，檔名是 index.html。<a href="../../publish/index.html" target="_blank">怎麼讓學生玩到？</a>') }
  function saveJson() { if (!R) return; dl(fnName() + '_進度檔.json', JSON.stringify({ kind: 'rpg-workshop', v: 1, sheet: S.sheet, ink: S.src }, null, 1), 'application/json'); say('進度檔存好了。') }
  $('#sv').onclick = saveHtml;
  async function openOld(file) { if (!file) return; try { const t = await file.text(); let o; if (/^\s*[{[]/.test(t)) o = JSON.parse(t); else { const m = /<script type="application\/json" id="rpg-data">([\s\S]*?)<\/script>/.exec(t); if (!m) throw 0; o = JSON.parse(m[1]) } if (!o.ink) throw 0; const r = Kit.load(o.ink, { fix: false }); if (!r.ok) throw 0; if (S.src && S.src !== o.ink) undo.push(S.src); S.ex = -1; S.sheet = tidy(o.sheet); setSrc(o.ink, true); drawForm(); save(); go(4); say('打開了，可以接著改。') } catch { say('這個檔案不是工坊存出來的。', 1) } } $('#op').onchange = e => { openOld(e.target.files[0]); e.target.value = '' }; $('#stage').addEventListener('drop', e => { e.preventDefault(); openOld(e.dataTransfer.files[0]) });

  // ── 換步驟 ──
  function go(n) { clearTimeout(sayT); $('#say').className = ''; S.step = n; document.body.dataset.step = n; $$('.pane').forEach(p => p.hidden = +p.dataset.n !== n); $$('.st').forEach(b => { const k = +b.dataset.n; b.setAttribute('aria-current', k === n ? 'step' : 'false'); b.classList.toggle('ok', k === 1 ? has(S.sheet) : k === 2 ? !!S.reply : k === 3 ? !!S.src : false) }); if (n === 2) drawPrompt(); if (n === 3) { $('#rep').value = S.reply; readReply() } if (n === 4) { if (!R && S.src) setSrc(S.src); startGame(); side() } if (game) { game.pause(n !== 4); if (n !== 4) { RPG.Sound.ambient(''); RPG.Sound.music('') } } scrollTo(0, 0); save() }
  $$('.st').forEach(b => b.onclick = () => go(+b.dataset.n)); drawForm(); drawGal(); if (S.src) { const r = Kit.load(S.src, { fix: false }); if (r.ok) R = r; else S.src = '' } go(S.src || S.step < 4 ? S.step : 1); bar();
  window.RPG_APP = { get S() { return S }, get R() { return R }, get game() { return game }, go, edit, html, setReply: t => { S.reply = t; $('#rep').value = t; readReply(); return $('#res').innerText }, pickEx };
})();
