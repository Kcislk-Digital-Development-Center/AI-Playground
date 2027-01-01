// AI 教學遊樂場共用：過關戳章與「給老師」面板。資料只留在這台電腦的瀏覽器裡。
window.PG = (() => {
  const ROOT = document.currentScript.src.replace(/shared\/pg\.js.*$/, ''), KEY = 'pg.stamps.v1', esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const stamps = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } };
  const stamp = (id, extra) => { const s = stamps(); s[id] = { ...(s[id] || {}), done: true, ...(extra || {}) }; try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { } };
  const reset = () => { try { localStorage.removeItem(KEY) } catch { } };
  async function copy(text, btn) {
    let ok = false; try { await navigator.clipboard.writeText(text); ok = true } catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; (btn?.closest('.pgt') || document.body).append(t); t.select(); ok = document.execCommand('copy'); t.remove() }
    if (btn) { const old = btn.dataset.old || btn.textContent; btn.dataset.old = old; btn.textContent = ok ? '已複製' : '請手動選取複製'; clearTimeout(btn._t); btn._t = setTimeout(() => btn.textContent = old, 1800) } return ok;
  }
  let el, back;
  function closeTeacher() { if (!el) return; el.remove(); el = null; removeEventListener('keydown', onKey, true); back?.focus?.(); dispatchEvent(new CustomEvent('pg:teacher', { detail: false })) }
  function onKey(e) { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); closeTeacher() } }
  const PUB = `請把這款改好的遊戲整理成可以單獨發布的資料夾。

1. 在桌面建立一個英文名稱的資料夾，把這款遊戲的檔案，以及它用到的 ../../lib 和 ../../shared 檔案都放進去。
2. 把 index.html 和其他檔案裡的路徑改成新的位置，index.html 要在最外層。
3. 拿掉「回遊樂場」按鈕，還有「給老師」裡連到技術總表的連結，因為新網站沒有那些頁面。
4. 檢查裡面沒有學生姓名、照片、成績或校內不公開的資料。

用到的技術與套件都已經放在 lib 和遊戲資料夾裡，請沿用，不要改成從 CDN 載入，也不要更換版本。

整理好以後，雙擊 index.html 從頭玩一次，確認沒有錯誤、沒有連到外部網站，再告訴我資料夾在哪裡、一共幾個檔案。`;
  function openTeacher(id) {
    const c = (window.PG_CARDS || {})[id]; if (!c) return; closeTeacher(); back = document.activeElement;
    if (document.pointerLockElement) document.exitPointerLock();
    const list = (a, f) => (a || []).map(f).join(''), T = window.TECH, W = T && T.WORKS[id], full = p => T ? T.withTech(id, p) : p;
    el = document.createElement('div'); el.className = 'pgt'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', '給老師');
    el.innerHTML = `<div class="pgt-in"><button class="x" aria-label="關閉">×</button><h2>${esc(c.title)}</h2><p class="meta">${esc((c.subjects || []).join('、'))}｜${esc(c.grade)}｜用到的工具：${esc(c.tool)}</p>
<h3>玩完要能解釋</h3><p class="big">${esc(c.concept)}</p><h3>概念怎麼變成玩法</h3>${c.look ? `<p>${esc(c.look)}</p>` : ''}<p>${esc(c.mechanic)}</p>${c.toolSays ? `<p>${esc(c.toolSays)}</p>` : ''}${c.see ? `<p><button data-see>直接看：${esc(c.see)}</button></p><p>學生玩到結局才會看到這一段。老師示範時可以從這裡直接打開，這一局會重來。</p>` : ''}
${W ? `<h3>用到哪些技術</h3><ul class="tech">${W.uses.map(([k, d]) => `<li><a href="${ROOT}tech/index.html#${k}" target="_blank">${esc(T.by[k].name)}</a><small>${esc(T.by[k].zh)}</small><br>${esc(d)}</li>`).join('')}</ul><p>點名稱可以查它還能做什麼。<a href="${ROOT}tech/index.html" target="_blank">打開技術查詢總表</a></p>` : ''}
<h3>下課前可以問</h3><ol>${list(c.ask, q => `<li>${esc(q)}</li>`)}</ol><h3>怎麼知道學生懂了</h3><p>${esc(c.check)}</p>
<h3>改成你的課</h3><ol class="how"><li>把整個「遊樂場網站」資料夾複製一份，改副本就好。</li><li>用 Codex 或 Claude 的桌面版，打開副本裡的 <b>games／${esc(id)}</b> 資料夾。</li><li>挑一段指令，複製貼上。</li></ol>${list(c.remix, (r, i) => `<details><summary>${esc(r.name)}</summary><pre>${esc(full(r.prompt))}</pre><button data-i="${i}">複製指令</button></details>`)}${W ? `<h3>從零做一款同類型的</h3><p>不改這款遊戲，請 AI 重新做一款「${esc(W.type)}」。先把【我的課】那幾行換成你的內容，再複製。</p><textarea class="nw" rows="14" spellcheck="false" aria-label="從零製作的指令">${esc(T.build(id))}</textarea><button data-new>複製指令</button>` : ''}<h3>做好以後</h3>
<details><summary>改好以後，要發布成網址</summary><pre>${esc(PUB)}</pre><button data-pub>複製指令</button></details>
<h3>資料來源</h3><ul>${list(c.facts, f => `<li>${esc(f.claim)}<br><small>${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.source)}</a>` : esc(f.source)}</small></li>`)}</ul>${c.simplified ? `<h3>簡化與虛構</h3><p>${esc(c.simplified)}</p>` : ''}</div>`;
    document.body.append(el); el.querySelector('.x').onclick = closeTeacher; el.onclick = e => { if (e.target === el) closeTeacher() };
    if (c.see) el.querySelector('[data-see]').onclick = () => { if (location.pathname.includes(`/games/${id}/`)) { location.hash = 'why'; location.reload() } else location.href = `${ROOT}games/${id}/index.html#why` };
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => copy(full(c.remix[b.dataset.i].prompt), b)); el.querySelector('[data-new]') && (el.querySelector('[data-new]').onclick = e => copy(el.querySelector('.nw').value, e.target)); el.querySelector('[data-pub]').onclick = e => copy(PUB, e.target);
    for (const t of ['pointerdown', 'mousedown', 'touchstart', 'wheel', 'click']) el.addEventListener(t, e => e.stopPropagation());
    addEventListener('keydown', onKey, true); el.querySelector('.x').focus(); dispatchEvent(new CustomEvent('pg:teacher', { detail: true }));
  }
  return { stamp, stamps, reset, copy, openTeacher, closeTeacher };
})();
