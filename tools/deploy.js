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

// 2. Phiên bản = thời gian hiện tại + mã commit ngắn (nếu có git)
const d = new Date(), pad = n => String(n).padStart(2, '0');
let ver = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes());
try { ver += '-' + execSync('git rev-parse --short HEAD', { cwd: root }).toString().trim(); } catch (e) {}
const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8'), n = 0;
html = html.replace(/((?:src|href)="(?:js|css|data)\/[^"?]+)(\?v=[^"]*)?"/g, (m, a) => { n++; return a + '?v=' + ver + '"'; });
fs.writeFileSync(file, html);
console.log('✔ Đặt ?v=' + ver + ' cho ' + n + ' file.');

// 3. Deploy
if (process.argv.includes('--dry')) process.exit(0);
run('npx --yes vercel deploy --prod --yes');
