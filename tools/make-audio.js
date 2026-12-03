// Tạo sẵn mp3 cho phần nghe bằng giọng neural (Microsoft Edge Read Aloud, gói msedge-tts).
// Chạy: cd tools && npm install   (lần đầu)   rồi:  node tools/make-audio.js .   (từ thư mục toeic-web)
// - Mỗi câu thoại / lựa chọn / câu hỏi là 1 file audio/v2/<mã>-<giọng>.mp3, mã = băm(vai + "|" + chữ gốc) giống js/speech.js
//   (lựa chọn Part 1–2: băm(vai + "|" + id nhóm + "|" + chữ) để cả nhóm cùng một giọng).
// - Cắt khoảng lặng đầu/cuối theo mốc thời gian từng từ do dịch vụ trả về (cắt theo frame mp3, không cần ffmpeg).
// - File được cache 1 năm theo tên: đổi cách tạo (giọng, cắt lặng…) thì đổi DIR (v3…) chứ không ghi đè cùng tên.
// - Chỉ tạo file còn thiếu (chạy lại sau khi thêm câu là đủ). Ghi danh sách vào data/audio-map.js.
// - Câu không có mp3 (sửa chữ mà chưa chạy lại tool) thì app tự đọc bằng giọng của trình duyệt.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('./node_modules/msedge-tts');
const root = process.argv[2] || '.';
const DIR = 'audio/v2/', OUT = path.join(root, DIR);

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
const add = (r, raw, v, gid) => { const k = key(r, gid ? gid + '|' + raw : raw); if (!clips.has(k)) clips.set(k, { v, t: strip(raw) }); return clips.get(k).v; };
const letterVoices = new Set();
for (const g of Object.values(T.groups)) {
  if (g.dyn) continue;
  const h = seed(g.id), M = MEN[h % 7], W = WOMEN[(h >>> 3) % 7];
  const cast = { M, W, M2: MEN[(h % 7 + 3) % 7], W2: WOMEN[((h >>> 3) % 7 + 3) % 7], N: (h >>> 6) % 2 ? M : W };
  const q = g.qs[0];
  if (g.script) g.script.forEach(x => add(x[0], x[1], cast[x[0]] != null ? cast[x[0]] : cast.N));
  else if (g.p === 1) q.c.forEach(c => letterVoices.add(add('N', c, cast.N, g.id)));
  else if (g.p === 2) { add('W', q.say, cast.W); q.c.forEach(c => letterVoices.add(add('M', c, cast.M, g.id))); }
  else if (q && q.say) add('W', q.say, cast.W);
  else continue;
  if (g.p === 3 || g.p === 4) g.qs.forEach(x => add('Q', x.q, NARR));
}
// Chữ cái lựa chọn (đọc riêng vì thứ tự lựa chọn được xáo) và “Question 32.” cho chế độ thi như thật
for (const v of letterVoices) for (const L of 'ABCD') clips.set(key('L' + v, L), { v, t: L + '.' });
for (let n = 1; n <= 100; n++) clips.set(key('QN', String(n)), { v: NARR, t: 'Question ' + n + '.' });
// Câu thử loa / thử giọng (T.speech.checks trong js/speech.js)
for (const x of (T.speech && T.speech.checks) || []) add(x.r, x.t, x.r === 'W' ? WOMEN[0] : x.r === 'M' ? MEN[0] : NARR);
// Phát âm từ vựng (từ đơn, không gồm câu ví dụ): 1 giọng Mỹ cố định, mã = băm("N|" + từ) như app gọi speak([{ r: 'N', t: từ }])
const VOC = 8; for (const v of Object.values(T.vocab)) add('N', v.w, VOC);

const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const file = (k, v) => path.join(OUT, k + '-' + v + '.mp3');

// Cắt frame mp3 (MPEG-2 Layer III, 24 kHz: mỗi frame 576 mẫu = 24 ms) ngoài khoảng [từ đầu − 60 ms, từ cuối + 220 ms]
const FR = 576 / 24000;
function trim(buf, words) {
  if (!words.length) return buf;
  const BR = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], SR = [22050, 24000, 16000];
  const fr = []; let i = 0;
  if (buf.slice(0, 3).toString() === 'ID3') i = 10 + ((buf[6] & 127) << 21 | (buf[7] & 127) << 14 | (buf[8] & 127) << 7 | (buf[9] & 127));
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xFF || (buf[i + 1] & 0xE0) !== 0xE0) { i++; continue; }
    const ver = (buf[i + 1] >> 3) & 3, lay = (buf[i + 1] >> 1) & 3;
    if (ver !== 2 || lay !== 1) return buf; // không phải định dạng mong đợi → giữ nguyên
    const len = Math.floor(72 * BR[buf[i + 2] >> 4] * 1000 / SR[(buf[i + 2] >> 2) & 3]) + ((buf[i + 2] >> 1) & 1);
    if (!len) return buf;
    fr.push([i, len]); i += len;
  }
  if (fr.length && /Xing|Info/.test(buf.slice(fr[0][0], fr[0][0] + fr[0][1]).toString('latin1'))) fr.shift(); // khung thông tin (độ dài cũ) bỏ đi
  const a = words[0].Offset / 1e7 - 0.06, w = words[words.length - 1], b = (w.Offset + w.Duration) / 1e7 + 0.22;
  const keep = fr.filter((f, j) => (j + 1) * FR > a && j * FR < b);
  return keep.length > 3 ? Buffer.concat(keep.map(([o, l]) => buf.slice(o, o + l))) : buf;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  // Không cho đổi giọng ở một chỉ số đã dùng trong cùng thư mục (tên file chứa chỉ số giọng, cache 1 năm)
  const mapF = path.join(root, 'data/audio-map.js');
  if (fs.existsSync(mapF)) {
    const m = fs.readFileSync(mapF, 'utf8'), d = (m.match(/TOEIC\.AUDIO_DIR = "([^"]*)"/) || [])[1], vs = (m.match(/TOEIC\.AUDIO_VOICES = (\[.*\]);/) || [])[1];
    if (d === DIR && vs) JSON.parse(vs).forEach((v, i) => { if (VOICES[i] !== v) { console.log('LỖI: giọng số ' + i + ' đã là ' + v + ' – chỉ thêm giọng mới vào cuối, hoặc đổi DIR.'); process.exit(1); } });
  }
  const todo = [...clips].filter(([k, c]) => !fs.existsSync(file(k, c.v)));
  if (process.env.AUDIO_LIMIT) todo.splice(+process.env.AUDIO_LIMIT); // thử nhanh vài đoạn
  console.log('Tổng', clips.size, 'đoạn · cần tạo', todo.length);
  const ttsBy = {};
  const tts = async (v, w) => { const id = v + ':' + w; if (!ttsBy[id]) { const x = new MsEdgeTTS(); await x.setMetadata(VOICES[v], OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, { voiceLocale: VOICES[v].slice(0, 5), wordBoundaryEnabled: true }); ttsBy[id] = x; } return ttsBy[id]; };
  const one = async (k, c, w) => {
    for (let tryN = 0; tryN < 4; tryN++) {
      try {
        const x = await tts(c.v, w);
        const { audioStream, metadataStream } = x.toStream(xml(c.t));
        const md = []; if (metadataStream) metadataStream.on('data', d => md.push(d.toString()));
        const buf = await new Promise((ok, no) => { const ch = []; audioStream.on('data', d => ch.push(d)); audioStream.on('close', () => ok(Buffer.concat(ch))); audioStream.on('error', no); });
        if (buf.length < 500) throw new Error('file quá nhỏ');
        const words = [];
        md.join('').split(/(?<=\})\s*(?=\{)/).forEach(j => { try { (JSON.parse(j).Metadata || []).forEach(m => { if (m.Type === 'WordBoundary') words.push(m.Data); }); } catch (e) {} });
        if (!words.length) throw new Error('không có mốc thời gian từ');
        fs.writeFileSync(file(k, c.v), trim(buf, words.sort((p, q) => p.Offset - q.Offset))); return;
      } catch (e) { delete ttsBy[c.v + ':' + w]; if (tryN === 3) console.log('LỖI', k, c.t.slice(0, 50), e.message); await new Promise(r => setTimeout(r, 1500 * (tryN + 1))); }
    }
  };
  // Mỗi giọng tối đa 4 kết nối (mỗi kết nối ~150 đoạn), chạy tuần tự trong từng kết nối, các kết nối song song
  const byV = {}; todo.forEach(([k, c]) => (byV[c.v] = byV[c.v] || []).push([k, c]));
  const lanes = []; Object.values(byV).forEach(list => { const n = Math.min(4, Math.ceil(list.length / 150)); for (let w = 0; w < n; w++) lanes.push([w, list.filter((_, i) => i % n === w)]); });
  let done = 0;
  await Promise.all(lanes.map(async ([w, list]) => { for (const [k, c] of list) { await one(k, c, w); if (++done % 200 === 0) console.log(done + '/' + todo.length); } }));
  for (const x of Object.values(ttsBy)) try { x.close(); } catch (e) {}
  // Danh sách mp3 đang có
  const have = [...clips].filter(([k, c]) => fs.existsSync(file(k, c.v))).map(([k, c]) => k + ':' + c.v);
  fs.writeFileSync(mapF, '/* Tạo bởi tools/make-audio.js – KHÔNG sửa tay. mã:giọng (file ' + DIR + '<mã>-<giọng>.mp3) */\nTOEIC.AUDIO_DIR = "' + DIR + '";\nTOEIC.AUDIO_VOICES = ' + JSON.stringify(VOICES) + ';\nTOEIC.AUDIO = "' + have.join(' ') + '";\n');
  // Xóa mp3 không còn dùng (câu đã sửa/xóa) để bản deploy không phình ra
  const keep = new Set(have.map(x => x.replace(':', '-') + '.mp3'));
  const old = fs.readdirSync(OUT).filter(f => f.endsWith('.mp3') && !keep.has(f));
  old.forEach(f => fs.unlinkSync(path.join(OUT, f))); if (old.length) console.log('Đã xóa', old.length, 'file không dùng');
  const size = fs.readdirSync(OUT).reduce((s, f) => s + fs.statSync(path.join(OUT, f)).size, 0);
  console.log('Xong:', have.length, '/', clips.size, 'đoạn có mp3 ·', (size / 1048576).toFixed(1), 'MB');
}
main().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
