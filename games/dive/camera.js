// 鏡頭：影像只在這台電腦的瀏覽器裡辨識，不錄影、不存檔、不上傳，也不會顯示在畫面上。
// 辨識放在 Worker 裡跑，海底畫面才不會卡。file:// 和網站都能用。
window.DiveCamera = (() => {
  let video, stream, worker, busy = false, on = false, handlers = {}, loaded, lastT = 0, slow = 0, using = '', count = 0, tried = 0, cpuMs = 0;
  const here = document.currentScript.src.replace(/[^/]*$/, 'assets/');
  const script = n => new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + n; s.onload = ok; s.onerror = () => no(new Error('讀不到 ' + n)); document.head.append(s) });
  async function unpack(key) { const bin = atob(window[key]); delete window[key]; const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++)u[i] = bin.charCodeAt(i); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
  // 下面這個函式整段在 Worker 裡執行
  function workerMain() {
    const err0 = console.error; console.error = (...a) => /^INFO/.test(String(a[0])) ? 0 : err0(...a);
    let rec, start, mode; const recs = {}, box = { exports: {} }; VISION(box, box.exports); const V = box.exports;
    self.onmessage = async e => {
      const d = e.data;
      try {
        if (d.init) {
          const files = { wasmLoaderPath: '', wasmBinaryPath: URL.createObjectURL(new Blob([d.wasm], { type: 'application/wasm' })) };
          start = delegate => { self.ModuleFactory = LOADER(); return V.GestureRecognizer.createFromOptions(files, { baseOptions: { modelAssetBuffer: new Uint8Array(d.model.slice(0)), delegate }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: .5, minTrackingConfidence: .5 }) };
          mode = d.gpu ? 'GPU' : 'CPU'; try { rec = await start(mode) } catch (x) { mode = d.gpu ? 'CPU' : 'GPU'; rec = await start(mode) } recs[mode] = rec;
          postMessage({ ready: mode });
        } else if (d.swap) {
          try { recs[d.swap] = recs[d.swap] || await start(d.swap); mode = d.swap; rec = recs[mode] } catch { } postMessage({ swapped: mode });
        } else if (rec) {
          const t0 = performance.now(), r = rec.recognizeForVideo(d.frame, d.t); d.frame.close(); const g = r.gestures[0] && r.gestures[0][0];
          postMessage({ mode, hand: r.landmarks[0] ? { lm: r.landmarks[0], w: r.worldLandmarks[0], side: r.handedness[0][0].categoryName, g: g ? g.categoryName : '', gs: g ? g.score : 0 } : null, ms: performance.now() - t0, w: d.w, h: d.h });
        }
      } catch (x) { postMessage({ error: String(x && x.message || x) }) }
    };
  }
  async function load(progress) {
    if (loaded) return loaded; return loaded = (async () => {
      const names = ['mediapipe-loader.js', 'mediapipe-vision.js', 'mediapipe-wasm.js', 'hand-model.js']; let k = 0; await Promise.all(names.map(n => script(n).then(() => progress?.(++k / 5))));
      const [wasm, model] = await Promise.all([unpack('DIVE_MP_WASM'), unpack('DIVE_MP_MODEL')]);
      const src = `const VISION=${window.DIVE_MP_VISION};\nconst LOADER=${window.DIVE_MP_LOADER};\n(${workerMain})();`;
      worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      const mode = await new Promise((ok, no) => { worker.onerror = e => no(new Error(e.message || 'worker')); worker.onmessage = e => e.data.ready ? ok(e.data.ready) : e.data.error && no(new Error(e.data.error)); worker.postMessage({ init: 1, wasm, model, gpu: /[?&]gpu/.test(location.search) }, [wasm, model]) });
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
  return { start, stop, get on() { return on }, get ms() { return slow }, get using() { return using } };
})();
