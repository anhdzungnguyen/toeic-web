// Deploy an toàn: (1) kiểm tra dữ liệu, (2) tự đặt ?v= mới cho MỌI thẻ script/link trong index.html,
// (3) deploy lên Vercel (production). File js/css/data được cache 1 năm theo URL, nên bước (2) là bắt buộc.
// Chạy trong thư mục toeic-web:  node tools/deploy.js          (thêm --dry để chỉ đổi ?v=, không deploy)
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const root = path.join(__dirname, '..');
const run = (cmd, opt) => execSync(cmd, Object.assign({ cwd: root, stdio: 'inherit' }, opt || {}));

// 1. Kiểm tra dữ liệu – có lỗi thì dừng
try { run('node tools/validate.js .', { stdio: 'pipe' }); } catch (e) {
  process.stdout.write(String(e.stdout || '')); console.error('\n✖ validate.js báo lỗi – dừng deploy.'); process.exit(1);
}

// 1b. mp3 không nằm trong git (thư mục audio/ sinh bởi tools/make-audio.js) → kiểm tra đủ file trước khi deploy
{
  const m = fs.readFileSync(path.join(root, 'data/audio-map.js'), 'utf8');
  const dir = (m.match(/TOEIC\.AUDIO_DIR = "([^"]*)"/) || [])[1] || 'audio/';
  const list = ((m.match(/TOEIC\.AUDIO = "([^"]*)"/) || [])[1] || '').split(' ').filter(Boolean);
  const miss = list.filter(x => !fs.existsSync(path.join(root, dir, x.replace(':', '-') + '.mp3')));
  if (!list.length || miss.length) { console.error('✖ Thiếu ' + (list.length ? miss.length + '/' + list.length : 'toàn bộ') + ' file mp3 trong ' + dir + ' – chạy: cd tools && npm install && cd .. && node tools/make-audio.js .'); process.exit(1); }
  console.log('✔ Đủ ' + list.length + ' file mp3.');
}

// 2. Phiên bản = thời gian deploy (không gắn mã commit: deploy thường chạy trước khi commit nên mã đó dễ gây nhầm)
const d = new Date(), pad = n => String(n).padStart(2, '0');
const ver = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes());
const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8'), n = 0;
html = html.replace(/((?:src|href)="(?:js|css|data)\/[^"?]+)(\?v=[^"]*)?"/g, (m, a) => { n++; return a + '?v=' + ver + '"'; });
fs.writeFileSync(file, html);
console.log('✔ Đặt ?v=' + ver + ' cho ' + n + ' file.');

// 3. Deploy
if (process.argv.includes('--dry')) process.exit(0);
run('npx --yes vercel deploy --prod --yes');
