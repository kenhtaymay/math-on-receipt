# Toán trên giấy in nhiệt — Kế hoạch triển khai Giai đoạn 1

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng toàn bộ khung ứng dụng (sinh đề, hiển thị, in 58mm, tự kiểm tra) cùng 22 bộ sinh đề của lớp 1, 2, 3.

**Architecture:** Một file `math-on-receipt.html` tự chứa, chia thành 7 khối mã có ranh giới rõ ràng bên trong một thẻ `<script id="loi-toan">`. Bộ sinh đề là hàm thuần trả về giá trị có cấu trúc, tách hẳn khỏi khâu dựng DOM, nhờ đó chạy và kiểm tra được trong Node mà không cần trình duyệt. Bộ tự kiểm tra được viết một lần, chạy được ở cả hai nơi: `node chay-test.js` cho vòng lặp TDD, và `?test=1` trong trình duyệt cho phần đo tràn khổ giấy.

**Tech Stack:** JavaScript thuần (ES2020), HTML, CSS. Không thư viện, không bước build, không phụ thuộc npm. Node v24 chỉ dùng để chạy test lúc phát triển.

**Spec:** `docs/superpowers/specs/2026-07-28-math-on-receipt-design.md`

## Global Constraints

Mọi task đều phải tuân thủ những ràng buộc dưới đây.

- **Sản phẩm giao ra là đúng một file `math-on-receipt.html`.** Nhấp đúp mở được, không cần máy chủ, không cần internet. `chay-test.js` là công cụ chỉ dùng lúc phát triển; xóa nó đi ứng dụng vẫn chạy.
- **Không lưu trữ gì:** không `localStorage`, không `sessionStorage`, không cookie, không cơ sở dữ liệu, không gọi mạng.
- **Đáp án không bao giờ được in ra giấy.** Mọi phần tử chứa đáp án mang class `khong-in`.
- Toàn bộ chữ hiển thị cho người dùng là **tiếng Việt**. Tên biến, tên hàm, tên file cũng đặt bằng tiếng Việt không dấu hoặc có dấu theo mẫu đã dùng trong plan này.
- Ký hiệu toán theo SGK Việt Nam: dấu thập phân là **dấu phẩy**; phân cách hàng nghìn là **khoảng trắng không ngắt** ` `; phép chia dùng **dấu hai chấm** `:`; phép nhân số học dùng `×`; dấu trừ dùng **dấu trừ toán học** `−` (U+2212), không dùng gạch nối ASCII.
- Khổ in: `@page { size: 58mm auto; margin: 0 }`, bề rộng nội dung 48mm, cỡ chữ 11px, khai báo qua biến CSS `--kho-in` và `--co-chu`.
- Giá trị mặc định: số bài 20 (khoảng hợp lệ 1–50); số dòng kẻ theo lớp — lớp 1–2 là 3, lớp 3–5 là 6, lớp 6–7 là 8, lớp 8–9 là 10 (khoảng hợp lệ 0–15).
- Mỗi task kết thúc bằng một commit. Dùng `git commit` không kèm cờ `-c`, để commit mang danh tính đã cấu hình sẵn của repo.
- `node chay-test.js` phải **đạt hết** trước mỗi commit.

## Cấu trúc file

| File | Trách nhiệm |
|---|---|
| `math-on-receipt.html` | Toàn bộ sản phẩm. Bên trong chia 7 khối, mỗi khối mở đầu bằng một dòng bình luận phân giới. |
| `chay-test.js` | Công cụ phát triển. Trích khối `<script id="loi-toan">` khỏi file HTML, chạy trong `vm` của Node, in kết quả, trả mã thoát 0 (đạt) / 1 (có bài hỏng) / 2 (không chạy được bộ test). |

Bảy khối bên trong `<script id="loi-toan">`, theo đúng thứ tự này:

| Khối | Tên | Nội dung |
|---|---|---|
| `[1]` | `rng` | `taoRng(hat)` — sinh số ngẫu nhiên, có hạt giống để test tái lập được |
| `[2]` | `soHoc` | `coNho`, `coMuon`, `dinhDangSo` |
| `[3]` | `kieuGiaTri` | Giai đoạn 1 chỉ có `chuoiHoa`. Các kiểu `Frac`, `Poly`, `Can` thuộc giai đoạn sau |
| `[4]` | `boSinh` | Sổ đăng ký + 22 bộ sinh đề của lớp 1–3 |
| `[5]` | `render` | Dựng DOM từ giá trị có cấu trúc |
| `[6]` | `ui` | Form, chọn đề, hiển thị hai cột, nút in |
| `[7]` | `tuKiemTra` | Định nghĩa bài kiểm tra, bộ chạy, trang `?test=1` |

Cuối khối `[7]` xuất API ra `globalThis.__MOR__` để Node lấy được, và khởi động giao diện chỉ khi có DOM:

```js
globalThis.__MOR__ = { /* … xem dòng xuất đầy đủ ở Task 13; danh sách lớn dần qua từng task … */ };
if (typeof document !== 'undefined') khoiDongGiaoDien();
```

---

### Task 1: Bộ khung file HTML và trình chạy test bằng Node

Task này dựng hai file rỗng-nhưng-chạy-được và chứng minh vòng lặp TDD hoạt động, trước khi viết bất kỳ logic toán nào.

**Files:**
- Create: `math-on-receipt.html`
- Create: `chay-test.js`

**Interfaces:**
- Consumes: không có
- Produces:
  - `baiKiemTra(ten: string, ham: () => string[]): void` — đăng ký một bài kiểm tra. Hàm trả mảng chuỗi lỗi; mảng rỗng nghĩa là đạt.
  - `chayTatCa(loc?: string): { tong: number, dat: number, hong: Array<{ten: string, chiTiet: string[]}> }`
  - `globalThis.__MOR__` — đối tượng xuất API

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Tạo `math-on-receipt.html` với nội dung sau. Lưu ý bài kiểm tra `khung: bộ chạy hoạt động` cố tình khẳng định `1 + 1 === 3` để chứng minh trình chạy thật sự phát hiện được lỗi.

```html
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Toán trên giấy in nhiệt</title>
<style>
:root { --kho-in: 48mm; --co-chu: 11px; }
</style>
</head>
<body>
<div id="goc"></div>

<script id="loi-toan">
'use strict';

/* ================= [7] tuKiemTra ================= */

const boKiemTra = [];

function baiKiemTra(ten, ham) {
  boKiemTra.push({ ten, ham });
}

function chayTatCa(loc) {
  const chon = loc ? boKiemTra.filter(b => b.ten.includes(loc)) : boKiemTra;
  const hong = [];
  let dat = 0;
  for (const b of chon) {
    let chiTiet;
    try {
      chiTiet = b.ham();
    } catch (e) {
      chiTiet = ['ném lỗi: ' + (e && e.stack ? e.stack : e)];
    }
    if (!chiTiet || chiTiet.length === 0) dat++;
    else hong.push({ ten: b.ten, chiTiet });
  }
  return { tong: chon.length, dat, hong };
}

baiKiemTra('khung: bộ chạy hoạt động', () => {
  const loi = [];
  if (1 + 1 !== 3) loi.push('1 + 1 phải bằng 3');
  return loi;
});

globalThis.__MOR__ = { baiKiemTra, chayTatCa };
</script>
</body>
</html>
```

Tạo `chay-test.js`:

```js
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
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js`

Kỳ vọng: in ra `HỎNG  khung: bộ chạy hoạt động` kèm dòng `1 + 1 phải bằng 3`, tổng kết `0/1 bài kiểm tra đạt`, mã thoát 1.

Kiểm tra mã thoát: `node chay-test.js; echo "ma thoat: $?"` phải in `ma thoat: 1`.

- [ ] **Step 3: Sửa cho đạt**

Trong `math-on-receipt.html`, sửa bài kiểm tra thành khẳng định đúng:

```js
baiKiemTra('khung: bộ chạy hoạt động', () => {
  const loi = [];
  if (1 + 1 !== 2) loi.push('1 + 1 phải bằng 2');
  return loi;
});
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js; echo "ma thoat: $?"`

Kỳ vọng: `1/1 bài kiểm tra đạt`, `ma thoat: 0`.

- [ ] **Step 5: Kiểm tra file HTML mở được bằng trình duyệt**

Mở `math-on-receipt.html` bằng cách nhấp đúp. Kỳ vọng: trang trắng, không có lỗi trong bảng điều khiển của trình duyệt.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html chay-test.js
git commit -m "Dựng khung file HTML và trình chạy test bằng Node"
```

---

### Task 2: Khối [1] rng — bộ sinh số ngẫu nhiên có hạt giống

**Files:**
- Modify: `math-on-receipt.html` — thêm khối `[1]` phía trên khối `[7]`

**Interfaces:**
- Consumes: `baiKiemTra` (Task 1)
- Produces:
  - `taoRng(hat?: number)` trả về `{ ke(): number, nguyen(a, b): number, chon(mang): any, xocXao(mang): any[] }`
  - `nguyen(a, b)` bao gồm cả hai đầu mút a và b
  - Không truyền `hat` thì dùng `Math.random`; truyền `hat` thì dãy số tái lập được y hệt

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`, ngay sau bài kiểm tra `khung: bộ chạy hoạt động`:

```js
baiKiemTra('rng: nguyen() nằm trọn trong khoảng và phủ hết khoảng', () => {
  const loi = [];
  const r = taoRng(1);
  const daGap = new Set();
  for (let i = 0; i < 2000; i++) {
    const v = r.nguyen(3, 7);
    if (!Number.isInteger(v)) { loi.push('trả về số không nguyên: ' + v); break; }
    if (v < 3 || v > 7) { loi.push('trả về ' + v + ' ngoài khoảng [3, 7]'); break; }
    daGap.add(v);
  }
  for (const v of [3, 4, 5, 6, 7]) {
    if (!daGap.has(v)) loi.push('không bao giờ sinh ra ' + v);
  }
  return loi;
});

baiKiemTra('rng: cùng hạt giống cho cùng dãy số', () => {
  const loi = [];
  const a = taoRng(12345);
  const b = taoRng(12345);
  for (let i = 0; i < 200; i++) {
    const x = a.nguyen(0, 1000000);
    const y = b.nguyen(0, 1000000);
    if (x !== y) { loi.push('lệch ở bước ' + i + ': ' + x + ' vs ' + y); break; }
  }
  return loi;
});

baiKiemTra('rng: hạt giống khác nhau cho dãy số khác nhau', () => {
  const loi = [];
  const a = taoRng(1);
  const b = taoRng(2);
  let giong = 0;
  for (let i = 0; i < 50; i++) {
    if (a.nguyen(0, 1000000) === b.nguyen(0, 1000000)) giong++;
  }
  if (giong > 5) loi.push('hai hạt giống khác nhau cho ' + giong + '/50 giá trị trùng');
  return loi;
});

baiKiemTra('rng: hạt giống 0 vẫn chạy được', () => {
  const loi = [];
  const r = taoRng(0);
  const daGap = new Set();
  for (let i = 0; i < 100; i++) daGap.add(r.nguyen(0, 99));
  if (daGap.size < 20) loi.push('hạt giống 0 bị kẹt, chỉ sinh ra ' + daGap.size + ' giá trị khác nhau');
  return loi;
});

baiKiemTra('rng: rút đầu tiên từ các hạt giống liên tiếp phải phân bố đều', () => {
  const loi = [];
  const dem = {};
  for (let hat = 1; hat <= 1000; hat++) {
    const v = taoRng(hat).nguyen(1, 9);
    dem[v] = (dem[v] || 0) + 1;
  }
  const soGiaTri = Object.keys(dem).length;
  if (soGiaTri < 9) loi.push('rút đầu tiên chỉ phủ được ' + soGiaTri + '/9 giá trị');
  for (const v of Object.keys(dem)) {
    if (dem[v] > 250) loi.push('giá trị ' + v + ' chiếm ' + dem[v] + '/1000 rút đầu tiên, ngưỡng là 250');
  }
  return loi;
});

baiKiemTra('rng: rút đầu tiên phải đổi được cả hai nhánh của nguyen(0, 1)', () => {
  const loi = [];
  let so0 = 0, so1 = 0;
  for (let hat = 1; hat <= 2000; hat++) {
    if (taoRng(hat).nguyen(0, 1) === 0) so0++; else so1++;
  }
  if (so0 === 0 || so1 === 0) {
    loi.push('rút đầu tiên luôn cho cùng một nhánh: ' + so0 + ' số 0, ' + so1 + ' số 1');
  } else if (so0 < 700 || so1 < 700) {
    loi.push('hai nhánh lệch nặng: ' + so0 + ' số 0, ' + so1 + ' số 1 — mỗi bên cần ít nhất 700/2000');
  }
  return loi;
});

baiKiemTra('rng: chon() luôn trả về phần tử của mảng và phủ hết mảng', () => {
  const loi = [];
  const r = taoRng(7);
  const mang = ['a', 'b', 'c'];
  const daGap = new Set();
  for (let i = 0; i < 300; i++) {
    const v = r.chon(mang);
    if (!mang.includes(v)) { loi.push('trả về phần tử lạ: ' + v); break; }
    daGap.add(v);
  }
  if (daGap.size !== 3) loi.push('chỉ phủ được ' + daGap.size + '/3 phần tử');
  return loi;
});

baiKiemTra('rng: xocXao() giữ nguyên tập phần tử và không sửa mảng gốc', () => {
  const loi = [];
  const r = taoRng(9);
  const goc = [1, 2, 3, 4, 5, 6, 7, 8];
  const xao = r.xocXao(goc);
  if (goc.join(',') !== '1,2,3,4,5,6,7,8') loi.push('mảng gốc bị sửa: ' + goc.join(','));
  if (xao.length !== goc.length) loi.push('độ dài lệch: ' + xao.length);
  if (xao.slice().sort((x, y) => x - y).join(',') !== '1,2,3,4,5,6,7,8')
    loi.push('tập phần tử bị đổi: ' + xao.join(','));
  let coDoiChoIt = false;
  for (let i = 0; i < 20; i++) {
    if (taoRng(i + 1).xocXao(goc).join(',') !== goc.join(',')) { coDoiChoIt = true; break; }
  }
  if (!coDoiChoIt) loi.push('xocXao không bao giờ đổi thứ tự');
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js rng:`

Kỳ vọng: cả 8 bài đều HỎNG với thông báo `ném lỗi: ReferenceError: taoRng is not defined`.

Hai bài cuối — `rút đầu tiên ... phân bố đều` và `rút đầu tiên ... cả hai nhánh` — là bài chống tái
phát, đừng bỏ. Sáu bài đầu đều rút **nhiều lần từ ít hạt giống**, nên không bài nào thấy được lỗi
tương quan hạt giống. Hai bài này làm ngược lại: rút **đúng một lần từ rất nhiều hạt giống liên
tiếp** — đúng cách mà 22 bộ sinh đề ở Task 5–8 sẽ dùng. Một bản cài đặt trộn chậm sẽ đạt sáu bài đầu
và trượt thẳng hai bài này.

- [ ] **Step 3: Viết phần cài đặt tối thiểu**

Thêm khối `[1]` vào `math-on-receipt.html`, đặt ngay sau `'use strict';` và **trước** khối `[7]`:

```js
/* ================= [1] rng ================= */

function taoRng(hat) {
  let s = hat >>> 0;
  const ke = (hat === undefined)
    ? Math.random
    : function () {
        s = (s + 0x6D2B79F5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
  return {
    ke,
    nguyen(a, b) { return a + Math.floor(ke() * (b - a + 1)); },
    chon(mang) { return mang[this.nguyen(0, mang.length - 1)]; },
    xocXao(mang) {
      const m = mang.slice();
      for (let i = m.length - 1; i > 0; i--) {
        const j = this.nguyen(0, i);
        const t = m[i]; m[i] = m[j]; m[j] = t;
      }
      return m;
    }
  };
}
```

**Vì sao mulberry32 chứ không phải xorshift.** Cách dùng của dự án này rất đặc thù: mỗi ca kiểm tra
tạo một bộ sinh mới bằng `taoRng(i + 1)` rồi chỉ đọc vài rút **đầu tiên**. Xorshift cần chạy vài vòng
mới trộn đủ, nên với hạt giống nhỏ liên tiếp, rút đầu tiên của nó gần như tỉ lệ thuận với hạt giống.
Đo thực tế trên bản xorshift: `nguyen(1, 9)` trả về `1` ở cả **1000/1000** hạt giống, và `nguyen(0, 1)`
trả về `0` ở cả **2000/2000** hạt giống. Bộ sinh đề nào chọn nhánh bằng `r.nguyen(0, 1)` — như
`l1-cong-tru-pv20` và `l2-cong-tru-1000` — sẽ chỉ chạy đúng một nhánh trong toàn bộ đợt quét, biến
1000 ca kiểm tra thành vô nghĩa.

mulberry32 trộn bằng phép nhân 32 bit ngay bên trong mỗi lần gọi nên không có giai đoạn khởi động
nguội. Nó cũng không kẹt ở trạng thái 0, nên hạt giống 0 là một hạt giống bình thường, không cần
thay bằng hằng số nào — đó là lý do dòng đầu rút gọn còn `let s = hat >>> 0;`.

`Math.imul` là phép nhân số nguyên 32 bit của JavaScript. **Không thay nó bằng `*`** — phép nhân
thường mất chữ số ở dải trên và phá luôn tính chất trộn của thuật toán.

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `9/9 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm khối rng: bộ sinh số ngẫu nhiên có hạt giống"
```

---

### Task 3: Khối [2] soHoc và [3] chuoiHoa

**Files:**
- Modify: `math-on-receipt.html` — thêm khối `[2]` và `[3]` sau khối `[1]`

**Interfaces:**
- Consumes: `baiKiemTra` (Task 1)
- Produces:
  - `soHoc.coNho(a: number, b: number): boolean` — phép cộng `a + b` có nhớ hay không
  - `soHoc.coMuon(a: number, b: number): boolean` — phép trừ `a − b` có phải mượn hay không
  - `dinhDangSo(n: number): string` — định dạng số theo kiểu Việt Nam
  - `chuoiHoa(pt: any): string` — chuyển một phần tử của đề hoặc một đáp án thành chuỗi thuần

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`:

```js
baiKiemTra('soHoc: coNho nhận diện đúng phép cộng có nhớ', () => {
  const loi = [];
  const caCoNho = [[7, 5], [47, 38], [19, 81], [95, 5], [40, 70], [999, 1]];
  const caKhongNho = [[3, 5], [34, 25], [12, 47], [45, 54], [100, 200], [0, 0]];
  for (const [a, b] of caCoNho) {
    if (soHoc.coNho(a, b) !== true) loi.push(a + ' + ' + b + ' phải là CÓ nhớ');
  }
  for (const [a, b] of caKhongNho) {
    if (soHoc.coNho(a, b) !== false) loi.push(a + ' + ' + b + ' phải là KHÔNG nhớ');
  }
  return loi;
});

baiKiemTra('soHoc: coMuon nhận diện đúng phép trừ phải mượn', () => {
  const loi = [];
  const caPhaiMuon = [[62, 27], [100, 1], [53, 24], [30, 12], [1000, 999]];
  const caKhongMuon = [[78, 43], [99, 11], [55, 55], [456, 231], [10, 0]];
  for (const [a, b] of caPhaiMuon) {
    if (soHoc.coMuon(a, b) !== true) loi.push(a + ' − ' + b + ' phải là CÓ mượn');
  }
  for (const [a, b] of caKhongMuon) {
    if (soHoc.coMuon(a, b) !== false) loi.push(a + ' − ' + b + ' phải là KHÔNG mượn');
  }
  return loi;
});

baiKiemTra('soHoc: coNho khớp với phép cộng đặt tính trên toàn dải nhỏ', () => {
  const loi = [];
  for (let a = 0; a <= 99 && loi.length === 0; a++) {
    for (let b = 0; b <= 99; b++) {
      const mongDoi = (a % 10) + (b % 10) >= 10 || Math.floor(a / 10) + Math.floor(b / 10) >= 10;
      if (soHoc.coNho(a, b) !== mongDoi) {
        loi.push(a + ' + ' + b + ': coNho trả về ' + soHoc.coNho(a, b) + ', mong đợi ' + mongDoi);
        break;
      }
    }
  }
  return loi;
});

baiKiemTra('dinhDangSo: dùng khoảng trắng cho hàng nghìn và dấu phẩy cho thập phân', () => {
  const loi = [];
  const N = ' ';
  const TRU = '−';
  const ca = [
    [8, '8'],
    [99, '99'],
    [999, '999'],
    [1000, '1' + N + '000'],
    [41507, '41' + N + '507'],
    [99999, '99' + N + '999'],
    [1245738, '1' + N + '245' + N + '738'],
    [-17, TRU + '17'],
    [12.45, '12,45'],
    [1234.5, '1' + N + '234,5'],
    [0, '0']
  ];
  for (const [vao, ra] of ca) {
    const thuc = dinhDangSo(vao);
    if (thuc !== ra) loi.push('dinhDangSo(' + vao + ') = ' + JSON.stringify(thuc) + ', mong đợi ' + JSON.stringify(ra));
  }
  return loi;
});

baiKiemTra('chuoiHoa: xử lý chuỗi, số và thương-dư', () => {
  const loi = [];
  if (chuoiHoa('3 + 5') !== '3 + 5') loi.push('chuỗi phải giữ nguyên');
  if (chuoiHoa(41507) !== dinhDangSo(41507)) loi.push('số phải đi qua dinhDangSo');
  const td = chuoiHoa({ kieu: 'thuongDu', thuong: 9, du: 2 });
  if (td !== '9 (dư 2)') loi.push('thương-dư sai: ' + JSON.stringify(td));
  let daNem = false;
  try { chuoiHoa({ kieu: 'khongBiet' }); } catch (e) { daNem = true; }
  if (!daNem) loi.push('phần tử lạ phải ném lỗi thay vì im lặng');
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js`

Kỳ vọng: 5 bài mới đều HỎNG với `ReferenceError: soHoc is not defined` / `dinhDangSo is not defined` / `chuoiHoa is not defined`.

- [ ] **Step 3: Viết phần cài đặt tối thiểu**

Thêm khối `[2]` và `[3]` vào sau khối `[1]`:

```js
/* ================= [2] soHoc ================= */

const KHOANG_TRANG_NGHIN = ' ';
const DAU_TRU = '−';
const DAU_NHAN = '×';

const soHoc = {
  coNho(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (a > 0 || b > 0) {
      if ((a % 10) + (b % 10) >= 10) return true;
      a = Math.floor(a / 10);
      b = Math.floor(b / 10);
    }
    return false;
  },
  coMuon(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b > 0) {
      if ((a % 10) < (b % 10)) return true;
      a = Math.floor(a / 10);
      b = Math.floor(b / 10);
    }
    return false;
  }
};

function dinhDangSo(n) {
  const am = n < 0;
  const phan = Math.abs(n).toString().split('.');
  const nguyen = phan[0].replace(/\B(?=(\d{3})+(?!\d))/g, KHOANG_TRANG_NGHIN);
  return (am ? DAU_TRU : '') + nguyen + (phan[1] ? ',' + phan[1] : '');
}

/* ================= [3] kieuGiaTri ================= */

function chuoiHoa(pt) {
  if (typeof pt === 'string') return pt;
  if (typeof pt === 'number') return dinhDangSo(pt);
  if (pt && pt.kieu === 'thuongDu') {
    return dinhDangSo(pt.thuong) + ' (dư ' + dinhDangSo(pt.du) + ')';
  }
  throw new Error('Không chuyển được thành chuỗi: ' + JSON.stringify(pt));
}
```

Ghi chú về `coNho`: hàm chỉ xét tổng thô của từng cột, không cộng số nhớ chuyển từ cột dưới lên. Cách này vẫn đúng, vì một cột chỉ có thể sinh nhớ khi tổng thô của nó ≥ 10, hoặc khi tổng thô bằng 9 và nhận nhớ từ cột dưới — mà trường hợp sau bắt buộc phải có một cột thấp hơn với tổng thô ≥ 10, nên hàm đã trả `true` từ trước. Bài kiểm tra `khớp với phép cộng đặt tính trên toàn dải nhỏ` quét cạn 10 000 cặp để chốt điều này.

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `14/14 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm khối soHoc và chuoiHoa: nhớ, mượn, định dạng số kiểu Việt"
```

---

### Task 4: Khối [4] sổ đăng ký bộ sinh và khung tự kiểm tra hai tầng

Task này dựng bộ máy sẽ kiểm tra toàn bộ 22 bộ sinh ở các task sau. Nó tự chứng minh mình bằng một **đối chứng âm**: một bộ sinh cố tình sai được nạp vào, và bài kiểm tra khẳng định bộ máy phát hiện ra nó.

**Files:**
- Modify: `math-on-receipt.html` — thêm khối `[4]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `taoRng` (Task 2), `chuoiHoa` (Task 3)
- Produces:
  - `dangKy(bs)` — đăng ký một bộ sinh; ném lỗi nếu trùng `id`
  - `layTheoLop(lop: number): BoSinh[]`
  - `layTheoId(id: string): BoSinh | undefined`
  - `soDangKy: BoSinh[]`
  - `quetBoSinh(bs, soCa?: number): { loi: string[], soKhoaKhacNhau: number }`
  - `dangKyKiemTraChoMoiBoSinh(): void` — sinh tự động 3 bài kiểm tra cho mỗi bộ sinh đã đăng ký

**Hình dạng của một bộ sinh** — mọi bộ sinh ở Task 5–8 phải theo đúng khuôn này:

```js
{
  id: 'l1-cong-pv10',        // mã duy nhất, không trùng
  lop: 1,                     // 1..9
  ten: 'Cộng trong phạm vi 10',   // nhãn hiện trên ô tích chọn
  bienThe: 30,                // số đề khác nhau tối thiểu phải sinh ra trong 1000 ca
  sinh(r) {                   // r là đối tượng từ taoRng
    return {
      de: { nhan: null, noiDung: ['3 + 5'] },  // nhan là dòng nhãn hoặc null
      dap: 8,                                   // đáp án, số hoặc đối tượng có .kieu
      khoa: '3+5'                               // khóa so trùng trong cùng một tờ đề
    };
  },
  batBien(kq) {               // trả true, hoặc chuỗi mô tả vi phạm
    return true;
  }
}
```

**Về trường `ktra` — quan trọng, đọc kỹ trước khi viết bộ sinh.** Khung `quetBoSinh` có hỗ trợ một
trường `ktra(dap)` tùy chọn trong đối tượng mà `sinh` trả về, nhưng **không bộ sinh nào của Giai đoạn 1
được có nó**. Lý do: mọi bộ sinh ở đây đều dựng đề **ngược từ đáp án** — chẳng hạn `l3-chia-co-du`
tính `a = b × thương + dư` rồi mới hỏi `a : b`. Viết `ktra` kiểm tra `thương × b + dư === a` chỉ là
chép lại chính phép dựng đó, nên nó không bao giờ có thể sai. Một khẳng định không bao giờ sai được
là một khẳng định vô giá trị.

Việc kiểm tra ở Giai đoạn 1 do **`batBien` đảm nhiệm**: nó tách lại các toán hạng từ chuỗi `khoa` —
một cách biểu diễn khác — rồi mới đối chiếu với `dap`. Nhờ đi qua vòng chuyển đổi đó, nó bắt được
lớp lỗi mà `ktra` không bắt được: `khoa` dựng từ nhầm biến, `de` và `dap` lệch nhau, toán hạng rơi
ra ngoài phạm vi của lớp.

Cơ chế `ktra` vẫn được giữ trong khung, và các đối chứng âm dưới đây vẫn kiểm tra nó, vì từ Giai đoạn 4
trở đi sẽ có đường kiểm tra độc lập thật — ví dụ thế 5 giá trị `x` ngẫu nhiên vào hai vế của một
hằng đẳng thức đã khai triển.

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`:

```js
baiKiemTra('sổ đăng ký: từ chối id trùng', () => {
  const loi = [];
  const mau = { id: 'thu-trung', lop: 1, ten: 'Thử', bienThe: 1, sinh: () => ({ de: { nhan: null, noiDung: ['1'] }, dap: 1, khoa: '1' }) };
  let daNem = false;
  try {
    dangKy(mau);
    try { dangKy(mau); } catch (e) { daNem = true; }
  } finally {
    const chiSo = soDangKy.findIndex(b => b.id === 'thu-trung');
    if (chiSo >= 0) soDangKy.splice(chiSo, 1);
  }
  if (!daNem) loi.push('đăng ký trùng id mà không ném lỗi');
  return loi;
});

baiKiemTra('quetBoSinh: đối chứng âm — bắt được bộ sinh vi phạm bất biến', () => {
  const loi = [];
  const boSinhSai = {
    id: 'doi-chung-am-1', lop: 1, ten: 'Đối chứng âm', bienThe: 1,
    sinh(r) {
      const a = r.nguyen(1, 9);
      return { de: { nhan: null, noiDung: [a + ' + 1'] }, dap: a + 999, khoa: a + '+1', ktra: d => d === a + 1 };
    },
    batBien(kq) { return kq.dap <= 10 ? true : 'đáp án ' + kq.dap + ' vượt 10'; }
  };
  const kq = quetBoSinh(boSinhSai, 20);
  if (kq.loi.length === 0) loi.push('không bắt được bộ sinh có đáp án sai');
  const coLoiKtra = kq.loi.some(x => x.indexOf('kiểm tra ngược') >= 0);
  const coLoiBatBien = kq.loi.some(x => x.indexOf('vượt 10') >= 0);
  if (!coLoiKtra) loi.push('không báo lỗi kiểm tra ngược');
  if (!coLoiBatBien) loi.push('không báo lỗi bất biến');
  return loi;
});

baiKiemTra('quetBoSinh: đối chứng âm — bắt được bộ sinh ném lỗi', () => {
  const loi = [];
  const boSinhNem = {
    id: 'doi-chung-am-2', lop: 1, ten: 'Đối chứng ném', bienThe: 1,
    sinh() { throw new Error('cố tình hỏng'); }
  };
  const kq = quetBoSinh(boSinhNem, 5);
  if (!kq.loi.some(x => x.indexOf('cố tình hỏng') >= 0)) loi.push('không bắt được bộ sinh ném lỗi');
  return loi;
});

baiKiemTra('quetBoSinh: đối chứng âm — bắt được đề rỗng và khóa rỗng', () => {
  const loi = [];
  const kq = quetBoSinh({
    id: 'doi-chung-am-3', lop: 1, ten: 'Đối chứng rỗng', bienThe: 1,
    sinh() { return { de: { nhan: null, noiDung: [] }, dap: 1, khoa: '' }; }
  }, 3);
  if (!kq.loi.some(x => x.indexOf('đề rỗng') >= 0)) loi.push('không bắt được đề rỗng');
  if (!kq.loi.some(x => x.indexOf('khóa rỗng') >= 0)) loi.push('không bắt được khóa rỗng');
  return loi;
});

baiKiemTra('quetBoSinh: đối chứng âm — bắt được đáp án không hữu hạn', () => {
  const loi = [];
  const kq = quetBoSinh({
    id: 'doi-chung-am-4', lop: 1, ten: 'Đối chứng NaN', bienThe: 1,
    sinh() { return { de: { nhan: null, noiDung: ['x'] }, dap: NaN, khoa: 'x' }; }
  }, 3);
  if (!kq.loi.some(x => x.indexOf('không hữu hạn') >= 0)) loi.push('không bắt được đáp án NaN');
  return loi;
});

baiKiemTra('quetBoSinh: chấp nhận bộ sinh đúng', () => {
  const loi = [];
  const kq = quetBoSinh({
    id: 'doi-chung-duong', lop: 1, ten: 'Đối chứng dương', bienThe: 1,
    sinh(r) {
      const a = r.nguyen(1, 9), b = r.nguyen(1, 10 - a);
      return { de: { nhan: null, noiDung: [a + ' + ' + b] }, dap: a + b, khoa: a + '+' + b, ktra: d => d === a + b };
    },
    batBien(kq) { return kq.dap <= 10 ? true : 'vượt 10'; }
  }, 200);
  if (kq.loi.length > 0) loi.push('báo lỗi oan: ' + kq.loi.join(' | '));
  if (kq.soKhoaKhacNhau < 20) loi.push('đếm biến thể sai: ' + kq.soKhoaKhacNhau);
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js`

Kỳ vọng: 6 bài mới đều HỎNG với `ReferenceError: dangKy is not defined` hoặc `quetBoSinh is not defined`.

- [ ] **Step 3: Viết phần cài đặt tối thiểu**

Thêm khối `[4]` vào sau khối `[3]`:

```js
/* ================= [4] boSinh ================= */

const soDangKy = [];

function dangKy(bs) {
  if (soDangKy.some(x => x.id === bs.id)) throw new Error('Trùng mã bộ sinh: ' + bs.id);
  soDangKy.push(bs);
}

function layTheoLop(lop) { return soDangKy.filter(b => b.lop === lop); }
function layTheoId(id) { return soDangKy.find(b => b.id === id); }
```

Thêm vào khối `[7]`, phía trên các lời gọi `baiKiemTra`:

```js
const SO_CA_MAC_DINH = 1000;
const TOI_DA_LOI_BAO = 20;

function quetBoSinh(bs, soCa) {
  if (soCa === undefined) soCa = SO_CA_MAC_DINH;
  const loi = [];
  const khoaDaGap = new Set();

  for (let i = 0; i < soCa; i++) {
    if (loi.length >= TOI_DA_LOI_BAO) { loi.push('… bỏ qua các lỗi còn lại'); break; }

    const nhan = 'hạt ' + (i + 1) + ': ';
    let kq;
    try {
      kq = bs.sinh(taoRng(i + 1));
    } catch (e) {
      loi.push(nhan + 'ném lỗi — ' + (e && e.message ? e.message : e));
      continue;
    }

    if (!kq || typeof kq !== 'object') { loi.push(nhan + 'sinh() không trả về đối tượng'); continue; }
    if (!kq.de || !Array.isArray(kq.de.noiDung) || kq.de.noiDung.length === 0) loi.push(nhan + 'đề rỗng');
    if (typeof kq.khoa !== 'string' || kq.khoa === '') loi.push(nhan + 'khóa rỗng');
    if (kq.dap === undefined || kq.dap === null) loi.push(nhan + 'thiếu đáp án');
    if (typeof kq.dap === 'number' && !Number.isFinite(kq.dap)) loi.push(nhan + 'đáp án không hữu hạn (' + kq.dap + ')');

    if (typeof kq.ktra === 'function') {
      let ok;
      try { ok = kq.ktra(kq.dap); } catch (e) { ok = 'ném lỗi: ' + e.message; }
      if (ok !== true) loi.push(nhan + 'kiểm tra ngược thất bại — ' + kq.khoa);
    }

    if (typeof bs.batBien === 'function') {
      let bb;
      try { bb = bs.batBien(kq); } catch (e) { bb = 'batBien ném lỗi: ' + e.message; }
      if (bb !== true) loi.push(nhan + bb + ' — ' + kq.khoa);
    }

    if (typeof kq.khoa === 'string' && kq.khoa !== '') khoaDaGap.add(kq.khoa);
  }

  return { loi, soKhoaKhacNhau: khoaDaGap.size };
}

function dangKyKiemTraChoMoiBoSinh() {
  for (const bs of soDangKy) {
    baiKiemTra(bs.id + ': bất biến qua ' + SO_CA_MAC_DINH + ' ca', (function (bs) {
      return function () { return quetBoSinh(bs).loi; };
    })(bs));

    baiKiemTra(bs.id + ': đủ biến thể', (function (bs) {
      return function () {
        const kq = quetBoSinh(bs);
        if (kq.soKhoaKhacNhau < bs.bienThe) {
          return ['chỉ sinh được ' + kq.soKhoaKhacNhau + ' đề khác nhau, cần ít nhất ' + bs.bienThe];
        }
        return [];
      };
    })(bs));

    baiKiemTra(bs.id + ': cùng hạt giống cho cùng đề', (function (bs) {
      return function () {
        const loi = [];
        for (const hat of [1, 2, 3, 42, 999]) {
          const a = bs.sinh(taoRng(hat));
          const b = bs.sinh(taoRng(hat));
          if (a.khoa !== b.khoa) loi.push('hạt ' + hat + ': ' + a.khoa + ' vs ' + b.khoa);
        }
        return loi;
      };
    })(bs));
  }
}
```

Đặt lời gọi này ở cuối khối `[7]` **hiện tại**, ngay trước dòng xuất `globalThis.__MOR__`. Các task sau (10, 11, 13) sẽ thêm `baiKiemTra` bên dưới lời gọi này — điều đó vô hại, vì `baiKiemTra` chỉ đẩy vào mảng còn `chayTatCa` chạy sau khi toàn bộ mã đã nạp. Ràng buộc thật sự là **mọi lời gọi `dangKy` phải nằm TRÊN** lời gọi này:

```js
dangKyKiemTraChoMoiBoSinh();
```

Cập nhật dòng xuất:

```js
globalThis.__MOR__ = { taoRng, soHoc, dinhDangSo, chuoiHoa, soDangKy, dangKy, layTheoLop, layTheoId, quetBoSinh, baiKiemTra, chayTatCa };
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `20/20 bài kiểm tra đạt`, mã thoát 0. Chưa có bộ sinh thật nào nên `dangKyKiemTraChoMoiBoSinh` chưa thêm bài nào.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm sổ đăng ký bộ sinh và khung tự kiểm tra hai tầng, kèm đối chứng âm"
```

---

## Ghi chú về vòng lặp TDD cho các bộ sinh đề

Từ Task 5 trở đi, mọi bộ sinh đều đi theo đúng một nhịp:

1. Đăng ký bộ sinh với `bienThe` và `batBien` **viết đầy đủ**, nhưng thân `sinh` chỉ có `throw new Error('chưa làm');`
2. Chạy test — `dangKyKiemTraChoMoiBoSinh` tự tạo 3 bài cho mỗi bộ sinh, cả 3 đều hỏng
3. Viết thân `sinh`
4. Chạy test — cả 3 bài đạt

`batBien` chính là phần đặc tả được viết trước. Đây là lý do nhịp này là TDD thật chứ không phải viết code rồi bọc test sau.

**Không bộ sinh nào ở Giai đoạn 1 có trường `ktra`** — lý do đã giải thích ở Task 4. Nếu bạn thấy mình
sắp viết một `ktra` tính lại đúng biểu thức vừa dùng để dựng đề, đừng viết: hãy chuyển phép kiểm tra
đó vào `batBien`, nơi nó tách lại toán hạng từ `khoa` và vì thế mới có khả năng phát hiện sai.

Toàn bộ mã ở Task 5–8 được đặt trong khối `[4]`, phía dưới hàm `layTheoId`.

---

### Task 5: Lớp 1 — năm bộ sinh phép cộng, trừ

**Files:**
- Modify: `math-on-receipt.html` — thêm 5 lời gọi `dangKy` vào khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `taoRng`, `soHoc.coNho`, `soHoc.coMuon`, `dinhDangSo`
- Produces: các bộ sinh mang id `l1-cong-pv10`, `l1-tru-pv10`, `l1-cong-tru-pv20`, `l1-cong-pv100`, `l1-tru-pv100`

- [ ] **Step 1: Viết đặc tả dưới dạng bất biến, thân hàm để trống**

Thêm vào cuối khối `[4]`:

```js
/* ---- Lớp 1 ---- */

dangKy({
  id: 'l1-cong-pv10', lop: 1, ten: 'Cộng trong phạm vi 10', bienThe: 30,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('+').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 1 || p[1] < 1) return 'toán hạng phải từ 1 trở lên: ' + kq.khoa;
    if (kq.dap !== p[0] + p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap > 10) return 'đáp án ' + kq.dap + ' vượt phạm vi 10';
    return true;
  }
});

dangKy({
  id: 'l1-tru-pv10', lop: 1, ten: 'Trừ trong phạm vi 10', bienThe: 30,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] > 10) return 'số bị trừ ' + p[0] + ' vượt phạm vi 10';
    if (p[1] < 1) return 'số trừ phải từ 1 trở lên: ' + kq.khoa;
    if (kq.dap !== p[0] - p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    return true;
  }
});

dangKy({
  id: 'l1-cong-tru-pv20', lop: 1, ten: 'Cộng, trừ trong phạm vi 20', bienThe: 60,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const cong = kq.khoa.indexOf('+') >= 0;
    const p = kq.khoa.split(cong ? '+' : '-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    const mongDoi = cong ? p[0] + p[1] : p[0] - p[1];
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0 || kq.dap > 20) return 'đáp án ' + kq.dap + ' ngoài phạm vi 20';
    if (p[0] > 20 || p[1] > 20) return 'toán hạng vượt 20: ' + kq.khoa;
    if (p[0] < 1) return 'toán hạng thứ nhất phải từ 1 trở lên: ' + kq.khoa;
    if (p[1] < 1) return 'toán hạng thứ hai phải từ 1 trở lên: ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l1-cong-pv100', lop: 1, ten: 'Cộng không nhớ trong phạm vi 100', bienThe: 200,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('+').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (soHoc.coNho(p[0], p[1])) return kq.khoa + ' là phép cộng CÓ nhớ';
    if (p[0] < 10 || p[1] < 10) return 'cả hai toán hạng phải có hai chữ số: ' + kq.khoa;
    if (kq.dap !== p[0] + p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap > 99) return 'đáp án ' + kq.dap + ' vượt 99';
    return true;
  }
});

dangKy({
  id: 'l1-tru-pv100', lop: 1, ten: 'Trừ không nhớ trong phạm vi 100', bienThe: 200,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (soHoc.coMuon(p[0], p[1])) return kq.khoa + ' là phép trừ PHẢI mượn';
    if (p[0] < 10 || p[1] < 10) return 'cả hai toán hạng phải có hai chữ số: ' + kq.khoa;
    if (p[0] > 99) return 'số bị trừ ' + p[0] + ' vượt 99';
    if (kq.dap !== p[0] - p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    return true;
  }
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js l1-`

Kỳ vọng: 15 bài HỎNG (5 bộ sinh × 3 bài), mỗi bài báo `ném lỗi — chưa làm`.

- [ ] **Step 3: Viết thân hàm sinh**

Thay từng thân `sinh(r) { throw new Error('chưa làm'); }` bằng mã dưới đây, giữ nguyên `batBien`.

`l1-cong-pv10`:
```js
  sinh(r) {
    const a = r.nguyen(1, 9);
    const b = r.nguyen(1, 10 - a);
    return {
      de: { nhan: null, noiDung: [a + ' + ' + b] },
      dap: a + b,
      khoa: a + '+' + b
    };
  },
```

`l1-tru-pv10`:
```js
  sinh(r) {
    const a = r.nguyen(2, 10);
    const b = r.nguyen(1, a);
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b] },
      dap: a - b,
      khoa: a + '-' + b
    };
  },
```

`l1-cong-tru-pv20`:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const a = r.nguyen(1, 19);
      const b = r.nguyen(1, 20 - a);
      return {
        de: { nhan: null, noiDung: [a + ' + ' + b] },
        dap: a + b, khoa: a + '+' + b
      };
    }
    const a = r.nguyen(2, 20);
    const b = r.nguyen(1, a);
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

`l1-cong-pv100` — dựng theo từng chữ số để bảo đảm không nhớ. Hàng đơn vị chọn `dv1 + dv2 ≤ 9`, hàng chục chọn `ch1 + ch2 ≤ 9`, cả hai hàng chục đều ≥ 1 nên hai toán hạng đều là số có hai chữ số:
```js
  sinh(r) {
    const dv1 = r.nguyen(0, 9);
    const dv2 = r.nguyen(0, 9 - dv1);
    const ch1 = r.nguyen(1, 8);
    const ch2 = r.nguyen(1, 9 - ch1);
    const a = ch1 * 10 + dv1;
    const b = ch2 * 10 + dv2;
    return {
      de: { nhan: null, noiDung: [a + ' + ' + b] },
      dap: a + b, khoa: a + '+' + b
    };
  },
```

`l1-tru-pv100` — mỗi chữ số của số trừ không lớn hơn chữ số tương ứng của số bị trừ, nên không phải mượn. `ch2` lấy từ 1 nên số trừ luôn có hai chữ số:
```js
  sinh(r) {
    const ch1 = r.nguyen(2, 9);
    const dv1 = r.nguyen(0, 9);
    const ch2 = r.nguyen(1, ch1);
    const dv2 = r.nguyen(0, dv1);
    const a = ch1 * 10 + dv1;
    const b = ch2 * 10 + dv2;
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `35/35 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 5 bộ sinh phép cộng, trừ lớp 1"
```

---

### Task 6: Lớp 1 — so sánh số và điền số còn thiếu

Hai dạng này khác các dạng trước ở chỗ đáp án không phải kết quả phép tính: một cái trả về dấu so sánh, một cái trả về toán hạng bị giấu.

**Files:**
- Modify: `math-on-receipt.html` — thêm 2 lời gọi `dangKy` vào khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo`
- Produces:
  - các bộ sinh mang id `l1-so-sanh`, `l1-dien-so`
  - `taoSoSanh(r, min, max)` → `{de, dap, khoa}` — hàm dùng chung, Task 7 gọi lại với khoảng 100..1000
  - `batBienSoSanh(kq, min, max)` → `true | string` — hàm dùng chung, Task 7 gọi lại

- [ ] **Step 1: Viết đặc tả dưới dạng bất biến, thân hàm để trống**

```js
/* ---- Hàm dùng chung: dạng so sánh hai số ---- */
/* Lớp 2 sẽ dùng lại cặp hàm này với khoảng số khác, xem Task 7. */

function batBienSoSanh(kq, min, max) {
  if (['<', '>', '='].indexOf(kq.dap) < 0) {
    return 'đáp án phải là <, > hoặc =, nhận được ' + JSON.stringify(kq.dap);
  }
  const p = kq.khoa.replace('ss:', '').split('?').map(Number);
  if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
  if (p[0] < min || p[0] > max || p[1] < min || p[1] > max) {
    return 'số ngoài khoảng ' + min + '..' + max + ': ' + kq.khoa;
  }
  const dung = p[0] > p[1] ? '>' : (p[0] < p[1] ? '<' : '=');
  if (kq.dap !== dung) return 'đáp án ' + kq.dap + ' sai, phải là ' + dung + ' cho ' + kq.khoa;
  return true;
}

dangKy({
  id: 'l1-so-sanh', lop: 1, ten: 'So sánh số trong phạm vi 100', bienThe: 300,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienSoSanh(kq, 1, 100); }
});

dangKy({
  id: 'l1-dien-so', lop: 1, ten: 'Điền số còn thiếu', bienThe: 60,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    if (kq.dap < 1 || kq.dap > 9) return 'đáp án ' + kq.dap + ' ngoài khoảng 1..9';
    const than = kq.khoa.replace('ds:', '');
    const veTrai = than.split('=')[0];
    const tong = Number(than.split('=')[1]);
    if (tong > 10) return 'tổng ' + tong + ' vượt phạm vi 10';
    if (tong < 2) return 'tổng ' + tong + ' phải từ 2 trở lên';
    const hang = veTrai.split('+');
    if (hang.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if ((hang[0] === '?') === (hang[1] === '?')) return 'phải giấu đúng một toán hạng: ' + kq.khoa;
    const daBiet = Number(hang[0] === '?' ? hang[1] : hang[0]);
    if (daBiet < 1 || daBiet > 9) return 'toán hạng đã biết ' + daBiet + ' ngoài khoảng 1..9';
    if (kq.dap + daBiet !== tong) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    return true;
  }
});
```

Thêm tiếp một bài kiểm tra vào khối `[7]`, cùng chỗ với các bài của `rng`:

```js
baiKiemTra('taoSoSanh: cả ba dấu đều xuất hiện và dấu = không quá hiếm', () => {
  const loi = [];
  const dem = { '<': 0, '>': 0, '=': 0 };
  for (let hat = 1; hat <= 2000; hat++) {
    const kq = taoSoSanh(taoRng(hat), 1, 100);
    if (dem[kq.dap] === undefined) { loi.push('đáp án lạ: ' + JSON.stringify(kq.dap)); break; }
    dem[kq.dap]++;
  }
  for (const dau of ['<', '>', '=']) {
    if (dem[dau] === 0) loi.push('dấu ' + dau + ' không bao giờ xuất hiện trong 2000 ca');
  }
  if (dem['='] < 200) {
    loi.push('dấu = chỉ xuất hiện ' + dem['='] + '/2000 — phần ép hai số bằng nhau có thể đã hỏng');
  }
  if (dem['='] > 600) {
    loi.push('dấu = xuất hiện ' + dem['='] + '/2000 — nhiều quá so với thiết kế một phần năm');
  }
  return loi;
});
```

**Vì sao cần bài này.** Ba bài tự động sinh cho mỗi bộ sinh đều chỉ nhìn **một ca tại một thời điểm**,
nên chúng mù hoàn toàn với phân bố. `batBienSoSanh` chỉ kiểm tra rằng dấu đúng với cặp số đã sinh ra —
nếu nhánh ép hai số bằng nhau bị hỏng (chẳng hạn gõ nhầm `r.nguyen(0, 4) === 1`, hay xóa mất toán tử
ba ngôi), mọi bài vẫn xanh vì hai số bốc độc lập thỉnh thoảng vẫn trùng nhau và dấu vẫn nhất quán.
Học sinh sẽ gần như không bao giờ gặp dấu `=` mà không ai biết.

Ngưỡng 200..600 bắt được cả hai chiều hỏng: bỏ hẳn phần ép thì hai số bốc độc lập trong 1..100 chỉ
trùng khoảng 20/2000 lần; ép luôn luôn thì ra 2000/2000. Phân bố đo được trên mã đã giao là 400/2000.

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js l1-so-sanh` rồi `node chay-test.js l1-dien-so`

Kỳ vọng: mỗi lệnh cho 3 bài HỎNG. Bài `taoSoSanh` KHÔNG hiện ở đây — bộ lọc so theo tên bài, mà tên nó không chứa hai chuỗi lọc này. Chạy riêng `node chay-test.js taoSoSanh` để thấy nó. với `ném lỗi — chưa làm`.

- [ ] **Step 3: Viết thân hàm sinh**

Trước tiên thêm hàm sinh dùng chung, đặt ngay dưới `batBienSoSanh`. Cứ một phần năm số ca cho hai
số bằng nhau, để dấu `=` cũng xuất hiện thường xuyên chứ không hiếm như khi bốc hai số độc lập:

```js
function taoSoSanh(r, min, max) {
  const a = r.nguyen(min, max);
  const b = (r.nguyen(0, 4) === 0) ? a : r.nguyen(min, max);
  return {
    de: {
      nhan: 'Điền dấu >, < hoặc =',
      noiDung: [dinhDangSo(a) + '  ....  ' + dinhDangSo(b)]
    },
    dap: a > b ? '>' : (a < b ? '<' : '='),
    khoa: 'ss:' + a + '?' + b
  };
}
```

`l1-so-sanh` — thân hàm rút gọn còn một dòng:
```js
  sinh(r) { return taoSoSanh(r, 1, 100); },
```

`l1-dien-so`:
```js
  sinh(r) {
    const a = r.nguyen(1, 9);
    const b = r.nguyen(1, 10 - a);
    const c = a + b;
    const giauTrai = r.nguyen(0, 1) === 0;
    const noiDung = giauTrai
      ? ['....  +  ' + b + '  =  ' + c]
      : [a + '  +  ....  =  ' + c];
    return {
      de: { nhan: 'Điền số còn thiếu', noiDung: noiDung },
      dap: giauTrai ? a : b,
      khoa: 'ds:' + (giauTrai ? '?' : a) + '+' + (giauTrai ? b : '?') + '=' + c
    };
  },
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `42/42 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm bộ sinh so sánh số và điền số còn thiếu lớp 1"
```

---

### Task 7: Lớp 2 — bảy bộ sinh

**Files:**
- Modify: `math-on-receipt.html` — thêm 7 lời gọi `dangKy` vào khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `soHoc.coNho`, `soHoc.coMuon`, `dinhDangSo`, `DAU_TRU`, `DAU_NHAN`, và hai hàm dùng chung từ Task 6: `taoSoSanh(r, min, max)`, `batBienSoSanh(kq, min, max)`
- Produces:
  - `l2-cong-co-nho`, `l2-tru-co-nho`, `l2-bang-nhan`, `l2-bang-chia`, `l2-cong-tru-1000`, `l2-so-sanh-1000`, `l2-day-hai-phep`
  - `BANG_LOP_2 = [2, 5]`
  - `taoBangNhan(r, cacBang, nMin, nMax)` → `{de, dap, khoa}` — hàm dùng chung, Task 8 gọi lại
  - `taoBangChia(r, cacBang, nMin, nMax)` → `{de, dap, khoa}` — hàm dùng chung, Task 8 gọi lại
  - `batBienBangNhan(kq, cacBang, nMin, nMax)` → `true | string` — hàm dùng chung, Task 8 gọi lại
  - `batBienBangChia(kq, cacBang, nMin, nMax)` → `true | string` — hàm dùng chung, Task 8 gọi lại

- [ ] **Step 1: Viết đặc tả dưới dạng bất biến, thân hàm để trống**

```js
/* ---- Lớp 2 ---- */

dangKy({
  id: 'l2-cong-co-nho', lop: 2, ten: 'Cộng có nhớ trong phạm vi 100', bienThe: 200,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('+').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (!soHoc.coNho(p[0], p[1])) return kq.khoa + ' KHÔNG có nhớ';
    if (p[0] < 10 || p[1] < 10) return 'cả hai toán hạng phải có hai chữ số: ' + kq.khoa;
    if (kq.dap !== p[0] + p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap > 99) return 'đáp án ' + kq.dap + ' vượt 99';
    return true;
  }
});

dangKy({
  id: 'l2-tru-co-nho', lop: 2, ten: 'Trừ có nhớ trong phạm vi 100', bienThe: 200,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (!soHoc.coMuon(p[0], p[1])) return kq.khoa + ' KHÔNG phải mượn';
    if (p[0] < 10 || p[1] < 10) return 'cả hai toán hạng phải có hai chữ số: ' + kq.khoa;
    if (p[0] > 99) return 'số bị trừ ' + p[0] + ' vượt 99';
    if (kq.dap !== p[0] - p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    return true;
  }
});

/* ---- Hàm dùng chung: bảng nhân và bảng chia ---- */
/* Lớp 3 dùng lại đúng cặp hàm này với bảng rộng hơn, xem Task 8. */

const BANG_LOP_2 = [2, 5];

function batBienBangNhan(kq, cacBang, nMin, nMax) {
  const p = kq.khoa.split('x').map(Number);
  if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
  const hopLe = (cacBang.indexOf(p[0]) >= 0 && p[1] >= nMin && p[1] <= nMax)
             || (cacBang.indexOf(p[1]) >= 0 && p[0] >= nMin && p[0] <= nMax);
  if (!hopLe) {
    return 'cặp thừa số không hợp bảng [' + cacBang.join(',') + '] × '
      + nMin + '..' + nMax + ': ' + kq.khoa;
  }
  if (kq.dap !== p[0] * p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
  return true;
}

function batBienBangChia(kq, cacBang, nMin, nMax) {
  const p = kq.khoa.split(':').map(Number);
  if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
  if (cacBang.indexOf(p[1]) < 0) {
    return 'số chia ' + p[1] + ' không thuộc bảng [' + cacBang.join(',') + ']';
  }
  if (p[0] % p[1] !== 0) return p[0] + ' không chia hết cho ' + p[1];
  const thuong = p[0] / p[1];
  if (kq.dap !== thuong) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
  if (thuong < nMin || thuong > nMax) return 'thương ' + thuong + ' ngoài ' + nMin + '..' + nMax;
  return true;
}

dangKy({
  id: 'l2-bang-nhan', lop: 2, ten: 'Bảng nhân 2 và 5', bienThe: 15,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienBangNhan(kq, BANG_LOP_2, 1, 10); }
});

dangKy({
  id: 'l2-bang-chia', lop: 2, ten: 'Bảng chia 2 và 5', bienThe: 15,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienBangChia(kq, BANG_LOP_2, 1, 10); }
});

dangKy({
  id: 'l2-cong-tru-1000', lop: 2, ten: 'Cộng, trừ số đến 1 000', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const cong = kq.khoa.indexOf('+') >= 0;
    const p = kq.khoa.split(cong ? '+' : '-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100 || p[1] < 100) return 'cả hai toán hạng phải có ba chữ số: ' + kq.khoa;
    if (p[0] > 999 || p[1] > 999) return 'toán hạng vượt 999: ' + kq.khoa;
    if (cong) {
      if (soHoc.coNho(p[0], p[1])) return kq.khoa + ' có nhớ, lớp 2 chưa học cộng có nhớ quá 100';
      if (kq.dap !== p[0] + p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
      if (kq.dap > 999) return 'đáp án ' + kq.dap + ' vượt 999';
    } else {
      if (soHoc.coMuon(p[0], p[1])) return kq.khoa + ' phải mượn';
      if (kq.dap !== p[0] - p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
      if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    }
    return true;
  }
});

dangKy({
  id: 'l2-so-sanh-1000', lop: 2, ten: 'So sánh số đến 1 000', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienSoSanh(kq, 100, 1000); }
});

dangKy({
  id: 'l2-day-hai-phep', lop: 2, ten: 'Dãy hai phép tính', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^(\d+)([+-])(\d+)([+-])(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[1]), b = Number(m[3]), c = Number(m[5]);
    if (a < 1 || b < 1 || c < 1) return 'mọi số hạng phải từ 1 trở lên: ' + kq.khoa;
    if (a > 100 || b > 100 || c > 100) return 'số hạng vượt 100: ' + kq.khoa;
    const buoc1 = m[2] === '+' ? a + b : a - b;
    const ketQua = m[4] === '+' ? buoc1 + c : buoc1 - c;
    if (buoc1 < 0 || buoc1 > 100) return 'kết quả trung gian ' + buoc1 + ' ngoài phạm vi 100';
    if (kq.dap !== ketQua) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0 || kq.dap > 100) return 'đáp án ' + kq.dap + ' ngoài phạm vi 100';
    return true;
  }
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js l2-`

Kỳ vọng: 21 bài HỎNG (7 bộ sinh × 3 bài), mỗi bài báo `ném lỗi — chưa làm`.

- [ ] **Step 3: Viết thân hàm sinh**

Trước tiên thêm hai hàm sinh dùng chung, đặt ngay dưới `batBienBangChia`. Cả hai nhận danh sách bảng
và khoảng thừa số, nên lớp 3 dùng lại được nguyên vẹn:

```js
function taoBangNhan(r, cacBang, nMin, nMax) {
  const bang = r.chon(cacBang);
  const n = r.nguyen(nMin, nMax);
  const dao = r.nguyen(0, 1) === 0;
  const x = dao ? bang : n;
  const y = dao ? n : bang;
  return {
    de: { nhan: null, noiDung: [x + ' ' + DAU_NHAN + ' ' + y] },
    dap: x * y,
    khoa: x + 'x' + y
  };
}

function taoBangChia(r, cacBang, nMin, nMax) {
  const bang = r.chon(cacBang);
  const n = r.nguyen(nMin, nMax);
  const a = bang * n;
  return {
    de: { nhan: null, noiDung: [a + ' : ' + bang] },
    dap: n,
    khoa: a + ':' + bang
  };
}
```

`taoBangNhan` đảo vị trí hai thừa số để học sinh gặp cả `2 × 7` lẫn `7 × 2`. Đó cũng là lý do
`batBienBangNhan` phải chấp nhận thừa số thuộc bảng nằm ở vị trí nào cũng được.

`l2-cong-co-nho` — hàng đơn vị bắt buộc `dv1 + dv2 ≥ 10` để chắc chắn có nhớ; hàng chục giữ `ch1 + ch2 ≤ 8` nên tổng lớn nhất là `80 + 18 = 98`, không vượt 99:
```js
  sinh(r) {
    const dv1 = r.nguyen(1, 9);
    const dv2 = r.nguyen(10 - dv1, 9);
    const ch1 = r.nguyen(1, 7);
    const ch2 = r.nguyen(1, 8 - ch1);
    const a = ch1 * 10 + dv1;
    const b = ch2 * 10 + dv2;
    return {
      de: { nhan: null, noiDung: [a + ' + ' + b] },
      dap: a + b, khoa: a + '+' + b
    };
  },
```

`l2-tru-co-nho` — `dv2 > dv1` bắt buộc phải mượn; `ch2 < ch1` bảo đảm số bị trừ lớn hơn:
```js
  sinh(r) {
    const dv1 = r.nguyen(0, 8);
    const dv2 = r.nguyen(dv1 + 1, 9);
    const ch1 = r.nguyen(2, 9);
    const ch2 = r.nguyen(1, ch1 - 1);
    const a = ch1 * 10 + dv1;
    const b = ch2 * 10 + dv2;
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

`l2-bang-nhan`:
```js
  sinh(r) { return taoBangNhan(r, BANG_LOP_2, 1, 10); },
```

`l2-bang-chia`:
```js
  sinh(r) { return taoBangChia(r, BANG_LOP_2, 1, 10); },
```

`l2-cong-tru-1000` — dựng theo từng chữ số ở cả hai nhánh:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const dv1 = r.nguyen(0, 9), dv2 = r.nguyen(0, 9 - dv1);
      const ch1 = r.nguyen(0, 9), ch2 = r.nguyen(0, 9 - ch1);
      const tr1 = r.nguyen(1, 8), tr2 = r.nguyen(1, 9 - tr1);
      const a = tr1 * 100 + ch1 * 10 + dv1;
      const b = tr2 * 100 + ch2 * 10 + dv2;
      return {
        de: { nhan: null, noiDung: [dinhDangSo(a) + ' + ' + dinhDangSo(b)] },
        dap: a + b, khoa: a + '+' + b
      };
    }
    const tr1 = r.nguyen(2, 9), ch1 = r.nguyen(0, 9), dv1 = r.nguyen(0, 9);
    const tr2 = r.nguyen(1, tr1), ch2 = r.nguyen(0, ch1), dv2 = r.nguyen(0, dv1);
    const a = tr1 * 100 + ch1 * 10 + dv1;
    const b = tr2 * 100 + ch2 * 10 + dv2;
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' ' + DAU_TRU + ' ' + dinhDangSo(b)] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

`l2-so-sanh-1000`:
```js
  sinh(r) { return taoSoSanh(r, 100, 1000); },
```

`l2-day-hai-phep` — mọi kết quả trung gian được ép nằm trong 0..100:
```js
  sinh(r) {
    const a = r.nguyen(10, 60);
    if (r.nguyen(0, 1) === 0) {
      const b = r.nguyen(1, 100 - a);
      const c = r.nguyen(1, a + b);
      return {
        de: { nhan: null, noiDung: [a + ' + ' + b + ' ' + DAU_TRU + ' ' + c] },
        dap: a + b - c, khoa: a + '+' + b + '-' + c
      };
    }
    const b = r.nguyen(1, a);
    const c = r.nguyen(1, 100 - (a - b));
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b + ' + ' + c] },
      dap: a - b + c, khoa: a + '-' + b + '+' + c
    };
  },
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `63/63 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 7 bộ sinh lớp 2"
```

---

### Task 8: Lớp 3 — tám bộ sinh

**Files:**
- Modify: `math-on-receipt.html` — thêm 8 lời gọi `dangKy` vào khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo`, `DAU_TRU`, `DAU_NHAN`, và bốn hàm dùng chung từ Task 7: `taoBangNhan`, `taoBangChia`, `batBienBangNhan`, `batBienBangChia`
- Produces: `BANG_LOP_3 = [2,3,4,5,6,7,8,9]` và các bộ sinh `l3-bang-nhan`, `l3-bang-chia`, `l3-cong-tru-100k`, `l3-nhan-1cs`, `l3-chia-1cs`, `l3-chia-co-du`, `l3-bieu-thuc`, `l3-bieu-thuc-ngoac`
- Ghi chú: `l3-chia-co-du` là bộ sinh đầu tiên trả về đáp án dạng đối tượng `{ kieu: 'thuongDu', thuong, du }` thay vì một con số. `chuoiHoa` ở Task 3 đã biết dựng kiểu này.

- [ ] **Step 1: Viết đặc tả dưới dạng bất biến, thân hàm để trống**

```js
/* ---- Lớp 3 ---- */

const BANG_LOP_3 = [2, 3, 4, 5, 6, 7, 8, 9];

dangKy({
  id: 'l3-bang-nhan', lop: 3, ten: 'Bảng nhân 2–9', bienThe: 40,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienBangNhan(kq, BANG_LOP_3, 2, 10); }
});

dangKy({
  id: 'l3-bang-chia', lop: 3, ten: 'Bảng chia 2–9', bienThe: 40,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) { return batBienBangChia(kq, BANG_LOP_3, 2, 10); }
});

dangKy({
  id: 'l3-cong-tru-100k', lop: 3, ten: 'Cộng, trừ trong phạm vi 100 000', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const cong = kq.khoa.indexOf('+') >= 0;
    const p = kq.khoa.split(cong ? '+' : '-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] > 99999 || p[1] > 99999) return 'toán hạng vượt 99 999: ' + kq.khoa;
    if (p[0] < 1000 || p[1] < 1000) return 'toán hạng nhỏ hơn 1 000: ' + kq.khoa;
    const mongDoi = cong ? p[0] + p[1] : p[0] - p[1];
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    if (kq.dap > 99999) return 'đáp án ' + kq.dap + ' vượt 99 999';
    return true;
  }
});

dangKy({
  id: 'l3-nhan-1cs', lop: 3, ten: 'Nhân số 2–3 chữ số với số 1 chữ số', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('x').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 10 || p[0] > 999) return 'thừa số ' + p[0] + ' không có 2–3 chữ số';
    if (p[1] < 2 || p[1] > 9) return 'thừa số ' + p[1] + ' không có 1 chữ số';
    if (kq.dap !== p[0] * p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l3-chia-1cs', lop: 3, ten: 'Chia số 2–3 chữ số cho số 1 chữ số', bienThe: 300,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split(':').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 10 || p[0] > 999) return 'số bị chia ' + p[0] + ' không có 2–3 chữ số';
    if (p[1] < 2 || p[1] > 9) return 'số chia ' + p[1] + ' không có 1 chữ số';
    if (p[0] % p[1] !== 0) return p[0] + ' không chia hết cho ' + p[1];
    if (kq.dap !== p[0] / p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l3-chia-co-du', lop: 3, ten: 'Chia có dư', bienThe: 300,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('cd:', '').split(':').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    const a = p[0], b = p[1];
    if (!kq.dap || kq.dap.kieu !== 'thuongDu') return 'đáp án phải có kiểu thuongDu';
    if (b < 2 || b > 9) return 'số chia ' + b + ' không có 1 chữ số';
    if (a < 10 || a > 999) return 'số bị chia ' + a + ' không có 2–3 chữ số';
    if (kq.dap.du < 1) return 'dư ' + kq.dap.du + ' phải lớn hơn 0, nếu không thì đây là phép chia hết';
    if (kq.dap.du >= b) return 'dư ' + kq.dap.du + ' phải nhỏ hơn số chia ' + b;
    if (kq.dap.thuong * b + kq.dap.du !== a) return 'thương × số chia + dư không bằng ' + a;
    return true;
  }
});

dangKy({
  id: 'l3-bieu-thuc', lop: 3, ten: 'Tính giá trị biểu thức', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^(\d+)([+-])(\d+)x(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[1]), b = Number(m[3]), c = Number(m[4]);
    const mongDoi = m[2] === '+' ? a + b * c : a - b * c;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa + ' (nhân phải làm trước)';
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    if (b < 2 || b > 9 || c < 2 || c > 9) return 'thừa số ngoài 2..9: ' + kq.khoa;
    if (a < 1 || a > 200) return 'số hạng đầu ' + a + ' ngoài khoảng 1..200: ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l3-bieu-thuc-ngoac', lop: 3, ten: 'Biểu thức có dấu ngoặc', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^\((\d+)([+-])(\d+)\)([:x])(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[1]), b = Number(m[3]), c = Number(m[5]);
    const trong = m[2] === '+' ? a + b : a - b;
    if (trong < 0) return 'giá trị trong ngoặc âm: ' + trong;
    const mongDoi = m[4] === ':' ? trong / c : trong * c;
    if (!Number.isInteger(mongDoi)) return 'kết quả không nguyên: ' + mongDoi;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa + ' (ngoặc phải làm trước)';
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    if (c < 2 || c > 9) return 'số thứ ba ngoài 2..9: ' + kq.khoa;
    if (a < 1 || b < 1) return 'số trong ngoặc phải từ 1 trở lên: ' + kq.khoa;
    if (a > 108 || b > 108) return 'số trong ngoặc vượt 108: ' + kq.khoa;
    return true;
  }
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js l3-`

Kỳ vọng: 24 bài HỎNG (8 bộ sinh × 3 bài), mỗi bài báo `ném lỗi — chưa làm`.

- [ ] **Step 3: Viết thân hàm sinh**

`l3-bang-nhan` và `l3-bang-chia` dùng lại hai hàm đã viết ở Task 7, chỉ đổi bảng và khoảng thừa số:
```js
  sinh(r) { return taoBangNhan(r, BANG_LOP_3, 2, 10); },
```
```js
  sinh(r) { return taoBangChia(r, BANG_LOP_3, 2, 10); },
```

`l3-cong-tru-100k` — nhánh cộng chọn `a` tối đa 89 999 rồi `b` trong khoảng còn lại, nên tổng không bao giờ vượt 99 999:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const a = r.nguyen(1000, 89999);
      const b = r.nguyen(1000, 99999 - a);
      return {
        de: { nhan: null, noiDung: [dinhDangSo(a) + ' + ' + dinhDangSo(b)] },
        dap: a + b, khoa: a + '+' + b
      };
    }
    const a = r.nguyen(2000, 99999);
    const b = r.nguyen(1000, a - 1);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' ' + DAU_TRU + ' ' + dinhDangSo(b)] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

`l3-nhan-1cs`:
```js
  sinh(r) {
    const a = r.nguyen(12, 999);
    const b = r.nguyen(2, 9);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' ' + DAU_NHAN + ' ' + b] },
      dap: a * b, khoa: a + 'x' + b
    };
  },
```

`l3-chia-1cs` — chọn số chia trước rồi chọn thương sao cho tích luôn có 2–3 chữ số:
```js
  sinh(r) {
    const b = r.nguyen(2, 9);
    const thuong = r.nguyen(Math.ceil(10 / b), Math.floor(999 / b));
    const a = b * thuong;
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' : ' + b] },
      dap: thuong, khoa: a + ':' + b
    };
  },
```

`l3-chia-co-du` — số dư luôn nằm trong khoảng 1 đến `b − 1`, nên không bao giờ rơi vào phép chia hết.
Khoảng của thương được tính **theo số chia** chứ không cố định, để số bị chia luôn có 2–3 chữ số:
cận dưới `ceil(9 / b)` đẩy số bị chia lên ít nhất 10, cận trên `floor((1000 − b) / b)` giữ nó dưới 1000.

Một khoảng cố định `2..99` **không dùng được** ở đây: với `b = 2, thuong = 2, du = 1` thì số bị chia
chỉ bằng 5, vi phạm chính điều kiện 2–3 chữ số mà `batBien` kiểm. Có sáu tổ hợp rơi vào bẫy này
(`2×2+1=5`, `2×3+1=7`, `2×4+1=9`, `3×2+1=7`, `3×2+2=8`, `4×2+1=9`).

```js
  sinh(r) {
    const b = r.nguyen(2, 9);
    const thuong = r.nguyen(Math.ceil(9 / b), Math.floor((1000 - b) / b));
    const du = r.nguyen(1, b - 1);
    const a = b * thuong + du;
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' : ' + b] },
      dap: { kieu: 'thuongDu', thuong: thuong, du: du },
      khoa: 'cd:' + a + ':' + b
    };
  },
```

`l3-bieu-thuc` — nhánh trừ chọn `a` từ tích trở lên nên kết quả không âm:
```js
  sinh(r) {
    const b = r.nguyen(2, 9);
    const c = r.nguyen(2, 9);
    const tich = b * c;
    if (r.nguyen(0, 1) === 0) {
      const a = r.nguyen(1, 50);
      return {
        de: { nhan: null, noiDung: [a + ' + ' + b + ' ' + DAU_NHAN + ' ' + c] },
        dap: a + tich, khoa: a + '+' + b + 'x' + c
      };
    }
    const a = r.nguyen(tich, tich + 50);
    return {
      de: { nhan: null, noiDung: [a + ' ' + DAU_TRU + ' ' + b + ' ' + DAU_NHAN + ' ' + c] },
      dap: a - tich, khoa: a + '-' + b + 'x' + c
    };
  },
```

`l3-bieu-thuc-ngoac` — nhánh chia dựng tổng là bội của số chia rồi mới tách thành hai số hạng, nên phép chia luôn hết:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const c = r.nguyen(2, 9);
      const tong = c * r.nguyen(2, 12);
      const a = r.nguyen(1, tong - 1);
      const b = tong - a;
      return {
        de: { nhan: null, noiDung: ['(' + a + ' + ' + b + ') : ' + c] },
        dap: tong / c, khoa: '(' + a + '+' + b + '):' + c
      };
    }
    const a = r.nguyen(20, 99);
    const b = r.nguyen(1, a - 1);
    const c = r.nguyen(2, 9);
    return {
      de: { nhan: null, noiDung: ['(' + a + ' ' + DAU_TRU + ' ' + b + ') ' + DAU_NHAN + ' ' + c] },
      dap: (a - b) * c, khoa: '(' + a + '-' + b + ')x' + c
    };
  },
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `87/87 bài kiểm tra đạt`, mã thoát 0. Tính ra: 15 bài khung + 6 bài sổ đăng ký và đối chứng + 22 bộ sinh × 3 bài = 87.

- [ ] **Step 5: Kiểm tra đủ 22 bộ sinh đã đăng ký**

Chạy:
```bash
node -e "const fs=require('fs'),vm=require('vm');const h=fs.readFileSync('math-on-receipt.html','utf8');const m=h.match(/<script id=\"loi-toan\">([\s\S]*?)<\/script>/);const c={console};vm.createContext(c);vm.runInContext(m[1],c);const s=c.__MOR__.soDangKy;console.log('tong:',s.length);for(const l of [1,2,3])console.log('lop',l+':',c.__MOR__.layTheoLop(l).length);"
```

Kỳ vọng: `tong: 22`, `lop 1: 7`, `lop 2: 7`, `lop 3: 8`.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 8 bộ sinh lớp 3, hoàn tất 22 bộ sinh giai đoạn 1"
```

---

### Task 9: Bộ chọn đề — phân bổ đều, chống trùng, ca ít biến thể

Đây là task chứa cái bẫy nguy hiểm nhất của cả giai đoạn: `l2-bang-chia` chỉ có 20 đề khác nhau, nên xin 30 bài mà cứ sinh lại đến khi hết trùng sẽ treo vĩnh viễn.

**Files:**
- Modify: `math-on-receipt.html` — thêm vào cuối khối `[4]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `layTheoId`, `taoRng`, `soDangKy`
- Produces:
  - `sinhMotBai(bs, r, khoaDaDung: Set<string>): { kq, trung: boolean }` — ném lỗi nếu bộ sinh hỏng sau 50 lần thử
  - `chonDe({ idDuocChon: string[], soBai: number, rng? }): { bai: Array<{bs, kq}>, canhBao: string[] }`

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`:

```js
baiKiemTra('chonDe: phân bổ đều giữa các dạng bài', () => {
  const loi = [];
  const ids = ['l3-bang-nhan', 'l3-bang-chia', 'l3-chia-co-du'];
  const kq = chonDe({ idDuocChon: ids, soBai: 9, rng: taoRng(5) });
  if (kq.bai.length !== 9) loi.push('sinh ra ' + kq.bai.length + ' bài, cần 9');
  for (const id of ids) {
    const dem = kq.bai.filter(b => b.bs.id === id).length;
    if (dem !== 3) loi.push(id + ' xuất hiện ' + dem + ' lần, cần 3');
  }
  return loi;
});

baiKiemTra('chonDe: số bài không chia hết vẫn lệch nhau tối đa 1', () => {
  const loi = [];
  const ids = ['l3-bang-nhan', 'l3-bang-chia', 'l3-chia-co-du'];
  const kq = chonDe({ idDuocChon: ids, soBai: 10, rng: taoRng(6) });
  if (kq.bai.length !== 10) loi.push('sinh ra ' + kq.bai.length + ' bài, cần 10');
  const dem = ids.map(id => kq.bai.filter(b => b.bs.id === id).length);
  if (Math.max.apply(null, dem) - Math.min.apply(null, dem) > 1) {
    loi.push('phân bổ lệch quá 1: ' + dem.join(','));
  }
  return loi;
});

baiKiemTra('chonDe: thứ tự các dạng bài được xáo trộn', () => {
  const loi = [];
  const ids = ['l3-bang-nhan', 'l3-bang-chia'];
  let coXao = false;
  for (let hat = 1; hat <= 30; hat++) {
    const kq = chonDe({ idDuocChon: ids, soBai: 8, rng: taoRng(hat) });
    const chuoi = kq.bai.map(b => b.bs.id === ids[0] ? 'A' : 'B').join('');
    if (chuoi !== 'ABABABAB') { coXao = true; break; }
  }
  if (!coXao) loi.push('các dạng bài luôn xen kẽ đều, không hề xáo trộn');
  return loi;
});

baiKiemTra('chonDe: không có bài trùng khi không gian mẫu đủ lớn', () => {
  const loi = [];
  const kq = chonDe({ idDuocChon: ['l3-cong-tru-100k'], soBai: 50, rng: taoRng(11) });
  const khoa = new Set(kq.bai.map(b => b.kq.khoa));
  if (khoa.size !== 50) loi.push('có bài trùng: chỉ ' + khoa.size + '/50 khóa khác nhau');
  if (kq.canhBao.length !== 0) loi.push('cảnh báo oan: ' + kq.canhBao.join(', '));
  return loi;
});

baiKiemTra('chonDe: dạng ít biến thể vẫn trả đủ số bài và có cảnh báo', () => {
  const loi = [];
  const kq = chonDe({ idDuocChon: ['l2-bang-chia'], soBai: 30, rng: taoRng(13) });
  if (kq.bai.length !== 30) loi.push('sinh ra ' + kq.bai.length + ' bài, cần đủ 30');
  if (kq.canhBao.indexOf('Bảng chia 2 và 5') < 0) {
    loi.push('không cảnh báo dạng ít biến thể, cảnh báo hiện có: ' + JSON.stringify(kq.canhBao));
  }
  return loi;
});

baiKiemTra('chonDe: không chọn dạng nào thì ném lỗi', () => {
  const loi = [];
  let daNem = false;
  try { chonDe({ idDuocChon: [], soBai: 10 }); } catch (e) { daNem = true; }
  if (!daNem) loi.push('không ném lỗi khi danh sách dạng bài rỗng');
  return loi;
});

baiKiemTra('chonDe: bỏ qua id không tồn tại', () => {
  const loi = [];
  const kq = chonDe({ idDuocChon: ['l1-cong-pv10', 'khong-ton-tai'], soBai: 6, rng: taoRng(3) });
  if (kq.bai.length !== 6) loi.push('sinh ra ' + kq.bai.length + ' bài, cần 6');
  if (kq.bai.some(b => b.bs.id !== 'l1-cong-pv10')) loi.push('có bài từ bộ sinh lạ');
  return loi;
});

baiKiemTra('sinhMotBai: bộ sinh luôn hỏng thì báo lỗi chứ không treo', () => {
  const loi = [];
  const hong = { id: 'x', ten: 'Hỏng', sinh() { throw new Error('luôn hỏng'); } };
  let daNem = false;
  try { sinhMotBai(hong, taoRng(1), new Set()); } catch (e) { daNem = true; }
  if (!daNem) loi.push('không ném lỗi khi bộ sinh luôn hỏng');
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js chonDe` rồi `node chay-test.js sinhMotBai`

Kỳ vọng: tất cả HỎNG với `ReferenceError: chonDe is not defined` / `sinhMotBai is not defined`.

Nếu lệnh bị treo quá 30 giây thì đó là bẫy vòng lặp vô tận đã nói ở đầu task — dừng lại và xem lại `sinhMotBai`.

- [ ] **Step 3: Viết phần cài đặt tối thiểu**

Thêm vào cuối khối `[4]`:

```js
/* ---- Chọn đề ---- */

const TOI_DA_THU_LAI = 50;

function sinhMotBai(bs, r, khoaDaDung) {
  let duPhong = null;
  let loiCuoi = null;
  for (let lan = 0; lan < TOI_DA_THU_LAI; lan++) {
    let thu;
    try {
      thu = bs.sinh(r);
    } catch (e) {
      loiCuoi = e;
      continue;
    }
    if (!khoaDaDung.has(thu.khoa)) return { kq: thu, trung: false };
    duPhong = thu;
  }
  if (duPhong) return { kq: duPhong, trung: true };
  throw new Error('Bộ sinh "' + bs.ten + '" hỏng sau ' + TOI_DA_THU_LAI
    + ' lần thử: ' + (loiCuoi ? loiCuoi.message : 'không rõ nguyên nhân'));
}

function chonDe(camNhap) {
  const ds = camNhap.idDuocChon.map(layTheoId).filter(Boolean);
  if (ds.length === 0) throw new Error('Chưa chọn dạng bài nào');

  const r = camNhap.rng || taoRng();

  const thuTu = [];
  for (let i = 0; i < camNhap.soBai; i++) thuTu.push(ds[i % ds.length]);
  const daXao = r.xocXao(thuTu);

  const khoaDaDung = new Set();
  const bai = [];
  const canhBao = [];
  for (const bs of daXao) {
    const mot = sinhMotBai(bs, r, khoaDaDung);
    khoaDaDung.add(mot.kq.khoa);
    bai.push({ bs: bs, kq: mot.kq });
    if (mot.trung && canhBao.indexOf(bs.ten) < 0) canhBao.push(bs.ten);
  }
  return { bai: bai, canhBao: canhBao };
}
```

Điểm mấu chốt chống treo nằm ở `duPhong`: mỗi lần thử đều giữ lại kết quả gần nhất, nên sau 50 vòng mà vẫn trùng thì hàm trả về kết quả trùng đó kèm cờ `trung`, thay vì thử tiếp mãi mãi.

Cập nhật dòng xuất ở cuối khối `[7]`:

```js
globalThis.__MOR__ = { taoRng, soHoc, dinhDangSo, chuoiHoa, soDangKy, dangKy, layTheoLop, layTheoId, quetBoSinh, sinhMotBai, chonDe, baiKiemTra, chayTatCa };
```

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `95/95 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm bộ chọn đề: phân bổ đều, chống trùng, xử lý dạng ít biến thể"
```

---

### Task 10: Khối [5] render — dựng DOM từ giá trị có cấu trúc

**Files:**
- Modify: `math-on-receipt.html` — thêm khối `[5]` giữa khối `[4]` và `[7]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `chuoiHoa`
- Produces:
  - `dungPhanTu(pt): Node`
  - `dungDe(de: {nhan, noiDung}): HTMLElement` — trả về `div.noi-dung-de`
  - `dungBai(stt: number, muc: {bs, kq}, soDong: number): HTMLElement` — trả về `div.bai`
  - `dungDapAn(stt: number, muc: {bs, kq}): HTMLElement` — trả về `div.dong-dap-an`

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Bài kiểm tra chạy được trong Node ở đây là bài quan trọng nhất: nó khẳng định `chuoiHoa` dựng được **mọi** phần tử mà cả 22 bộ sinh có thể tạo ra. Đây là cách bắt sớm trường hợp một bộ sinh trả về kiểu giá trị mà khối render chưa biết xử lý.

Thêm vào khối `[7]`:

```js
baiKiemTra('render: chuoiHoa dựng được mọi phần tử của cả 22 bộ sinh', () => {
  const loi = [];
  for (const bs of soDangKy) {
    for (let i = 0; i < 100; i++) {
      const kq = bs.sinh(taoRng(i + 1));
      try {
        for (const pt of kq.de.noiDung) {
          const s = chuoiHoa(pt);
          if (typeof s !== 'string' || s === '') throw new Error('phần tử đề cho ra chuỗi rỗng');
        }
        const sd = chuoiHoa(kq.dap);
        if (typeof sd !== 'string' || sd === '') throw new Error('đáp án cho ra chuỗi rỗng');
      } catch (e) {
        loi.push(bs.id + ' hạt ' + (i + 1) + ': ' + e.message);
        break;
      }
    }
  }
  return loi;
});

baiKiemTra('render: khối [5] đã được khai báo', () => {
  const loi = [];
  for (const ten of ['dungPhanTu', 'dungDe', 'dungBai', 'dungDapAn']) {
    if (typeof globalThis.__MOR__[ten] !== 'function') loi.push('thiếu hàm ' + ten);
  }
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js render:`

Kỳ vọng: bài `khối [5] đã được khai báo` HỎNG với bốn dòng `thiếu hàm ...`. Bài `chuoiHoa dựng được mọi phần tử` có thể đã đạt sẵn — điều đó vẫn đúng, nó xác nhận rằng 22 bộ sinh hiện tại không dùng kiểu giá trị nào lạ.

- [ ] **Step 3: Viết phần cài đặt tối thiểu**

Thêm khối `[5]` vào giữa khối `[4]` và khối `[7]`:

```js
/* ================= [5] render ================= */

function dungPhanTu(pt) {
  return document.createTextNode(chuoiHoa(pt));
}

function dungDe(de) {
  const goc = document.createElement('div');
  goc.className = 'noi-dung-de';
  if (de.nhan) {
    const n = document.createElement('div');
    n.className = 'nhan-de';
    n.textContent = de.nhan;
    goc.appendChild(n);
  }
  for (const pt of de.noiDung) {
    const d = document.createElement('div');
    d.className = 'dong-de';
    d.appendChild(dungPhanTu(pt));
    goc.appendChild(d);
  }
  return goc;
}

function dungBai(stt, muc, soDong) {
  const goc = document.createElement('div');
  goc.className = 'bai';

  const dau = document.createElement('div');
  dau.className = 'so-thu-tu';
  dau.textContent = stt + ')';
  goc.appendChild(dau);

  goc.appendChild(dungDe(muc.kq.de));

  for (let i = 0; i < soDong; i++) {
    const dk = document.createElement('div');
    dk.className = 'dong-ke';
    goc.appendChild(dk);
  }
  return goc;
}

function dungDapAn(stt, muc) {
  const d = document.createElement('div');
  d.className = 'dong-dap-an';
  d.textContent = stt + ')  ' + chuoiHoa(muc.kq.dap);
  return d;
}
```

Cập nhật dòng xuất ở cuối khối `[7]`, thêm bốn hàm mới:

```js
globalThis.__MOR__ = { taoRng, soHoc, dinhDangSo, chuoiHoa, soDangKy, dangKy, layTheoLop, layTheoId, quetBoSinh, sinhMotBai, chonDe, dungPhanTu, dungDe, dungBai, dungDapAn, baiKiemTra, chayTatCa };
```

Bốn hàm này gọi `document`, nhưng chỉ gọi **khi được thực thi**, không phải lúc nạp mã. Node nạp được bình thường; chỉ khi nào gọi thẳng chúng trong Node mới lỗi, và không bài kiểm tra nào của Node làm vậy. Phần dựng DOM được kiểm tra thật ở Task 13 trong trình duyệt.

- [ ] **Step 4: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `97/97 bài kiểm tra đạt`, mã thoát 0.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm khối render: dựng DOM cho đề, dòng kẻ và đáp án"
```

---

### Task 11: Khối [6] giao diện — form và hai cột đề, đáp án

**Files:**
- Modify: `math-on-receipt.html` — thay phần `<body>`, thêm CSS màn hình, thêm khối `[6]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `soDangKy`, `layTheoLop`, `chonDe`, `dungBai`, `dungDapAn`
- Produces:
  - `soDongMacDinh(lop: number): number`
  - `kepTrongKhoang(v: any, min: number, max: number, macDinh: number): number`
  - `khoiDongGiaoDien(): void`

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`:

```js
baiKiemTra('giao diện: soDongMacDinh đúng theo bảng của spec', () => {
  const loi = [];
  const mongDoi = { 1: 3, 2: 3, 3: 6, 4: 6, 5: 6, 6: 8, 7: 8, 8: 10, 9: 10 };
  for (const lop of Object.keys(mongDoi)) {
    const thuc = soDongMacDinh(Number(lop));
    if (thuc !== mongDoi[lop]) loi.push('lớp ' + lop + ': ' + thuc + ', mong đợi ' + mongDoi[lop]);
  }
  return loi;
});

baiKiemTra('giao diện: kepTrongKhoang xử lý mọi kiểu nhập bậy', () => {
  const loi = [];
  const ca = [
    [20, 20], [0, 1], [-5, 1], [51, 50], [999, 50], [1, 1], [50, 50],
    ['', 20], ['abc', 20], [null, 20], [undefined, 20], [NaN, 20], [Infinity, 20],
    ['30', 30], [7.4, 7], [7.6, 8]
  ];
  for (const [vao, ra] of ca) {
    const thuc = kepTrongKhoang(vao, 1, 50, 20);
    if (thuc !== ra) loi.push('kepTrongKhoang(' + JSON.stringify(vao) + ') = ' + thuc + ', mong đợi ' + ra);
  }
  return loi;
});

baiKiemTra('giao diện: mọi lớp có bộ sinh đều có ít nhất một dạng bài', () => {
  const loi = [];
  const cacLop = Array.from(new Set(soDangKy.map(b => b.lop)));
  if (cacLop.length === 0) loi.push('chưa có bộ sinh nào');
  for (const lop of cacLop) {
    const ds = layTheoLop(lop);
    if (ds.length === 0) loi.push('lớp ' + lop + ' không có dạng bài nào');
    for (const bs of ds) {
      if (typeof bs.ten !== 'string' || bs.ten === '') loi.push(bs.id + ' thiếu nhãn hiển thị');
    }
  }
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

Chạy: `node chay-test.js "giao diện:"`

Kỳ vọng: hai bài đầu HỎNG với `ReferenceError: soDongMacDinh is not defined` / `kepTrongKhoang is not defined`. Bài thứ ba đạt sẵn.

- [ ] **Step 3: Thay phần `<body>` và thêm CSS màn hình**

Thay toàn bộ `<div id="goc"></div>` bằng:

```html
<div id="goc">
  <h1>Toán trên giấy in nhiệt</h1>

  <div id="bang-dieu-khien" class="khong-in">
    <div class="hang">
      <label>Lớp <select id="o-lop"></select></label>
      <label>Số bài <input id="o-so-bai" type="number" min="1" max="50" value="20"></label>
      <label>Số dòng kẻ <input id="o-so-dong" type="number" min="0" max="15"></label>
    </div>
    <fieldset id="khung-dang-bai">
      <legend>Dạng bài</legend>
      <div class="hang">
        <button type="button" id="nut-chon-het">Chọn hết</button>
        <button type="button" id="nut-bo-het">Bỏ hết</button>
      </div>
      <div id="danh-sach-dang-bai"></div>
    </fieldset>
    <p id="nhac-nho" class="nhac-nho"></p>
    <button type="button" id="nut-tao-de">Tạo đề</button>
  </div>

  <div id="ket-qua">
    <div id="cot-de">
      <div id="to-de"></div>
      <button type="button" id="nut-in" class="khong-in">In đề</button>
    </div>
    <div id="cot-dap-an" class="khong-in">
      <h2>Đáp án</h2>
      <p class="ghi-chu">Phần này không bao giờ được in ra giấy.</p>
      <div id="danh-sach-dap-an"></div>
    </div>
  </div>
</div>
```

Thêm vào thẻ `<style>`, phía dưới dòng `:root`:

```css
body { font-family: system-ui, "Segoe UI", sans-serif; margin: 0; padding: 16px; line-height: 1.5; }
h1 { font-size: 1.25rem; margin: 0 0 16px; }
.hang { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 8px; }
label { display: inline-flex; gap: 6px; align-items: center; }
input[type="number"] { width: 5em; }
#khung-dang-bai { margin: 12px 0; border: 1px solid #ccc; border-radius: 6px; }
#danh-sach-dang-bai { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 4px 16px; }
.nhac-nho { color: #a00; min-height: 1.5em; margin: 4px 0; }
#nut-tao-de { font-size: 1rem; padding: 8px 20px; }
#ket-qua { display: flex; gap: 24px; align-items: flex-start; margin-top: 20px; }
#cot-de, #cot-dap-an { flex: 1 1 320px; min-width: 0; }
#to-de { width: var(--kho-in); font: var(--co-chu)/1.45 Consolas, "DejaVu Sans Mono", monospace; border: 1px dashed #bbb; padding: 4mm 0; }
.dau-to-de { text-align: center; font-weight: bold; margin-bottom: 2mm; }
.dong-dau { margin: 0 3mm; }
.duong-ngan { border-top: 1px solid #000; margin: 2mm 3mm; }
.bai { margin: 0 3mm 4mm; }
.so-thu-tu { font-weight: bold; float: left; margin-right: 2mm; }
.noi-dung-de { overflow: hidden; }
.nhan-de { margin-bottom: 1mm; }
.dong-de { white-space: pre-wrap; }
.dong-ke { border-bottom: 1px solid #000; height: 5mm; clear: both; }
.dong-dap-an { font-family: Consolas, "DejaVu Sans Mono", monospace; }

/* Ba quy tắc float ở trên là thứ đặt số thứ tự và đề bài trên CÙNG MỘT DÒNG,
   đúng như mọi hình mô phỏng trong spec. Không có chúng, `.so-thu-tu` và
   `.noi-dung-de` đều là div khối nên xếp chồng lên nhau, tốn trọn một dòng
   mỗi bài chỉ để in "1)" — tờ 20 bài dài thêm khoảng 10cm giấy.
   `overflow: hidden` tạo ngữ cảnh định dạng khối để đề dài xuống dòng thì
   thụt vào thẳng cột thay vì chui xuống dưới số thứ tự.
   `clear: both` giữ các dòng kẻ luôn bắt đầu bên dưới phần đề. */
.ghi-chu { color: #666; font-size: 0.85rem; }
@media (max-width: 700px) { #ket-qua { flex-direction: column; } }
```

- [ ] **Step 4: Thêm khối [6]**

Đặt khối `[6]` giữa khối `[5]` và khối `[7]`:

```js
/* ================= [6] ui ================= */

const SO_DONG_THEO_LOP = { 1: 3, 2: 3, 3: 6, 4: 6, 5: 6, 6: 8, 7: 8, 8: 10, 9: 10 };
const SO_BAI_MAC_DINH = 20;
const SO_BAI_MIN = 1, SO_BAI_MAX = 50;
const SO_DONG_MIN = 0, SO_DONG_MAX = 15;

function soDongMacDinh(lop) {
  return SO_DONG_THEO_LOP[lop] || 6;
}

function kepTrongKhoang(v, min, max, macDinh) {
  if (v === '' || v === null || v === undefined) return macDinh;
  const n = Number(v);
  if (!Number.isFinite(n)) return macDinh;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function khoiDongGiaoDien() {
  const oLop = document.getElementById('o-lop');
  const oSoBai = document.getElementById('o-so-bai');
  const oSoDong = document.getElementById('o-so-dong');
  const dsDangBai = document.getElementById('danh-sach-dang-bai');
  const nhacNho = document.getElementById('nhac-nho');
  const nutTaoDe = document.getElementById('nut-tao-de');
  const toDe = document.getElementById('to-de');
  const dsDapAn = document.getElementById('danh-sach-dap-an');
  const nutIn = document.getElementById('nut-in');

  const cacLop = Array.from(new Set(soDangKy.map(b => b.lop))).sort((a, b) => a - b);
  for (const lop of cacLop) {
    const o = document.createElement('option');
    o.value = String(lop);
    o.textContent = 'Lớp ' + lop;
    oLop.appendChild(o);
  }

  function lopDangChon() { return Number(oLop.value); }

  function dungDanhSachDangBai() {
    dsDangBai.innerHTML = '';
    for (const bs of layTheoLop(lopDangChon())) {
      const nhan = document.createElement('label');
      const o = document.createElement('input');
      o.type = 'checkbox';
      o.value = bs.id;
      o.checked = true;
      o.addEventListener('change', capNhatTrangThaiNut);
      nhan.appendChild(o);
      nhan.appendChild(document.createTextNode(' ' + bs.ten));
      dsDangBai.appendChild(nhan);
    }
  }

  function idDuocChon() {
    return Array.prototype.slice
      .call(dsDangBai.querySelectorAll('input[type="checkbox"]'))
      .filter(o => o.checked)
      .map(o => o.value);
  }

  function capNhatTrangThaiNut() {
    const trong = idDuocChon().length === 0;
    nutTaoDe.disabled = trong;
    nhacNho.textContent = trong ? 'Hãy chọn ít nhất một dạng bài.' : '';
  }

  function doiLop() {
    dungDanhSachDangBai();
    oSoDong.value = String(soDongMacDinh(lopDangChon()));
    capNhatTrangThaiNut();
  }

  function taoDe() {
    const lop = lopDangChon();
    const soBai = kepTrongKhoang(oSoBai.value, SO_BAI_MIN, SO_BAI_MAX, SO_BAI_MAC_DINH);
    const soDong = kepTrongKhoang(oSoDong.value, SO_DONG_MIN, SO_DONG_MAX, soDongMacDinh(lop));
    oSoBai.value = String(soBai);
    oSoDong.value = String(soDong);

    let kq;
    try {
      kq = chonDe({ idDuocChon: idDuocChon(), soBai: soBai });
    } catch (e) {
      nhacNho.textContent = 'Không tạo được đề: ' + e.message;
      return;
    }

    toDe.innerHTML = '';
    const dau = document.createElement('div');
    dau.className = 'dau-to-de';
    dau.textContent = 'TOÁN LỚP ' + lop;
    toDe.appendChild(dau);

    const hoTen = document.createElement('div');
    hoTen.className = 'dong-dau';
    hoTen.textContent = 'Họ tên: ..............';
    toDe.appendChild(hoTen);

    const ngay = document.createElement('div');
    ngay.className = 'dong-dau';
    ngay.textContent = 'Ngày:  ..../..../.....';
    toDe.appendChild(ngay);

    const duong = document.createElement('div');
    duong.className = 'duong-ngan';
    toDe.appendChild(duong);

    dsDapAn.innerHTML = '';
    kq.bai.forEach(function (muc, i) {
      toDe.appendChild(dungBai(i + 1, muc, soDong));
      dsDapAn.appendChild(dungDapAn(i + 1, muc));
    });

    nhacNho.textContent = kq.canhBao.length
      ? 'Dạng bài sau có ít biến thể nên một số bài bị lặp lại: ' + kq.canhBao.join(', ')
      : '';
  }

  oLop.addEventListener('change', doiLop);
  nutTaoDe.addEventListener('click', taoDe);
  nutIn.addEventListener('click', function () { window.print(); });

  oLop.value = String(cacLop[0]);
  oSoBai.value = String(SO_BAI_MAC_DINH);
  doiLop();
}
```

Ở cuối khối `[7]`, sau dòng xuất `globalThis.__MOR__`, thêm:

```js
if (typeof document !== 'undefined') khoiDongGiaoDien();
```

Và bổ sung hai hàm mới vào dòng xuất:

```js
globalThis.__MOR__ = { taoRng, soHoc, dinhDangSo, chuoiHoa, soDangKy, dangKy, layTheoLop, layTheoId, quetBoSinh, sinhMotBai, chonDe, dungPhanTu, dungDe, dungBai, dungDapAn, soDongMacDinh, kepTrongKhoang, baiKiemTra, chayTatCa };
```

- [ ] **Step 5: Chạy test để xác nhận nó đạt**

Chạy: `node chay-test.js`

Kỳ vọng: `100/100 bài kiểm tra đạt`, mã thoát 0. Không có lỗi `document is not defined` — nếu có, nghĩa là `khoiDongGiaoDien()` đang bị gọi mà thiếu hàng rào `typeof document !== 'undefined'`.

- [ ] **Step 6: Kiểm tra bằng tay trong trình duyệt**

Mở `math-on-receipt.html` bằng nhấp đúp, rồi kiểm tra từng mục:

1. Ô Lớp chỉ có ba lựa chọn: Lớp 1, Lớp 2, Lớp 3.
2. Chọn Lớp 1 — danh sách hiện 7 dạng bài, tất cả đã tích sẵn, ô Số dòng kẻ tự nhảy về `3`.
3. Chọn Lớp 3 — danh sách hiện 8 dạng bài, ô Số dòng kẻ tự nhảy về `6`.
4. Bấm "Bỏ hết" — nút Tạo đề mờ đi, hiện dòng đỏ "Hãy chọn ít nhất một dạng bài."
5. Bấm "Chọn hết" rồi bấm Tạo đề — cột trái hiện 20 bài kèm dòng kẻ, cột phải hiện 20 đáp án.
6. Nhập Số bài `999` rồi Tạo đề — ô tự chỉnh về `50` và sinh ra 50 bài.
7. Nhập Số bài để trống rồi Tạo đề — ô tự chỉnh về `20`.
8. Chọn riêng Lớp 2 với mỗi dạng "Bảng chia 2 và 5", Số bài `30`, bấm Tạo đề — vẫn ra đủ 30 bài và hiện dòng nhắc về dạng bài ít biến thể.
9. Bảng điều khiển của trình duyệt không có lỗi nào.

- [ ] **Step 7: Nối hai nút Chọn hết và Bỏ hết**

Hai nút này đã có trong HTML nhưng chưa được nối. Thêm vào `khoiDongGiaoDien`, ngay trước dòng `oLop.addEventListener`:

```js
  function datTatCa(giaTri) {
    const cac = dsDangBai.querySelectorAll('input[type="checkbox"]');
    for (let i = 0; i < cac.length; i++) cac[i].checked = giaTri;
    capNhatTrangThaiNut();
  }
  document.getElementById('nut-chon-het').addEventListener('click', function () { datTatCa(true); });
  document.getElementById('nut-bo-het').addEventListener('click', function () { datTatCa(false); });
```

Kiểm tra lại mục 4 và 5 ở Step 6 — hai nút phải hoạt động.

- [ ] **Step 8: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm giao diện: form chọn lớp, dạng bài, số bài, số dòng và hai cột đề, đáp án"
```

Ghi chú về `.dong-de`: quy tắc chỉ có `white-space: pre-wrap`, **cố ý không có** `overflow-wrap: break-word`. Số như `41 507` dùng khoảng trắng không ngắt nên không bị bẻ đôi; và nếu một đề bài dài quá khổ giấy thì nó sẽ tràn ra chứ không âm thầm xuống dòng giữa con số. Task 13 dựa đúng vào chỗ tràn đó để phát hiện lỗi.

---

### Task 12: CSS in khổ 58mm

**Files:**
- Modify: `math-on-receipt.html` — thêm khối `@media print` vào thẻ `<style>`

**Interfaces:**
- Consumes: các class `khong-in`, `bai`, `dong-ke`, `to-de` đã có từ Task 10 và 11
- Produces: không có API mới

- [ ] **Step 1: Thêm khối in vào cuối thẻ `<style>`**

```css
@media print {
  @page { size: 58mm auto; margin: 0; }

  html, body { margin: 0; padding: 0; background: #fff; }
  h1 { display: none; }
  .khong-in { display: none !important; }

  #ket-qua { display: block; margin: 0; gap: 0; }
  #cot-de { flex: none; min-width: 0; }

  #to-de {
    width: var(--kho-in);
    margin: 0 auto;
    border: none;
    padding: 3mm 0 8mm;
    color: #000;
    font: var(--co-chu)/1.45 Consolas, "DejaVu Sans Mono", monospace;
  }

  .bai { break-inside: avoid; page-break-inside: avoid; }
  .dong-ke { border-bottom: 1px solid #000; height: 5mm; }
}
```

Ba điểm cần hiểu:

- `padding: 3mm 0 8mm` — phần đệm 8mm ở dưới để khi giấy bị cắt không mất mất dòng kẻ của bài cuối.
- `margin: 0 auto` với bề rộng 48mm — nội dung nằm giữa khổ giấy 58mm, chừa 5mm mỗi bên. Đa số máy in nhiệt 58mm chỉ in được đúng vùng 48mm ở giữa.
- `break-inside: avoid` trên `.bai` — không cắt một bài làm đôi. Giấy cuộn không có trang, nhưng trình duyệt vẫn phân trang theo chiều dài, nên quy tắc này vẫn có tác dụng.

- [ ] **Step 2: Kiểm tra bản xem trước khi in**

Mở `math-on-receipt.html`, chọn Lớp 3, Số bài `5`, bấm Tạo đề, rồi bấm nút "In đề" để mở hộp thoại in. Trong bản xem trước, kiểm tra:

1. **Không có đáp án ở bất kỳ đâu.** Đây là điều quan trọng nhất — kiểm tra kỹ cả phần cuối bản in.
2. Không có form, không có nút bấm, không có tiêu đề "Toán trên giấy in nhiệt".
3. Không có nét đứt viền quanh tờ đề (viền `#to-de` chỉ dùng lúc xem trên màn hình).
4. Có dòng đầu `TOÁN LỚP 3`, dòng `Họ tên`, dòng `Ngày`, và một đường kẻ ngang.
5. Đủ 5 bài, mỗi bài có 6 dòng kẻ liền nét.
6. Không bài nào bị cắt làm đôi giữa hai trang.
7. Chiều rộng nội dung khoảng 48mm, không bị tràn sang mép.

- [ ] **Step 3: Kiểm tra trên khổ giấy dài**

Đặt Số bài `50`, Tạo đề, mở xem trước khi in. Cuộn xuống hết và xác nhận bài số 50 hiện đủ cả sáu dòng kẻ, không bị cụt ở đáy.

- [ ] **Step 4: Ghi lại cách chỉnh nếu máy in cắt mép**

Thêm bình luận ngay phía trên dòng `:root` trong thẻ `<style>`:

```css
/* Nếu máy in cắt mất mép giấy, giảm --kho-in (ví dụ 44mm).
   Nếu chữ quá nhỏ hoặc quá to, chỉnh --co-chu.
   Hai biến này là chỗ duy nhất cần sửa để hợp với từng máy in. */
```

- [ ] **Step 5: Chạy lại toàn bộ test và commit**

Chạy: `node chay-test.js`

Kỳ vọng: `100/100 bài kiểm tra đạt`.

```bash
git add math-on-receipt.html
git commit -m "Thêm CSS in khổ 58mm, ẩn form và đáp án khỏi bản in"
```

---

### Task 13: Trang tự kiểm tra `?test=1` và phép đo tràn khổ giấy

Task cuối khép lại tầng kiểm tra mà Node không làm được: đo **thật** bề rộng và số dòng của từng đề sau khi dựng vào khung 48mm với đúng cỡ chữ in.

**Files:**
- Modify: `math-on-receipt.html` — thêm CSS khung đo, mở rộng khối `[7]`, sửa đoạn khởi động ở cuối

**Interfaces:**
- Consumes: `chayTatCa`, `soDangKy`, `dungDe`, `taoRng`
- Produces:
  - `laCheDoKiemTra(): boolean`
  - `doKhoGiay(bs, soCa): string[]`
  - `chayTrangKiemTra(): void`

- [ ] **Step 1: Thêm CSS cho khung đo**

Thêm vào thẻ `<style>`, phía trên khối `@media print`:

```css
.khung-do {
  position: absolute; left: -10000px; top: 0;
  width: var(--kho-in);
  font: var(--co-chu)/1.45 Consolas, "DejaVu Sans Mono", monospace;
}
#bang-ket-qua { font-family: Consolas, "DejaVu Sans Mono", monospace; font-size: 0.85rem; }
#bang-ket-qua .dat { color: #060; }
#bang-ket-qua .hong { color: #a00; font-weight: bold; }
#bang-ket-qua .chi-tiet { color: #a00; margin-left: 2em; white-space: pre-wrap; }
</style>
```

Khung đo dùng đúng bề rộng `--kho-in` và đúng phông, cỡ chữ, giãn dòng của bản in. Nhờ vậy con số đo được là con số thật sẽ xảy ra trên giấy.

**Phải đo `dungBai`, không phải `dungDe`.** Số thứ tự bài được thả nổi sang trái và chiếm mất một
phần bề rộng, nên đề bài thực tế chỉ còn khoảng 48mm trừ đi chỗ của `"20)"` cộng lề. Đo riêng
`dungDe` sẽ cho kết quả rộng rãi hơn sự thật và bỏ lọt đúng những đề sát mép. Tham số `soDong` truyền
`0` vì phép đo chỉ quan tâm phần đề, không cần các dòng kẻ trống.

**Và phải đo trên `.noi-dung-de`, không phải trên khung ngoài.** Đây là chỗ dễ sai nhất của cả task,
vì sai theo kiểu *trông như đã kiểm tra nhưng không kiểm gì*. `.noi-dung-de` mang `overflow: hidden`
— quy tắc cần thiết để dựng bố cục thả nổi ở Task 11 — nên nó **cắt phần tràn của chính nó trước khi
phần tràn đó góp vào `scrollWidth` của khung cha**. Đo bằng `khung.scrollWidth > khung.clientWidth`
thì con số hai vế luôn bằng nhau và phép đo không bao giờ báo lỗi được.

Đã kiểm chứng bằng Chrome không giao diện: với một đề dài 60 ký tự không ngắt được, cách đo cũ báo
`TẤT CẢ 122 BÀI ĐỀU ĐẠT`, còn cách đo trên `.noi-dung-de` báo `tràn ngang 363px > 139px`. Con số
`139px` chính là bề rộng thật còn lại cho đề sau khi số thứ tự chiếm chỗ — khoảng 23 ký tự.

**Mẫu tham chiếu chiều cao cũng phải dựng trong `.noi-dung-de`.** `.bai` có lề dưới 4mm; nếu lấy
`khung.scrollHeight` làm mẫu thì lề đó lọt vào phép chia và mọi đề bị đếm thừa đúng một dòng, khiến
ngưỡng `TOI_DA_DONG_DE = 3` thực chất thành 2.

**Toàn bộ thân hàm bọc trong `try ... finally`** để khung đo luôn được gỡ bỏ, kể cả khi một bộ sinh
ném lỗi giữa chừng. Không có nó, một khung `position: absolute` mồ côi sẽ nằm lại trong trang cho
đến hết phiên.

- [ ] **Step 2: Thêm hàm đo và trang kiểm tra vào khối `[7]`**

```js
const SO_CA_DO_KHO_GIAY = 100;
const TOI_DA_DONG_DE = 3;

function laCheDoKiemTra() {
  return typeof location !== 'undefined' && /[?&]test=1(?:&|$)/.test(location.search);
}

function doKhoGiay(bs, soCa) {
  const khung = document.createElement('div');
  khung.className = 'khung-do';
  document.body.appendChild(khung);

  const loi = [];
  try {
    const mauNgoai = document.createElement('div');
    mauNgoai.className = 'noi-dung-de';
    const mau = document.createElement('div');
    mau.className = 'dong-de';
    mau.textContent = 'X';
    mauNgoai.appendChild(mau);
    khung.appendChild(mauNgoai);
    const caoMotDong = mauNgoai.scrollHeight;

    if (!caoMotDong) return ['không đo được chiều cao một dòng — phông chưa sẵn sàng?'];

    for (let i = 0; i < soCa && loi.length < 10; i++) {
      const kq = bs.sinh(taoRng(i + 1));
      khung.innerHTML = '';
      khung.appendChild(dungBai(i + 1, { bs: bs, kq: kq }, 0));

      const noi = khung.querySelector('.noi-dung-de');
      if (!noi) {
        loi.push('hạt ' + (i + 1) + ': không dựng được .noi-dung-de');
        continue;
      }

      if (noi.scrollWidth > noi.clientWidth + 1) {
        loi.push('hạt ' + (i + 1) + ': tràn ngang ' + noi.scrollWidth + 'px > '
          + noi.clientWidth + 'px — ' + kq.khoa);
      }
      const soDong = Math.round(noi.scrollHeight / caoMotDong);
      if (soDong > TOI_DA_DONG_DE) {
        loi.push('hạt ' + (i + 1) + ': đề chiếm ' + soDong + ' dòng, tối đa cho phép '
          + TOI_DA_DONG_DE + ' — ' + kq.khoa);
      }
    }
  } finally {
    khung.remove();
  }

  return loi;
}

function dangKyKiemTraKhoGiay() {
  for (const bs of soDangKy) {
    baiKiemTra(bs.id + ': vừa khổ giấy 58mm', (function (bs) {
      return function () { return doKhoGiay(bs, SO_CA_DO_KHO_GIAY); };
    })(bs));
  }
}

function chayTrangKiemTra() {
  dangKyKiemTraKhoGiay();

  const goc = document.getElementById('goc');
  goc.innerHTML = '<h1>Tự kiểm tra</h1>'
    + '<p id="tien-do">Đang chuẩn bị…</p>'
    + '<div id="bang-ket-qua"></div>';
  const tienDo = document.getElementById('tien-do');
  const bang = document.getElementById('bang-ket-qua');

  const danhSach = boKiemTra.slice();
  let chiSo = 0, dat = 0, hong = 0;

  function chayMotLo() {
    const moc = Date.now();
    while (chiSo < danhSach.length && Date.now() - moc < 100) {
      const b = danhSach[chiSo++];
      let chiTiet;
      try {
        chiTiet = b.ham();
      } catch (e) {
        chiTiet = ['ném lỗi: ' + (e && e.stack ? e.stack : e)];
      }
      const dong = document.createElement('div');
      if (!chiTiet || chiTiet.length === 0) {
        dat++;
        dong.className = 'dat';
        dong.textContent = 'ĐẠT   ' + b.ten;
      } else {
        hong++;
        dong.className = 'hong';
        dong.textContent = 'HỎNG  ' + b.ten;
        const ct = document.createElement('div');
        ct.className = 'chi-tiet';
        ct.textContent = chiTiet.join('\n');
        dong.appendChild(ct);
      }
      bang.appendChild(dong);
    }
    tienDo.textContent = chiSo + '/' + danhSach.length + ' bài — ' + dat + ' đạt, ' + hong + ' hỏng';
    if (chiSo < danhSach.length) {
      setTimeout(chayMotLo, 0);
    } else {
      tienDo.textContent = hong === 0
        ? 'TẤT CẢ ' + dat + ' BÀI ĐỀU ĐẠT'
        : hong + '/' + danhSach.length + ' BÀI HỎNG';
      tienDo.className = hong === 0 ? 'dat' : 'hong';
    }
  }
  setTimeout(chayMotLo, 0);
}
```

- [ ] **Step 3: Sửa đoạn khởi động ở cuối khối `[7]`**

Thay dòng khởi động đã thêm ở Task 11 bằng:

```js
globalThis.__MOR__ = { taoRng, soHoc, dinhDangSo, chuoiHoa, soDangKy, dangKy, layTheoLop, layTheoId, quetBoSinh, sinhMotBai, chonDe, dungPhanTu, dungDe, dungBai, dungDapAn, soDongMacDinh, kepTrongKhoang, laCheDoKiemTra, doKhoGiay, baiKiemTra, chayTatCa };

if (typeof document !== 'undefined') {
  if (laCheDoKiemTra()) chayTrangKiemTra();
  else khoiDongGiaoDien();
}
```

Phép đo khổ giấy **không** được đăng ký ở chế độ Node, vì `dangKyKiemTraKhoGiay` chỉ được gọi bên trong `chayTrangKiemTra`. Đó là chủ ý: `doKhoGiay` cần DOM thật để đo, không giả lập được.

- [ ] **Step 4: Chạy test trong Node để xác nhận không hỏng gì**

Chạy: `node chay-test.js`

Kỳ vọng: `100/100 bài kiểm tra đạt`, mã thoát 0. Con số vẫn là 100 chứ không phải 122 — đúng như thiết kế, 22 bài đo khổ giấy chỉ chạy trong trình duyệt.

- [ ] **Step 5: Chạy trang tự kiểm tra trong trình duyệt**

Mở `math-on-receipt.html?test=1`.

Kỳ vọng: trang hiện danh sách **122 bài** (100 bài của Node cộng 22 bài đo khổ giấy), chạy hết trong vài giây với thanh tiến độ nhích dần, và kết thúc bằng dòng xanh `TẤT CẢ 122 BÀI ĐỀU ĐẠT`.

Nếu có bài `vừa khổ giấy 58mm` bị hỏng, thông báo sẽ chỉ đúng bộ sinh và hạt giống gây tràn. Cách xử lý: rút gọn đề bài của bộ sinh đó, hoặc tách nhãn xuống dòng riêng, chứ **không** nới `--kho-in` — vì con số 48mm là giới hạn vật lý của máy in.

- [ ] **Step 6: Kiểm tra chế độ kiểm tra không phá giao diện thường**

Mở `math-on-receipt.html` (không có `?test=1`) và xác nhận giao diện bình thường vẫn hiện đúng, tạo đề được.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm trang tự kiểm tra ?test=1 và phép đo tràn khổ giấy 58mm"
```

---

## Nghiệm thu Giai đoạn 1

Chạy hết bảy mục dưới đây trước khi coi giai đoạn là xong.

| # | Việc cần làm | Kết quả phải đạt |
|---|---|---|
| 1 | Nhấp đúp `math-on-receipt.html` | Trang hiện đầy đủ, không cần máy chủ, không cần mạng, bảng điều khiển trình duyệt sạch lỗi |
| 2 | `node chay-test.js` | `100/100 bài kiểm tra đạt`, mã thoát 0 |
| 3 | Mở `math-on-receipt.html?test=1` | `TẤT CẢ 122 BÀI ĐỀU ĐẠT` |
| 4 | Chọn từng lớp 1, 2, 3 rồi Tạo đề | Đề và đáp án hiện đúng, số dòng kẻ mặc định lần lượt là 3, 3, 6 |
| 5 | Bấm In đề, xem bản xem trước | Chỉ có câu hỏi; **không có đáp án**, không có form, rộng đúng 48mm |
| 6 | Xóa `chay-test.js` rồi mở lại trang | Ứng dụng vẫn chạy đầy đủ (rồi khôi phục lại file) |
| 7 | Đọc lướt toàn bộ chữ trên màn hình và trên bản in | Tất cả là tiếng Việt; dấu trừ là `−`, phép chia là `:`, phép nhân là `×` |

## Ba giai đoạn còn lại

Mỗi giai đoạn sẽ có một kế hoạch riêng, viết khi giai đoạn trước đã nghiệm thu xong.

| GĐ | Nội dung | Bộ sinh | Phần khung phải mở rộng |
|---|---|---|---|
| 2 | Lớp 4–5 | 16 | Kiểu `Frac` trong khối `[3]`; `dungPhanTu` dựng phân số xếp chồng bằng DOM thật thay vì chỉ text; `soHoc.ucln` |
| 3 | Lớp 6–7 | 17 | Kiểu `Poly`; số nguyên âm; lũy thừa và căn bậc hai; `soHoc.laNguyenTo`, `phanTichThuaSo`, `bcnn` |
| 4 | Lớp 8–9 | 15 | Phân thức; phương trình; hệ phương trình; kiểu `Can`, `Cap`; kiểm tra ngược bằng cách thế giá trị ngẫu nhiên |

Khung dựng ở Giai đoạn 1 không cần sửa lại ở các giai đoạn sau: thêm một lớp chỉ là thêm các lời gọi `dangKy`, và ô chọn Lớp trên giao diện tự mọc thêm lựa chọn vì nó đọc từ `soDangKy`.
