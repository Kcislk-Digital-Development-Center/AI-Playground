// 讀取老師填好的 Word 準備單（.docx），檔案只在這台電腦的瀏覽器裡處理，不會上傳。
// 用法：const rows = await PGDocx.rows(file)  → [[左欄, 右欄, …], …]；PGDocx.get(rows, '場景名稱') → 右欄文字
window.PGDocx = (() => {
  async function entry(buf, name) {
    const v = new DataView(buf), u = new Uint8Array(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('這不是 Word 的 .docx 檔');
    let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true), D = new TextDecoder();
    for (let i = 0; i < n; i++) { const m = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true); if (D.decode(u.subarray(p + 46, p + 46 + nl)) === name) { const s = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), data = u.slice(s, s + cs); if (!m) return D.decode(data); return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() } p += 46 + nl + xl + cl }
    throw new Error('檔案裡找不到文字內容');
  }
  const kids = (el, tag) => [...el.children].filter(c => c.localName === tag);
  async function rows(file) {
    if (!/\.docx$/i.test(file.name)) throw new Error('請選擇 .docx 檔（Word 準備單）'); const xml = new DOMParser().parseFromString(await entry(await file.arrayBuffer(), 'word/document.xml'), 'application/xml'), out = [];
    for (const t of xml.getElementsByTagName('w:tbl')) for (const r of kids(t, 'tr')) out.push(kids(r, 'tc').map(c => [...c.getElementsByTagName('w:p')].map(p => [...p.getElementsByTagName('w:t')].map(x => x.textContent).join('')).join('\n').trim())); return out;
  }
  const norm = s => String(s).replace(/[\s（）()：:]/g, ''); const get = (rs, label) => { const r = rs.find(r => r.length === 2 && norm(r[0]).startsWith(norm(label))); return r ? r[1].trim() : '' }; // 只看第一個符合的欄位：準備單後面還有填寫範例，不能抓到範例的內容
  return { rows, get };
})();
