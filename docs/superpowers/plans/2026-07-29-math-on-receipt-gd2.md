# Toán trên giấy in nhiệt — Kế hoạch triển khai Giai đoạn 2

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm 16 bộ sinh đề lớp 4–5, và mở rộng khung để dựng được phân số xếp chồng như sách giáo khoa.

**Architecture:** Giai đoạn 1 đã dựng xong toàn bộ khung: 22 bộ sinh lớp 1–3, bộ chọn đề, bộ dựng hình, giao diện, CSS in 58mm, và khung tự kiểm tra hai tầng. Giai đoạn 2 không sửa kiến trúc, chỉ nới ba chỗ đã được thiết kế sẵn để nới: thêm kiểu giá trị `Frac` vào khối `[3]`, cho `dungPhanTu` dựng cấu trúc DOM thật thay vì chỉ node văn bản, và đổi phép đếm dòng của `doKhoGiay` thành ngân sách chiều cao theo mm.

**Tech Stack:** JavaScript thuần (ES2020), HTML, CSS. Không thư viện, không bước build. Node v24 và Chrome không giao diện chỉ dùng để chạy kiểm tra lúc phát triển.

**Spec:** `docs/superpowers/specs/2026-07-28-math-on-receipt-design.md`
**Nghiệm thu GĐ1 và tồn đọng:** `docs/superpowers/NGHIEM-THU-GD1.md`

## Global Constraints

Giữ nguyên từ Giai đoạn 1, không mục nào được nới.

- **Sản phẩm giao ra là đúng một file `math-on-receipt.html`** — nhấp đúp mở được, không cần máy chủ, không cần internet, không có bước build. `chay-test.js` là công cụ chỉ dùng lúc phát triển; xóa nó đi ứng dụng vẫn chạy.
- **Không lưu trữ gì:** không `localStorage`, không `sessionStorage`, không cookie, không cơ sở dữ liệu, không gọi mạng. Không tài nguyên ngoài trong CSS: không `url()`, không `@import`, không phông web.
- **Đáp án không bao giờ được in ra giấy.** Mọi phần tử chứa đáp án nằm trong vùng mang class `khong-in`.
- Toàn bộ chữ hiển thị cho người dùng là **tiếng Việt**.
- Ký hiệu toán theo SGK Việt Nam: dấu thập phân là **dấu phẩy**; phân cách hàng nghìn là **khoảng trắng không ngắt** (U+00A0); phép chia dùng **dấu hai chấm** `:`; phép nhân số học dùng `×`; dấu trừ dùng **dấu trừ toán học** `−` (U+2212). Chuỗi `khoa` là khóa nội bộ, dùng dấu tách ASCII.
- Khổ in: `@page { size: 58mm auto; margin: 0 }`, bề rộng nội dung 48mm, cỡ chữ 11px, qua biến CSS `--kho-in` và `--co-chu`.
- Số dòng kẻ mặc định: lớp 4–5 là **6** (bảng `SO_DONG_THEO_LOP` đã có sẵn giá trị này, không cần sửa).
- **Không bộ sinh nào có trường `ktra`.** Mọi bộ sinh lớp 1–5 đều dựng đề ngược từ đáp án nên `ktra` sẽ chỉ chép lại phép dựng. Việc kiểm tra do `batBien` đảm nhiệm — nó tách lại toán hạng từ `khoa`, một con đường khác. (Trường `ktra` vẫn được khung hỗ trợ và vẫn có đối chứng âm, vì Giai đoạn 4 sẽ có đường kiểm tra độc lập thật.)
- **Mọi lời gọi `dangKy` phải nằm TRÊN** lời gọi `dangKyKiemTraChoMoiBoSinh()` trong khối `[7]`.
- Mỗi task kết thúc bằng một commit. Dùng `git commit` không kèm cờ `-c`.
- `node chay-test.js` phải **đạt hết** trước mỗi commit.

## Trạng thái xuất phát

Nhánh `master` tại `5e35b90`. `node chay-test.js` → **129/129**. `math-on-receipt.html?test=1` trong trình duyệt → **151/151**. 22 bộ sinh lớp 1–3.

## Cấu trúc file

Vẫn đúng một file `math-on-receipt.html`, bảy khối như cũ. Giai đoạn 2 chạm vào:

| Khối | Việc |
|---|---|
| `[2]` `soHoc` | thêm `ucln`; sửa `dinhDangSo` an toàn với số thập phân |
| `[3]` `kieuGiaTri` | thêm kiểu `Frac` và kiểu `tapSo`; mở rộng `chuoiHoa` |
| `[4]` `boSinh` | thêm 16 bộ sinh; thêm `nhomKhoa` cho 2 bộ sinh cũ còn thiếu |
| `[5]` `render` | `dungPhanTu` dựng phân số; `dungDe` nhận dãy phần tử trên một dòng; `dungDapAn` đi qua bộ dựng hình |
| `[7]` `tuKiemTra` | đổi phép đếm dòng thành ngân sách chiều cao |
| `<style>` | thêm quy tắc `.phan-so` |

## Số bài kiểm tra kỳ vọng

Mỗi bộ sinh được đăng ký tự động nhận **4 bài** ở Node (bất biến, đủ biến thể, cùng hạt giống, đề in ra khớp khóa) và **1 bài** đo khổ giấy chỉ chạy trong trình duyệt. Bộ sinh nào khai báo thêm `nhomKhoa` thì nhận thêm **1 bài** kiểm tra nhánh.

Ba thứ khiến bảng dưới đây không tăng theo bội số tròn của 4.

**Tám bộ sinh mới khai báo `nhomKhoa`**, mỗi cái thêm một bài: `l4-cong-tru-lon` ở Task 5;
`l4-so-sanh-phan-so`, `l4-cong-tru-phan-so` và `l4-nhan-chia-phan-so` ở Task 6;
`l5-cong-tru-thap-phan` và `l5-so-sanh-thap-phan` ở Task 7; `l5-chuyen-doi` và
`l5-bieu-thuc-thap-phan` ở Task 8.

**Hai bài kiểm tra hạ tầng**: bài phân bố của `taoSoSanhTongQuat` (Task 6) và bài canh cờ
`khoaKhongPhaiSoDe` (Task 7).

**Sáu bộ sinh lớp 5 mang cờ `khoaKhongPhaiSoDe` nên mất bài đối chiếu chung**, mỗi cái **bớt** một
bài: bốn bộ ở Task 7, cùng `l5-chuyen-doi` và `l5-bieu-thuc-thap-phan` ở Task 8. Đổi lại, `batBien`
của chúng tự dựng lại chuỗi đề từ khóa rồi so với đề thật — xem phần đầu Task 7 để biết vì sao.

| Sau task | Node | Trình duyệt |
|---|---|---|
| xuất phát | 129 | 151 |
| 1 — `Frac`, `ucln`, `dinhDangSo` | 135 | 157 |
| 2 — dựng phân số | 136 | 158 |
| 3 — ngân sách chiều cao | 136 | 158 |
| 4 — bịt hai lỗ nhánh chết | 138 | 160 |
| 5 — lớp 4, 4 bộ sinh số học | 155 | 181 |
| 6 — lớp 4, 4 bộ sinh phân số | 175 | 205 |
| 7 — lớp 5, 4 bộ sinh thập phân | 190 | 224 |
| 8 — lớp 5, 4 bộ sinh còn lại | 206 | 244 |

**Tự tính lại con số của mình ở mỗi task.** Con số trong bảng này là kỳ vọng của người viết kế hoạch, và người viết kế hoạch đã tính sai hai lần ở Giai đoạn 1 — cả hai lần đều do implementer phát hiện và báo lại. Nếu con số của bạn khác, hãy điều tra và nói ai sai, đừng chỉnh cho khớp.

## Một chỗ sửa spec

Spec §8 viết: *"`Frac` luôn tự rút gọn và giữ dấu ở tử số."*

Vế "luôn tự rút gọn" **sai** và phải bỏ. Bộ sinh `l4-rut-gon-phan-so` cần hiển thị một phân số **chưa rút gọn** (`18/24`) và trả về dạng đã rút gọn (`3/4`) làm đáp án. Một kiểu tự rút gọn trong hàm dựng thì không biểu diễn nổi `18/24`, nên chính bộ sinh mà spec liệt kê sẽ không tồn tại được.

Kế hoạch này dùng: `Frac` **chỉ chuẩn hóa dấu** (dấu âm luôn nằm ở tử số), có phương thức `rutGon()` trả về một `Frac` mới đã rút gọn, và `bang()` so sánh ở dạng đã rút gọn nên `2/4` bằng `1/2`. Vế "giữ dấu ở tử số" của spec vẫn đúng và được giữ.

---

### Task 1: Kiểu `Frac`, `soHoc.ucln`, và `dinhDangSo` an toàn với số thập phân

**Files:**
- Modify: `math-on-receipt.html` — khối `[2]` và `[3]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `dinhDangSo`, `chuoiHoa`, `baiKiemTra` (Giai đoạn 1)
- Produces:
  - `soHoc.ucln(a, b): number` — ước chung lớn nhất, luôn không âm, `ucln(0, 0) === 0`
  - `Frac(tu, mau)` — hàm dựng. Ném lỗi nếu `mau === 0`. Chuẩn hóa dấu về tử số. **Không** tự rút gọn.
  - `Frac.prototype.rutGon(): Frac`
  - `Frac.prototype.cong(k) / .tru(k) / .nhan(k) / .chia(k): Frac` — kết quả **chưa** rút gọn, gọi `.rutGon()` khi cần
  - `Frac.prototype.bang(k): boolean` — so ở dạng đã rút gọn
  - `Frac.prototype.giaTriSo(): number`
  - `Frac.prototype.chuoi(): string` — dạng `'3/4'`, dùng để dựng `khoa`
  - Kiểu `tapSo`: đối tượng thuần `{ kieu: 'tapSo', cac: number[] }`
  - `chuoiHoa` xử lý thêm `Frac`, `tapSo`, và **mảng** (nối các phần tử con)

- [ ] **Step 1: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`, cạnh các bài của `soHoc`:

```js
baiKiemTra('soHoc: ucln đúng trên các ca đã biết và trên toàn dải nhỏ', () => {
  const loi = [];
  const ca = [[48, 72, 24], [12, 18, 6], [7, 13, 1], [100, 10, 10], [0, 5, 5], [5, 0, 5], [0, 0, 0], [-12, 18, 6]];
  for (const [a, b, d] of ca) {
    if (soHoc.ucln(a, b) !== d) loi.push('ucln(' + a + ', ' + b + ') = ' + soHoc.ucln(a, b) + ', mong đợi ' + d);
  }
  for (let a = 1; a <= 60 && loi.length === 0; a++) {
    for (let b = 1; b <= 60; b++) {
      const d = soHoc.ucln(a, b);
      if (a % d !== 0 || b % d !== 0) { loi.push(d + ' không chia hết cả ' + a + ' và ' + b); break; }
      for (let e = d + 1; e <= Math.min(a, b); e++) {
        if (a % e === 0 && b % e === 0) { loi.push('ucln(' + a + ',' + b + ') phải là ' + e + ' chứ không phải ' + d); break; }
      }
    }
  }
  return loi;
});

baiKiemTra('Frac: chuẩn hóa dấu, không tự rút gọn, mẫu 0 thì ném lỗi', () => {
  const loi = [];
  const a = new Frac(18, 24);
  if (a.tu !== 18 || a.mau !== 24) loi.push('Frac(18,24) đã bị rút gọn thành ' + a.chuoi());
  const b = new Frac(3, -4);
  if (b.tu !== -3 || b.mau !== 4) loi.push('Frac(3,-4) phải thành -3/4, nhận được ' + b.chuoi());
  const c = new Frac(-3, -4);
  if (c.tu !== 3 || c.mau !== 4) loi.push('Frac(-3,-4) phải thành 3/4, nhận được ' + c.chuoi());
  let daNem = false;
  try { new Frac(1, 0); } catch (e) { daNem = true; }
  if (!daNem) loi.push('mẫu số 0 phải ném lỗi');
  return loi;
});

baiKiemTra('Frac: rutGon và bang', () => {
  const loi = [];
  const r = new Frac(18, 24).rutGon();
  if (r.tu !== 3 || r.mau !== 4) loi.push('18/24 rút gọn phải là 3/4, nhận được ' + r.chuoi());
  if (!new Frac(2, 4).bang(new Frac(1, 2))) loi.push('2/4 phải bằng 1/2');
  if (new Frac(2, 4).bang(new Frac(2, 3))) loi.push('2/4 không được bằng 2/3');
  const am = new Frac(-6, 8).rutGon();
  if (am.tu !== -3 || am.mau !== 4) loi.push('-6/8 rút gọn phải là -3/4, nhận được ' + am.chuoi());
  if (new Frac(0, 5).rutGon().chuoi() !== '0/1') loi.push('0/5 rút gọn phải là 0/1, nhận được ' + new Frac(0, 5).rutGon().chuoi());
  return loi;
});

baiKiemTra('Frac: bốn phép tính, đối chiếu bằng giá trị số', () => {
  const loi = [];
  const r = taoRng(2026);
  for (let i = 0; i < 500; i++) {
    const a = new Frac(r.nguyen(-9, 9), r.nguyen(1, 12));
    const b = new Frac(r.nguyen(1, 9), r.nguyen(1, 12));
    const ca = [
      ['cong', a.cong(b), a.giaTriSo() + b.giaTriSo()],
      ['tru', a.tru(b), a.giaTriSo() - b.giaTriSo()],
      ['nhan', a.nhan(b), a.giaTriSo() * b.giaTriSo()],
      ['chia', a.chia(b), a.giaTriSo() / b.giaTriSo()]
    ];
    for (const [ten, kq, mongDoi] of ca) {
      if (Math.abs(kq.giaTriSo() - mongDoi) > 1e-9) {
        loi.push(ten + ': ' + a.chuoi() + ' và ' + b.chuoi() + ' cho ' + kq.chuoi()
          + ' = ' + kq.giaTriSo() + ', mong đợi ' + mongDoi);
      }
      if (kq.mau <= 0) loi.push(ten + ': mẫu số phải dương, nhận được ' + kq.chuoi());
    }
    if (loi.length) break;
  }
  return loi;
});

baiKiemTra('chuoiHoa: xử lý Frac, tapSo và mảng', () => {
  const loi = [];
  if (chuoiHoa(new Frac(3, 4)) !== '3/4') loi.push('Frac: ' + chuoiHoa(new Frac(3, 4)));
  if (chuoiHoa({ kieu: 'tapSo', cac: [2, 5] }) !== '2, 5') loi.push('tapSo: ' + chuoiHoa({ kieu: 'tapSo', cac: [2, 5] }));
  if (chuoiHoa({ kieu: 'tapSo', cac: [] }) !== 'không có') loi.push('tapSo rỗng: ' + chuoiHoa({ kieu: 'tapSo', cac: [] }));
  const day = chuoiHoa([new Frac(3, 4), ' + ', new Frac(2, 5)]);
  if (day !== '3/4 + 2/5') loi.push('mảng: ' + JSON.stringify(day));
  return loi;
});

baiKiemTra('dinhDangSo: an toàn với số thập phân dấu phẩy động', () => {
  const loi = [];
  const ca = [
    [0.1 + 0.2, '0,3'],
    [1 / 3, '0,333333'],
    [2.5 * 4, '10'],
    [18.6 / 1.5, '12,4'],
    [0.30000000000000004, '0,3'],
    [1234.5, '1\u00A0234,5'],
    [-0.75, '\u22120,75'],
    [9999999, '9\u00A0999\u00A0999']
  ];
  for (const [vao, ra] of ca) {
    const thuc = dinhDangSo(vao);
    if (thuc !== ra) loi.push('dinhDangSo(' + vao + ') = ' + JSON.stringify(thuc) + ', mong đợi ' + JSON.stringify(ra));
  }
  return loi;
});
```

- [ ] **Step 2: Chạy test để xác nhận nó hỏng**

```
node chay-test.js > .superpowers/gd2-task1-red.txt 2>&1
```

Kỳ vọng: 6 bài mới HỎNG. Bốn bài đầu và bài `chuoiHoa` báo `ReferenceError: Frac is not defined` hoặc `soHoc.ucln is not a function`. Bài `dinhDangSo` hỏng với các chuỗi thực tế như `0,30000000000000004` — đó chính là lỗi cần sửa.

- [ ] **Step 3: Thêm `ucln` vào khối `[2]`**

Thêm vào đối tượng `soHoc`, sau `coMuon`:

```js
  ucln(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a;
  }
```

- [ ] **Step 4: Sửa `dinhDangSo` cho an toàn với số thập phân**

Thay toàn bộ hàm:

```js
const SO_CHU_SO_THAP_PHAN = 6;

function dinhDangSo(n) {
  const am = n < 0;
  const tri = Math.abs(n);
  let s;
  if (Number.isInteger(tri)) {
    s = tri.toString();
  } else {
    s = tri.toFixed(SO_CHU_SO_THAP_PHAN).replace(/0+$/, '').replace(/\.$/, '');
  }
  const phan = s.split('.');
  const nguyen = phan[0].replace(/\B(?=(\d{3})+(?!\d))/g, KHOANG_TRANG_NGHIN);
  return (am ? DAU_TRU : '') + nguyen + (phan[1] ? ',' + phan[1] : '');
}
```

`toFixed` cắt phần đuôi rác của số dấu phẩy động: `0.30000000000000004` thành `0.300000` rồi bỏ số 0 thừa thành `0.3`.

**Giới hạn đã biết, và có chủ ý không xử lý.** JavaScript chuyển số nguyên sang ký hiệu mũ từ `1e21` trở lên, nên `dinhDangSo(1e21)` sẽ trả về chuỗi vô nghĩa. Ứng dụng này không bao giờ chạm tới đó — số lớn nhất mà bất kỳ bộ sinh nào tạo ra là `9 999 999`, cách `1e21` mười bốn bậc độ lớn. Thêm nhánh xử lý ký hiệu mũ là canh một tình huống không thể xảy ra, và một nhánh không bao giờ chạy thì cũng không bao giờ được kiểm chứng. Ghi rõ giới hạn bằng chú giải trong mã thay vì viết mã cho nó.

- [ ] **Step 5: Thêm kiểu `Frac` vào khối `[3]`**

Đặt phía trên `chuoiHoa`:

```js
function Frac(tu, mau) {
  if (mau === 0) throw new Error('Phân số có mẫu số bằng 0');
  const dau = mau < 0 ? -1 : 1;
  this.kieu = 'phanSo';
  this.tu = dau * tu;
  this.mau = dau * mau;
}

Frac.prototype.rutGon = function () {
  const d = soHoc.ucln(this.tu, this.mau) || 1;
  return new Frac(this.tu / d, this.mau / d);
};
Frac.prototype.cong = function (k) { return new Frac(this.tu * k.mau + k.tu * this.mau, this.mau * k.mau); };
Frac.prototype.tru = function (k) { return new Frac(this.tu * k.mau - k.tu * this.mau, this.mau * k.mau); };
Frac.prototype.nhan = function (k) { return new Frac(this.tu * k.tu, this.mau * k.mau); };
Frac.prototype.chia = function (k) {
  if (k.tu === 0) throw new Error('Chia cho phân số bằng 0');
  return new Frac(this.tu * k.mau, this.mau * k.tu);
};
Frac.prototype.bang = function (k) {
  const a = this.rutGon(), b = k.rutGon();
  return a.tu === b.tu && a.mau === b.mau;
};
Frac.prototype.giaTriSo = function () { return this.tu / this.mau; };
Frac.prototype.chuoi = function () { return this.tu + '/' + this.mau; };
```

`rutGon` trên `0/5` cho `ucln(0, 5) === 5` nên ra `0/1` — đúng, và đó là điều bài kiểm tra chốt.

- [ ] **Step 6: Mở rộng `chuoiHoa`**

Thay hàm hiện có bằng:

```js
function chuoiHoa(pt) {
  if (typeof pt === 'string') return pt;
  if (typeof pt === 'number') return dinhDangSo(pt);
  if (Array.isArray(pt)) return pt.map(chuoiHoa).join('');
  if (pt instanceof Frac) return pt.chuoi();
  if (pt && pt.kieu === 'thuongDu') {
    return dinhDangSo(pt.thuong) + ' (dư ' + dinhDangSo(pt.du) + ')';
  }
  if (pt && pt.kieu === 'tapSo') {
    return pt.cac.length ? pt.cac.map(dinhDangSo).join(', ') : 'không có';
  }
  throw new Error('Không chuyển được thành chuỗi: ' + JSON.stringify(pt));
}
```

Nhánh mảng phải đứng **trước** nhánh `Frac`, và cả hai phải đứng trước nhánh ném lỗi. Thứ tự này quan trọng: `Array.isArray` phải được hỏi trước vì mảng cũng là đối tượng.

- [ ] **Step 7: Chạy test để xác nhận nó đạt**

```
node chay-test.js > .superpowers/gd2-task1-green.txt 2>&1
```

Kỳ vọng: **135/135**, mã thoát 0.

- [ ] **Step 8: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu Frac, soHoc.ucln và sửa dinhDangSo an toàn với số thập phân"
```

---

### Task 2: Dựng phân số xếp chồng

**Files:**
- Modify: `math-on-receipt.html` — thẻ `<style>`, khối `[5]`, mở rộng khối `[7]`

**Interfaces:**
- Consumes: `Frac`, `chuoiHoa` (Task 1)
- Produces:
  - `dungPhanTu(pt)` xử lý thêm `Frac` — trả về `span.phan-so` chứa `span.tu` và `span.mau`
  - `dungDe` cho phép một phần tử của `noiDung` là **mảng**, dựng thành một dòng chứa nhiều nguyên tử nối tiếp
  - `dungDapAn` đi qua `dungPhanTu` thay vì đặt thẳng `textContent`

**Vì sao phải nới `dungDe`.** Hiện mỗi phần tử của `de.noiDung` thành đúng một dòng chứa đúng một nguyên tử. Đề phân số cần văn bản và phân số nằm **xen kẽ trên cùng một dòng** — `3/4 + 2/5` là ba nguyên tử một dòng. Spec §8 vốn đã mô tả `de` dưới dạng dãy (`['Tính:', a, '+', b]`); Giai đoạn 1 chưa cần nên chưa làm.

- [ ] **Step 1: Thêm CSS**

Thêm vào thẻ `<style>`, ngay sau quy tắc `.dong-de`:

```css
.phan-so { display: inline-block; text-align: center; vertical-align: middle; margin: 0 0.15em; }
.phan-so .tu { display: block; border-bottom: 1px solid #000; padding: 0 0.2em; }
.phan-so .mau { display: block; padding: 0 0.2em; }
```

Đo thực tế trên dải 48mm ở cỡ chữ 11px: một dòng chữ thuần cao 16px (4,23mm); một dòng có phân số cao 33px (8,73mm); có thêm nhãn thì 53px (14,02mm); nhãn dài phải xuống dòng thì 69px (18,26mm). Task 3 dùng chính những con số này để đặt ngân sách.

- [ ] **Step 2: Viết bài kiểm tra sẽ hỏng**

Thêm vào khối `[7]`:

```js
baiKiemTra('render: dungPhanTu và dungDe khai báo đúng hình dạng mới', () => {
  const loi = [];
  if (typeof globalThis.__MOR__.dungPhanTu !== 'function') loi.push('thiếu dungPhanTu');
  const nguon = typeof dungDe === 'function' ? dungDe.toString() : '';
  if (!/Array\.isArray/.test(nguon)) loi.push('dungDe chưa xử lý phần tử dạng mảng');
  const nguonDap = typeof dungDapAn === 'function' ? dungDapAn.toString() : '';
  if (/textContent\s*=\s*stt/.test(nguonDap)) loi.push('dungDapAn vẫn đặt thẳng textContent, chưa đi qua dungPhanTu');
  if (!/dungPhanTu/.test(nguonDap)) loi.push('dungDapAn chưa gọi dungPhanTu');
  return loi;
});

baiKiemTra('render: chuoiHoa dựng được mọi phần tử của cả sổ đăng ký, kể cả dạng mảng', () => {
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
```

Bài thứ hai thay thế bài `render: chuoiHoa dựng được mọi phần tử của cả 22 bộ sinh` đã có ở Giai đoạn 1 — **xóa bài cũ đi**, đừng để cả hai, vì bài mới bao trùm bài cũ và không gắn cứng con số 22.

- [ ] **Step 3: Chạy test để xác nhận nó hỏng**

```
node chay-test.js "render:" > .superpowers/gd2-task2-red.txt 2>&1
```

Kỳ vọng: bài `khai báo đúng hình dạng mới` HỎNG với ba dòng — `dungDe chưa xử lý phần tử dạng mảng`, `dungDapAn vẫn đặt thẳng textContent`, `dungDapAn chưa gọi dungPhanTu`. Bài phủ sổ đăng ký đạt sẵn, vì chưa bộ sinh nào phát ra `Frac`.

- [ ] **Step 4: Sửa khối `[5]`**

```js
function dungPhanTu(pt) {
  if (pt instanceof Frac) {
    const g = document.createElement('span');
    g.className = 'phan-so';
    const t = document.createElement('span');
    t.className = 'tu';
    t.textContent = dinhDangSo(pt.tu);
    const m = document.createElement('span');
    m.className = 'mau';
    m.textContent = dinhDangSo(pt.mau);
    g.appendChild(t);
    g.appendChild(m);
    return g;
  }
  return document.createTextNode(chuoiHoa(pt));
}
```

Trong `dungDe`, thay vòng lặp dựng dòng:

```js
  for (const pt of de.noiDung) {
    const d = document.createElement('div');
    d.className = 'dong-de';
    const cac = Array.isArray(pt) ? pt : [pt];
    for (const x of cac) d.appendChild(dungPhanTu(x));
    goc.appendChild(d);
  }
```

Thay `dungDapAn`:

```js
function dungDapAn(stt, muc) {
  const d = document.createElement('div');
  d.className = 'dong-dap-an';
  d.appendChild(document.createTextNode(stt + ')  '));
  d.appendChild(dungPhanTu(muc.kq.dap));
  return d;
}
```

- [ ] **Step 5: Chạy test để xác nhận nó đạt**

```
node chay-test.js > .superpowers/gd2-task2-green.txt 2>&1
```

Kỳ vọng: **136/136**, mã thoát 0. Task này thêm 2 bài và xóa 1 bài cũ, nên tăng ròng đúng 1.

- [ ] **Step 6: Kiểm bằng mắt trong trình duyệt**

Chrome không giao diện có sẵn tại `/c/Program Files/Google/Chrome/Application/chrome.exe`. Đường dẫn phải ở dạng `file:///D:/...`, dạng `/d/...` của Git Bash không nạp được.

Mở `math-on-receipt.html`, chọn Lớp 3, Tạo đề, xác nhận giao diện không vỡ. Chưa có bộ sinh phân số nào nên chưa thấy phân số — bước này chỉ chốt rằng việc nới `dungDe` không phá thứ đang chạy.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Dựng phân số xếp chồng: nới dungPhanTu, dungDe và dungDapAn"
```

---

### Task 3: Đổi phép đếm dòng thành ngân sách chiều cao

**Files:**
- Modify: `math-on-receipt.html` — khối `[7]`, hàm `doKhoGiay`

**Interfaces:**
- Consumes: `dungBai` (Giai đoạn 1)
- Produces: hằng số `NGAN_SACH_CAO_MM`; `doKhoGiay` báo lỗi theo mm thay vì theo số dòng

**Vì sao bắt buộc phải làm trước khi viết bộ sinh phân số.** `doKhoGiay` hiện chia chiều cao đo được cho chiều cao **một dòng chữ** rồi so với `TOI_DA_DONG_DE = 3`. Đo thực tế trên dải 48mm: một dòng có phân số cao **2,06 lần** một dòng chữ; có thêm nhãn thì **3,31 lần**; nhãn dài phải xuống dòng thì **4,31 lần**. Nghĩa là một bài phân số có nhãn — dạng hoàn toàn hợp lệ và rất phổ biến ở lớp 4 — sẽ **bị báo lỗi oan ngay từ bài đầu tiên**. Sửa sau khi viết bộ sinh thì sẽ mất thời gian truy một loạt lỗi giả.

- [ ] **Step 1: Thay phần đo trong `doKhoGiay`**

Thay hằng số `TOI_DA_DONG_DE = 3` bằng:

```js
const NGAN_SACH_CAO_MM = 20;
```

Trong `doKhoGiay`, bỏ toàn bộ phần dựng `mauNgoai` và biến `caoMotDong`, rồi thay phép kiểm chiều cao:

```js
      const caoMm = noi.scrollHeight * 25.4 / 96;
      if (caoMm > NGAN_SACH_CAO_MM) {
        loi.push('hạt ' + (i + 1) + ': đề cao ' + caoMm.toFixed(1) + 'mm, ngân sách '
          + NGAN_SACH_CAO_MM + 'mm — ' + kq.khoa);
      }
```

Bỏ luôn cả nhánh `if (!caoMotDong) return [...]` vì không còn mẫu tham chiếu nào để hỏng.

Ngân sách 20mm được chọn từ số đo: trường hợp hợp lệ cao nhất đo được là 18,26mm (nhãn dài xuống dòng cộng phân số), nên 20mm để dư chỗ mà vẫn chặn được nội dung phình ra ngoài tầm kiểm soát. Trên tờ 6 dòng kẻ, một bài chiếm tối đa 20mm phần đề cộng 30mm dòng kẻ, tức 20 bài khoảng 1 mét giấy.

- [ ] **Step 2: Chứng minh phép đo vẫn cắn**

Không có bài kiểm tra Node nào cho việc này — `doKhoGiay` chỉ chạy trong trình duyệt. Chứng minh bằng tay trên **một bản sao vứt đi**, không phải trên file thật:

1. Chép `math-on-receipt.html` sang thư mục tạm.
2. Trong bản sao, sửa một bộ sinh để đề của nó có nhãn dài ba dòng, ví dụ đặt `nhan` thành một câu 90 ký tự.
3. Chạy `?test=1` trên bản sao bằng Chrome không giao diện và xác nhận đúng bộ sinh đó báo HỎNG với thông báo `đề cao ...mm`.
4. Xóa bản sao.

Dán nguyên văn output vào báo cáo. Một phép đo chưa ai thấy đỏ thì chưa phải phép đo — Giai đoạn 1 đã hai lần giao nhầm loại phép đo không bao giờ báo lỗi được, và cả hai lần đều mất một vòng sửa.

- [ ] **Step 3: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd2-task3-green.txt 2>&1

"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox \
  --virtual-time-budget=180000 --dump-dom \
  "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" \
  > .superpowers/gd2-task3-browser.html 2>/dev/null
grep -o 'id="tien-do"[^<]*<[^>]*>[^<]*' .superpowers/gd2-task3-browser.html | head -1
```

Kỳ vọng: Node **136/136**; trình duyệt **158/158**, không bài nào hỏng. Con số không đổi so với Task 2 vì task này không thêm bài kiểm tra nào, chỉ đổi cách một bài đã có đo đạc.

- [ ] **Step 4: Commit**

```bash
git add math-on-receipt.html
git commit -m "Đổi phép đo khổ giấy từ đếm dòng sang ngân sách chiều cao 20mm"
```

---

### Task 4: Bịt hai lỗ nhánh chết còn lại của Giai đoạn 1

**Files:**
- Modify: `math-on-receipt.html` — khối `[4]`, hai bộ sinh và một hàm dùng chung

**Interfaces:**
- Consumes: cơ chế `nhomKhoa` và bài kiểm tra tự động của nó (Giai đoạn 1)
- Produces: `nhomKhoa` cho `l2-day-hai-phep`; bài kiểm tra `taoBangNhan: cả hai thứ tự thừa số đều xuất hiện` canh nhánh đảo cho cả hai bộ sinh bảng nhân

**Bối cảnh.** Rà soát cuối Giai đoạn 1 tìm thấy hai chỗ còn sót cùng lớp lỗi "một nhánh sinh chết mà không ai bắt được": `l2-day-hai-phep`, và nhánh đảo thứ tự thừa số trong `taoBangNhan` (dùng bởi `l2-bang-nhan` và `l3-bang-nhan`). Mỗi nhánh riêng của chúng vẫn cho ra nhiều đề khác nhau hơn ngưỡng `bienThe`, nên bài "đủ biến thể" không thấy gì. Bài kiểm tra nhánh đã có sẵn và tổng quát; chỉ cần khai báo `nhomKhoa`.

Đối chiếu: `l1-dien-so` **không** cần, vì một nhánh riêng chỉ cho 45 khóa khác nhau, dưới ngưỡng 60, nên bài "đủ biến thể" đã bắt được rồi.

- [ ] **Step 1: Thêm `nhomKhoa` cho `l2-day-hai-phep`**

Khóa của nó có dạng `a+b-c` hoặc `a-b+c`. Thêm vào đối tượng bộ sinh:

```js
  nhomKhoa(khoa) { return khoa.indexOf('+') < khoa.indexOf('-') ? 'cong-truoc' : 'tru-truoc'; },
```

- [ ] **Step 2: Canh nhánh đảo của `taoBangNhan` bằng một bài kiểm tra thẳng lên hàm — không dùng `nhomKhoa`**

`taoBangNhan` đảo vị trí hai thừa số, và **không bộ sinh nào trong hai bộ dùng nó khai báo `nhomKhoa`
được cho tử tế.** Lý do là `nhomKhoa` chỉ nhận được chuỗi `khoa`, mà từ `x × y` thì không thể biết
thừa số nào vốn thuộc bảng khi cả hai đều thuộc bảng. Đã đo thật, cả hai chiều chết nhánh:

| Ép | `l2-bang-nhan` với `BANG_LOP_2 = [2,5]`, thừa số tự do `1..10` | `l3-bang-nhan` với `BANG_LOP_3 = [2..9]`, thừa số tự do `2..10` |
|---|---|---|
| lành mạnh | 60,2% / 39,8% — xanh, đúng | 94,5% / 5,5% — **đỏ oan ngay** |
| nhánh sau chết | 100% / 0% — đỏ, bắt được | — |
| nhánh trước chết | 81,1% / 18,9% — **lọt lưới** | — |

Với lớp 3 thì bộ phân nhóm đỏ oan trên mã lành. Với lớp 2 thì nó chỉ bắt được **một chiều**: khi nhánh
đảo chết, thừa số tự do chạy `1..10` vẫn trùng `2` hoặc `5` ở 2/10 số ca nên `'bang-truoc'` vẫn xuất
hiện 18,9%, hai nhóm đều có mặt và không nhóm nào vượt 85% — bài kiểm tra im lặng dù một nhánh đã chết
hoàn toàn. Một guard nửa mù còn nguy hiểm hơn không có guard, vì nó tạo cảm giác đã bịt xong.

Cách bịt sạch là **thử thẳng lên hàm dùng chung với một bảng và một khoảng thừa số làm hai nhánh phân
biệt tuyệt đối**. Chọn bảng `[7]` và thừa số tự do `1..5`: `7` không bao giờ nằm trong `1..5`, nên
`p[0] === 7` tương đương chính xác với "thừa số thuộc bảng đứng trước". Đặt trong khối `[7]`:

```js
baiKiemTra('taoBangNhan: cả hai thứ tự thừa số đều xuất hiện', () => {
  /* Bảng [7] và thừa số tự do 1..5 được chọn để hai nhánh phân biệt tuyệt đối: 7 không bao giờ
     trùng thừa số tự do, nên p[0] === 7 đúng bằng "thừa số thuộc bảng đứng trước". Với BANG_LOP_2
     hay BANG_LOP_3 thật thì hai miền chồng lấn nhau và phép phân loại mất chính xác. */
  const loi = [];
  const dem = { truoc: 0, sau: 0 };
  for (let hat = 1; hat <= 2000; hat++) {
    const p = taoBangNhan(taoRng(hat), [7], 1, 5).khoa.split('x').map(Number);
    dem[p[0] === 7 ? 'truoc' : 'sau']++;
  }
  for (const nhom of ['truoc', 'sau']) {
    if (dem[nhom] === 0) {
      loi.push('thứ tự "bảng đứng ' + nhom + '" không xuất hiện lần nào trong 2000 ca — nhánh đảo đã chết');
    }
  }
  const lech = Math.max(dem.truoc, dem.sau) / 2000;
  if (lech > 0.85) loi.push('một thứ tự chiếm ' + (100 * lech).toFixed(1) + '% — phân bố lệch bất thường');
  return loi;
});
```

Đo trên mã lành: 50,5% / 49,5%. Ép nhánh trước chết: 100% / 0% — đỏ. Ép nhánh sau chết: 0% / 100% —
đỏ. **Cả hai chiều đều bắt được**, điều mà không `nhomKhoa` nào làm nổi.

Bài này canh hàm dùng chung nên phục vụ cả `l2-bang-nhan` lẫn `l3-bang-nhan`. Ghi lý do ngay trên
`taoBangNhan` để người sau không tưởng là bỏ sót:

```js
/* Cả l2-bang-nhan lẫn l3-bang-nhan đều KHÔNG khai báo nhomKhoa. nhomKhoa chỉ nhận chuỗi khóa, mà từ
   "x × y" không thể biết thừa số nào vốn thuộc bảng khi cả hai đều thuộc bảng — với BANG_LOP_3 thì
   phép phân loại đỏ oan ngay trên mã lành (94,5%/5,5%), còn với BANG_LOP_2 thì nó chỉ bắt được một
   chiều chết nhánh (chiều kia cho 81,1%/18,9%, lọt lưới). Nhánh đảo được canh bằng bài kiểm tra
   "taoBangNhan: cả hai thứ tự thừa số đều xuất hiện" ở khối [7], thử thẳng lên hàm này với bảng [7]
   và thừa số tự do 1..5 để hai nhánh phân biệt tuyệt đối. */
```

- [ ] **Step 3: Chạy test**

```
node chay-test.js > .superpowers/gd2-task4-green.txt 2>&1
```

Kỳ vọng: **138/138**. `l2-day-hai-phep` được khai báo `nhomKhoa` nên nhận thêm một bài kiểm tra nhánh, và bài `taoBangNhan` ở Step 2 là bài thứ hai: 136 + 2 = 138. (Hai bộ sinh bảng nhân cố ý không có `nhomKhoa` — xem Step 2.)

- [ ] **Step 4: Chứng minh cả hai bài mới đều cắn, theo CẢ HAI chiều**

Đây là bước quan trọng nhất. Một phép ép nhánh chỉ theo một chiều là chưa đủ: chính vì chỉ thử một
chiều mà bộ phân nhóm nửa mù của `l2-bang-nhan` suýt được giao đi như một guard hoàn chỉnh.

Trên một **bản sao vứt đi** (không phải file thật), làm bốn phép và dán nguyên văn output từng phép:

1. Ép `r.nguyen(0, 1)` luôn trả `0` → `l2-day-hai-phep` phải báo HỎNG với thông báo về nhánh.
2. Ép `r.nguyen(0, 1)` luôn trả `1` → `l2-day-hai-phep` phải báo HỎNG lần nữa. Hai chiều, hai lần đỏ.
3. Ép nhánh `dao` trong `taoBangNhan` luôn `true` → bài `taoBangNhan` phải báo HỎNG.
4. Ép nhánh `dao` luôn `false` → bài `taoBangNhan` phải báo HỎNG lần nữa.

Giữa các phép, phục hồi bản sao về mã lành — bốn phép có bốn tiền đề loại trừ nhau. Xóa bản sao khi
xong.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Bịt hai lỗ nhánh chết còn lại: thêm nhomKhoa cho l2-day-hai-phep và hai bộ sinh bảng nhân"
```

---

## Ghi chú chung cho Task 5–8

Nhịp TDD giống hệt Giai đoạn 1: đăng ký bộ sinh với `bienThe` và `batBien` **viết đầy đủ** nhưng thân
`sinh` chỉ có `throw new Error('chưa làm')`, chạy để thấy đỏ, rồi mới viết thân. `batBien` là phần
đặc tả viết trước.

Mọi lời gọi `dangKy` đặt trong khối `[4]`, dưới các bộ sinh lớp 3, **trên** `dangKyKiemTraChoMoiBoSinh()`.

**Số thập phân phải dựng bằng số nguyên rồi mới chia một lần ở cuối.** Không bao giờ cộng hay nhân
hai số thập phân trực tiếp — `0.1 + 0.2` cho `0.30000000000000004`. Mọi bộ sinh lớp 5 dưới đây chọn
số nguyên trước, làm hết phép tính trên số nguyên, rồi chia cho 10 hoặc 100 đúng một lần.

Bề rộng đã đo trước: đề dài nhất của cả 16 bộ sinh là 21 ký tự (`8 999 999 + 1 000 000`), dưới ngưỡng
23 ký tự mà dải 48mm chứa được. Nếu phép đo khổ giấy báo tràn, đó là lỗi thật chứ không phải ngưỡng chật.

---

### Task 5: Lớp 4 — bốn bộ sinh số học

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo`, `DAU_TRU`, `DAU_NHAN`, `soHoc.ucln` (Task 1)
- Produces: `l4-cong-tru-lon`, `l4-nhan-2-3cs`, `l4-chia-2cs`, `l4-dau-hieu-chia-het`

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
/* ---- Lớp 4 ---- */

dangKy({
  id: 'l4-cong-tru-lon', lop: 4, ten: 'Cộng, trừ số có nhiều chữ số', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('+') >= 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const cong = kq.khoa.indexOf('+') >= 0;
    const p = kq.khoa.split(cong ? '+' : '-').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100000 || p[1] < 100000) return 'toán hạng nhỏ hơn 100 000: ' + kq.khoa;
    if (p[0] > 9999999 || p[1] > 9999999) return 'toán hạng vượt 9 999 999: ' + kq.khoa;
    const mongDoi = cong ? p[0] + p[1] : p[0] - p[1];
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    if (kq.dap > 9999999) return 'đáp án ' + kq.dap + ' vượt 9 999 999';
    return true;
  }
});

dangKy({
  id: 'l4-nhan-2-3cs', lop: 4, ten: 'Nhân với số có 2–3 chữ số', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('x').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100 || p[0] > 999) return 'thừa số ' + p[0] + ' không có 3 chữ số';
    if (p[1] < 12 || p[1] > 999) return 'thừa số ' + p[1] + ' không có 2–3 chữ số';
    if (kq.dap !== p[0] * p[1]) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l4-chia-2cs', lop: 4, ten: 'Chia cho số có 2 chữ số', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split(':').map(Number);
    if (p.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (p[1] < 12 || p[1] > 99) return 'số chia ' + p[1] + ' không có 2 chữ số';
    if (p[0] % p[1] !== 0) return p[0] + ' không chia hết cho ' + p[1];
    if (p[0] > 99999) return 'số bị chia ' + p[0] + ' vượt 99 999';
    const thuong = p[0] / p[1];
    if (kq.dap !== thuong) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (thuong < 10) return 'thương ' + thuong + ' phải có ít nhất 2 chữ số';
    return true;
  }
});

dangKy({
  id: 'l4-dau-hieu-chia-het', lop: 4, ten: 'Dấu hiệu chia hết cho 2, 3, 5, 9', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const a = Number(kq.khoa.replace('ch:', ''));
    if (!Number.isInteger(a)) return 'khóa sai dạng: ' + kq.khoa;
    if (a < 100 || a > 9999) return 'số ' + a + ' ngoài khoảng 100..9999';
    if (!kq.dap || kq.dap.kieu !== 'tapSo') return 'đáp án phải có kiểu tapSo';
    const dung = [2, 3, 5, 9].filter(d => a % d === 0);
    if (kq.dap.cac.join(',') !== dung.join(',')) {
      return 'đáp án [' + kq.dap.cac.join(',') + '] sai, phải là [' + dung.join(',') + '] cho ' + a;
    }
    return true;
  }
});
```

- [ ] **Step 2: Chạy để xác nhận đỏ**

```
node chay-test.js l4- > .superpowers/gd2-task5-red.txt 2>&1
```

Kỳ vọng: 17 bài HỎNG — bốn bộ sinh × bốn bài tự động, cộng một bài nhánh của `l4-cong-tru-lon`. Tự đếm lại và báo con số thật.

- [ ] **Step 3: Viết thân `sinh`**

`l4-cong-tru-lon` — nhánh cộng chọn `a` tối đa 8 999 999 rồi `b` trong phần còn lại nên tổng không vượt 9 999 999:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const a = r.nguyen(100000, 8999999);
      const b = r.nguyen(100000, 9999999 - a);
      return {
        de: { nhan: null, noiDung: [dinhDangSo(a) + ' + ' + dinhDangSo(b)] },
        dap: a + b, khoa: a + '+' + b
      };
    }
    const a = r.nguyen(200000, 9999999);
    const b = r.nguyen(100000, a - 1);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' ' + DAU_TRU + ' ' + dinhDangSo(b)] },
      dap: a - b, khoa: a + '-' + b
    };
  },
```

`l4-nhan-2-3cs`:
```js
  sinh(r) {
    const a = r.nguyen(100, 999);
    const b = r.nguyen(12, 999);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' ' + DAU_NHAN + ' ' + dinhDangSo(b)] },
      dap: a * b, khoa: a + 'x' + b
    };
  },
```

`l4-chia-2cs` — chọn số chia trước rồi chọn thương sao cho tích không vượt 99 999:
```js
  sinh(r) {
    const b = r.nguyen(12, 99);
    const thuong = r.nguyen(10, Math.floor(99999 / b));
    const a = b * thuong;
    return {
      de: { nhan: null, noiDung: [dinhDangSo(a) + ' : ' + b] },
      dap: thuong, khoa: a + ':' + b
    };
  },
```

`l4-dau-hieu-chia-het` — đáp án là tập con của bốn số, có thể rỗng:
```js
  sinh(r) {
    const a = r.nguyen(100, 9999);
    return {
      de: { nhan: 'Chia hết cho số nào trong 2, 3, 5, 9?', noiDung: [dinhDangSo(a)] },
      dap: { kieu: 'tapSo', cac: [2, 3, 5, 9].filter(d => a % d === 0) },
      khoa: 'ch:' + a
    };
  },
```

- [ ] **Step 4: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd2-task5-green.txt 2>&1
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox --virtual-time-budget=180000 --dump-dom "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" > .superpowers/gd2-task5-browser.html 2>/dev/null
grep -o 'id="tien-do"' .superpowers/gd2-task5-browser.html | head -1
```

Kỳ vọng: Node **155** — 138 cộng bốn bộ sinh × bốn bài, cộng một bài nhánh của l4-cong-tru-lon. Trình duyệt **155 + 26 = 181**.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 4 bộ sinh số học lớp 4"
```

---

### Task 6: Lớp 4 — bốn bộ sinh phân số

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Frac` (Task 1), `dungPhanTu` xử lý `Frac` (Task 2), `soHoc.ucln`
- Produces: `l4-rut-gon-phan-so`, `l4-so-sanh-phan-so`, `l4-cong-tru-phan-so`, `l4-nhan-chia-phan-so`

**Đây là bốn bộ sinh đầu tiên trong dự án phát ra `Frac`**, nên chúng là phép thử thật của Task 1 và Task 2. Nếu bộ dựng hình hay `chuoiHoa` còn thiếu nhánh nào, task này sẽ lộ ra.

**So sánh phân số phải dùng nhân chéo, không dùng `giaTriSo()`.** Hai phân số bằng nhau về giá trị vẫn có thể lệch ở chữ số cuối khi so bằng số dấu phẩy động. Nhân chéo `a.tu * b.mau` với `b.tu * a.mau` là phép so số nguyên chính xác — mẫu số luôn dương sau khi `Frac` chuẩn hóa dấu nên bất đẳng thức không bị đảo chiều.

**Hai bộ sinh so sánh dùng chung một cơ chế, và cơ chế ấy cần lớp bảo vệ riêng.** `l4-so-sanh-phan-so`
(task này) và `l5-so-sanh-thap-phan` (Task 7) đều ép một phần năm số ca cho hai giá trị bằng nhau, y
hệt `taoSoSanh` của Giai đoạn 1. Ở Giai đoạn 1 chính cấu trúc này đã lộ ra một lỗ hổng: cả bốn bài
kiểm tra tự động đều **mù với phân bố**, nên nếu nhánh ép bằng nhau hỏng thì mọi bài vẫn xanh mà trẻ
gần như không bao giờ gặp dấu `=`. Lỗ đó được bịt bằng một bài kiểm tra phân bố riêng. Hai bộ sinh mới
lặp lại đúng cấu trúc ấy nên cần cùng lớp bảo vệ, và kế hoạch dùng **cả hai** biện pháp vì chúng canh
hai thứ khác nhau: bài kiểm tra phân bố canh bản thân cơ chế ép bằng nhau, còn `nhomKhoa` trên từng bộ
sinh canh việc bộ sinh đó **dùng** cơ chế cho đúng — một bộ sinh gọi sai hàm chung vẫn có thể cho ra
phân bố lệch, và chỉ `nhomKhoa` mới thấy.

- [ ] **Step 1: Hàm so sánh dùng chung và bài kiểm tra phân bố của nó**

Viết **bài kiểm tra trước**, chạy để thấy đỏ (hàm chưa tồn tại nên nó ném lỗi), rồi mới viết hàm.

Bài kiểm tra, đặt trong khối `[7]`:

```js
baiKiemTra('taoSoSanhTongQuat: cả ba dấu đều xuất hiện và dấu = không quá hiếm', () => {
  const loi = [];
  const dem = { '<': 0, '>': 0, '=': 0 };
  for (let hat = 1; hat <= 2000; hat++) {
    const r = taoRng(hat);
    const kq = taoSoSanhTongQuat(r,
      () => r.nguyen(1, 100),
      a => a,
      (a, b) => a > b ? '>' : (a < b ? '<' : '='));
    if (dem[kq.dap] === undefined) { loi.push('đáp án lạ: ' + JSON.stringify(kq.dap)); break; }
    dem[kq.dap]++;
  }
  for (const dau of ['<', '>', '=']) {
    if (dem[dau] === 0) loi.push('dấu ' + dau + ' không bao giờ xuất hiện trong 2000 ca');
  }
  if (dem['='] < 200) {
    loi.push('dấu = chỉ xuất hiện ' + dem['='] + '/2000 — phần ép bằng nhau có thể đã hỏng');
  }
  if (dem['='] > 600) {
    loi.push('dấu = xuất hiện ' + dem['='] + '/2000 — nhiều quá so với thiết kế một phần năm');
  }
  return loi;
});
```

Ngưỡng 200..600 bắt được cả hai chiều hỏng: bỏ hẳn phần ép thì hai số bốc độc lập trong 1..100 chỉ
trùng khoảng 20 lần trên 2000; ép luôn luôn thì ra 2000.

Hàm, đặt trong khối `[4]` **phía trên** `l4-so-sanh-phan-so`:

```js
function taoSoSanhTongQuat(r, boc, bangVoi, soSanh) {
  const a = boc();
  const b = (r.nguyen(0, 4) === 0) ? bangVoi(a) : boc();
  return { a: a, b: b, dap: soSanh(a, b) };
}
```

`boc()` bốc một giá trị mới. `bangVoi(a)` trả về một giá trị **bằng** `a` nhưng có thể biểu diễn khác —
với phân số là nhân đôi cả tử lẫn mẫu, với số nguyên là chính nó. `soSanh(a, b)` trả về `'<'`, `'>'`
hoặc `'='`. Tách ba việc này ra là lý do một hàm phục vụ được cả phân số lẫn số thập phân.

Chạy `node chay-test.js` — kỳ vọng **156/156**.

- [ ] **Step 2: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l4-rut-gon-phan-so', lop: 4, ten: 'Rút gọn phân số', bienThe: 300,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('rg:', '').split('/').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[1] <= 0) return 'mẫu số phải dương: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    if (soHoc.ucln(kq.dap.tu, kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    if (kq.dap.mau <= 0) return 'mẫu số đáp án phải dương: ' + kq.dap.chuoi();
    if (!kq.dap.bang(new Frac(p[0], p[1]))) return 'đáp án ' + kq.dap.chuoi() + ' không bằng ' + kq.khoa;
    if (soHoc.ucln(p[0], p[1]) === 1) return 'đề ' + kq.khoa + ' đã tối giản sẵn, không có gì để rút gọn';
    return true;
  }
});

dangKy({
  id: 'l4-so-sanh-phan-so', lop: 4, ten: 'So sánh phân số', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) {
    const ve = khoa.replace('ssp:', '').split('?');
    const a = ve[0].split('/').map(Number), b = ve[1].split('/').map(Number);
    const trai = a[0] * b[1], phai = b[0] * a[1];
    return trai > phai ? 'lon' : (trai < phai ? 'be' : 'bang');
  },
  batBien(kq) {
    if (['<', '>', '='].indexOf(kq.dap) < 0) return 'đáp án phải là <, > hoặc =, nhận được ' + JSON.stringify(kq.dap);
    const ve = kq.khoa.replace('ssp:', '').split('?');
    if (ve.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    const a = ve[0].split('/').map(Number), b = ve[1].split('/').map(Number);
    if (a.length !== 2 || b.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    if (a[1] <= 0 || b[1] <= 0) return 'mẫu số phải dương: ' + kq.khoa;
    const trai = a[0] * b[1], phai = b[0] * a[1];
    const dung = trai > phai ? '>' : (trai < phai ? '<' : '=');
    if (kq.dap !== dung) return 'đáp án ' + kq.dap + ' sai, phải là ' + dung + ' cho ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l4-cong-tru-phan-so', lop: 4, ten: 'Cộng, trừ phân số', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('cp:') === 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const cong = kq.khoa.indexOf('cp:') === 0;
    const than = kq.khoa.replace(cong ? 'cp:' : 'tp:', '');
    const ve = than.split(cong ? '+' : '-');
    if (ve.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    const a = ve[0].split('/').map(Number), b = ve[1].split('/').map(Number);
    if (a.length !== 2 || b.length !== 2 || a[1] <= 0 || b[1] <= 0) return 'khóa sai dạng: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    const A = new Frac(a[0], a[1]), B = new Frac(b[0], b[1]);
    const mongDoi = cong ? A.cong(B) : A.tru(B);
    if (!kq.dap.bang(mongDoi)) return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    if (soHoc.ucln(kq.dap.tu, kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    if (kq.dap.tu < 0) return 'đáp án âm ' + kq.dap.chuoi() + ' — lớp 4 chưa học phân số âm';
    return true;
  }
});

dangKy({
  id: 'l4-nhan-chia-phan-so', lop: 4, ten: 'Nhân, chia phân số', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('np:') === 0 ? 'nhan' : 'chia'; },
  batBien(kq) {
    const nhan = kq.khoa.indexOf('np:') === 0;
    const than = kq.khoa.replace(nhan ? 'np:' : 'dp:', '');
    const ve = than.split(nhan ? 'x' : '#');
    if (ve.length !== 2) return 'khóa sai dạng: ' + kq.khoa;
    const a = ve[0].split('/').map(Number), b = ve[1].split('/').map(Number);
    if (a.length !== 2 || b.length !== 2 || a[1] <= 0 || b[1] <= 0) return 'khóa sai dạng: ' + kq.khoa;
    if (b[0] === 0) return 'chia cho phân số bằng 0: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    const A = new Frac(a[0], a[1]), B = new Frac(b[0], b[1]);
    const mongDoi = nhan ? A.nhan(B) : A.chia(B);
    if (!kq.dap.bang(mongDoi)) return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    if (soHoc.ucln(kq.dap.tu, kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    return true;
  }
});
```

Chú ý dấu tách của `l4-nhan-chia-phan-so`: nhánh chia dùng `#` chứ không dùng `:`, vì `:` sẽ đụng với dấu hai chấm của tiền tố `dp:` khi tách chuỗi.

- [ ] **Step 3: Chạy để xác nhận đỏ**

```
node chay-test.js l4- > .superpowers/gd2-task6-red.txt 2>&1
```

Kỳ vọng **15 bài HỎNG**: bốn bộ sinh × **ba** bài tự động, cộng ba bài nhánh (`l4-so-sanh-phan-so`,
`l4-cong-tru-phan-so`, `l4-nhan-chia-phan-so`). Bài phân bố của `taoSoSanhTongQuat` đã xanh từ Step 1
và không nằm trong bộ lọc `l4-`.

**Ba chứ không phải bốn** vì bài `"đề in ra khớp số với khóa"` có `try/catch` chủ động `continue` khi
`sinh` ném lỗi, nên ở bước đỏ nó **đạt một cách trống rỗng** — đã kiểm chứng ở Task 5, nơi con số thật
là 13 chứ không phải 17. Đây là hành vi có chủ ý của khung (bài `"bất biến"` mới là bài lo việc bắt
lỗi ném), không phải hỏng hóc.

Tự đếm lại và báo con số thật; nếu lệch thì báo chỗ lệch chứ đừng chỉnh cho khớp.

- [ ] **Step 4: Viết thân `sinh`**

`l4-rut-gon-phan-so` — dựng từ một phân số đã tối giản rồi nhân cả tử lẫn mẫu với cùng một số, nên chắc chắn rút gọn được:
```js
  sinh(r) {
    let tu0 = 1, mau0 = 2;
    for (let lan = 0; lan < 50; lan++) {
      const t = r.nguyen(1, 11);
      const m = r.nguyen(t + 1, 12);
      if (soHoc.ucln(t, m) === 1) { tu0 = t; mau0 = m; break; }
    }
    const k = r.nguyen(2, 8);
    const ps = new Frac(tu0 * k, mau0 * k);
    return {
      de: { nhan: 'Rút gọn phân số:', noiDung: [ps] },
      dap: ps.rutGon(),
      khoa: 'rg:' + ps.chuoi()
    };
  },
```

**Vòng thử lại phải có cận cứng, không được dựa vào lập luận xác suất.** Về lý thuyết vòng này luôn
dừng, vì với mọi `tu0` trong 1..11 đều tồn tại `mau0` nguyên tố cùng nhau trong `tu0+1..12`. Nhưng
đây đúng là hình dạng đã treo vĩnh viễn ở Task 9 Giai đoạn 1, và bài học khi đó là đặt cận cứng chứ
đừng chứng minh bằng xác suất. Cận 50 lần cộng cặp dự phòng `1/2` khiến hàm dừng vô điều kiện; cặp
dự phòng vẫn tối giản nên `batBien` không bao giờ thấy nó là vi phạm.

`l4-so-sanh-phan-so` — gọi hàm dùng chung viết ở Step 1; một phần năm số ca ép hai phân số bằng nhau bằng cách nhân đôi, để dấu bằng được luyện:
```js
  sinh(r) {
    const kq = taoSoSanhTongQuat(r,
      () => new Frac(r.nguyen(1, 9), r.nguyen(2, 12)),
      a => new Frac(a.tu * 2, a.mau * 2),
      (a, b) => {
        const trai = a.tu * b.mau, phai = b.tu * a.mau;
        return trai > phai ? '>' : (trai < phai ? '<' : '=');
      });
    return {
      de: { nhan: 'Điền dấu >, < hoặc =', noiDung: [[kq.a, '  ....  ', kq.b]] },
      dap: kq.dap,
      khoa: 'ssp:' + kq.a.chuoi() + '?' + kq.b.chuoi()
    };
  },
```

`l4-cong-tru-phan-so` — nhánh trừ đảo hai phân số nếu cần để hiệu không âm:
```js
  sinh(r) {
    const a = new Frac(r.nguyen(1, 9), r.nguyen(2, 12));
    const b = new Frac(r.nguyen(1, 9), r.nguyen(2, 12));
    if (r.nguyen(0, 1) === 0) {
      return {
        de: { nhan: 'Tính:', noiDung: [[a, ' + ', b]] },
        dap: a.cong(b).rutGon(),
        khoa: 'cp:' + a.chuoi() + '+' + b.chuoi()
      };
    }
    const lon = (a.tu * b.mau >= b.tu * a.mau) ? a : b;
    const nho = (lon === a) ? b : a;
    return {
      de: { nhan: 'Tính:', noiDung: [[lon, ' ' + DAU_TRU + ' ', nho]] },
      dap: lon.tru(nho).rutGon(),
      khoa: 'tp:' + lon.chuoi() + '-' + nho.chuoi()
    };
  },
```

`l4-nhan-chia-phan-so`:
```js
  sinh(r) {
    const a = new Frac(r.nguyen(1, 9), r.nguyen(2, 12));
    const b = new Frac(r.nguyen(1, 9), r.nguyen(2, 12));
    if (r.nguyen(0, 1) === 0) {
      return {
        de: { nhan: 'Tính:', noiDung: [[a, ' ' + DAU_NHAN + ' ', b]] },
        dap: a.nhan(b).rutGon(),
        khoa: 'np:' + a.chuoi() + 'x' + b.chuoi()
      };
    }
    return {
      de: { nhan: 'Tính:', noiDung: [[a, ' : ', b]] },
      dap: a.chia(b).rutGon(),
      khoa: 'dp:' + a.chuoi() + '#' + b.chuoi()
    };
  },
```

- [ ] **Step 5: Chạy cả hai bộ test, rồi nhìn bằng mắt**

Chạy Node và trình duyệt như Task 5. Kỳ vọng: Node **175** — 155 cộng bốn bộ sinh × bốn bài, cộng ba
bài nhánh, cộng một bài phân bố. Trình duyệt **175 + 30 = 205** (ba mươi bộ sinh, mỗi bộ một bài đo
khổ giấy chỉ chạy trong trình duyệt).

Sau đó **mở `math-on-receipt.html` và nhìn thật**: chọn Lớp 4, tích riêng bốn dạng phân số, Tạo đề. Xác nhận phân số hiện **xếp chồng có gạch ngang** chứ không phải dạng phẳng, và cột đáp án cũng xếp chồng. Rồi bấm In đề và xác nhận bản xem trước cũng vậy.

Đây là lần đầu bộ dựng hình sinh ra cấu trúc DOM thật; không bài kiểm tra Node nào thấy được hình dạng.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 4 bộ sinh phân số lớp 4"
```

---

### Task 7: Lớp 5 — bốn bộ sinh số thập phân

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo` đã an toàn với số thập phân (Task 1), `DAU_TRU`, `DAU_NHAN`
- Produces: `l5-cong-tru-thap-phan`, `l5-nhan-thap-phan`, `l5-chia-thap-phan`, `l5-so-sanh-thap-phan`

**Quy tắc bắt buộc của cả task: dựng bằng số nguyên, chia đúng một lần ở cuối.** Mọi bộ sinh dưới đây chọn số nguyên `A`, `B` rồi mới chia cho 10 hoặc 100. Cộng hay nhân hai số thập phân trực tiếp sẽ sinh ra rác dấu phẩy động, và `khoa` lưu chính số nguyên đó nên `batBien` cũng làm việc trên số nguyên — không có phép so sánh dấu phẩy động nào trong toàn bộ task.

**Khóa lớp 5 không phải là số in trên đề, và điều đó làm hỏng một bài kiểm tra tự động.** Bài
`"<id>: đề in ra khớp số với khóa"` so danh sách chữ số trong `khoa` với danh sách chữ số trong đề đã
dựng. Với lớp 1–4 hai danh sách đó trùng nhau nên bài kiểm tra bắt được mọi trường hợp khóa và đề lệch
nhau. Nhưng bộ sinh lớp 5 cố ý lưu **số nguyên đã nhân tỉ lệ** trong khóa — `6308` cho `63,08` — nên
hai danh sách không bao giờ khớp. Đã đo thật: cả bốn bộ sinh dưới đây lệch **200/200 ca**.

Cách bịt đã được chốt: **`batBien` tự dựng lại chuỗi đề từ khóa rồi so với `de.noiDung` thật**, còn bộ
sinh khai báo cờ `khoaKhongPhaiSoDe: true` để được miễn bài đối chiếu chung. Phép kiểm mới vẫn đi từ
khóa nên vẫn cắn được khi khóa và đề lệch nhau — điều bài chung vốn canh giữ.

Phương án dễ hơn — cho khóa lưu đúng chuỗi hiển thị — đã bị loại, vì khi đó khóa và đề dựng từ **cùng
một biểu thức** nên bài đối chiếu trở thành thứ không bao giờ đỏ được. Dự án này đã ba lần giao nhầm
loại phép kiểm ấy; không giao thêm lần thứ tư.

- [ ] **Step 1: Cờ `khoaKhongPhaiSoDe` và bài kiểm tra canh chính cái cờ**

Trong `dangKyKiemTraChoMoiBoSinh()` ở khối `[7]`, bọc bài đối chiếu bằng điều kiện. Đổi:

```js
    baiKiemTra(bs.id + ': đề in ra khớp số với khóa', (function (bs) {
```

thành:

```js
    if (!bs.khoaKhongPhaiSoDe) baiKiemTra(bs.id + ': đề in ra khớp số với khóa', (function (bs) {
```

Chỉ sửa đúng một dòng ấy. Lời gọi `baiKiemTra(...)` vốn đã là một câu lệnh kết thúc bằng `});` nên
`if` không cần thêm dấu ngoặc nhọn nào — **đừng** thêm `{` ở đầu rồi đi tìm chỗ đóng, đó là cách chắc
chắn làm hỏng cấu trúc vòng lặp. Không đổi gì khác bên trong bài kiểm tra.

Một cờ gỡ bỏ được cả một bài kiểm tra là thứ nguy hiểm: đặt nhầm một lần là mất guard mà không ai
biết. Nên thêm ngay một bài canh chính cái cờ, đặt trong khối `[7]` **dưới** `dangKyKiemTraChoMoiBoSinh()`:

```js
baiKiemTra('cờ khoaKhongPhaiSoDe chỉ được dùng ở những bộ sinh đã duyệt', () => {
  const duocPhep = ['l5-cong-tru-thap-phan', 'l5-nhan-thap-phan',
                    'l5-chia-thap-phan', 'l5-so-sanh-thap-phan'];
  const loi = [];
  for (const bs of soDangKy) {
    if (bs.khoaKhongPhaiSoDe && duocPhep.indexOf(bs.id) < 0) {
      loi.push(bs.id + ' đặt cờ khoaKhongPhaiSoDe mà chưa được duyệt — cờ này gỡ bỏ '
        + 'bài "đề in ra khớp số với khóa", đổi lại batBien của nó phải tự kiểm phần in ra');
    }
  }
  return loi;
});
```

Task 8 sẽ bổ sung thêm id vào danh sách `duocPhep` khi cần. Danh sách viết tay là cố ý: nó buộc mỗi
lần gỡ guard phải là một quyết định có người duyệt, chứ không phải một dòng lọt qua rà soát.

**Còn một chỗ nữa phải nới, nếu không cờ sẽ làm đỏ một bài đang xanh.** Bài
`'sổ đăng ký: mọi bộ sinh đều được gắn đủ bài kiểm tra tự động và id đúng khuôn dạng'` trong khối `[7]`
đòi mỗi bộ sinh có **ít nhất 4** bài kiểm tra tự động. Bộ sinh mang cờ chỉ còn 3, nên bài này sẽ đỏ.
Bài ấy tồn tại để bắt lỗi gọi `dangKy()` sau `dangKyKiemTraChoMoiBoSinh()`, và với cờ thì sàn đúng là
3. Đổi:

```js
    const soBaiTuDong = boKiemTra.filter(b => b.ten.indexOf(bs.id + ':') === 0).length;
    if (soBaiTuDong < 4) {
      loi.push(bs.id + ' chỉ có ' + soBaiTuDong + ' bài kiểm tra tự động (đặt tên "' + bs.id + ': ..."), cần ít nhất 4 — có thể dangKy() đã được gọi sau dangKyKiemTraChoMoiBoSinh()');
    }
```

thành:

```js
    const soBaiTuDong = boKiemTra.filter(b => b.ten.indexOf(bs.id + ':') === 0).length;
    const toiThieu = bs.khoaKhongPhaiSoDe ? 3 : 4;
    if (soBaiTuDong < toiThieu) {
      loi.push(bs.id + ' chỉ có ' + soBaiTuDong + ' bài kiểm tra tự động (đặt tên "' + bs.id + ': ..."), cần ít nhất ' + toiThieu + ' — có thể dangKy() đã được gọi sau dangKyKiemTraChoMoiBoSinh()');
    }
```

Không đổi phần kiểm tiền tố `id` phía dưới.

**Chỗ thứ ba phải sửa, và đây là chỗ dễ bỏ qua nhất.** Task 6 đã thêm một **sàn 10%** cho mọi nhóm
trong bài `'<id>: cả hai nhánh sinh đều được dùng'`, vì bài ấy vốn chỉ đòi "≥2 nhóm xuất hiện" và
"không nhóm nào >85%" — không đủ cho `nhomKhoa` ba giá trị. Nhưng sàn ấy **không thấy được nhóm vắng
mặt**: nhóm không xuất hiện lần nào thì không có trong bảng đếm. Với `nhomKhoa` hai giá trị, phép kiểm
"≥2 nhóm" đỡ chỗ đó. Với ba giá trị mà một nhóm chết đúng 0 còn hai nhóm kia chia đều thì **không ai đỡ**.

`l4-so-sanh-phan-so` thoát được vì hai phân số độc lập trùng giá trị khá thường xuyên (`2/4` bằng
`1/2`), nên khi nhánh ép bằng chết thì nhóm `bang` vẫn còn khoảng 2,5% và bị sàn bắt. **`l5-so-sanh-thap-phan`
không có may mắn đó**: hai số nguyên trong `100..9999` chỉ trùng nhau với xác suất `1/9900`, nên qua
1000 hạt kỳ vọng chỉ 0,1 lần — tức khoảng **90% khả năng nhóm `bang` về đúng 0** nếu nhánh ép bằng
chết. Vắng mặt hoàn toàn, sàn không thấy, `≥2 nhóm` vẫn thoả. Lọt lưới.

Bịt bằng cách cho bộ sinh **khai báo trước danh sách nhóm bắt buộc phải xuất hiện**. Trong cùng bài
kiểm tra nhánh, sau vòng đếm, thêm:

```js
          if (Array.isArray(bs.cacNhom)) {
            for (const nhom of bs.cacNhom) {
              if (!dem[nhom]) {
                loi.push('nhóm "' + nhom + '" được khai trong cacNhom nhưng không xuất hiện lần nào '
                  + 'trong ' + tong + ' ca — nhánh sinh ra nó có thể đã chết');
              }
            }
          }
```

rồi khai báo trên **cả hai** bộ sinh so sánh. Thêm vào `l5-so-sanh-thap-phan` ở Step 2 dưới đây, và
thêm luôn vào `l4-so-sanh-phan-so` đã có sẵn từ Task 6:

```js
  cacNhom: ['lon', 'be', 'bang'],
```

Đây là danh sách viết tay, giống danh sách `duocPhep` ở trên, và vì cùng một lý do: một nhóm bị quên
khai thì mất guard, nên việc khai phải là hành động có ý thức.

**Phải chứng minh nó cắn được** ở Step 6: trên bản sao vứt đi, đổi `bangVoi` của `l5-so-sanh-thap-phan`
từ `A => A` thành `A => A + 1` (không bao giờ bằng), rồi xác nhận bài nhánh của nó báo HỎNG với thông
báo về `cacNhom`. Không có phép này thì phần sửa trên chỉ là mã chưa ai thấy chạy.

Chạy `node chay-test.js` — kỳ vọng **176/176**: 175 cộng đúng bài canh cờ vừa thêm. Chưa bộ sinh nào
đặt cờ nên nó xanh ngay, và số bài đối chiếu chưa giảm.

- [ ] **Step 2: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

Bốn bộ sinh đều mang cờ `khoaKhongPhaiSoDe: true`, và `batBien` của mỗi bộ đều có thêm một phép kiểm
dựng lại chuỗi đề **từ khóa** rồi so với `kq.de.noiDung` thật.

```js
/* ---- Lớp 5 ---- */

dangKy({
  id: 'l5-cong-tru-thap-phan', lop: 5, ten: 'Cộng, trừ số thập phân', bienThe: 500,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('+') >= 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const cong = kq.khoa.indexOf('+') >= 0;
    const p = kq.khoa.split(cong ? '+' : '-').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100 || p[0] > 9999 || p[1] < 100 || p[1] > 9999) return 'số nguyên gốc ngoài 100..9999: ' + kq.khoa;
    const mongDoi = (cong ? p[0] + p[1] : p[0] - p[1]) / 100;
    if (Math.abs(kq.dap - mongDoi) > 1e-9) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    const mongDoiDe = dinhDangSo(p[0] / 100) + (cong ? ' + ' : ' ' + DAU_TRU + ' ') + dinhDangSo(p[1] / 100);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l5-nhan-thap-phan', lop: 5, ten: 'Nhân số thập phân', bienThe: 500,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.split('x').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100 || p[0] > 9999) return 'thừa số gốc ' + p[0] + ' ngoài 100..9999';
    if (p[1] < 11 || p[1] > 99) return 'thừa số gốc ' + p[1] + ' ngoài 11..99';
    const mongDoi = (p[0] * p[1]) / 1000;
    if (Math.abs(kq.dap - mongDoi) > 1e-9) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    const mongDoiDe = dinhDangSo(p[0] / 100) + ' ' + DAU_NHAN + ' ' + dinhDangSo(p[1] / 10);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l5-chia-thap-phan', lop: 5, ten: 'Chia số thập phân', bienThe: 500,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('ct:', '').split(':').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 11 || p[0] > 99) return 'số chia gốc ' + p[0] + ' ngoài 11..99';
    if (p[1] < 11 || p[1] > 999) return 'thương gốc ' + p[1] + ' ngoài 11..999';
    const mongDoi = p[1] / 10;
    if (Math.abs(kq.dap - mongDoi) > 1e-9) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap <= 0) return 'đáp án phải dương: ' + kq.dap;
    const mongDoiDe = dinhDangSo(p[0] * p[1] / 100) + ' : ' + dinhDangSo(p[0] / 10);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l5-so-sanh-thap-phan', lop: 5, ten: 'So sánh số thập phân', bienThe: 500,
  khoaKhongPhaiSoDe: true,
  cacNhom: ['lon', 'be', 'bang'],
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) {
    const p = khoa.replace('sst:', '').split('?').map(Number);
    return p[0] > p[1] ? 'lon' : (p[0] < p[1] ? 'be' : 'bang');
  },
  batBien(kq) {
    if (['<', '>', '='].indexOf(kq.dap) < 0) return 'đáp án phải là <, > hoặc =, nhận được ' + JSON.stringify(kq.dap);
    const p = kq.khoa.replace('sst:', '').split('?').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 100 || p[0] > 9999 || p[1] < 100 || p[1] > 9999) return 'số nguyên gốc ngoài 100..9999: ' + kq.khoa;
    const dung = p[0] > p[1] ? '>' : (p[0] < p[1] ? '<' : '=');
    if (kq.dap !== dung) return 'đáp án ' + kq.dap + ' sai, phải là ' + dung + ' cho ' + kq.khoa;
    const mongDoiDe = dinhDangSo(p[0] / 100) + '  ....  ' + dinhDangSo(p[1] / 100);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

- [ ] **Step 3: Chạy để xác nhận đỏ**

```
node chay-test.js l5- > .superpowers/gd2-task7-red.txt 2>&1
```

Kỳ vọng **14 bài HỎNG**: bốn bộ sinh × **ba** bài tự động (bài đối chiếu đã được cờ gỡ bỏ), cộng hai
bài nhánh (`l5-cong-tru-thap-phan`, `l5-so-sanh-thap-phan`). Bài canh cờ ở Step 1 phải **vẫn xanh** —
bốn id này đều nằm trong danh sách `duocPhep`.

**Số bài HỎNG không nói lên được cờ có chạy hay không — phải nhìn TỔNG số bài.** Nếu cờ hỏng, bài đối
chiếu vẫn được đăng ký nhưng nó `continue` khi `sinh` ném lỗi nên **đạt một cách trống rỗng**, và số
HỎNG vẫn ra đúng 14. Chỗ phân biệt duy nhất là tổng: cờ chạy thì tổng là **190**, cờ hỏng thì tổng là
**194**. Kiểm tổng, không kiểm số hỏng.

Tự đếm lại và báo cả hai con số thật; nếu lệch thì báo chỗ lệch chứ đừng chỉnh cho khớp.

- [ ] **Step 4: Viết thân `sinh`**

`l5-cong-tru-thap-phan` — `A` và `B` là giá trị nhân 100, tức hai chữ số thập phân:
```js
  sinh(r) {
    const A = r.nguyen(100, 9999);
    if (r.nguyen(0, 1) === 0) {
      const B = r.nguyen(100, 9999);
      return {
        de: { nhan: null, noiDung: [dinhDangSo(A / 100) + ' + ' + dinhDangSo(B / 100)] },
        dap: (A + B) / 100, khoa: A + '+' + B
      };
    }
    const B = r.nguyen(100, A);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(A / 100) + ' ' + DAU_TRU + ' ' + dinhDangSo(B / 100)] },
      dap: (A - B) / 100, khoa: A + '-' + B
    };
  },
```

`l5-nhan-thap-phan` — thừa số thứ nhất hai chữ số thập phân, thứ hai một chữ số. Cận dưới của `B` là
**11 chứ không phải 10**: `B = 10` cho `dinhDangSo(10/10)` bằng `'1'`, tức đề thành "63,08 × 1" — một
phép nhân vô nghĩa. Cận này phải khớp với `batBien` ở Step 2:
```js
  sinh(r) {
    const A = r.nguyen(100, 9999);
    const B = r.nguyen(11, 99);
    return {
      de: { nhan: null, noiDung: [dinhDangSo(A / 100) + ' ' + DAU_NHAN + ' ' + dinhDangSo(B / 10)] },
      dap: (A * B) / 1000, khoa: A + 'x' + B
    };
  },
```

`l5-chia-thap-phan` — chọn số chia và thương trước rồi nhân ngược ra số bị chia, nên phép chia luôn hết:
```js
  sinh(r) {
    const B = r.nguyen(11, 99);
    const Q = r.nguyen(11, 999);
    const A = B * Q;
    return {
      de: { nhan: null, noiDung: [dinhDangSo(A / 100) + ' : ' + dinhDangSo(B / 10)] },
      dap: Q / 10, khoa: 'ct:' + B + ':' + Q
    };
  },
```
Số bị chia bằng `A / 100` với `A = B × Q`, còn số chia bằng `B / 10`, nên thương đúng bằng `Q / 10`.

`l5-so-sanh-thap-phan` — gọi `taoSoSanhTongQuat` đã viết ở Task 6; một phần năm số ca ép hai số bằng nhau:
```js
  sinh(r) {
    const kq = taoSoSanhTongQuat(r,
      () => r.nguyen(100, 9999),
      A => A,
      (A, B) => A > B ? '>' : (A < B ? '<' : '='));
    return {
      de: { nhan: 'Điền dấu >, < hoặc =', noiDung: [dinhDangSo(kq.a / 100) + '  ....  ' + dinhDangSo(kq.b / 100)] },
      dap: kq.dap,
      khoa: 'sst:' + kq.a + '?' + kq.b
    };
  },
```

- [ ] **Step 5: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd2-task7-green.txt 2>&1
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox --virtual-time-budget=180000 --dump-dom "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" > .superpowers/gd2-task7-browser.html 2>/dev/null
grep -o 'id="tien-do"[^<]*<[^>]*>[^<]*' .superpowers/gd2-task7-browser.html | head -1
```

Kỳ vọng: Node **190** — 175 cộng một bài canh cờ, cộng bốn bộ sinh × ba bài tự động, cộng hai bài
nhánh. Trình duyệt **190 + 34 = 224** (ba mươi bốn bộ sinh, mỗi bộ một bài đo khổ giấy).

- [ ] **Step 6: Chứng minh phép kiểm phần in ra thật sự cắn**

Cờ `khoaKhongPhaiSoDe` vừa gỡ bỏ một bài kiểm tra thật, và thứ thay thế nó là bốn dòng `mongDoiDe`
nằm trong `batBien`. Nếu bốn dòng ấy không cắn thì task này đã **làm yếu** bộ kiểm tra chứ không phải
làm mạnh nó. Chứng minh trên một **bản sao vứt đi**, không phải trên file thật:

1. Chép `math-on-receipt.html` sang thư mục tạm.
2. Trong bản sao, sửa `l5-nhan-thap-phan` để đề in ra sai tỉ lệ — đổi `dinhDangSo(B / 10)` thành
   `dinhDangSo(B / 100)` trong thân `sinh`, giữ nguyên khóa. Đây đúng là lỗi mà bài đối chiếu cũ sinh
   ra để bắt, và là lý do phải có thứ thay thế.
3. Chạy `node chay-test.js l5-` trên bản sao, xác nhận `l5-nhan-thap-phan: bất biến` báo HỎNG với
   thông báo `đề in ra ... không khớp khóa`.
4. Trong cùng bản sao, thử tiếp: đặt `khoaKhongPhaiSoDe: true` cho một bộ sinh lớp 4 bất kỳ và xác
   nhận bài canh cờ báo HỎNG.
5. Phép thứ ba, cho phần `cacNhom` ở Step 1: đổi `bangVoi` của `l5-so-sanh-thap-phan` từ `A => A`
   thành `A => A + 1` (không bao giờ bằng) và xác nhận bài nhánh của nó báo HỎNG với thông báo về
   `cacNhom`. Đây là phép quan trọng nhất trong ba phép, vì nó canh đúng chỗ mà sàn 10% không thấy.
6. Dán nguyên văn output của cả ba phép. Phục hồi bản sao về mã lành giữa các phép — chúng có tiền đề
   loại trừ nhau. Xóa bản sao khi xong.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 4 bộ sinh số thập phân lớp 5"
```

---

### Task 8: Lớp 5 — chuyển đổi, tỉ số phần trăm, biểu thức

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Frac` (Task 1), `soHoc.ucln`, `dinhDangSo`, `DAU_NHAN`, `DAU_TRU`
- Produces: `l5-chuyen-doi`, `l5-ti-so-phan-tram`, `l5-gia-tri-phan-tram`, `l5-bieu-thuc-thap-phan`

**Ba phép dựng số đã được kiểm chứng trước khi viết kế hoạch:**

Mẫu số của `l5-chuyen-doi` chỉ lấy từ tập chỉ có thừa số nguyên tố 2 và 5, nên phân số luôn đổi được thành số thập phân hữu hạn — nhiều nhất ba chữ số thập phân, với mẫu số 8.

`l5-ti-so-phan-tram` chọn `b` rồi bắt `a` là bội của `b / ucln(b, 100)`, nên `a × 100 / b` luôn là số nguyên. Đã vét cạn cả tám giá trị `b` trong danh sách.

`l5-gia-tri-phan-tram` chọn `b` là bội của 20 và tỉ lệ là bội của 5, nên `b × pt / 100` luôn nguyên. Đã vét cạn toàn bộ 132 tổ hợp, không ca nào lẻ.

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
const MAU_THAP_PHAN = [2, 4, 5, 8, 10, 20, 25, 50, 100];
const MAU_TI_SO = [20, 25, 40, 50, 80, 100, 125, 200];
const GOC_PHAN_TRAM = [20, 40, 60, 80, 100, 120, 200, 240, 300, 400, 500];
const TI_LE_PHAN_TRAM = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90];

dangKy({
  id: 'l5-chuyen-doi', lop: 5, ten: 'Chuyển phân số và số thập phân', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('ptd:') === 0 ? 'phan-so-sang-thap-phan' : 'thap-phan-sang-phan-so'; },
  batBien(kq) {
    if (kq.khoa.indexOf('ptd:') === 0) {
      const p = kq.khoa.replace('ptd:', '').split('/').map(Number);
      if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
      if (MAU_THAP_PHAN.indexOf(p[1]) < 0) return 'mẫu số ' + p[1] + ' không đổi được thành thập phân hữu hạn';
      if (typeof kq.dap !== 'number') return 'đáp án phải là số';
      if (Math.abs(kq.dap - p[0] / p[1]) > 1e-9) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
      const deMongDoi = new Frac(p[0], p[1]).chuoi();
      if (kq.de.noiDung.map(chuoiHoa).join('') !== deMongDoi) {
        return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
          + ' (phải là "' + deMongDoi + '")';
      }
      return true;
    }
    const A = Number(kq.khoa.replace('dtp:', ''));
    if (!Number.isInteger(A) || A < 1 || A > 999) return 'khóa sai dạng: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    if (soHoc.ucln(kq.dap.tu, kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    if (!kq.dap.bang(new Frac(A, 100))) return 'đáp án ' + kq.dap.chuoi() + ' không bằng ' + (A / 100);
    const mongDoiDe = dinhDangSo(A / 100);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l5-ti-so-phan-tram', lop: 5, ten: 'Tìm tỉ số phần trăm', bienThe: 300,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('tsp:', '').split('/').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (MAU_TI_SO.indexOf(p[1]) < 0) return 'số thứ hai ' + p[1] + ' không thuộc danh sách cho phép';
    if (p[0] < 1 || p[0] > p[1]) return 'số thứ nhất ' + p[0] + ' phải trong 1..' + p[1];
    const pt = p[0] * 100 / p[1];
    if (!Number.isInteger(pt)) return 'tỉ số phần trăm của ' + kq.khoa + ' không nguyên: ' + pt;
    if (kq.dap !== pt + '%') return 'đáp án ' + JSON.stringify(kq.dap) + ' sai, phải là ' + pt + '%';
    return true;
  }
});

dangKy({
  id: 'l5-gia-tri-phan-tram', lop: 5, ten: 'Tìm giá trị phần trăm của một số', bienThe: 100,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('gpt:', '').split('/').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (TI_LE_PHAN_TRAM.indexOf(p[0]) < 0) return 'tỉ lệ ' + p[0] + ' không thuộc danh sách cho phép';
    if (GOC_PHAN_TRAM.indexOf(p[1]) < 0) return 'số gốc ' + p[1] + ' không thuộc danh sách cho phép';
    const mongDoi = p[1] * p[0] / 100;
    if (!Number.isInteger(mongDoi)) return 'kết quả ' + kq.khoa + ' không nguyên: ' + mongDoi;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l5-bieu-thuc-thap-phan', lop: 5, ten: 'Biểu thức có số thập phân', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('+') >= 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const m = kq.khoa.match(/^(\d+)x(\d+)([+-])(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const A = Number(m[1]), b = Number(m[2]), C = Number(m[4]);
    if (A < 10 || A > 99) return 'số nguyên gốc ' + A + ' ngoài 10..99';
    if (b < 2 || b > 9) return 'thừa số ' + b + ' ngoài 2..9';
    if (C < 10 || C > 99) return 'số nguyên gốc ' + C + ' ngoài 10..99';
    const tich = A * b;
    const mongDoi = (m[3] === '+' ? tich + C : tich - C) / 10;
    if (Math.abs(kq.dap - mongDoi) > 1e-9) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa + ' (nhân phải làm trước)';
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    const mongDoiDe = dinhDangSo(A / 10) + ' ' + DAU_NHAN + ' ' + b
      + (m[3] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + dinhDangSo(C / 10);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

`bienThe` của `l5-gia-tri-phan-tram` chỉ đặt 100 vì không gian mẫu của nó chỉ có 12 × 11 = 132 tổ hợp — nhỏ nhất trong cả hai giai đoạn sau `l2-bang-chia`. Đây là con số có chủ ý, không phải sơ suất.

**Hai bộ sinh mang cờ `khoaKhongPhaiSoDe`, hai bộ không.** `l5-chuyen-doi` (nhánh `dtp:` lưu `75` mà đề
in `0,75`) và `l5-bieu-thuc-thap-phan` (khóa `35x4+12` mà đề in `3,5 × 4 + 1,2`) đều có khóa lệch số
với đề, nên phải mang cờ và `batBien` của chúng tự kiểm phần in ra. `l5-ti-so-phan-tram` và
`l5-gia-tri-phan-tram` lưu số nguyên đúng như in ra nên **không** mang cờ — bài đối chiếu chung vẫn
canh chúng, và đó là điều mong muốn.

Cùng với việc thêm cờ, phải nới danh sách `duocPhep` trong bài canh cờ (viết ở Task 7, khối `[7]`):

```js
  const duocPhep = ['l5-cong-tru-thap-phan', 'l5-nhan-thap-phan',
                    'l5-chia-thap-phan', 'l5-so-sanh-thap-phan',
                    'l5-chuyen-doi', 'l5-bieu-thuc-thap-phan'];
```

Quên bước này thì bài canh cờ sẽ đỏ — đó chính là việc nó sinh ra để làm.

- [ ] **Step 1b: Bịt một lỗ có sẵn — lời gọi `sinh()` nằm ngoài `try`**

Rà soát Task 7 phát hiện điều này; nó có từ Giai đoạn 1, không liên quan bộ sinh mới, nhưng phải bịt
trước khi giao giai đoạn. Trong bài `'render: chuoiHoa dựng được mọi phần tử của cả sổ đăng ký, kể cả
dạng mảng'` ở khối `[7]`, lời gọi `bs.sinh(...)` nằm **ngoài** khối `try` của chính nó:

```js
    for (let i = 0; i < 100; i++) {
      const kq = bs.sinh(taoRng(i + 1));
      try {
```

Hậu quả không chỉ là ồn ào lúc chạy đỏ. Nếu một bộ sinh **thật** ném lỗi, ngoại lệ thoát khỏi cả vòng
lặp ngoài `for (const bs of soDangKy)`, nên **mọi bộ sinh đứng sau nó lặng lẽ không được kiểm** trong
lượt chạy đó — và thông báo chỉ là một stack trace không nêu `bs.id` hay hạt nào. Đây đúng lớp lỗi
"phép kiểm ngừng kiểm mà không ai biết" mà dự án đã dính bốn lần.

Sửa: đưa lời gọi vào trong `try`.

```js
    for (let i = 0; i < 100; i++) {
      try {
        const kq = bs.sinh(taoRng(i + 1));
```

Giữ nguyên phần thân còn lại, kể cả `catch` đẩy `bs.id + ' hạt ' + (i + 1) + ': ' + e.message` và
`break`. Sau khi sửa, một bộ sinh ném lỗi sẽ được báo đúng tên và vòng lặp đi tiếp sang bộ kế.

**Chứng minh nó cắn được:** trên bản sao vứt đi, cho một bộ sinh lớp 1 ném lỗi ngay, rồi xác nhận bài
này báo HỎNG **có nêu id của bộ sinh đó**, và các bộ sinh đứng sau vẫn được kiểm (nghĩa là nếu bạn làm
hai bộ sinh cùng ném thì phải thấy **cả hai** id trong danh sách lỗi, không phải chỉ bộ đầu). Dán
nguyên văn output. Đây là phần quan trọng nhất của bước này — chính việc "chỉ thấy bộ đầu" là triệu
chứng của lỗi đang sửa.

Số bài không đổi.

- [ ] **Step 2: Chạy để xác nhận đỏ**

```
node chay-test.js l5- > .superpowers/gd2-task8-red.txt 2>&1
```

Kỳ vọng **14 bài HỎNG** trong số các bài của bốn bộ sinh mới. Bài `'render: chuoiHoa ...'` vừa sửa ở
Step 1b cũng đỏ trong lượt chạy **không lọc** (vì bốn `sinh` còn ném lỗi `'chưa làm'`), nhưng tên nó
không bắt đầu bằng `l5-` nên bộ lọc loại nó ra. Nếu bạn chạy không lọc thì con số sẽ là 15. Bộ lọc `l5-` cũng bắt cả bốn bộ sinh của
Task 7, nhưng chúng đã xanh nên không tính vào con số này.

Chia nhỏ: hai bộ mang cờ (`l5-chuyen-doi`, `l5-bieu-thuc-thap-phan`) mỗi bộ 3 bài đỏ; hai bộ không
mang cờ (`l5-ti-so-phan-tram`, `l5-gia-tri-phan-tram`) cũng 3 bài đỏ mỗi bộ, vì bài `"đề in ra khớp số
với khóa"` của chúng `continue` khi `sinh` ném lỗi nên **đạt một cách trống rỗng**. Cộng hai bài nhánh
là 14.

Tự đếm lại và báo con số thật; nếu lệch thì báo chỗ lệch chứ đừng chỉnh cho khớp.

- [ ] **Step 3: Viết thân `sinh`**

`l5-chuyen-doi` — hai chiều, mỗi chiều một nhóm khóa:
```js
  sinh(r) {
    if (r.nguyen(0, 1) === 0) {
      const mau = r.chon(MAU_THAP_PHAN);
      const tu = r.nguyen(1, mau * 3);
      const ps = new Frac(tu, mau);
      return {
        de: { nhan: 'Viết thành số thập phân:', noiDung: [ps] },
        dap: tu / mau,
        khoa: 'ptd:' + ps.chuoi()
      };
    }
    const A = r.nguyen(1, 999);
    return {
      de: { nhan: 'Viết thành phân số tối giản:', noiDung: [dinhDangSo(A / 100)] },
      dap: new Frac(A, 100).rutGon(),
      khoa: 'dtp:' + A
    };
  },
```

`l5-ti-so-phan-tram` — `buoc` bảo đảm tỉ số luôn là số nguyên phần trăm:
```js
  sinh(r) {
    const b = r.chon(MAU_TI_SO);
    const buoc = b / soHoc.ucln(b, 100);
    const a = buoc * r.nguyen(1, Math.floor(b / buoc));
    return {
      de: { nhan: 'Tìm tỉ số phần trăm:', noiDung: [dinhDangSo(a) + ' và ' + dinhDangSo(b)] },
      dap: (a * 100 / b) + '%',
      khoa: 'tsp:' + a + '/' + b
    };
  },
```

`l5-gia-tri-phan-tram`:
```js
  sinh(r) {
    const pt = r.chon(TI_LE_PHAN_TRAM);
    const b = r.chon(GOC_PHAN_TRAM);
    return {
      de: { nhan: null, noiDung: [pt + '% của ' + dinhDangSo(b)] },
      dap: b * pt / 100,
      khoa: 'gpt:' + pt + '/' + b
    };
  },
```

`l5-bieu-thuc-thap-phan` — nhánh trừ chọn `C` không vượt tích nên kết quả không âm:
```js
  sinh(r) {
    const A = r.nguyen(10, 99);
    const b = r.nguyen(2, 9);
    const tich = A * b;
    if (r.nguyen(0, 1) === 0) {
      const C = r.nguyen(10, 99);
      return {
        de: { nhan: null, noiDung: [dinhDangSo(A / 10) + ' ' + DAU_NHAN + ' ' + b + ' + ' + dinhDangSo(C / 10)] },
        dap: (tich + C) / 10,
        khoa: A + 'x' + b + '+' + C
      };
    }
    const C = r.nguyen(10, Math.min(99, tich));
    return {
      de: { nhan: null, noiDung: [dinhDangSo(A / 10) + ' ' + DAU_NHAN + ' ' + b + ' ' + DAU_TRU + ' ' + dinhDangSo(C / 10)] },
      dap: (tich - C) / 10,
      khoa: A + 'x' + b + '-' + C
    };
  },
```
Nhánh trừ luôn có `C` không vượt quá tích vì `A` nhỏ nhất là 10 và `b` nhỏ nhất là 2, nên tích nhỏ nhất là 20, trong khi `C` bắt đầu từ 10.

- [ ] **Step 4: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd2-task8-green.txt 2>&1
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox --virtual-time-budget=240000 --dump-dom "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" > .superpowers/gd2-task8-browser.html 2>/dev/null
```

Kỳ vọng: Node **206** — 190 cộng mười sáu bài: hai bộ sinh không mang cờ được bốn bài tự động mỗi bộ,
hai bộ mang cờ được ba bài mỗi bộ, cộng hai bài nhánh (`l5-chuyen-doi`, `l5-bieu-thuc-thap-phan`).
Trình duyệt **206 + 38 = 244** — ba mươi tám bộ sinh, một bài đo khổ giấy cho mỗi bộ.

Tự đếm lại và báo con số thật; nếu lệch thì báo chỗ lệch chứ đừng chỉnh cho khớp.

- [ ] **Step 5: Kiểm bằng mắt trong trình duyệt**

Mở `math-on-receipt.html`, lần lượt chọn Lớp 4 rồi Lớp 5, mỗi lớp Tạo đề với đủ tám dạng và số bài 20.
Xác nhận:

1. Ô Lớp giờ có đủ **Lớp 1 đến Lớp 5**, tự mọc thêm vì đọc từ sổ đăng ký.
2. Số dòng kẻ mặc định của lớp 4 và lớp 5 đều là **6**.
3. Phân số hiện **xếp chồng có gạch ngang** ở cả cột đề lẫn cột đáp án.
4. Đáp án dạng tập hợp của `l4-dau-hieu-chia-het` hiện đúng, ví dụ `2, 3, 5, 9` hoặc `không có`.
5. Bấm In đề: bản xem trước **không có đáp án nào**, và phân số vẫn xếp chồng đúng.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 4 bộ sinh chuyển đổi, phần trăm và biểu thức lớp 5, hoàn tất 16 bộ sinh Giai đoạn 2"
```

---

## Nghiệm thu Giai đoạn 2

| # | Việc | Kết quả phải đạt |
|---|---|---|
| 1 | `node chay-test.js` | đạt hết, mã thoát 0 |
| 2 | `math-on-receipt.html?test=1` trong trình duyệt | đạt hết, gồm 38 bài đo khổ giấy |
| 3 | Nhấp đúp mở file | chạy được, không cần mạng, bảng điều khiển sạch lỗi |
| 4 | Ô Lớp | có đủ Lớp 1 đến Lớp 5 |
| 5 | Tạo đề lớp 4 và lớp 5 | phân số xếp chồng ở cả hai cột |
| 6 | Bấm In đề | **không có đáp án nào trên bản in** |
| 7 | Xóa `chay-test.js` rồi mở lại | ứng dụng vẫn chạy đầy đủ |

Mục 6 là mục quan trọng nhất của toàn dự án và phải nhìn bằng mắt, không nhận theo lời.

## Hai giai đoạn còn lại

| GĐ | Nội dung | Bộ sinh | Phần khung phải mở rộng |
|---|---|---|---|
| 3 | Lớp 6–7 | 17 | Kiểu `Poly`; số nguyên âm; lũy thừa và căn bậc hai; `soHoc.laNguyenTo`, `phanTichThuaSo`, `bcnn` |
| 4 | Lớp 8–9 | 15 | Phân thức; phương trình; hệ phương trình; kiểu `Can`, `Cap`; kiểm tra ngược bằng cách thế giá trị ngẫu nhiên |

Giai đoạn 4 là nơi trường `ktra` cuối cùng có việc thật: thế năm giá trị `x` ngẫu nhiên vào hai vế của một hằng đẳng thức đã khai triển là đường kiểm tra độc lập thật sự với cách sinh ra đáp án.

## Phụ lục đã được gộp vào thân kế hoạch

Bản kế hoạch đầu tiên có một phụ lục cuối file mô tả hàm so sánh dùng chung `taoSoSanhTongQuat`, bài
kiểm tra phân bố của nó, và hai thân `sinh` thay thế. Phụ lục ấy nằm **ngoài mọi mục `### Task`**, nên
công cụ trích brief cho từng task không bao giờ lấy được nó — người làm Task 6 và Task 7 sẽ không hề
biết phụ lục tồn tại. Toàn bộ nội dung đã được gộp vào đúng chỗ trong Task 6 (Step 1 và Step 4) và
Task 7 (Step 2 và Step 4), và phụ lục đã bị xóa.

Bài học cho những lần sửa kế hoạch sau: mọi thứ một task cần phải nằm **trong** mục của task đó.
