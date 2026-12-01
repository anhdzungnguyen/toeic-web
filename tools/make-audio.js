// Tạo sẵn mp3 cho phần nghe bằng giọng neural (Microsoft Edge Read Aloud, gói msedge-tts).
// Chạy: cd tools && npm install   (lần đầu)   rồi:  node tools/make-audio.js .   (từ thư mục toeic-web)
// - Mỗi câu thoại / lựa chọn / câu hỏi là 1 file audio/<mã>-<giọng>.mp3, mã = băm(vai + "|" + chữ gốc) giống js/speech.js.
// - Chỉ tạo file còn thiếu (chạy lại sau khi thêm câu là đủ). Ghi danh sách vào data/audio-map.js.
// - Câu không có mp3 (sửa chữ mà chưa chạy lại tool) thì app tự đọc bằng giọng của trình duyệt.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('./node_modules/msedge-tts');
const root = process.argv[2] || '.';
const OUT = path.join(root, 'audio');

// Giọng: nam / nữ, trộn giọng Mỹ, Anh, Úc, Canada như đề thật. Thêm giọng mới thì THÊM VÀO CUỐI (chỉ số giọng nằm trong tên file).
const VOICES = [
  'en-US-ChristopherNeural', // 0: người dẫn đọc câu hỏi Part 3–4 (cố định như đề thật)
  'en-US-AndrewNeural', 'en-US-GuyNeural', 'en-GB-RyanNeural', 'en-AU-WilliamMultilingualNeural', 'en-CA-LiamNeural', 'en-US-BrianNeural', 'en-GB-ThomasNeural', // 1–7 nam
  'en-US-JennyNeural', 'en-US-AriaNeural', 'en-GB-SoniaNeural', 'en-AU-NatashaNeural', 'en-CA-ClaraNeural', 'en-US-EmmaNeural', 'en-GB-LibbyNeural', // 8–14 nữ
];
const MEN = [1, 2, 3, 4, 5, 6, 7], WOMEN = [8, 9, 10, 11, 12, 13, 14], NARR = 0;

// Băm FNV-1a 32 bit trên từng mã UTF-16 – PHẢI giống hệt T.speech.key trong js/speech.js
const key = (r, t) => { let h = 0x811c9dc5; const s = r + '|' + t; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const strip = s => String(s || '').replace(/<[^>]+>/g, '');

// Nạp dữ liệu như validate.js (cả đề nạp sau)
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1].split('?')[0]).filter(s => !s.endsWith('app.js') && !s.includes('audio-map'));
const ctx = { console: { warn() {}, log() {} }, localStorage: { getItem: () => null, setItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
for (const s of srcs) { const f = path.join(root, s); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: s }); }
for (const x of Object.values(ctx.TOEIC.LAZY || {})) for (const s of x.files || []) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
const T = ctx.TOEIC;

// Chọn giọng cho từng nhóm theo id (cố định giữa các lần chạy); người nói thứ hai cùng giới dùng giọng khác
const seed = id => parseInt(key('g', id), 36);
const clips = new Map(); // mã -> { v, t }
const add = (r, raw, v) => { const k = key(r, raw); if (!clips.has(k)) clips.set(k, { v, t: strip(raw) }); return clips.get(k).v; };
const letterVoices = new Set();
for (const g of Object.values(T.groups)) {
  if (g.dyn) continue;
  const h = seed(g.id), M = MEN[h % 7], W = WOMEN[(h >>> 3) % 7];
  const cast = { M, W, M2: MEN[(h % 7 + 3) % 7], W2: WOMEN[((h >>> 3) % 7 + 3) % 7], N: (h >> 6) % 2 ? M : W }; // N giữ “>>” (số âm vẫn ra M) để không đổi giọng file đã tạo
  const q = g.qs[0];
  if (g.script) g.script.forEach(x => add(x[0], x[1], cast[x[0]] != null ? cast[x[0]] : cast.N));
  else if (g.p === 1) q.c.forEach(c => letterVoices.add(add('N', c, cast.N)));
  else if (g.p === 2) { add('W', q.say, cast.W); q.c.forEach(c => letterVoices.add(add('M', c, cast.M))); }
  else if (q && q.say) add('W', q.say, cast.W);
  else continue;
  if (g.p === 3 || g.p === 4) g.qs.forEach(x => add('Q', x.q, NARR));
}
// Chữ cái lựa chọn (đọc riêng vì thứ tự lựa chọn được xáo) và “Question 32.” cho chế độ thi như thật
for (const v of letterVoices) for (const L of 'ABCD') clips.set(key('L' + v, L), { v, t: L + '.' });
for (let n = 1; n <= 100; n++) clips.set(key('QN', String(n)), { v: NARR, t: 'Question ' + n + '.' });

const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const file = (k, v) => path.join(OUT, k + '-' + v + '.mp3');

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const todo = [...clips].filter(([k, c]) => !fs.existsSync(file(k, c.v)));
  console.log('Tổng', clips.size, 'đoạn · cần tạo', todo.length);
  const ttsBy = {};
  const tts = async v => { if (!ttsBy[v]) { const x = new MsEdgeTTS(); await x.setMetadata(VOICES[v], OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, { voiceLocale: VOICES[v].slice(0, 5) }); ttsBy[v] = x; } return ttsBy[v]; };
  const one = async (k, c) => {
    for (let tryN = 0; tryN < 4; tryN++) {
      try {
        const x = await tts(c.v);
        const { audioStream } = x.toStream(xml(c.t));
        const buf = await new Promise((ok, no) => { const ch = []; audioStream.on('data', d => ch.push(d)); audioStream.on('close', () => ok(Buffer.concat(ch))); audioStream.on('error', no); });
        if (buf.length < 500) throw new Error('file quá nhỏ');
        fs.writeFileSync(file(k, c.v), buf); return;
      } catch (e) { delete ttsBy[c.v]; if (tryN === 3) console.log('LỖI', k, c.t.slice(0, 50), e.message); await new Promise(r => setTimeout(r, 1500 * (tryN + 1))); }
    }
  };
  // Mỗi giọng 1 kết nối, chạy tuần tự trong từng giọng, các giọng song song
  const byV = {}; todo.forEach(([k, c]) => (byV[c.v] = byV[c.v] || []).push([k, c]));
  let done = 0;
  await Promise.all(Object.values(byV).map(async list => { for (const [k, c] of list) { await one(k, c); if (++done % 100 === 0) console.log(done + '/' + todo.length); } }));
  for (const x of Object.values(ttsBy)) try { x.close(); } catch (e) {}
  // Danh sách mp3 đang có
  const have = [...clips].filter(([k, c]) => fs.existsSync(file(k, c.v))).map(([k, c]) => k + ':' + c.v);
  fs.writeFileSync(path.join(root, 'data/audio-map.js'), '/* Tạo bởi tools/make-audio.js – KHÔNG sửa tay. mã:giọng (file audio/<mã>-<giọng>.mp3) */\nTOEIC.AUDIO = "' + have.join(' ') + '";\n');
  // Xóa mp3 không còn dùng (câu đã sửa/xóa) để bản deploy không phình ra
  const keep = new Set(have.map(x => x.replace(':', '-') + '.mp3'));
  const old = fs.readdirSync(OUT).filter(f => f.endsWith('.mp3') && !keep.has(f));
  old.forEach(f => fs.unlinkSync(path.join(OUT, f))); if (old.length) console.log('Đã xóa', old.length, 'file không dùng');
  const size = fs.readdirSync(OUT).reduce((s, f) => s + fs.statSync(path.join(OUT, f)).size, 0);
  console.log('Xong:', have.length, '/', clips.size, 'đoạn có mp3 ·', (size / 1048576).toFixed(1), 'MB');
}
main().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
