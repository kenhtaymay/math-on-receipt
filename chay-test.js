'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const duongDan = path.join(__dirname, 'math-on-receipt.html');
const html = fs.readFileSync(duongDan, 'utf8');

const khop = html.match(/<script id="loi-toan">([\s\S]*?)<\/script>/);
if (!khop) {
  console.error('Không tìm thấy <script id="loi-toan"> trong math-on-receipt.html');
  process.exit(2);
}

const boi = { console };
vm.createContext(boi);
try {
  vm.runInContext(khop[1], boi, { filename: 'math-on-receipt.html' });
} catch (e) {
  console.error('Lỗi khi nạp mã:\n' + (e && e.stack ? e.stack : e));
  process.exit(2);
}

const api = boi.__MOR__;
if (!api || typeof api.chayTatCa !== 'function') {
  console.error('Mã không xuất ra globalThis.__MOR__.chayTatCa');
  process.exit(2);
}

const loc = process.argv[2];
const kq = api.chayTatCa(loc);

for (const h of kq.hong) {
  console.log('  HỎNG  ' + h.ten);
  for (const d of h.chiTiet) console.log('         ' + d);
}
console.log('\n' + kq.dat + '/' + kq.tong + ' bài kiểm tra đạt' + (loc ? '  (lọc: ' + loc + ')' : ''));
process.exit(kq.hong.length ? 1 : 0);
