// 鏡頭：影像只在玩的人自己的瀏覽器裡辨識，不錄影、不存檔、不上傳，也不會顯示在畫面上。
// 辨識優先放在 Worker 裡跑，海底畫面才不會卡；Worker 跑不動就改在頁面上跑。file:// 和網站都能用。
window.DiveCamera = (() => {
  let video, stream, worker, busy = false, on = false, handlers = {}, loaded, lastT = 0, slow = 0, using = '', where = '', count = 0, tried = 0, cpuMs = 0;
  const here = document.currentScript.src.replace(/[^/]*$/, 'assets/');
  const script = n => new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + n; s.onload = ok; s.onerror = () => no(new Error('讀不到 ' + n)); document.head.append(s) });
  async function unpack(key) { const bin = atob(window[key]); delete window[key]; const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++)u[i] = bin.charCodeAt(i); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
  // 辨識本體。平常整段放進 Worker 執行，不行的瀏覽器才直接在頁面上執行。回傳「收到訊息要做什麼」
  function engine(VISION, LOADER, post, canvas) {
    let rec, start, mode; const recs = {}, box = { exports: {} }; VISION(box, box.exports); const V = box.exports;
    return async d => {
      try {
        if (d.init) {
          const files = { wasmLoaderPath: '', wasmBinaryPath: URL.createObjectURL(new Blob([d.wasm], { type: 'application/wasm' })) };
          start = async delegate => {
            self.ModuleFactory = LOADER();
            // canvas 一定要自己給：不給的話，套件會看瀏覽器名稱決定怎麼畫，iPhone 的 Chrome 和 LINE 會被認錯，在 Worker 裡就出錯（實機遇過）
            const r = await V.GestureRecognizer.createFromOptions(files, { canvas: canvas(), baseOptions: { modelAssetBuffer: new Uint8Array(d.model.slice(0)), delegate }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: .5, minTrackingConfidence: .5 });
            const blank = await createImageBitmap(new ImageData(64, 64)); // 先認一張空白圖，確定真的跑得動才算準備好
            try { r.recognizeForVideo(blank, 1) } catch (x) { try { r.close() } catch { } throw x } finally { blank.close() } return r;
          };
          mode = d.gpu ? 'GPU' : 'CPU'; try { rec = await start(mode) } catch (x) { mode = d.gpu ? 'CPU' : 'GPU'; try { rec = await start(mode) } catch { throw x } } recs[mode] = rec;
          post({ ready: mode });
        } else if (d.swap) {
          try { recs[d.swap] = recs[d.swap] || await start(d.swap); mode = d.swap; rec = recs[mode] } catch { } post({ swapped: mode });
        } else if (rec) {
          const t0 = performance.now(), r = rec.recognizeForVideo(d.frame, d.t); d.frame.close(); const g = r.gestures[0] && r.gestures[0][0];
          post({ mode, hand: r.landmarks[0] ? { lm: r.landmarks[0], w: r.worldLandmarks[0], side: r.handedness[0][0].categoryName, g: g ? g.categoryName : '', gs: g ? g.score : 0 } : null, ms: performance.now() - t0, w: d.w, h: d.h });
        }
      } catch (x) { post({ error: String(x && x.message || x) }) }
    };
  }
  // 辨識放在哪裡跑：worker 在背景（畫面比較順），page 直接在頁面上
  const PLACE = {
    worker() {
      if (typeof OffscreenCanvas === 'undefined') throw new Error('沒有 OffscreenCanvas');
      const src = `const err0 = console.error; console.error = (...a) => /^INFO/.test(String(a[0])) ? 0 : err0(...a);\nconst run = (${engine})(${window.DIVE_MP_VISION}, ${window.DIVE_MP_LOADER}, m => postMessage(m), () => new OffscreenCanvas(1, 1));\nself.onmessage = e => run(e.data);`;
      return new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    },
    page() { const w = { terminate() { } }, run = engine(window.DIVE_MP_VISION, window.DIVE_MP_LOADER, m => w.onmessage({ data: m }), () => document.createElement('canvas')); w.postMessage = d => { setTimeout(run, 0, d) }; return w },
  };
  async function load(progress) {
    if (loaded) return loaded; return loaded = (async () => {
      const names = ['mediapipe-loader.js', 'mediapipe-vision.js', 'mediapipe-wasm.js', 'hand-model.js']; let k = 0; await Promise.all(names.map(n => script(n).then(() => progress?.(++k / 5))));
      const [wasm, model] = await Promise.all([unpack('DIVE_MP_WASM'), unpack('DIVE_MP_MODEL')]), why = []; let mode;
      for (const at of /[?&]page/.test(location.search) ? ['page'] : ['worker', 'page']) {
        try {
          worker = null; worker = PLACE[at]();
          mode = await new Promise((ok, no) => { setTimeout(no, 40000, new Error('等太久沒有回應')); worker.onerror = e => no(new Error(e.message || 'worker')); worker.onmessage = e => e.data.ready ? ok(e.data.ready) : e.data.error && no(new Error(e.data.error)); worker.postMessage({ init: 1, wasm, model, gpu: /[?&]gpu/.test(location.search) }) });
          where = at; break;
        } catch (e) { why.push(at + '：' + (e && e.message || e)); worker?.terminate() }
      }
      if (!mode) throw new Error(why.join('；'));
      worker.onmessage = e => { const d = e.data; if (d.swapped) { using = d.swapped; count = 0; slow = 0; return } busy = false; if (d.error) { handlers.error?.(d.error); return } slow = slow ? slow * .88 + d.ms * .12 : d.ms; count++; tune(); if (on) handlers.hand?.(d.hand, performance.now(), d.w / d.h) }; progress?.(1); return using = mode;
    })().catch(e => { loaded = null; throw e });
  }
  // 先用處理器：海底畫面已經佔住顯示卡，兩邊搶會讓辨識慢到一兩秒一次（實測）。
  // 處理器太慢才試顯示卡，沒有比較快就換回來。只試一輪，不會來回跳
  function tune() {
    if (!tried && using === 'CPU' && count > 16 && slow > 90) { cpuMs = slow; tried = 1; worker.postMessage({ swap: 'GPU' }) }
    else if (tried === 1 && using === 'GPU' && (count > 14 || (count > 2 && slow > cpuMs * 2))) { tried = 2; if (slow > cpuMs * .9) worker.postMessage({ swap: 'CPU' }) }
  }
  async function start(h, progress) {
    handlers = h; if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('沒有鏡頭功能'), { name: 'NotSupportedError' });
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user', frameRate: { ideal: 30 } } });
    try { video = video || Object.assign(document.createElement('video'), { muted: true, playsInline: true }); video.srcObject = stream; await video.play(); const mode = await load(progress); on = true; stream.getVideoTracks()[0].addEventListener('ended', () => on && handlers.lost?.()); pump(); return mode } catch (e) { stop(); throw e }
  }
  async function pump() {
    if (!on) return; const now = performance.now();
    if (!busy && !document.hidden && video.readyState >= 2 && now - lastT > Math.max(36, slow * 1.2)) { busy = true; lastT = now; try { const f = await createImageBitmap(video); worker.postMessage({ frame: f, t: now, w: video.videoWidth, h: video.videoHeight }, [f]) } catch { busy = false } }
    setTimeout(pump, 12);
  }
  function stop() { on = false; busy = false; stream?.getTracks().forEach(t => t.stop()); stream = null; if (video) video.srcObject = null }
  return { start, stop, get on() { return on }, get ms() { return slow }, get using() { return using }, get where() { return where } };
})();
