/* Phát âm: ưu tiên mp3 tạo sẵn (giọng neural, tools/make-audio.js); câu chưa có mp3 thì dùng giọng đọc của trình duyệt (Web Speech API) */
(function () {
  'use strict';
  const T = window.TOEIC;
  const S = T.speech = { voices: [], map: {}, ok: 'speechSynthesis' in window, tok: 0 };
  const FEM = /female|samantha|zira|susan|victoria|karen|moira|tessa|fiona|serena|libby|sonia|jenny|aria|hazel|kate|allison|ava|joanna|salli|emma|natasha|catherine|clara|michelle|ana|nova|heera/i;
  const MALE = /(^|[^e])male|daniel|david|mark|alex|fred|george|ryan|guy|thomas|oliver|arthur|aaron|matthew|james|william|christopher|eric|brian|roger|steffan|liam|connor/i;
  // Giọng ưu tiên theo vùng để gần đề thật (Mỹ, Anh, Úc, Canada)
  const pick = (list, re) => list.find(v => re.test(v.lang)) || list[0];

  function load() {
    if (!S.ok) return;
    S.voices = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
    const all = S.voices, f = all.filter(v => FEM.test(v.name)), m = all.filter(v => !FEM.test(v.name) && MALE.test(v.name));
    const W = pick(f, /US/i) || all[0], M = pick(m, /US/i) || all[1] || all[0];
    const W2 = f.find(v => v !== W && /GB|AU|CA|IE/i.test(v.lang)) || f.find(v => v !== W) || W;
    const M2 = m.find(v => v !== M && /GB|AU|CA|IE/i.test(v.lang)) || m.find(v => v !== M) || M;
    const N = all.find(v => v !== W && v !== M && /GB|AU|CA/i.test(v.lang)) || all.find(v => v !== W) || all[0];
    S.map = { W, M, W2, M2, N };
    // Máy ít giọng (vd. Windows chỉ có David/Zira/Mark): người nói thứ hai dùng lại giọng nhưng đổi độ cao để phân biệt
    S.pitch = { W: 1, M: 1, N: 1, W2: W2 === W ? 1.35 : 1, M2: M2 === M ? 0.7 : 1 };
  }

  // Giọng SAPI cục bộ của Windows: Chrome/Edge đổi rate sang thang −10…+10 (làm tròn 10·log10(rate)),
  // nên 0.8–1.2 đều thành 0 và 0.7 chỉ chậm ~10%. Bù bằng lũy thừa để tốc độ thật gần với tốc độ mong muốn.
  const isSapi = v => v && /^Microsoft /i.test(v.name) && !/online|natural/i.test(v.name) && v.localService !== false;
  // Mỗi bậc SAPI = ×3^(1/10). Chọn bậc k gần tốc độ mong muốn nhất rồi lệch thêm 0,3 bậc ra xa 0,
  // để Chrome (cắt phần lẻ) hay Firefox (làm tròn) đều ra đúng bậc k → 0.9× và 1.1× cũng có tác dụng.
  const realRate = (v, r) => {
    if (!isSapi(v) || r === 1) return r;
    const k = Math.max(-10, Math.min(10, Math.round((10 * Math.log(r)) / Math.log(3))));
    return k ? Math.pow(10, (k + (k > 0 ? 0.3 : -0.3)) / 10) : 1;
  };

  // Chia đoạn dài thành từng câu: Chrome hay tự ngắt câu đọc dài hơn ~15 giây.
  // Không ngắt sau Mr. / Ms. / Dr. / St. / a.m. / p.m. / No. / số thập phân.
  const ABBR = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|No|Co|Inc|Ltd|vs|etc|approx|Ave|Rd)\.|\b[ap]\.m\.|\b[A-Z]\.)$/;
  S.split = function (text) {
    // (không dùng lookbehind trong regex để chạy được trên Safari cũ)
    const parts = String(text).match(/[^.!?]+(?:[.!?]+["”']?|$)/g) || [String(text)], out = [];
    parts.forEach(p => {
      const prev = out[out.length - 1];
      // Ghép lại nếu câu trước kết thúc bằng chữ viết tắt, hoặc phần sau không bắt đầu như câu mới (vd. số thập phân 3.5)
      if (prev != null && (ABBR.test(prev.trim()) || !/^\s+["“A-Z]/.test(p))) out[out.length - 1] += p; else out.push(p);
    });
    return out.map(s => s.trim()).filter(Boolean);
  };

  // items: [{ r: 'W'|'M'|'W2'|'M2'|'N', t: 'câu cần đọc', gap: ms nghỉ sau mục này }]
  // opt: { rate (1 = thường, 0.7 = chậm), exam (luôn 1.0×, bỏ qua cài đặt), onstart (khi câu đầu tiên bắt đầu), onend (xong hoặc lỗi, gọi đúng 1 lần) }
  // Đọc tuần tự từng câu (không xếp hết vào hàng đợi) để chèn được khoảng nghỉ và dừng được ngay.
  // Mã mp3 = băm FNV-1a(vai + "|" + chữ gốc) – PHẢI giống tools/make-audio.js
  S.key = (r, t) => { let h = 0x811c9dc5; const s = r + '|' + t; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  let AMAP = null;
  const amap = () => { if (!AMAP) { AMAP = {}; String(T.AUDIO || '').split(' ').forEach(x => { const p = x.split(':'); if (p[1]) AMAP[p[0]] = p[1]; }); } return AMAP; };
  // Danh sách file mp3 cho 1 mục; null nếu thiếu (→ đọc bằng trình duyệt)
  // it.k: mã riêng (lựa chọn Part 1–2, câu hỏi), it.let: chữ cái đọc trước lựa chọn, it.num: số câu “Question 32.”
  const clipsOf = it => {
    const m = amap(), k = it.k || S.key(it.r || 'N', it.t), v = m[k]; if (v == null) return null;
    const out = [];
    if (it.num) { const n = S.key('QN', String(it.num)); if (m[n] == null) return null; out.push(n + '-' + m[n]); }
    if (it.let) { const l = S.key('L' + v, it.let); if (m[l] == null) return null; out.push(l + '-' + v); }
    out.push(k + '-' + v); return out;
  };
  S.mp3On = () => !(T.D && T.D.settings && T.D.settings.voice === 'browser') && !!T.AUDIO && typeof Audio !== 'undefined';
  // Câu thử loa / thử giọng: có mp3 riêng (tools/make-audio.js đọc danh sách này) – bấm thử loa cũng mở khóa audio trên iPhone
  S.checks = [{ r: 'N', t: 'Hello! Welcome to your TOEIC course.' }, { r: 'N', t: 'This is a sound check. Can you hear me clearly?' },
    { r: 'W', t: 'Excuse me, where is the meeting room?' }, { r: 'M', t: "It's on the third floor, next to the elevator." }, { r: 'N', t: 'Thank you for listening.' }];

  S.speak = function (items, opt) {
    opt = opt || {};
    const tok = ++S.tok;
    let ended = false, started = false;
    const end = () => { if (!ended) { ended = true; if (opt.onend) opt.onend(); } };
    if (typeof items === 'string') items = [{ t: items }];
    const base0 = opt.exam ? 1 : (opt.rate || 1) * ((T.D && T.D.settings.rate) || 1);
    if (S.au) try { S.au.pause(); } catch (e) {}
    // mp3: chỉ dùng khi mọi mục đều có file (không trộn giọng giữa chừng)
    const files = S.mp3On() ? items.map(clipsOf) : null;
    if (files && files.every(Boolean)) {
      try { if (S.ok && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); } catch (e) {}
      const au = S.au || (S.au = new Audio()), slow = base0 < 0.9;
      const list = [];
      // File đã cắt khoảng lặng (còn ~60 ms đầu, ~220 ms cuối) nên khoảng nghỉ dùng đúng giá trị gap
      items.forEach((it, i) => files[i].forEach((f, j) => list.push({ f, ii: i, gap: j < files[i].length - 1 ? 0 : (it.gap != null ? it.gap : 300) + (slow ? 500 : 0) })));
      const dir = T.AUDIO_DIR || 'audio/', url = f => dir + f + '.mp3';
      let i = 0, fell = false, last = Date.now(), waiting = false, dog = null;
      const stopDog = () => { if (dog) clearInterval(dog); dog = null; };
      // Lỗi tải / phát, hoặc một đoạn kẹt (mạng chậm) quá 8 giây: đọc phần còn lại bằng giọng trình duyệt
      const fallback = () => { stopDog(); if (fell || tok !== S.tok) return; fell = true; au.onended = au.onerror = au.onplaying = au.ontimeupdate = null; try { au.pause(); au.removeAttribute('src'); } catch (e) {} const at = list[Math.max(0, i - 1)]; ttsRun(items.slice(at ? at.ii : 0), opt, tok, end, () => started, v => (started = v)); };
      const next = () => {
        waiting = false;
        if (tok !== S.tok) return stopDog();
        if (i >= list.length) { stopDog(); return end(); }
        const it = list[i++];
        last = Date.now();
        // S.unlocked: thẻ audio đã phát được 1 lần (iPhone cho các đoạn sau tự phát)
        au.onplaying = () => { last = Date.now(); S.unlocked = true; if (!started) { started = true; if (opt.onstart) opt.onstart(); } };
        au.ontimeupdate = () => { last = Date.now(); };
        au.onended = () => { if (tok === S.tok) { waiting = true; setTimeout(next, it.gap); } };
        au.onerror = fallback;
        au.src = url(it.f);
        au.playbackRate = base0; au.defaultPlaybackRate = base0;
        const p = au.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'AbortError') return; fallback(); });
        if (list[i] && window.fetch) fetch(url(list[i].f)).catch(() => {}); // tải trước đoạn kế tiếp
      };
      next();
      dog = setInterval(() => { if (tok !== S.tok || fell) return stopDog(); if (!waiting && Date.now() - last > 8000) fallback(); }, 1000);
      return;
    }
    ttsRun(items, opt, tok, end, () => started, v => (started = v));
  };

  function ttsRun(items, opt, tok, end, isStarted, setStarted) {
    if (!S.ok) { if (T.toast) T.toast('Trình duyệt này không hỗ trợ đọc tiếng Anh. Hãy dùng Chrome, Edge hoặc Safari.'); end(); return; }
    if (!S.voices.length) load();
    const base = opt.exam ? 1 : (opt.rate || 1) * ((T.D && T.D.settings.rate) || 1);
    const slow = !opt.exam && base < 0.9;
    // Chế độ chậm: ngắt thêm ở dấu phẩy / chấm phẩy và nghỉ lâu hơn giữa các cụm
    const list = [];
    items.forEach(it => {
      const sents = S.split(it.t);
      sents.forEach((t, k) => {
        const chunks = slow ? t.replace(/([,;:])\s+/g, '$1\n').split('\n').filter(Boolean) : [t];
        chunks.forEach((c, j) => list.push({ r: it.r, t: c, gap: j < chunks.length - 1 ? 350 : k < sents.length - 1 ? (slow ? 600 : 150) : (it.gap != null ? it.gap : (slow ? 700 : 300)) }));
      });
    });
    let i = 0;
    const next = () => {
      if (tok !== S.tok) return;
      if (i >= list.length) return end();
      const it = list[i++], v = S.map[it.r || 'N'];
      const u = new SpeechSynthesisUtterance(it.t);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = realRate(v, base);
      u.pitch = (S.pitch && S.pitch[it.r || 'N']) || 1;
      u.onstart = () => { if (!isStarted()) { setStarted(true); if (opt.onstart) opt.onstart(); } };
      u.onend = () => { if (tok === S.tok) setTimeout(next, it.gap || 0); };
      u.onerror = e => { if (tok !== S.tok) return; if (e && (e.error === 'interrupted' || e.error === 'canceled')) return end(); setTimeout(next, 0); };
      speechSynthesis.speak(u);
    };
    let busy = false;
    try { busy = speechSynthesis.speaking || speechSynthesis.pending; if (busy) speechSynthesis.cancel(); } catch (e) {}
    // Safari (iPhone) chỉ cho đọc khi lệnh xuất phát trực tiếp từ lần chạm → nếu không có gì đang đọc thì đọc ngay;
    // còn đang đọc thì phải chờ một chút sau cancel() (Chrome bỏ qua câu nói ngay sau cancel).
    if (busy) setTimeout(next, 80); else next();
    // Sau 8 giây vẫn chưa phát được → hủy hẳn hàng đợi (tránh trường hợp phát muộn sau khi đã cho bấm lại = nghe 2 lần)
    setTimeout(() => { if (!isStarted() && tok === S.tok) { S.tok++; try { speechSynthesis.cancel(); } catch (e) {} end(); } }, 8000);
  }
  S.stop = () => { S.tok++; if (S.au) try { S.au.pause(); } catch (e) {} if (S.ok) try { speechSynthesis.cancel(); } catch (e) {} };

  if (S.ok) { load(); speechSynthesis.onvoiceschanged = load; }
})();
