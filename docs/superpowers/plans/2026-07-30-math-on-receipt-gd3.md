# Toán trên giấy in nhiệt — Kế hoạch triển khai Giai đoạn 3

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm 17 bộ sinh đề lớp 6–7, và mở rộng khung để dựng được số mũ và đa thức một biến.

**Architecture:** Khung đã chạy từ Giai đoạn 1 và không đổi ở giai đoạn này. Giai đoạn 3 nới ba chỗ đã thiết kế sẵn để nới: thêm hai kiểu giá trị `LuyThua` và `Poly` vào khối `[3]`, cho `dungPhanTu` dựng thêm hai cấu trúc DOM mới, và bịt một mục tồn đọng của Giai đoạn 2 bằng cách sửa một dòng.

**Tech Stack:** JavaScript thuần (ES2020), HTML, CSS. Không thư viện, không bước build. Node v24 và Chrome không giao diện chỉ dùng để chạy kiểm tra lúc phát triển.

**Spec:** `docs/superpowers/specs/2026-07-28-math-on-receipt-design.md`
**Nghiệm thu GĐ2 và tồn đọng:** `docs/superpowers/NGHIEM-THU-GD2.md`

## Global Constraints

Giữ nguyên từ hai giai đoạn trước, không mục nào được nới.

- **Sản phẩm giao ra là đúng một file `math-on-receipt.html`** — nhấp đúp mở được, không cần máy chủ, không cần internet, không có bước build. `chay-test.js` là công cụ chỉ dùng lúc phát triển; xóa nó đi ứng dụng vẫn chạy.
- **Không lưu trữ gì:** không `localStorage`, không `sessionStorage`, không cookie, không cơ sở dữ liệu, không gọi mạng. Không tài nguyên ngoài trong CSS: không `url()`, không `@import`, không phông web.
- **Đáp án không bao giờ được in ra giấy.** Mọi phần tử chứa đáp án nằm trong vùng mang class `khong-in`.
- Toàn bộ chữ hiển thị cho người dùng là **tiếng Việt**.
- Ký hiệu toán theo SGK Việt Nam: dấu thập phân là **dấu phẩy**; phân cách hàng nghìn là **khoảng trắng không ngắt** (U+00A0); phép chia dùng **dấu hai chấm** `:`; phép nhân số học dùng `×`; dấu trừ và dấu âm đều dùng **dấu trừ toán học** `−` (U+2212). Chuỗi `khoa` là khóa nội bộ, dùng dấu tách ASCII.
- Khổ in: `@page { size: 58mm auto; margin: 0 }`, bề rộng nội dung 48mm, cỡ chữ 11px.
- Số dòng kẻ mặc định: lớp 6–7 là **8** (bảng `SO_DONG_THEO_LOP` đã có sẵn giá trị này, không cần sửa).
- **Ngân sách chiều cao một đề là 20mm** (`NGAN_SACH_CAO_MM`). Nếu phép đo báo tràn thì đó là lỗi thật, không được nới ngân sách.
- **Không bộ sinh nào có trường `ktra`.** Mọi bộ sinh đều dựng đề ngược từ đáp án nên `ktra` sẽ chỉ chép lại phép dựng. Việc kiểm tra do `batBien` đảm nhiệm.
- **Mọi lời gọi `dangKy` phải nằm TRÊN** lời gọi `dangKyKiemTraChoMoiBoSinh()` trong khối `[7]`.
- Mỗi task kết thúc bằng một commit. `node chay-test.js` phải **đạt hết** trước mỗi commit.

## Trạng thái xuất phát

Nhánh `master` tại `d24cbef`. `node chay-test.js` → **207/207**. `math-on-receipt.html?test=1` trong trình duyệt → **245/245**. 38 bộ sinh phủ lớp 1–5.

## Hai chỗ sửa spec

Spec ở mục 8 có hai câu không còn đúng, và người triển khai **phải theo kế hoạch này chứ không theo spec** ở hai chỗ đó:

1. **"`Frac` luôn tự rút gọn và giữ dấu ở tử số"** — sai, và đã được sửa từ Giai đoạn 2. `Frac` chỉ chuẩn hóa dấu (mẫu số luôn dương); `rutGon()` là một hàm riêng phải gọi tường minh, và `bang()` so sánh sau khi rút gọn. Giai đoạn 3 giữ nguyên hành vi đó.
2. **"`Poly.chia` trả về đồng thời thương và phần dư"** — đúng, nhưng spec không nói gì về hệ số không nguyên. Kế hoạch này quy định: `Poly.chia` **ném lỗi** nếu một bước chia cho ra hệ số không nguyên. Mọi bộ sinh đa thức dựng đề **ngược từ thương và số chia** nên phép chia luôn hết; `batBien` cũng chỉ chia những cặp đã dựng như vậy.

## Cấu trúc file

Vẫn đúng một file `math-on-receipt.html`, bảy khối như cũ. Giai đoạn 3 chạm vào:

| Khối | Việc |
|---|---|
| `[3]` kiểu giá trị | thêm `LuyThua` và `Poly` |
| `[4]` bộ sinh | thêm 17 `dangKy`, thêm vài hàm dùng chung |
| `[5]` dựng hình | `dungPhanTu` dựng thêm `LuyThua` và `Poly`; CSS thêm `.luy-thua` |
| `[7]` tự kiểm tra | sửa một dòng `soTrongChuoi`; thêm bài kiểm tra cho hai kiểu mới; nới danh sách `duocPhep` |

Khối `[1]` (rng), `[2]` (`soHoc`, `dinhDangSo`) và `[6]` (giao diện) **không đổi**.

## Số bài kiểm tra kỳ vọng

Mỗi bộ sinh được đăng ký tự động nhận **4 bài** ở Node và **1 bài** đo khổ giấy chỉ chạy trong trình duyệt. Bộ sinh khai `nhomKhoa` nhận thêm **1 bài** kiểm tra nhánh. Bộ sinh khai cờ `khoaKhongPhaiSoDe` **mất** bài `'<id>: đề in ra khớp số với khóa'`, tức chỉ còn 3 bài tự động.

| Sau task | Node | Trình duyệt | Bộ sinh |
|---|---|---|---|
| xuất phát | 207 | 245 | 38 |
| 1 — `soTrongChuoi` giữ thứ tự | 207 | 245 | 38 |
| 2 — kiểu `LuyThua` | 212 | 250 | 38 |
| 3 — kiểu `Poly` | 222 | 260 | 38 |
| 4 — lớp 6, số nguyên âm | 237 | 278 | 41 |
| 5 — lớp 6, số học | 253 | 297 | 44 |
| 6 — lớp 6, lũy thừa và thứ tự phép tính | 263 | 309 | 46 |
| 7 — lớp 7, số hữu tỉ và căn | 276 | 325 | 49 |
| 8 — lớp 7, tỉ lệ | 283 | 334 | 51 |
| 9 — lớp 7, đa thức | 296 | 351 | 55 |

Cách tính, để bạn đối chiếu được thay vì phải tin: **bài đếm ở cột trình duyệt bằng cột Node cộng số bộ sinh** — mỗi bộ sinh có đúng một bài đo khổ giấy chỉ chạy trong trình duyệt. Các bài `render:` khác thì mở đầu bằng `if (typeof document === 'undefined') return loi;` nên chúng **có** chạy dưới Node (và đạt rỗng), tức được đếm ở cả hai cột.

**Đây là kỳ vọng của người viết kế hoạch, không phải sự thật.** Kỳ vọng ấy đã sai hai lần ở Giai đoạn 2 và cả hai lần đều do người triển khai báo cáo trung thực mà phát hiện. Tự đếm lại ở mỗi task và **báo chỗ lệch chứ đừng chỉnh cho khớp**.

**Một cái bẫy về con số ĐỎ.** Bài `'<id>: đề in ra khớp số với khóa'` có `try/catch` chủ động `continue` khi `sinh` ném lỗi, nên ở bước đỏ nó **đạt một cách trống rỗng**. Ngoài ra bài `'render: chuoiHoa dựng được mọi phần tử của cả sổ đăng ký'` chạy qua mọi bộ sinh nên cũng đỏ trong lượt chạy không lọc. Vì vậy: với `n` bộ sinh mới không mang cờ, số bài đỏ khi **lọc theo tiền tố lớp** là `3n` cộng số bài nhánh — không phải `4n`.

---

## Ghi chú chung cho mọi task thêm bộ sinh

Nhịp TDD giống hai giai đoạn trước: đăng ký bộ sinh với `bienThe` và `batBien` **viết đầy đủ** nhưng thân `sinh` chỉ có `throw new Error('chưa làm')`, chạy để thấy đỏ, rồi mới viết thân. `batBien` là phần đặc tả viết trước.

**`batBien` là phương tiện kiểm chứng duy nhất.** Không bộ sinh nào có bài kiểm tra viết tay. Vì vậy mỗi `batBien` phải kiểm **mọi cận** mà `sinh` có thể vi phạm — kể cả những cận trông hiển nhiên. Giai đoạn 2 đã hai lần giao `batBien` thiếu cận và cả hai lần chỉ lộ ra khi có người nới cận trong `sinh` rồi thấy test vẫn xanh.

**Mọi bài kiểm tra dạng "phải ném lỗi" đều cần hai lớp bảo vệ.** Nếu bài chỉ bọc lời gọi trong
`try/catch` rồi coi mọi ngoại lệ là thành công thì nó **đạt ngay khi thứ đang kiểm chưa tồn tại** —
lỗi hạ tầng cũng là ngoại lệ. Bài như vậy không bao giờ đỏ được vì lý do nó tồn tại.

Đã xảy ra thật **hai lần** ở Task 2, và lần thứ hai chỉ lộ ra khi có người đột biến đúng chỗ:

- Lần một: bài `'LuyThua: chặn cơ số và số mũ không hợp lệ'` đạt với zero dòng cài đặt, vì
  `ReferenceError` "kiểu chưa tồn tại" bị tính là "đã ném lỗi đúng".
- Lần hai: sau khi vá `ReferenceError`, bài vẫn đạt khi hàm dựng gọi một **phương thức thiếu trên
  một object có thật** — JavaScript ném `TypeError` chứ không phải `ReferenceError`. Đây mới là hình
  thái hay gặp, vì các kiểu và hàm dùng chung của dự án đều là phương thức trên object có sẵn
  (`Poly.prototype.chia`, `soHoc.phanTichNguyenTo`).

Vì vậy mọi bài dạng này phải: (1) kiểm kiểu **hoặc phương thức** tồn tại bằng `typeof` **trước** vòng
lặp, và (2) trong `catch` thì coi **cả `ReferenceError` lẫn `TypeError`** là lỗi hạ tầng, không phải
thành công. Điều này an toàn vì mọi mã trong dự án ném `new Error(...)` cho lỗi đầu vào, không bao giờ
ném `TypeError`. Nếu về sau ai đổi sang `throw new TypeError(...)` thì bài sẽ đỏ oan — đỏ oan là chiều
an toàn, và thông báo sẽ chỉ đúng chỗ cần sửa.

Ba bài trong kế hoạch này đã viết theo khuôn ấy; bài mới nào cùng dạng thì làm theo.

**Cận cứng, không vòng thử lại dựa vào xác suất.** Nếu cần bốc một giá trị thỏa điều kiện, hãy dựng tập hợp thỏa điều kiện rồi bốc đều từ đó, hoặc dùng phép biến đổi chỉ số. Một vòng `for (let lan = 0; lan < 50; lan++)` kèm giá trị dự phòng là phương án cuối, và phải giải thích vì sao không dựng được tập hợp.

**Số âm.** Từ lớp 6 trở đi đề có số âm. Quy ước hiển thị: số âm đứng một mình hoặc sau dấu phép tính thì bọc ngoặc — `(−17) + 25`, `(−6) × 9`. Số âm đứng đầu biểu thức không cần ngoặc — `−17 + 25` cũng hợp lệ nhưng kế hoạch này **luôn bọc ngoặc** cho nhất quán và để trẻ đọc rõ. Dấu âm dùng `DAU_TRU` (U+2212), **không** dùng `-` ASCII. Chuỗi `khoa` thì dùng `-` ASCII.

**`soTrongChuoi` không thấy dấu âm.** Nó khớp `\d+` nên `-17` cho ra `17`. Bài đối chiếu khóa–đề vì vậy **không** bắt được lỗi sai dấu; việc đó thuộc `batBien`. Đừng trông vào bài chung để canh dấu.

---

## Task 1: `soTrongChuoi` giữ nguyên thứ tự số

**Files:** Modify `math-on-receipt.html` — khối `[7]`, hàm `soTrongChuoi`

**Interfaces:**
- Consumes: bài kiểm tra `'<id>: đề in ra khớp số với khóa'` (Giai đoạn 1)
- Produces: cùng bài kiểm tra ấy, nay bắt được cả lỗi sai thứ tự

**Vì sao làm trước tiên.** Đây là mục tồn đọng nặng nhất của Giai đoạn 2. `soTrongChuoi` sắp xếp các số rồi mới so tập hợp, nên bài đối chiếu **mù thứ tự**: in đảo hai vế của một phép **không giao hoán** mà giữ nguyên khóa và đáp án thì mọi bài kiểm tra vẫn xanh. Hậu quả thật: trẻ nhận `123 456 − 8 765 432` còn cha mẹ đọc đáp án là một số dương.

Lỗ này ảnh hưởng **32 bộ sinh** hiện có, và Giai đoạn 3 sắp thêm 17 bộ nữa sẽ thừa hưởng đúng nó. Làm trước thì 17 bộ mới được canh ngay từ lúc viết.

**Đã đo trước: đây là sửa một dòng, không phải tái cấu trúc.** Bỏ `.sort()` trên mã hiện tại cho **207/207 vẫn xanh** — không bộ sinh nào phụ thuộc vào phép sắp xếp, vì thứ tự số trong khóa đã khớp thứ tự trong đề ở mọi chỗ.

- [ ] **Step 1: Bỏ phép sắp xếp**

Trong khối `[7]`, đổi:

```js
function soTrongChuoi(s) {
  return (s.replace(/\u00A0/g, '').match(/\d+/g) || []).map(Number).sort((x, y) => x - y);
}
```

thành:

```js
/* KHÔNG sắp xếp. Trước Giai đoạn 3 hàm này có .sort() nên bài "đề in ra khớp số với khóa" mù thứ tự:
   in đảo hai vế của một phép không giao hoán mà giữ nguyên khóa và đáp án thì không bài nào báo đỏ,
   và trẻ nhận "123 456 − 8 765 432" với đáp án là số dương. Giữ nguyên thứ tự thì so sánh chặt hơn
   mà không bộ sinh nào bị đỏ oan — đã quét 200 000 hạt cho mỗi bộ sinh CÓ bài này, tức 32 trong 38
   bộ của lớp 1–5, và không hạt nào lệch. Sáu bộ còn lại mang cờ khoaKhongPhaiSoDe nên không có bài
   này; chúng được canh bằng một cơ chế khác chặt hơn — batBien của chúng dựng lại chuỗi đề từ khóa
   rồi so từng ký tự. Đừng suy ra rằng sáu bộ ấy cũng đã được kiểm về thứ tự bởi bài này. */
function soTrongChuoi(s) {
  return (s.replace(/\u00A0/g, '').match(/\d+/g) || []).map(Number);
}
```

- [ ] **Step 2: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd3-task1-green.txt 2>&1

"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox \
  --virtual-time-budget=180000 --dump-dom \
  "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" \
  > .superpowers/gd3-task1-browser.html 2>/dev/null
grep -o 'id="tien-do"[^<]*<[^>]*>[^<]*' .superpowers/gd3-task1-browser.html | head -1
```

Kỳ vọng: Node **207/207**, trình duyệt **245/245** — không đổi. Task này không thêm bài nào, chỉ làm một bài đã có chặt hơn.

Nếu có bộ sinh nào đỏ, **đừng hoàn nguyên `.sort()`**. Một bộ sinh đỏ ở đây nghĩa là khóa và đề của nó thật sự lệch thứ tự, tức là một lỗi thật vừa được phát hiện. Hãy báo cho tôi kèm tên bộ sinh và thông báo lỗi.

- [ ] **Step 3: Chứng minh phép kiểm nay cắn được**

Không có bài kiểm tra nào canh chính việc này, nên phải chứng minh bằng tay trên **một bản sao vứt đi** trong thư mục tạm, không phải trên file thật.

Trong bản sao, tìm nhánh trừ của `l4-cong-tru-lon` và đảo hai vế **chỉ ở phần in ra**, giữ nguyên `khoa` và `dap`:

```js
      de: { nhan: null, noiDung: [dinhDangSo(b) + ' ' + DAU_TRU + ' ' + dinhDangSo(a)] },
      dap: a - b, khoa: a + '-' + b
```

Chạy `node chay-test.js` trên bản sao và xác nhận `l4-cong-tru-lon: đề in ra khớp số với khóa` báo HỎNG với thông báo nêu rõ hai danh sách số khác nhau. Dán nguyên văn output. Xóa bản sao.

Đối chứng thêm cho chắc: làm đúng phép trên nhưng **hoàn nguyên `.sort()`** và xác nhận nó **không** báo đỏ. Đó là bằng chứng phép sửa mới là thứ tạo ra khả năng bắt lỗi, chứ không phải trùng hợp.

- [ ] **Step 4: Commit**

```bash
git add math-on-receipt.html
git commit -m "soTrongChuoi giữ nguyên thứ tự: bài đối chiếu đề với khóa nay bắt được lỗi đảo vế"
```

---

## Task 2: Kiểu `LuyThua` và dựng số mũ

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[5]`, `[7]`, và phần CSS

**Interfaces:**
- Consumes: `chuoiHoa`, `dungPhanTu` (Giai đoạn 1–2)
- Produces: `LuyThua(co, mu)` với `giaTriSo()`, `chuoi()`; `dungPhanTu` dựng được nó; class CSS `.luy-thua`

**Vì sao cần một kiểu riêng thay vì ký tự Unicode.** Cách rẻ nhất để in `2³` là dùng ký tự `³` (U+00B3). Nhưng `soTrongChuoi` khớp `\d+`, mà `³` **không phải chữ số** — nên số mũ sẽ biến mất khỏi danh sách số của đề trong khi khóa vẫn có nó, và bài đối chiếu khóa–đề đỏ oan ở mọi ca. Task 1 vừa siết chặt đúng bài đó; đừng làm nó vô dụng ngay task sau.

Cách của dự án đã có tiền lệ ở `Frac`: **một kiểu giá trị có hai đường ra khác nhau** — `chuoi()` cho ra dạng phẳng dùng cho khóa và cho bài đối chiếu, còn `dungPhanTu` dựng cấu trúc DOM thật. `Frac` cho `3/4` và `<span class="phan-so">`; `LuyThua` cho `2^3` và `2<sup>3</sup>`. Dạng phẳng `2^3` chứa cả hai chữ số nên `soTrongChuoi` thấy đủ.

- [ ] **Step 1: Viết bài kiểm tra trước, chạy để thấy đỏ**

Đặt trong khối `[7]`, cạnh các bài kiểm tra của `Frac`:

```js
baiKiemTra('LuyThua: giá trị số và chuỗi phẳng', () => {
  const loi = [];
  const ca = [[2, 3, 8, '2^3'], [5, 0, 1, '5^0'], [10, 1, 10, '10^1'], [3, 4, 81, '3^4']];
  for (const [co, mu, gt, s] of ca) {
    const lt = new LuyThua(co, mu);
    if (lt.giaTriSo() !== gt) loi.push(co + '^' + mu + ' cho ' + lt.giaTriSo() + ', phải là ' + gt);
    if (lt.chuoi() !== s) loi.push('chuỗi của ' + co + '^' + mu + ' là ' + JSON.stringify(lt.chuoi()) + ', phải là ' + JSON.stringify(s));
  }
  return loi;
});

baiKiemTra('LuyThua: chặn cơ số và số mũ không hợp lệ', () => {
  /* HAI lớp bảo vệ, và cả hai đều cần. Một bài kiểm tra dạng "phải ném lỗi" mà bọc lời gọi trong
     try/catch rồi coi mọi ngoại lệ là thành công thì sẽ ĐẠT ngay cả khi kiểu chưa được viết —
     ReferenceError cũng là một ngoại lệ. Bài như vậy không bao giờ đỏ được vì lý do nó tồn tại.
     Vì thế: kiểm kiểu tồn tại trước vòng lặp, và trong catch thì phân biệt ReferenceError với
     lỗi mà hàm dựng chủ động ném ra. */
  if (typeof LuyThua !== 'function') return ['thiếu kiểu LuyThua'];
  const loi = [];
  const xau = [[2, -1], [2.5, 3], [2, 1.5]];
  for (const [co, mu] of xau) {
    let nem = false;
    try {
      new LuyThua(co, mu);
    } catch (e) {
      if (e instanceof ReferenceError) return ['LuyThua hoặc phụ thuộc của nó chưa tồn tại: ' + e.message];
      nem = true;
    }
    if (!nem) loi.push('LuyThua(' + co + ', ' + mu + ') phải ném lỗi mà không ném');
  }
  return loi;
});

baiKiemTra('LuyThua: chuoiHoa dùng dạng phẳng để soTrongChuoi thấy được cả hai số', () => {
  const loi = [];
  const s = chuoiHoa(new LuyThua(2, 3));
  if (s !== '2^3') loi.push('chuoiHoa cho ' + JSON.stringify(s) + ', phải là "2^3"');
  const so = soTrongChuoi(s);
  if (JSON.stringify(so) !== JSON.stringify([2, 3])) {
    loi.push('soTrongChuoi("' + s + '") cho ' + JSON.stringify(so) + ', phải là [2,3] — '
      + 'nếu dùng ký tự Unicode ³ thì số mũ sẽ mất khỏi danh sách và bài đối chiếu đề với khóa đỏ oan');
  }
  return loi;
});

baiKiemTra('LuyThua: số mũ 0 và 1 vẫn in ra số mũ, không rút gọn ngầm', () => {
  /* 5^0 và 10^1 là đề hợp lệ của lớp 6 — trẻ phải tự biết chúng bằng 1 và 10. Nếu kiểu này tự
     rút gọn khi in thì đề mất ý nghĩa. Bài này canh việc đó. */
  const loi = [];
  if (chuoiHoa(new LuyThua(5, 0)) !== '5^0') loi.push('5^0 bị rút gọn khi in');
  if (chuoiHoa(new LuyThua(10, 1)) !== '10^1') loi.push('10^1 bị rút gọn khi in');
  return loi;
});
```

Và một bài chỉ chạy trong trình duyệt, đặt cạnh bài `'render: dungPhanTu và dungDe khai báo đúng hình dạng mới'`:

```js
baiKiemTra('render: dungPhanTu dựng LuyThua thành số mũ trên', () => {
  const loi = [];
  if (typeof document === 'undefined') return loi;
  const e = dungPhanTu(new LuyThua(2, 3));
  if (!e || e.nodeType !== 1 || e.className !== 'luy-thua') {
    loi.push('dungPhanTu(LuyThua) phải cho ra phần tử class "luy-thua"');
    return loi;
  }
  const sup = e.querySelector('sup');
  if (!sup) loi.push('thiếu thẻ sup cho số mũ');
  else if (sup.textContent !== '3') loi.push('sup chứa ' + JSON.stringify(sup.textContent) + ', phải là "3"');
  if (e.textContent !== '23') {
    loi.push('nội dung văn bản là ' + JSON.stringify(e.textContent) + ', phải là "23" (cơ số rồi số mũ)');
  }
  return loi;
});
```

Chạy `node chay-test.js` — kỳ vọng **4 bài HỎNG** (bài trình duyệt không chạy dưới Node). Dán nguyên văn.

- [ ] **Step 2: Viết kiểu `LuyThua`**

Đặt trong khối `[3]`, **dưới** `Frac`:

```js
/* LuyThua có hai đường ra khác nhau, cùng lý do như Frac: chuoi() cho dạng phẳng "2^3" dùng cho
   chuỗi khoa và cho bài đối chiếu đề với khóa, còn dungPhanTu dựng "2<sup>3</sup>" để in ra.
   Không dùng ký tự Unicode ³ vì soTrongChuoi khớp \d+ nên sẽ không thấy số mũ. */
function LuyThua(co, mu) {
  if (!Number.isInteger(co)) throw new Error('Cơ số của lũy thừa phải nguyên: ' + co);
  if (!Number.isInteger(mu)) throw new Error('Số mũ của lũy thừa phải nguyên: ' + mu);
  if (mu < 0) throw new Error('Lớp 6 chưa học số mũ âm: ' + mu);
  this.kieu = 'luyThua';
  this.co = co;
  this.mu = mu;
}
LuyThua.prototype.giaTriSo = function () { return Math.pow(this.co, this.mu); };
LuyThua.prototype.chuoi = function () { return this.co + '^' + this.mu; };
```

Thêm nhánh vào `chuoiHoa`, **trên** nhánh `pt.kieu === 'thuongDu'`:

```js
  if (pt instanceof LuyThua) return pt.chuoi();
```

- [ ] **Step 3: Dựng số mũ trong DOM và CSS**

Thêm nhánh vào `dungPhanTu` trong khối `[5]`, **sau** nhánh `Frac`:

```js
  if (pt instanceof LuyThua) {
    const g = document.createElement('span');
    g.className = 'luy-thua';
    g.appendChild(document.createTextNode(dinhDangSo(pt.co)));
    const m = document.createElement('sup');
    m.textContent = dinhDangSo(pt.mu);
    g.appendChild(m);
    return g;
  }
```

CSS, đặt cạnh `.phan-so`:

```css
.luy-thua sup { font-size: 0.65em; vertical-align: super; line-height: 0; }
```

`line-height: 0` là phần quan trọng: không có nó thì thẻ `sup` nới chiều cao dòng và mỗi đề có lũy thừa sẽ cao thêm, ăn vào ngân sách 20mm.

- [ ] **Step 4: Chạy test và đo khổ giấy**

Chạy Node và trình duyệt. Kỳ vọng: Node **212**, trình duyệt **250**.

Sau đó **đo chiều cao thật** trên dải 48mm, vì `sup` là thứ đầu tiên trong dự án chạm vào chiều cao dòng. Trên một bản sao trong thư mục tạm, tiêm một đoạn script gọi `dungBai` với `noiDung` là `[[new LuyThua(2, 3), ' ' + DAU_NHAN + ' ', new LuyThua(2, 4)]]`, chạy Chrome không giao diện, rồi đọc `noi.scrollHeight * 25.4 / 96`.

**So với con số tham chiếu đã đo ở Giai đoạn 2: một dòng chữ thường là 4,23mm.** Nếu dòng có lũy thừa cao hơn 4,23mm thì `line-height: 0` chưa có tác dụng — hãy điều tra chứ đừng bỏ qua. Dán số đo vào báo cáo.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu LuyThua: chuỗi phẳng 2^3 cho khóa, số mũ trên cho bản in"
```

---

## Task 3: Kiểu `Poly` — đa thức một biến

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[5]`, `[7]`

**Interfaces:**
- Consumes: `chuoiHoa`, `dungPhanTu`, `LuyThua` (Task 2)
- Produces: `Poly(hs)` với `bac()`, `cong()`, `tru()`, `nhan()`, `chia()`, `theTai()`, `bang()`, `chuoi()`; `dungPhanTu` dựng được nó

**Biểu diễn.** `hs[i]` là hệ số của `x^i`. Vậy `3x² − 5x` là `new Poly([0, -5, 3])`. Bậc là `hs.length - 1` sau khi cắt các hệ số 0 ở đuôi. Đa thức không là `new Poly([0])`, bậc 0.

**Chuỗi phẳng.** `chuoi()` cho ra dạng chuẩn tắc, bậc giảm dần, dùng `^` cho số mũ và `-` ASCII cho dấu trừ: `3x^2-5x`, `-x^2+7`, `x`, `0`. Quy tắc: hệ số `1` và `−1` không viết số (trừ hạng tử hằng), số mũ `1` không viết, hạng tử có hệ số 0 bị bỏ. Dạng này là thứ đi vào chuỗi `khoa` và vào bài đối chiếu.

**Phép chia ném lỗi nếu không hết.** Xem mục "Hai chỗ sửa spec" ở đầu kế hoạch.

- [ ] **Step 1: Viết bài kiểm tra trước, chạy để thấy đỏ**

Đặt trong khối `[7]`:

```js
baiKiemTra('Poly: bậc và cắt hệ số 0 ở đuôi', () => {
  const loi = [];
  const ca = [[[0, -5, 3], 2], [[7], 0], [[0], 0], [[1, 2, 0, 0], 1], [[0, 0, 0], 0]];
  for (const [hs, bac] of ca) {
    const p = new Poly(hs);
    if (p.bac() !== bac) loi.push(JSON.stringify(hs) + ' cho bậc ' + p.bac() + ', phải là ' + bac);
  }
  return loi;
});

baiKiemTra('Poly: chuỗi phẳng đúng dạng chuẩn tắc', () => {
  const loi = [];
  const ca = [
    [[0, -5, 3], '3x^2-5x'],
    [[7, 0, -1], '-x^2+7'],
    [[0, 1], 'x'],
    [[0, -1], '-x'],
    [[7], '7'],
    [[0], '0'],
    [[-4, 5, 0, 2], '2x^3+5x-4'],
    [[0, 0, 1], 'x^2']
  ];
  for (const [hs, s] of ca) {
    const co = new Poly(hs).chuoi();
    if (co !== s) loi.push(JSON.stringify(hs) + ' cho ' + JSON.stringify(co) + ', phải là ' + JSON.stringify(s));
  }
  return loi;
});

baiKiemTra('Poly: cộng, trừ, nhân', () => {
  const loi = [];
  const a = new Poly([0, -5, 3]);          // 3x^2 - 5x
  const b = new Poly([0, 2, 1]);           // x^2 + 2x
  if (!a.cong(b).bang(new Poly([0, -3, 4]))) loi.push('cộng sai: ' + a.cong(b).chuoi());
  if (!a.tru(b).bang(new Poly([0, -7, 2]))) loi.push('trừ sai: ' + a.tru(b).chuoi());
  const c = new Poly([3, 1]);              // x + 3
  const d = new Poly([-5, 2]);             // 2x - 5
  if (!c.nhan(d).bang(new Poly([-15, 1, 2]))) loi.push('nhân sai: ' + c.nhan(d).chuoi());
  return loi;
});

baiKiemTra('Poly: cộng, trừ, nhân hai đa thức KHÁC BẬC', () => {
  /* Ba ca trên đều dùng toán hạng cùng bậc, nên chúng KHÔNG bắt được lỗi mất hạng tử bậc cao.
     Đã chứng minh: đổi Math.max thành Math.min trong cong và tru thì cả chín bài Poly vẫn đạt,
     trong khi (x^3+1) + x cho ra "x+1" — mất hẳn hạng tử bậc ba.

     Chuyện này nghiêm trọng hơn một lỗ test thường, vì batBien của l7-cong-tru-da-thuc ở Task 9
     tính đáp án mong đợi bằng CHÍNH A.cong(B) — cùng hàm mà sinh dùng. Nếu cong sai thì hai bên
     sai giống nhau và batBien không thấy gì. Bài kiểm tra này là hàng rào DUY NHẤT.

     Task 9 bốc bậc bằng r.nguyen(1, 3) cho cả hai toán hạng nên khác bậc là ca thường gặp,
     không phải ca biên. */
  const loi = [];
  const p3 = new Poly([1, 0, 0, 1]);       // x^3 + 1
  const p1 = new Poly([0, 1]);             // x
  if (!p3.cong(p1).bang(new Poly([1, 1, 0, 1]))) {
    loi.push('(x^3+1) + x cho ' + p3.cong(p1).chuoi() + ', phải là x^3+x+1');
  }
  if (!p3.tru(p1).bang(new Poly([1, -1, 0, 1]))) {
    loi.push('(x^3+1) − x cho ' + p3.tru(p1).chuoi() + ', phải là x^3-x+1');
  }
  const q2 = new Poly([1, 0, 1]);          // x^2 + 1
  const q1 = new Poly([2, 1]);             // x + 2
  if (!q2.nhan(q1).bang(new Poly([2, 1, 2, 1]))) {
    loi.push('(x^2+1)(x+2) cho ' + q2.nhan(q1).chuoi() + ', phải là x^3+2x^2+x+2');
  }
  if (p3.cong(p1).bac() !== 3) loi.push('bậc của tổng phải là 3, nhận được ' + p3.cong(p1).bac());
  return loi;
});

baiKiemTra('Poly: chia hết và chia có dư', () => {
  const loi = [];
  const a = new Poly([-4, 5, 6]);          // 6x^2 + 5x - 4
  const b = new Poly([-1, 2]);             // 2x - 1
  const kq = a.chia(b);
  if (!kq.thuong.bang(new Poly([4, 3]))) loi.push('thương sai: ' + kq.thuong.chuoi());
  if (!kq.du.bang(new Poly([0]))) loi.push('dư phải là 0, nhận được ' + kq.du.chuoi());
  const kq2 = new Poly([1, 0, 1]).chia(new Poly([0, 1]));   // (x^2 + 1) : x
  if (!kq2.thuong.bang(new Poly([0, 1]))) loi.push('thương của (x^2+1):x sai: ' + kq2.thuong.chuoi());
  if (!kq2.du.bang(new Poly([1]))) loi.push('dư của (x^2+1):x phải là 1, nhận được ' + kq2.du.chuoi());
  return loi;
});

baiKiemTra('Poly: chia ném lỗi khi hệ số không nguyên hoặc chia cho đa thức không', () => {
  /* Cùng hai lớp bảo vệ như bài tương ứng của LuyThua, và cùng một lý do: nếu chỉ bọc try/catch
     rồi coi mọi ngoại lệ là thành công thì bài này ĐẠT ngay khi Poly hoặc phương thức chia chưa
     tồn tại. Kiểm cả kiểu lẫn phương thức, và phân biệt ReferenceError trong catch. */
  if (typeof Poly !== 'function') return ['thiếu kiểu Poly'];
  if (typeof Poly.prototype.chia !== 'function') return ['thiếu Poly.prototype.chia'];
  const loi = [];
  let nem = false;
  let thongBao = '';
  try {
    new Poly([0, 3]).chia(new Poly([0, 2]));
  } catch (e) {
    if (e instanceof ReferenceError || e instanceof TypeError) {
      return ['Poly hoặc phụ thuộc chưa gọi được: ' + e.message];
    }
    nem = true;
    thongBao = e.message;
  }
  if (!nem) {
    loi.push('3x : 2x cho hệ số 1,5 nên phải ném lỗi mà không ném');
  } else if (thongBao.indexOf('Phép chia đa thức') < 0) {
    /* Phải khẳng định NỘI DUNG thông báo, không chỉ "có ném lỗi". Hàm dựng Poly đã chặn mọi hệ số
       không nguyên, nên một thương lẻ sẽ ném lỗi dù phép kiểm trong chia() có tồn tại hay không —
       nếu bài này chỉ đòi "có ném lỗi" thì bỏ hẳn phép kiểm ấy đi cũng không bài nào đỏ, tức nó là
       mã không ai kiểm được. Giá trị thật của phép kiểm là thông báo chỉ đúng vào bước chia. */
    loi.push('lỗi ném ra "' + thongBao + '" không đến từ phép kiểm trong chia() mà từ hàm dựng Poly'
      + ' — nghĩa là phép kiểm trong chia() không có tác dụng gì và không ai kiểm được nó');
  }
  nem = false;
  try {
    new Poly([1, 1]).chia(new Poly([0]));
  } catch (e) {
    if (e instanceof ReferenceError || e instanceof TypeError) {
      return ['Poly hoặc phụ thuộc chưa gọi được: ' + e.message];
    }
    nem = true;
  }
  if (!nem) loi.push('chia cho đa thức không phải ném lỗi mà không ném');
  return loi;
});

baiKiemTra('Poly: thế giá trị tại x, kể cả x âm', () => {
  const loi = [];
  const f = new Poly([0, -3, 2]);          // 2x^2 - 3x
  const ca = [[0, 0], [1, -1], [-2, 14], [3, 9]];
  for (const [x, gt] of ca) {
    if (f.theTai(x) !== gt) loi.push('f(' + x + ') cho ' + f.theTai(x) + ', phải là ' + gt);
  }
  return loi;
});

baiKiemTra('Poly: bang() so theo hệ số, không so chuỗi', () => {
  /* Ca thứ ba là ca quan trọng nhất và cũng là ca dễ bỏ sót: hai đa thức GIỐNG hệ số hằng nhưng
     KHÁC ở hệ số bậc cao. Không có nó thì bang() thoái hóa về `this.hs[0] === k.hs[0]` vẫn qua
     được cả hai ca đầu — đã chứng minh, cả chín bài Poly đều đạt với bản thoái hóa ấy.

     Đây là lỗ nghiêm trọng vì bang() là trọng tài đúng/sai duy nhất cho các bài cộng, trừ, nhân
     và chia: một bang() thoái hóa làm chúng đạt hờ theo. */
  const loi = [];
  if (!new Poly([1, 2, 0, 0]).bang(new Poly([1, 2]))) loi.push('hệ số 0 ở đuôi phải không ảnh hưởng');
  if (new Poly([1, 2]).bang(new Poly([2, 1]))) loi.push('2x+1 và x+2 không được coi là bằng nhau');
  if (new Poly([1, 2, 3]).bang(new Poly([1, 2, 4]))) {
    loi.push('3x^2+2x+1 và 4x^2+2x+1 chỉ khác hệ số bậc hai, không được coi là bằng nhau — '
      + 'nếu ca này đạt thì bang() có thể chỉ đang so hệ số hằng');
  }
  if (new Poly([1, 2, 3]).bang(new Poly([1, 9, 3]))) {
    loi.push('3x^2+2x+1 và 3x^2+9x+1 chỉ khác hệ số bậc một, không được coi là bằng nhau');
  }
  return loi;
});

baiKiemTra('Poly: chuoiHoa dùng dạng phẳng để soTrongChuoi thấy đủ số', () => {
  const loi = [];
  const s = chuoiHoa(new Poly([0, -5, 3]));
  if (s !== '3x^2-5x') loi.push('chuoiHoa cho ' + JSON.stringify(s) + ', phải là "3x^2-5x"');
  const so = soTrongChuoi(s);
  if (JSON.stringify(so) !== JSON.stringify([3, 2, 5])) {
    loi.push('soTrongChuoi("' + s + '") cho ' + JSON.stringify(so) + ', phải là [3,2,5]');
  }
  return loi;
});
```

Và một bài chỉ chạy trong trình duyệt:

```js
baiKiemTra('render: dungPhanTu dựng Poly với số mũ trên và dấu trừ toán học', () => {
  const loi = [];
  if (typeof document === 'undefined') return loi;
  const e = dungPhanTu(new Poly([0, -5, 3]));
  if (!e || e.nodeType !== 1) { loi.push('dungPhanTu(Poly) phải cho ra một phần tử'); return loi; }
  const sup = e.querySelector('sup');
  if (!sup || sup.textContent !== '2') loi.push('thiếu số mũ 2 trong thẻ sup');
  if (e.textContent.indexOf('-') >= 0) {
    loi.push('bản in dùng dấu trừ ASCII, phải dùng ' + DAU_TRU + ' (U+2212)');
  }
  if (e.textContent.indexOf(DAU_TRU) < 0) loi.push('thiếu dấu trừ toán học');
  if (e.textContent.indexOf('^') >= 0) loi.push('bản in còn dấu ^, số mũ phải nằm trong thẻ sup');
  return loi;
});
```

Chạy `node chay-test.js` — kỳ vọng **9 bài HỎNG** (bài trình duyệt tự thoát rỗng dưới Node nên không tính). Dán nguyên văn.

- [ ] **Step 2: Viết kiểu `Poly`**

Đặt trong khối `[3]`, dưới `LuyThua`:

```js
/* hs[i] là hệ số của x^i. Hệ số 0 ở đuôi bị cắt để bac() và bang() không phụ thuộc cách gọi.
   chuoi() cho dạng phẳng dùng '^' và '-' ASCII — đó là dạng đi vào chuỗi khoa; dungPhanTu mới
   đổi sang số mũ trên và dấu trừ U+2212. Cùng cách tách hai đường như Frac và LuyThua. */
function Poly(hs) {
  if (!Array.isArray(hs) || hs.length === 0) throw new Error('Poly cần một mảng hệ số không rỗng');
  for (const h of hs) {
    if (!Number.isInteger(h)) throw new Error('Hệ số đa thức phải nguyên: ' + h);
  }
  const a = hs.slice();
  while (a.length > 1 && a[a.length - 1] === 0) a.pop();
  this.kieu = 'poly';
  this.hs = a;
}

Poly.prototype.bac = function () { return this.hs.length - 1; };

Poly.prototype.laKhong = function () { return this.hs.length === 1 && this.hs[0] === 0; };

Poly.prototype.cong = function (k) {
  const n = Math.max(this.hs.length, k.hs.length);
  const r = [];
  for (let i = 0; i < n; i++) r.push((this.hs[i] || 0) + (k.hs[i] || 0));
  return new Poly(r);
};

Poly.prototype.tru = function (k) {
  const n = Math.max(this.hs.length, k.hs.length);
  const r = [];
  for (let i = 0; i < n; i++) r.push((this.hs[i] || 0) - (k.hs[i] || 0));
  return new Poly(r);
};

Poly.prototype.nhan = function (k) {
  const r = new Array(this.hs.length + k.hs.length - 1).fill(0);
  for (let i = 0; i < this.hs.length; i++) {
    for (let j = 0; j < k.hs.length; j++) r[i + j] += this.hs[i] * k.hs[j];
  }
  return new Poly(r);
};

/* Chia theo cột như SGK. Ném lỗi nếu một bước cho hệ số không nguyên — mọi bộ sinh đa thức dựng
   đề ngược từ thương và số chia nên phép chia luôn hết, còn batBien cũng chỉ chia những cặp đã
   dựng như vậy. Một phép chia lẻ ở đây nghĩa là bộ sinh hỏng, không phải ca biên cần đỡ. */
Poly.prototype.chia = function (k) {
  if (k.laKhong()) throw new Error('Chia đa thức cho đa thức không');
  const con = this.hs.slice();
  const bacK = k.bac();
  const dauK = k.hs[bacK];
  const thuong = new Array(Math.max(1, con.length - bacK)).fill(0);
  for (let i = con.length - 1; i >= bacK; i--) {
    if (con[i] === 0) continue;
    if (con[i] % dauK !== 0) {
      throw new Error('Phép chia đa thức cho hệ số không nguyên: ' + con[i] + ' : ' + dauK);
    }
    const c = con[i] / dauK;
    thuong[i - bacK] = c;
    for (let j = 0; j <= bacK; j++) con[i - bacK + j] -= c * k.hs[j];
  }
  return { thuong: new Poly(thuong), du: new Poly(con.slice(0, Math.max(1, bacK))) };
};

Poly.prototype.theTai = function (x) {
  let r = 0;
  for (let i = this.hs.length - 1; i >= 0; i--) r = r * x + this.hs[i];
  return r;
};

Poly.prototype.bang = function (k) {
  if (this.hs.length !== k.hs.length) return false;
  for (let i = 0; i < this.hs.length; i++) {
    if (this.hs[i] !== k.hs[i]) return false;
  }
  return true;
};

/* Dạng chuẩn tắc: bậc giảm dần, hệ số 1 và -1 không viết số (trừ hạng tử hằng), số mũ 1 không
   viết, hạng tử hệ số 0 bị bỏ. Đa thức không cho ra "0". */
Poly.prototype.chuoi = function () {
  if (this.laKhong()) return '0';
  let s = '';
  for (let i = this.hs.length - 1; i >= 0; i--) {
    const h = this.hs[i];
    if (h === 0) continue;
    const am = h < 0;
    const tri = Math.abs(h);
    if (s === '') { if (am) s += '-'; } else { s += am ? '-' : '+'; }
    if (tri !== 1 || i === 0) s += tri;
    if (i >= 1) s += 'x';
    if (i >= 2) s += '^' + i;
  }
  return s;
};
```

Thêm nhánh vào `chuoiHoa`, cạnh nhánh `LuyThua`:

```js
  if (pt instanceof Poly) return pt.chuoi();
```

- [ ] **Step 3: Dựng đa thức trong DOM**

Thêm nhánh vào `dungPhanTu` trong khối `[5]`, sau nhánh `LuyThua`. Nó đi lại đúng vòng lặp của `chuoi()` nhưng phát ra node DOM:

```js
  if (pt instanceof Poly) {
    const g = document.createElement('span');
    g.className = 'da-thuc';
    if (pt.laKhong()) {
      g.appendChild(document.createTextNode('0'));
      return g;
    }
    let dau = false;
    for (let i = pt.hs.length - 1; i >= 0; i--) {
      const h = pt.hs[i];
      if (h === 0) continue;
      const tri = Math.abs(h);
      let van = '';
      if (!dau) { if (h < 0) van += DAU_TRU; } else { van += h < 0 ? ' ' + DAU_TRU + ' ' : ' + '; }
      dau = true;
      if (tri !== 1 || i === 0) van += dinhDangSo(tri);
      if (i >= 1) van += 'x';
      g.appendChild(document.createTextNode(van));
      if (i >= 2) {
        const m = document.createElement('sup');
        m.textContent = dinhDangSo(i);
        g.appendChild(m);
      }
    }
    return g;
  }
```

Chú ý dấu cách: hạng tử đầu không có khoảng trắng quanh dấu âm (`−x²`), các hạng tử sau thì có (`3x² − 5x`). Đó là quy ước của SGK và cũng là điều bài kiểm tra trình duyệt ở Step 1 kiểm.

**Phải nới quy tắc CSS của số mũ cho cả đa thức.** Task 2 thêm `.luy-thua sup { … line-height: 0 }`, và `line-height: 0` là thứ giữ cho dòng không cao thêm. Thẻ `sup` của đa thức cần đúng quy tắc ấy, nếu không mỗi dòng đa thức sẽ cao 19px thay vì 16px — đã đo thật. Đổi bộ chọn thành:

```css
.luy-thua sup, .da-thuc sup { font-size: 0.65em; vertical-align: super; line-height: 0; }
```

Con số 19px so với 16px nghĩa là **5,03mm so với 4,23mm**, tức mỗi dòng đa thức cao thêm 19%. Chưa vỡ ngân sách 20mm nhưng trên 20 bài mỗi tờ là khoảng 32mm giấy nhiệt bị phí, và nó bất nhất với chính `LuyThua`.

- [ ] **Step 4: Chạy test**

Kỳ vọng: Node **222**, trình duyệt **260**.

- [ ] **Step 5: Chứng minh bốn cơ chế của `Poly` đều cắn**

Trên **một bản sao vứt đi**, phá từng thứ rồi xác nhận đúng bài tương ứng báo HỎNG. Bốn phép, dán nguyên văn output từng phép:

1. Bỏ vòng cắt hệ số 0 ở đuôi trong hàm dựng → bài `'Poly: bậc và cắt hệ số 0 ở đuôi'` phải đỏ.
2. Trong `chuoi()`, luôn viết hệ số kể cả khi bằng 1 → bài `'Poly: chuỗi phẳng đúng dạng chuẩn tắc'` phải đỏ.
3. Bỏ phép kiểm `con[i] % dauK !== 0` trong `chia` → bài `'Poly: chia ném lỗi khi hệ số không nguyên'` phải đỏ **với thông báo về việc lỗi đến từ hàm dựng chứ không từ `chia()`**. Chú ý: phép kiểm ấy **không** quyết định có ném lỗi hay không — hàm dựng `Poly` đã chặn mọi hệ số không nguyên — nên bài kiểm tra phải khẳng định **nội dung thông báo**, và đó là lý do nó viết như vậy ở Step 1. Nếu bạn thấy bài này vẫn xanh sau khi bỏ phép kiểm thì bài đã bị viết lại thành chỉ đòi "có ném lỗi"; hãy sửa lại theo Step 1.
4. Trong `dungPhanTu`, dùng `'-'` ASCII thay cho `DAU_TRU` → bài trình duyệt `'render: dungPhanTu dựng Poly...'` phải đỏ. Phép này chỉ thấy được trong Chrome không giao diện.
5. Bỏ `.da-thuc` khỏi bộ chọn CSS của số mũ, rồi **đo lại chiều cao** một dòng đa thức trong Chrome không giao diện → phải thấy nó tăng từ 16px lên 19px. Đây là phép chứng minh quy tắc CSS có tác dụng thật, không chỉ trông như có.

**Kèm theo Step 5, đo chiều cao trên file thật** cho bốn dạng: một dòng chữ thường (tham chiếu **16px = 4,23mm**), một đa thức bậc 2, một đa thức bậc 3, và dạng `(A) + (B)` như đề của Task 9. Cả bốn phải cho **16px**. Dán số đo vào báo cáo.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu Poly: bốn phép tính, thế giá trị, chuỗi chuẩn tắc và dựng hình có số mũ trên"
```

---

## Task 4: Lớp 6 — ba bộ sinh số nguyên âm

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo`, `DAU_TRU`, `DAU_NHAN`, `Frac`, `soHoc.ucln`
- Produces: `l6-cong-tru-nguyen`, `l6-nhan-chia-nguyen`, `l6-phan-so-am`

**Đây là ba bộ sinh đầu tiên có số âm.** Quy ước hiển thị đã nêu ở "Ghi chú chung": số âm luôn bọc ngoặc, dấu âm dùng `DAU_TRU`, chuỗi `khoa` dùng `-` ASCII. Một hàm dùng chung lo việc này.

- [ ] **Step 1: Hàm dùng chung in số nguyên có dấu**

Đặt trong khối `[4]`, trên ba `dangKy` mới:

```js
/* Số âm luôn bọc ngoặc để trẻ đọc rõ khi nó đứng cạnh dấu phép tính: "(−17) + 25" chứ không
   "−17 + 25". Số không âm in như thường. Dấu âm là DAU_TRU (U+2212), không phải '-' ASCII. */
function inSoCoDau(n) {
  return n < 0 ? '(' + DAU_TRU + dinhDangSo(-n) + ')' : dinhDangSo(n);
}
```

- [ ] **Step 2: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
/* ---- Lớp 6 ---- */

dangKy({
  id: 'l6-cong-tru-nguyen', lop: 6, ten: 'Cộng, trừ số nguyên', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  /* Phân nhóm theo CẢ HAI chiều: phép tính và tổ hợp dấu. Sáu nhóm.

     Nếu chỉ phân theo phép tính thì không gì canh được tính đa dạng của dấu — mất hẳn một trong ba
     tổ hợp dấu vẫn để lại hai nhóm ở tỷ lệ an toàn, và trẻ sẽ chỉ gặp một dạng dấu duy nhất. Đã
     kiểm: ép tổ hợp dấu về một giá trị duy nhất mà bài kiểm tra nhánh vẫn xanh.

     Tổ hợp (a > 0, b > 0) không bao giờ xuất hiện theo thiết kế, nên chỉ có 3 tổ hợp dấu × 2 phép
     tính = 6 nhóm. Đo thật trên 1000 hạt: nhóm thấp nhất 14,1%, thoải mái trên sàn 10%. */
  nhomKhoa(khoa) {
    const m = khoa.match(/^ctn([+-]):(-?\d+),(-?\d+)$/);
    const phep = m[1] === '+' ? 'cong' : 'tru';
    return phep + (Number(m[2]) < 0 ? '-a-' : '-a+') + (Number(m[3]) < 0 ? 'b-' : 'b+');
  },
  cacNhom: ['cong-a-b+', 'cong-a+b-', 'cong-a-b-', 'tru-a-b+', 'tru-a+b-', 'tru-a-b-'],
  batBien(kq) {
    const m = kq.khoa.match(/^ctn([+-]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (a < -99 || a > 99 || b < -99 || b > 99) return 'toán hạng ngoài −99..99: ' + kq.khoa;
    if (a === 0 || b === 0) return 'toán hạng bằng 0 làm đề mất ý nghĩa: ' + kq.khoa;
    if (a > 0 && b > 0) return 'cả hai toán hạng đều dương, đề không luyện được số âm: ' + kq.khoa;
    const mongDoi = m[1] === '+' ? a + b : a - b;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    const mongDoiDe = inSoCoDau(a) + (m[1] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + inSoCoDau(b);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l6-nhan-chia-nguyen', lop: 6, ten: 'Nhân, chia số nguyên', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  /* Sáu nhóm, cùng lý do như l6-cong-tru-nguyen ở trên. Với nhánh chia, dấu của a và dấu của b
     vẫn xác định duy nhất tổ hợp dấu đã bốc, vì a = b × thương nên dấu thương suy ra được. */
  nhomKhoa(khoa) {
    const m = khoa.match(/^ncn ([x:]):(-?\d+),(-?\d+)$/);
    const phep = m[1] === 'x' ? 'nhan' : 'chia';
    return phep + (Number(m[2]) < 0 ? '-a-' : '-a+') + (Number(m[3]) < 0 ? 'b-' : 'b+');
  },
  cacNhom: ['nhan-a-b+', 'nhan-a+b-', 'nhan-a-b-', 'chia-a-b+', 'chia-a+b-', 'chia-a-b-'],
  batBien(kq) {
    const m = kq.khoa.match(/^ncn ([x:]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (b === 0) return 'số chia hoặc thừa số thứ hai bằng 0: ' + kq.khoa;
    if (a === 0) return 'toán hạng thứ nhất bằng 0 làm đề mất ý nghĩa: ' + kq.khoa;
    if (a > 0 && b > 0) return 'cả hai toán hạng đều dương, đề không luyện được dấu: ' + kq.khoa;
    if (m[1] === 'x') {
      if (Math.abs(a) > 12 || Math.abs(b) > 12) return 'thừa số vượt 12 về trị tuyệt đối: ' + kq.khoa;
      if (kq.dap !== a * b) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    } else {
      if (Math.abs(b) < 2 || Math.abs(b) > 12) return 'số chia ngoài 2..12 về trị tuyệt đối: ' + kq.khoa;
      if (a % b !== 0) return a + ' không chia hết cho ' + b;
      if (Math.abs(a / b) > 12) return 'thương vượt 12 về trị tuyệt đối: ' + kq.khoa;
      if (kq.dap !== a / b) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    }
    const mongDoiDe = inSoCoDau(a) + (m[1] === 'x' ? ' ' + DAU_NHAN + ' ' : ' : ') + inSoCoDau(b);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l6-phan-so-am', lop: 6, ten: 'Phân số có số âm', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  /* Sáu nhóm, cùng lý do như hai bộ trên. Dấu nằm ở tử số vì Frac chuẩn hóa mẫu số luôn dương. */
  nhomKhoa(khoa) {
    const m = khoa.match(/^psa([+-]):(-?\d+)\/(\d+),(-?\d+)\/(\d+)$/);
    const phep = m[1] === '+' ? 'cong' : 'tru';
    return phep + (Number(m[2]) < 0 ? '-a-' : '-a+') + (Number(m[4]) < 0 ? 'b-' : 'b+');
  },
  cacNhom: ['cong-a-b+', 'cong-a+b-', 'cong-a-b-', 'tru-a-b+', 'tru-a+b-', 'tru-a-b-'],
  batBien(kq) {
    const m = kq.khoa.match(/^psa([+-]):(-?\d+)\/(\d+),(-?\d+)\/(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const A = new Frac(Number(m[2]), Number(m[3]));
    const B = new Frac(Number(m[4]), Number(m[5]));
    if (A.mau < 2 || A.mau > 12 || B.mau < 2 || B.mau > 12) return 'mẫu số ngoài 2..12: ' + kq.khoa;
    if (Math.abs(A.tu) < 1 || Math.abs(A.tu) > 9) return 'tử số thứ nhất ngoài 1..9 về trị tuyệt đối: ' + kq.khoa;
    if (Math.abs(B.tu) < 1 || Math.abs(B.tu) > 9) return 'tử số thứ hai ngoài 1..9 về trị tuyệt đối: ' + kq.khoa;
    if (A.tu > 0 && B.tu > 0) return 'cả hai phân số đều dương, đề không luyện được số âm: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    const mongDoi = m[1] === '+' ? A.cong(B) : A.tru(B);
    if (!kq.dap.bang(mongDoi)) return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    if (soHoc.ucln(Math.abs(kq.dap.tu), kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    if (kq.dap.mau <= 0) return 'mẫu số đáp án phải dương: ' + kq.dap.chuoi();
    return true;
  }
});
```

Chú ý ba điều trong các `batBien` trên:

- **Hai bộ đầu tự kiểm phần in ra** vì khóa của chúng dùng `-` ASCII còn đề in `DAU_TRU` và có ngoặc — hai chuỗi khác nhau về ký tự nhưng `soTrongChuoi` chỉ thấy chữ số nên vẫn khớp. Phép kiểm `mongDoiDe` là để canh ngoặc và dấu, thứ bài chung không thấy. **Chúng không cần cờ `khoaKhongPhaiSoDe`** — danh sách chữ số vẫn khớp.
- **`l6-phan-so-am` không tự kiểm phần in ra** vì đề của nó chứa `Frac` dựng xếp chồng, và `chuoiHoa(Frac)` cho `-3/4` trong khi bản in cho phân số có dấu âm ở tử. So chuỗi ở đây sẽ dựng lại đúng phép dựng nên vô nghĩa; bài đối chiếu chung đã đủ.
- **Cả ba đều cấm "cả hai toán hạng đều dương"** — nếu không thì phần lớn đề sẽ không có số âm nào và bộ sinh mất mục đích. Đây là ràng buộc `sinh` phải tuân, nên `batBien` phải kiểm.

- [ ] **Step 3: Chạy để xác nhận đỏ**

```
node chay-test.js l6- > .superpowers/gd3-task4-red.txt 2>&1
```

Kỳ vọng **12 bài HỎNG**: ba bộ sinh × ba bài tự động (bài đối chiếu đạt trống rỗng ở bước đỏ — xem cái bẫy đã nêu ở đầu kế hoạch), cộng ba bài nhánh. Tự đếm lại và báo con số thật.

- [ ] **Step 4: Viết thân `sinh`**

`l6-cong-tru-nguyen` — ép ít nhất một toán hạng âm bằng cách bốc dấu tường minh:

```js
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    /* Ba tổ hợp dấu: (âm, dương), (dương, âm), (âm, âm). Bốc đều trong ba, nên mọi ca đều có
       ít nhất một số âm — đúng ràng buộc batBien kiểm. */
    const to = r.nguyen(0, 2);
    const dauA = to === 1 ? 1 : -1;
    const dauB = to === 0 ? 1 : -1;
    const a = dauA * r.nguyen(1, 99);
    const b = dauB * r.nguyen(1, 99);
    return {
      de: { nhan: null, noiDung: [inSoCoDau(a) + (cong ? ' + ' : ' ' + DAU_TRU + ' ') + inSoCoDau(b)] },
      dap: cong ? a + b : a - b,
      khoa: 'ctn' + (cong ? '+' : '-') + ':' + a + ',' + b
    };
  },
```

`l6-nhan-chia-nguyen` — nhánh chia dựng ngược từ thương nên luôn chia hết:

```js
  sinh(r) {
    const to = r.nguyen(0, 2);
    const dauA = to === 1 ? 1 : -1;
    const dauB = to === 0 ? 1 : -1;
    if (r.nguyen(0, 1) === 0) {
      const a = dauA * r.nguyen(2, 12);
      const b = dauB * r.nguyen(2, 12);
      return {
        de: { nhan: null, noiDung: [inSoCoDau(a) + ' ' + DAU_NHAN + ' ' + inSoCoDau(b)] },
        dap: a * b, khoa: 'ncn x:' + a + ',' + b
      };
    }
    const b = dauB * r.nguyen(2, 12);
    const thuong = dauA * r.nguyen(2, 12);
    const a = b * thuong;
    return {
      de: { nhan: null, noiDung: [inSoCoDau(a) + ' : ' + inSoCoDau(b)] },
      dap: thuong, khoa: 'ncn ::' + a + ',' + b
    };
  },
```

Chú ý dạng khóa `'ncn ::' + a` — tiền tố là `ncn ` rồi ký tự phép tính `:` rồi dấu hai chấm phân cách, khớp đúng biểu thức chính quy `^ncn ([x:]):(-?\d+),(-?\d+)$` ở Step 2. Dấu cách sau `ncn` là cố ý: nó tách tiền tố khỏi ký tự phép tính nên `nhomKhoa` phân biệt được bằng `indexOf('ncn x') === 0`.

Nhánh chia có một điều đáng lưu ý: `a = b * thuong` nên `|a|` có thể tới 144, vượt cận `−99..99`. `batBien` của nhánh chia **không** kiểm cận cho `a` mà kiểm cận cho `b` và cho thương — đúng như viết ở Step 2. Đừng thêm cận `a` vào đó.

`l6-phan-so-am`:

```js
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    const to = r.nguyen(0, 2);
    const dauA = to === 1 ? 1 : -1;
    const dauB = to === 0 ? 1 : -1;
    const A = new Frac(dauA * r.nguyen(1, 9), r.nguyen(2, 12));
    const B = new Frac(dauB * r.nguyen(1, 9), r.nguyen(2, 12));
    return {
      de: { nhan: 'Tính:', noiDung: [[A, cong ? ' + ' : ' ' + DAU_TRU + ' ', B]] },
      dap: (cong ? A.cong(B) : A.tru(B)).rutGon(),
      khoa: 'psa' + (cong ? '+' : '-') + ':' + A.chuoi() + ',' + B.chuoi()
    };
  },
```

- [ ] **Step 5: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **237**, trình duyệt **278**.

Đo chiều cao thật cho `l6-phan-so-am` — nó có nhãn cộng phân số nên là dạng cao nhất trong task này. Số tham chiếu từ Giai đoạn 2: nhãn cộng phân số cho **14,02mm** so với ngân sách 20mm. Nếu số đo lệch xa con số ấy thì có gì đó đã đổi, hãy điều tra.

- [ ] **Step 6: Chứng minh hai phép kiểm dễ hỏng nhất đều cắn**

Trên **một bản sao vứt đi**, hai phép, dán nguyên văn output:

1. Trong `sinh` của `l6-cong-tru-nguyen`, bỏ `inSoCoDau` mà in thẳng `dinhDangSo(a)` → phải thấy `l6-cong-tru-nguyen: bất biến` báo HỎNG với thông báo về đề in ra không khớp khóa. Đây là phép canh chuyện ngoặc và dấu âm, thứ bài đối chiếu chung không thấy.
2. Trong `sinh` của `l6-nhan-chia-nguyen`, ép `to` luôn bằng `1` → phải thấy bài nhánh của nó báo HỎNG với thông báo về `cacNhom`, **nêu tên bốn nhóm vắng mặt**. Bốn chứ không phải hai: ép `to` cố định làm mất một tổ hợp dấu ở *cả hai* nhánh phép tính.

3. Trong `sinh` của `l6-cong-tru-nguyen`, ép `cong` luôn `true` → bài nhánh của nó phải báo HỎNG với ba nhóm `tru-*` vắng mặt. Phép này canh chiều còn lại: mất một nhánh phép tính.

Hai phép trên là lý do `nhomKhoa` phân theo **cả hai** chiều. Nếu nó chỉ phân theo phép tính thì phép 2 sẽ **không** đỏ — đã kiểm thật, phân bố nhân/chia vẫn 504/496 sau khi ép `to`, và bài nhánh im lặng.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 3 bộ sinh số nguyên âm lớp 6"
```

---

## Task 5: Lớp 6 — ba bộ sinh số học

**Files:** Modify `math-on-receipt.html` — khối `[2]` và `[4]`

**Interfaces:**
- Consumes: `soHoc.ucln` (Giai đoạn 2), `dangKy`, `dinhDangSo`, `LuyThua` (Task 2)
- Produces: `soHoc.bcnn`, `soHoc.phanTichNguyenTo`; `l6-thua-so-nguyen-to`, `l6-ucln`, `l6-bcnn`

- [ ] **Step 1: Hai hàm mới trong `soHoc`, viết bài kiểm tra trước**

Bài kiểm tra, đặt trong khối `[7]` cạnh các bài của `soHoc`:

```js
baiKiemTra('soHoc.bcnn: đúng giá trị và giao hoán', () => {
  const loi = [];
  const ca = [[12, 18, 36], [4, 6, 12], [7, 5, 35], [9, 9, 9], [1, 13, 13], [20, 30, 60]];
  for (const [a, b, kq] of ca) {
    if (soHoc.bcnn(a, b) !== kq) loi.push('bcnn(' + a + ',' + b + ') cho ' + soHoc.bcnn(a, b) + ', phải là ' + kq);
    if (soHoc.bcnn(b, a) !== kq) loi.push('bcnn không giao hoán ở ' + a + ',' + b);
  }
  return loi;
});

baiKiemTra('soHoc.bcnn: quan hệ ucln × bcnn = a × b', () => {
  const loi = [];
  for (let a = 1; a <= 40 && loi.length < 5; a++) {
    for (let b = 1; b <= 40 && loi.length < 5; b++) {
      if (soHoc.ucln(a, b) * soHoc.bcnn(a, b) !== a * b) {
        loi.push('a=' + a + ' b=' + b + ': ucln×bcnn = ' + (soHoc.ucln(a, b) * soHoc.bcnn(a, b)) + ', a×b = ' + (a * b));
      }
    }
  }
  return loi;
});

baiKiemTra('soHoc.bcnn: chặn đầu vào không phải số nguyên dương', () => {
  /* Cùng khuôn hai lớp bảo vệ như bài chặn của phanTichNguyenTo. Bài này có mặt để phép kiểm đầu
     vào của bcnn không thành mã không ai kiểm được — xóa hẳn guard ấy mà mọi bài vẫn xanh thì nó
     là mã chết. */
  if (typeof soHoc.bcnn !== 'function') return ['thiếu soHoc.bcnn'];
  const loi = [];
  for (const [a, b] of [[0, 5], [5, 0], [-4, 6], [2.5, 4], [4, 2.5]]) {
    let nem = false;
    try {
      soHoc.bcnn(a, b);
    } catch (e) {
      if (e instanceof ReferenceError || e instanceof TypeError) {
        return ['soHoc.bcnn không gọi được: ' + e.message];
      }
      nem = true;
    }
    if (!nem) loi.push('bcnn(' + a + ', ' + b + ') phải ném lỗi mà không ném');
  }
  return loi;
});

baiKiemTra('soHoc.phanTichNguyenTo: đúng và nhân lại ra số gốc', () => {
  const loi = [];
  const ca = [
    [180, [[2, 2], [3, 2], [5, 1]]],
    [97, [[97, 1]]],
    [64, [[2, 6]]],
    [2, [[2, 1]]],
    [360, [[2, 3], [3, 2], [5, 1]]],
    /* Ba ca dưới là BÌNH PHƯƠNG của một số nguyên tố, và chúng là ca biên duy nhất phân biệt được
       `p * p <= con` với `p * p < con` — lỗi lệch-một kinh điển của phép chia thử. Không có chúng
       thì lỗi ấy chỉ bị bắt gián tiếp qua bài "l6-thua-so-nguyen-to: đủ biến thể", tức được bảo vệ
       tình cờ bởi một lớp khác chứ không phải do thiết kế. Với `p * p < con` thì 49 cho [[49,1]],
       nghĩa là 49 bị coi là số nguyên tố. */
    [4, [[2, 2]]],
    [49, [[7, 2]]],
    [169, [[13, 2]]]
  ];
  for (const [n, mong] of ca) {
    const co = soHoc.phanTichNguyenTo(n);
    if (JSON.stringify(co) !== JSON.stringify(mong)) {
      loi.push(n + ' cho ' + JSON.stringify(co) + ', phải là ' + JSON.stringify(mong));
    }
    let tich = 1;
    for (const [p, e] of co) tich *= Math.pow(p, e);
    if (tich !== n) loi.push('nhân lại các thừa số của ' + n + ' cho ' + tich);
  }
  return loi;
});

baiKiemTra('soHoc.phanTichNguyenTo: chặn số nhỏ hơn 2', () => {
  /* Cùng hai lớp bảo vệ như hai bài tương ứng ở Task 2 và Task 3. Ở đây `soHoc` đã tồn tại nên
     lỗi không phải ReferenceError mà là TypeError "không phải hàm" — vẫn bị try/catch bắt và vẫn
     làm bài này đạt hờ nếu không kiểm trước. */
  if (typeof soHoc.phanTichNguyenTo !== 'function') return ['thiếu soHoc.phanTichNguyenTo'];
  const loi = [];
  for (const n of [1, 0, -6, 2.5]) {
    let nem = false;
    try {
      soHoc.phanTichNguyenTo(n);
    } catch (e) {
      if (e instanceof ReferenceError || e instanceof TypeError) {
        return ['soHoc.phanTichNguyenTo không gọi được: ' + e.message];
      }
      nem = true;
    }
    if (!nem) loi.push('phanTichNguyenTo(' + n + ') phải ném lỗi mà không ném');
  }
  return loi;
});
```

Chạy để thấy **5 bài đỏ**, rồi thêm hai hàm vào đối tượng `soHoc` ở khối `[2]`:

```js
  bcnn(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1) {
      throw new Error('bcnn cần hai số nguyên dương: ' + a + ', ' + b);
    }
    return a / this.ucln(a, b) * b;
  },

  /* Trả về mảng các cặp [thừa số nguyên tố, số mũ], thừa số tăng dần. Chia thử tới căn của n là
     đủ: nếu n còn lớn hơn 1 sau vòng lặp thì phần còn lại chính là một thừa số nguyên tố. */
  phanTichNguyenTo(n) {
    if (!Number.isInteger(n) || n < 2) throw new Error('phanTichNguyenTo cần số nguyên từ 2: ' + n);
    const kq = [];
    let con = n;
    for (let p = 2; p * p <= con; p++) {
      let e = 0;
      while (con % p === 0) { con /= p; e++; }
      if (e > 0) kq.push([p, e]);
    }
    if (con > 1) kq.push([con, 1]);
    return kq;
  },
```

Chạy lại — kỳ vọng **242/242**: task này chạy sau Task 4 nên xuất phát từ **237**, cộng **năm** bài vừa thêm (bốn bài của brief cộng bài chặn đầu vào của `bcnn`). Tự đếm lại.

- [ ] **Step 2: Đăng ký ba bộ sinh với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l6-thua-so-nguyen-to', lop: 6, ten: 'Phân tích ra thừa số nguyên tố', bienThe: 180,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const n = Number(kq.khoa.replace('tsnt:', ''));
    if (!Number.isInteger(n) || n < 12 || n > 999) return 'khóa sai dạng hoặc ngoài 12..999: ' + kq.khoa;
    if (!Array.isArray(kq.dap)) return 'đáp án phải là mảng các cặp [thừa số, số mũ]';
    const mong = soHoc.phanTichNguyenTo(n);
    if (JSON.stringify(kq.dap) !== JSON.stringify(mong)) {
      return 'đáp án ' + JSON.stringify(kq.dap) + ' sai, phải là ' + JSON.stringify(mong) + ' cho ' + n;
    }
    if (mong.length < 2) return n + ' chỉ có một thừa số nguyên tố, đề không luyện được phân tích';
    if (mong[mong.length - 1][0] > 13) {
      return 'thừa số nguyên tố lớn nhất ' + mong[mong.length - 1][0] + ' vượt 13 — trẻ lớp 6 chưa'
        + ' nhận ra số đó là nguyên tố: ' + kq.khoa;
    }
    const mongDoiDe = dinhDangSo(n) + ' = ...';
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l6-ucln', lop: 6, ten: 'Tìm ƯCLN của hai số', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('ucln:', '').split(',').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 8 || p[0] > 200 || p[1] < 8 || p[1] > 200) return 'toán hạng ngoài 8..200: ' + kq.khoa;
    const d = soHoc.ucln(p[0], p[1]);
    if (kq.dap !== d) return 'đáp án ' + kq.dap + ' không khớp ƯCLN(' + p[0] + ', ' + p[1] + ') = ' + d;
    if (d === 1) return 'ƯCLN bằng 1 làm đề mất ý nghĩa: ' + kq.khoa;
    if (p[0] === p[1]) return 'hai số bằng nhau làm đề tầm thường: ' + kq.khoa;
    return true;
  }
});

dangKy({
  id: 'l6-bcnn', lop: 6, ten: 'Tìm BCNN của hai số', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const p = kq.khoa.replace('bcnn:', '').split(',').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    if (p[0] < 4 || p[0] > 60 || p[1] < 4 || p[1] > 60) return 'toán hạng ngoài 4..60: ' + kq.khoa;
    const b = soHoc.bcnn(p[0], p[1]);
    if (kq.dap !== b) return 'đáp án ' + kq.dap + ' không khớp BCNN(' + p[0] + ', ' + p[1] + ') = ' + b;
    if (p[0] === p[1]) return 'hai số bằng nhau làm đề tầm thường: ' + kq.khoa;
    if (b === p[0] * p[1]) return 'hai số nguyên tố cùng nhau, BCNN chỉ là phép nhân: ' + kq.khoa;
    return true;
  }
});
```

`l6-thua-so-nguyen-to` mang cờ `khoaKhongPhaiSoDe` vì đề của nó in `180 = ...` — có ba dấu chấm không phải chữ số, và khóa chỉ có `180`. Danh sách chữ số vẫn khớp thật, nhưng đáp án là một **mảng cặp** nên bài đối chiếu chung không kiểm được gì có ích ở đây; cờ cùng phép kiểm `mongDoiDe` tự viết rõ ràng hơn. **Nhớ nới danh sách `duocPhep`** trong bài canh cờ ở khối `[7]`, thêm `'l6-thua-so-nguyen-to'`.

Ba bộ này **không** khai `nhomKhoa` vì chúng không có nhánh sinh nào.

Hai điều kiện `d === 1` và `b === p[0] * p[1]` là ràng buộc sư phạm thật: ƯCLN bằng 1 hay BCNN đúng bằng tích thì đề không luyện được gì. `sinh` phải dựng để tránh chúng, nên `batBien` phải kiểm.

- [ ] **Step 3: Chạy để xác nhận đỏ**

```
node chay-test.js l6- > .superpowers/gd3-task5-red.txt 2>&1
```

Bộ lọc `l6-` cũng bắt ba bộ sinh của Task 4 nhưng chúng đã xanh. Kỳ vọng **9 bài HỎNG** (ba bộ sinh × ba bài): `l6-thua-so-nguyen-to` ba bài (mang cờ nên chỉ có ba bài tự động), `l6-ucln` và `l6-bcnn` mỗi bộ ba bài (bài đối chiếu đạt trống rỗng). Tự đếm lại và báo con số thật.

- [ ] **Step 4: Viết thân `sinh`**

`l6-thua-so-nguyen-to` — **liệt kê sẵn mọi số hợp lệ rồi bốc đều**, không dựng bằng cách nhân các thừa số.

Cách dựng-bằng-nhân đã được thử và **hỏng**: `2 × 3 = 6` và `2 × 5 = 10` đều dưới cận `12` mà `batBien` đòi, nên `batBien` từ chối chúng; và nó chỉ cho **70 khóa khác nhau** trên 1000 hạt, xa dưới ngưỡng. Liệt kê sẵn thì mọi số đều trong cận **theo cách dựng**, và biến thể đạt trần của không gian.

Đặt cạnh các hằng số của khối `[4]`, **dưới** `soHoc.phanTichNguyenTo`:

```js
/* Mọi số trong 12..999 có ít nhất hai thừa số nguyên tố khác nhau, và thừa số lớn nhất không vượt 13.
   Điều kiện thứ hai là ràng buộc sư phạm: trẻ lớp 6 chưa nhận ra 97 là số nguyên tố, nên 194 = 2 × 97
   không phải đề phân tích mà là đề đoán. Danh sách được TÍNH RA từ chính hai điều kiện ấy, không viết
   tay, nên không thể có phần tử sai. Đo được đúng 212 số. */
const L6_SO_PHAN_TICH = (function () {
  const ds = [];
  for (let n = 12; n <= 999; n++) {
    const pt = soHoc.phanTichNguyenTo(n);
    if (pt.length >= 2 && pt[pt.length - 1][0] <= 13) ds.push(n);
  }
  return ds;
})();
```

```js
  sinh(r) {
    const n = r.chon(L6_SO_PHAN_TICH);
    return {
      de: { nhan: 'Phân tích ra thừa số nguyên tố:', noiDung: [dinhDangSo(n) + ' = ...'] },
      dap: soHoc.phanTichNguyenTo(n),
      khoa: 'tsnt:' + n
    };
  },
```

**`bienThe` của bộ này là 180 chứ không phải 300**, và đó là con số có chủ ý: không gian khóa **chỉ có 212 phần tử** nên 300 là bất khả. Bốc đều trên 212 phần tử qua 1000 hạt cho đúng 212 khóa mỗi lần — bão hoà tất định, không phụ thuộc phân bố — nên dư 32 là ổn định, khác hẳn ca `l5-ti-so-phan-tram` ở Giai đoạn 2 (dư 5 vì phân bố lệch). Đây là cùng dạng với `l2-bang-chia` (20 khóa, ngưỡng 15).

`l6-ucln` — dựng ngược từ ƯCLN nên nó luôn lớn hơn 1:

```js
  sinh(r) {
    const d = r.nguyen(2, 12);
    /* Hai thừa số phải nguyên tố cùng nhau để ƯCLN đúng bằng d. Dựng tập hợp các v hợp lệ rồi bốc
       đều — cận cứng, không thử lại.

       CẬN DƯỚI của u và v là max(2, ceil(8/d)), KHÔNG phải 2. Với d = 2 mà u = 3 thì a = 6, dưới
       cận 8 mà batBien đòi, và batBien sẽ từ chối. Đã thử với cận dưới 2 và nó sinh ra ucln:6,51
       ngay ở hạt thứ 66. */
    const canDuoi = Math.max(2, Math.ceil(8 / d));
    const tran = Math.floor(200 / d);
    const u = r.nguyen(canDuoi, tran);
    const hopLe = [];
    for (let v = canDuoi; v <= tran; v++) {
      if (v !== u && soHoc.ucln(u, v) === 1) hopLe.push(v);
    }
    /* Khẳng định, không phải nhánh dự phòng: với d ≤ 12 thì Math.floor(200/d) ≥ 16, nên trong
       2..16 luôn có số nguyên tố cùng nhau với u và khác u. Nếu câu này chạy thì một cận nào đó
       đã bị sửa mà không sửa kèm chỗ này — ném lỗi để khung tự kiểm bắt được, chứ không trả về
       một đề dự phòng lặng lẽ. Giai đoạn 2 đã có phán quyết: nhánh không bao giờ chạy thì không
       ai kiểm được, nên không viết mã sinh đề trong đó. */
    if (hopLe.length === 0) {
      throw new Error('l6-ucln: không tìm được số nguyên tố cùng nhau với ' + u + ' — cận của d hoặc của u đã bị sửa');
    }
    const v = r.chon(hopLe);
    const a = d * u, b = d * v;
    return {
      de: { nhan: 'Tìm ƯCLN:', noiDung: ['ƯCLN(' + dinhDangSo(a) + ', ' + dinhDangSo(b) + ')'] },
      dap: d, khoa: 'ucln:' + a + ',' + b
    };
  },
```

Câu ném lỗi trên là **khẳng định**, không phải nhánh sinh đề. Hãy tự đếm số ca chạm vào nó trên 1000 hạt và báo con số; kỳ vọng là 0. Nếu khác 0 thì tính toán của tôi sai — dừng và báo cho tôi.

`l6-bcnn` — cấm hai số nguyên tố cùng nhau bằng cách dựng chúng có chung một thừa số:

```js
  sinh(r) {
    /* TRẦN là 60, không phải 30. Với trần 30 thì không gian khóa chỉ cho 193 khóa khác nhau trên
       1000 hạt, xa dưới ngưỡng bienThe 400 — đã đo. Trần 45 cho 364, vẫn thiếu. Trần 60 cho 504,
       dư 104. BCNN của hai số đến 60 vẫn đúng tầm lớp 6: BCNN(48, 60) = 240. */
    const d = r.nguyen(2, 6);
    const canDuoi = Math.max(2, Math.ceil(4 / d));
    const tranUV = Math.floor(60 / d);
    const u = r.nguyen(canDuoi, tranUV);
    const hopLe = [];
    for (let v = canDuoi; v <= tranUV; v++) {
      if (v !== u) hopLe.push(v);
    }
    /* Khẳng định, không phải nhánh dự phòng: với d ≤ 6 thì tranUV ≥ 10 nên luôn có v khác u. */
    if (hopLe.length === 0) {
      throw new Error('l6-bcnn: không tìm được v khác u (d=' + d + ') — cận đã bị sửa');
    }
    const v = r.chon(hopLe);
    const a = d * u, b = d * v;
    return {
      de: { nhan: 'Tìm BCNN:', noiDung: ['BCNN(' + dinhDangSo(a) + ', ' + dinhDangSo(b) + ')'] },
      dap: soHoc.bcnn(a, b), khoa: 'bcnn:' + a + ',' + b
    };
  },
```

`a` và `b` cùng chia hết cho `d ≥ 2` nên ƯCLN của chúng ít nhất là `d`, tức BCNN nhỏ hơn tích — đúng ràng buộc `batBien` kiểm.

- [ ] **Step 5: Chạy cả hai bộ test**

Kỳ vọng: Node **253**, trình duyệt **297**. Con số này gồm cả bốn bài cho `soHoc` ở Step 1, cộng 3 bài cho `l6-thua-so-nguyen-to` (mang cờ nên chỉ có ba) và 4 bài cho mỗi bộ còn lại.

- [ ] **Step 6: Chứng minh ba ràng buộc sư phạm đều cắn**

Trên **một bản sao vứt đi**, ba phép, dán nguyên văn output. Đây là ba ràng buộc dễ tưởng là hiển nhiên nhưng không có gì khác canh:

1. Trong `sinh` của `l6-ucln`, đổi thành bốc `a` và `b` độc lập trong `8..200` → phải thấy `l6-ucln: bất biến` báo HỎNG với thông báo `ƯCLN bằng 1` ở một số hạt.
2. Trong `sinh` của `l6-bcnn`, đổi thành bốc `a` và `b` độc lập trong `4..30` → phải thấy thông báo `hai số nguyên tố cùng nhau`.
3. Trong `sinh` của `l6-thua-so-nguyen-to`, đổi thành bốc `n` thẳng trong `12..999` → phải thấy thông báo `chỉ có một thừa số nguyên tố` ở các hạt cho ra số nguyên tố hoặc lũy thừa của một số nguyên tố.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm soHoc.bcnn, soHoc.phanTichNguyenTo và 3 bộ sinh số học lớp 6"
```

---

## Task 6: Lớp 6 — lũy thừa và thứ tự phép tính

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `LuyThua` (Task 2), `dangKy`, `dinhDangSo`, `DAU_NHAN`, `DAU_TRU`
- Produces: `l6-luy-thua`, `l6-thu-tu-phep-tinh`

**Đây là hai bộ sinh đầu tiên phát ra `LuyThua`**, nên chúng là phép thử thật của Task 2. Nếu bộ dựng hình hay `chuoiHoa` còn thiếu nhánh nào, task này sẽ lộ ra.

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l6-luy-thua', lop: 6, ten: 'Lũy thừa với số mũ tự nhiên', bienThe: 250,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('lt x') === 0 ? 'nhan' : 'chia'; },
  batBien(kq) {
    /* Khóa ghi cơ số ở CẢ HAI vế — `lt x:2^3,2^4`, không phải `lt x:2^3,4`. Hai lý do:

       1. Đề in ra là "2^3 × 2^4", tức cơ số xuất hiện HAI lần. Nếu khóa chỉ ghi một lần thì bài
          kiểm tra `'<id>: đề in ra khớp số với khóa'` đỏ ở mọi ca — đã đo, khóa cho [2,3,4] còn đề
          cho [2,3,2,4]. Bản đầu của kế hoạch mắc đúng lỗi này.
       2. Quy tắc lũy thừa a^m × a^n = a^(m+n) chỉ đúng khi HAI CƠ SỐ BẰNG NHAU. Trước đây điều ấy
          nằm ngầm trong định dạng khóa nên không ai kiểm được; nay batBien kiểm tường minh. */
    const m = kq.khoa.match(/^lt ([x:]):(\d+)\^(\d+),(\d+)\^(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const co = Number(m[2]), m1 = Number(m[3]), co2 = Number(m[4]), m2 = Number(m[5]);
    if (co !== co2) {
      return 'hai cơ số khác nhau (' + co + ' và ' + co2 + ') — quy tắc lũy thừa chỉ đúng khi cùng'
        + ' cơ số: ' + kq.khoa;
    }
    if (co < 2 || co > 9) return 'cơ số ngoài 2..9: ' + kq.khoa;
    if (m1 < 1 || m1 > 6 || m2 < 1 || m2 > 6) return 'số mũ ngoài 1..6: ' + kq.khoa;
    const mongMu = m[1] === 'x' ? m1 + m2 : m1 - m2;
    if (mongMu < 0) return 'số mũ đáp án âm, lớp 6 chưa học: ' + kq.khoa;
    if (m[1] === ':' && m1 <= m2) return 'nhánh chia cần số mũ thứ nhất lớn hơn: ' + kq.khoa;
    if (!(kq.dap instanceof LuyThua)) return 'đáp án phải là LuyThua';
    if (kq.dap.co !== co || kq.dap.mu !== mongMu) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + co + '^' + mongMu + ')';
    }
    /* KHÔNG có phép kiểm "giá trị vượt một triệu", và đây là lý do đầy đủ.

       Cận ấy chỉ có nghĩa với TỪNG THỪA SỐ IN RA: cơ số tối đa 9 với số mũ tối đa 6 cho 9^6 =
       531 441, luôn dưới một triệu. Nó KHÔNG áp cho đáp án — đáp án là co^(m1+m2) với số mũ tới 12,
       và 9^12 vào khoảng 282 tỉ. Khoảng 27% số ca của nhánh nhân cho đáp án vượt một triệu.

       Điều đó vô hại vì giá trị số của lũy thừa KHÔNG BAO GIỜ được tính hay in ra: đề in "9^6 × 9^5"
       và đáp án in "9^11", cả hai đều là ký hiệu ngắn. Chính vì vậy một phép kiểm so giá trị với một
       triệu vừa không bao giờ chạy được cho thừa số, vừa vô nghĩa cho đáp án — và mã không bao giờ
       chạy được thì không ai kiểm được nó, theo đúng phán quyết của Giai đoạn 2.

       Ý nghĩa sư phạm "số không quá lớn cho lớp 6" nằm ở hai cận co ≤ 9 và mu ≤ 6 phía trên. */
    return true;
  }
});

dangKy({
  id: 'l6-thu-tu-phep-tinh', lop: 6, ten: 'Thứ tự thực hiện phép tính', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('ttpt+') === 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const m = kq.khoa.match(/^ttpt([+-]):(\d+),(\d+),(\d+)\^(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]), co = Number(m[4]), mu = Number(m[5]);
    if (a < 1 || a > 999) return 'số hạng đầu ngoài 1..999: ' + kq.khoa;
    if (b < 2 || b > 9) return 'thừa số ngoài 2..9: ' + kq.khoa;
    if (co < 2 || co > 4) return 'cơ số ngoài 2..4: ' + kq.khoa;
    if (mu < 2 || mu > 3) return 'số mũ ngoài 2..3: ' + kq.khoa;
    const tich = b * Math.pow(co, mu);
    const mongDoi = m[1] === '+' ? a + tich : a - tich;
    if (kq.dap !== mongDoi) {
      return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa + ' (lũy thừa trước, rồi nhân, rồi cộng trừ)';
    }
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap;
    return true;
  }
});
```

`l6-thu-tu-phep-tinh` cho đề dạng `18 − 2 × 3²`, tức **ba** tầng ưu tiên: lũy thừa, rồi nhân, rồi cộng trừ. Đó là điểm khác với `l3-bieu-thuc` chỉ có hai tầng. `batBien` tính lại theo đúng thứ tự ấy nên nó bắt được bộ sinh làm sai thứ tự.

Cả hai đều **không** cần cờ `khoaKhongPhaiSoDe`, nhưng chỉ vì khóa ghi cơ số ở **cả hai vế**. `soTrongChuoi` thấy `^` là ký tự thường nên nó chỉ đếm chữ số; đề `2^3 × 2^4` cho `[2,3,2,4]` và khóa `lt x:2^3,2^4` cũng cho `[2,3,2,4]`, khớp cả giá trị lẫn thứ tự. Nếu khóa chỉ ghi cơ số một lần thì bài đối chiếu **đỏ ở mọi ca** — đó là lỗi của bản kế hoạch đầu, phát hiện lúc triển khai.

- [ ] **Step 2: Chạy để xác nhận đỏ**

```
node chay-test.js l6- > .superpowers/gd3-task6-red.txt 2>&1
```

Kỳ vọng **8 bài HỎNG**: hai bộ sinh × ba bài tự động, cộng hai bài nhánh. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

`l6-luy-thua`:

```js
  sinh(r) {
    const co = r.nguyen(2, 9);
    /* Số mũ chạy tới 6, KHÔNG phải tới 3. Với trần 3 thì toàn bộ không gian khóa chỉ có 144 phần tử
       (8 cơ số × 9 tổ hợp số mũ × 2 nhánh) nên ngưỡng bienThe 300 là bất khả — đã đo, chỉ ra 144.
       Trần 6 cho không gian 408 và đo được 353 khóa trên 1000 hạt, dư 103 so với ngưỡng 250 mới.

       Trần 6 cũng là trần lớn nhất còn an toàn: 9^6 = 531 441 dưới một triệu, còn 9^7 thì vượt.
       Nhánh chia bốc m2 trong 1..5 rồi m1 = m2 + r.nguyen(1, 6 - m2) nên m1 luôn ≤ 6 và luôn > m2 —
       cận cứng, không thử lại.

       Giá trị lũy thừa KHÔNG được in ra: đề in "9⁶ × 9⁵" chứ không in 531 441, nên số lớn không
       ảnh hưởng bề rộng dải giấy. */
    if (r.nguyen(0, 1) === 0) {
      const m1 = r.nguyen(1, 6);
      const m2 = r.nguyen(1, 6);
      return {
        de: { nhan: 'Viết thành một lũy thừa:', noiDung: [[new LuyThua(co, m1), ' ' + DAU_NHAN + ' ', new LuyThua(co, m2)]] },
        dap: new LuyThua(co, m1 + m2),
        khoa: 'lt x:' + co + '^' + m1 + ',' + co + '^' + m2
      };
    }
    const m2 = r.nguyen(1, 5);
    const m1 = m2 + r.nguyen(1, 6 - m2);
    return {
      de: { nhan: 'Viết thành một lũy thừa:', noiDung: [[new LuyThua(co, m1), ' : ', new LuyThua(co, m2)]] },
      dap: new LuyThua(co, m1 - m2),
      khoa: 'lt ::' + co + '^' + m1 + ',' + co + '^' + m2
    };
  },
```

Khóa của nhánh chia là `'lt ::' + co + '^' + m1 + ',' + co + '^' + m2` — tiền tố `lt `, ký tự phép tính `:`, dấu hai chấm phân cách, rồi **hai** lũy thừa đầy đủ. Khớp biểu thức chính quy ở Step 1.

`l6-thu-tu-phep-tinh` — dựng ngược để hiệu không âm:

```js
  sinh(r) {
    /* Cận đã được chọn để hai nhánh luôn có khoảng hợp lệ không rỗng, KHÔNG cần kẹp giá trị.
       Cơ số 2..4 và số mũ 2..3 cho lũy thừa tối đa 4³ = 64; nhân với thừa số tối đa 9 thì tích
       tối đa là 576. Vì a chạy tới 999 nên nhánh cộng luôn còn chỗ (999 − 576 = 423 ≥ 1) và
       nhánh trừ luôn còn chỗ (576 ≤ 999). Cơ số 5 bị loại vì 5³ = 125, nhân 9 ra 1125 > 999. */
    const co = r.nguyen(2, 4);
    const mu = r.nguyen(2, 3);
    const b = r.nguyen(2, 9);
    const tich = b * Math.pow(co, mu);
    const lt = new LuyThua(co, mu);
    if (r.nguyen(0, 1) === 0) {
      const a = r.nguyen(1, 999 - tich);
      return {
        de: { nhan: null, noiDung: [[dinhDangSo(a) + ' + ' + dinhDangSo(b) + ' ' + DAU_NHAN + ' ', lt]] },
        dap: a + tich,
        khoa: 'ttpt+:' + a + ',' + b + ',' + co + '^' + mu
      };
    }
    const a = r.nguyen(tich, 999);
    return {
      de: { nhan: null, noiDung: [[dinhDangSo(a) + ' ' + DAU_TRU + ' ' + dinhDangSo(b) + ' ' + DAU_NHAN + ' ', lt]] },
      dap: a - tich,
      khoa: 'ttpt-:' + a + ',' + b + ',' + co + '^' + mu
    };
  },
```

Hai cận `999 - tich` và `tich` đều là **cận cứng đã chứng minh không rỗng** ở chú thích trên, không phải kẹp giá trị. Nếu bạn thấy `r.nguyen` được gọi với cận dưới lớn hơn cận trên ở bất kỳ hạt nào thì tính toán của tôi sai — hãy dừng và báo cho tôi thay vì kẹp giá trị.

**Tự kiểm một điều trước khi viết:** `r.nguyen(a, b)` bao gồm cả hai đầu hay không. Toàn bộ cận trong kế hoạch này giả định **bao gồm cả hai đầu**. Nếu không phải vậy thì mọi cận đều lệch một và bạn phải báo cho tôi.

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **263**, trình duyệt **309**.

**Đo chiều cao thật cho cả hai bộ sinh.** Đây là hai bộ sinh đầu tiên có `sup` trong đề. Số tham chiếu: một dòng chữ thường là 4,23mm. Nếu dòng có lũy thừa cao hơn thì `line-height: 0` ở Task 2 chưa đủ — điều tra chứ đừng nới ngân sách.

- [ ] **Step 5: Kiểm bằng mắt trong trình duyệt không giao diện**

Dựng một trang thử trên bản sao, gọi bộ dựng hình cho vài đề của cả hai bộ sinh, `--dump-dom`, và xác nhận trong DOM có đúng `<sup>` chứa số mũ **chứ không phải** dấu `^` hiện ra trên bản in. Kiểm cả vùng đề lẫn vùng đáp án — đáp án của `l6-luy-thua` cũng là `LuyThua` nên nó phải xếp mũ trên. Dán nguyên văn đoạn DOM.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 2 bộ sinh lũy thừa và thứ tự phép tính lớp 6, hoàn tất lớp 6"
```

---

## Task 7: Lớp 7 — số hữu tỉ, giá trị tuyệt đối, căn bậc hai

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Frac`, `soHoc.ucln`, `dangKy`, `inSoCoDau` (Task 4)
- Produces: `l7-so-huu-ti`, `l7-gia-tri-tuyet-doi`, `l7-can-bac-hai`

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
/* ---- Lớp 7 ---- */

dangKy({
  id: 'l7-so-huu-ti', lop: 7, ten: 'Bốn phép tính với số hữu tỉ', bienThe: 500,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) {
    const p = khoa.charAt(4);
    return p === '+' ? 'cong' : (p === '-' ? 'tru' : (p === 'x' ? 'nhan' : 'chia'));
  },
  cacNhom: ['cong', 'tru', 'nhan', 'chia'],
  batBien(kq) {
    const m = kq.khoa.match(/^sht ([+\-x:]):(-?\d+)\/(\d+),(-?\d+)\/(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const A = new Frac(Number(m[2]), Number(m[3]));
    const B = new Frac(Number(m[4]), Number(m[5]));
    if (A.mau < 2 || A.mau > 12 || B.mau < 2 || B.mau > 12) return 'mẫu số ngoài 2..12: ' + kq.khoa;
    if (Math.abs(A.tu) < 1 || Math.abs(A.tu) > 9) return 'tử số thứ nhất ngoài 1..9 về trị tuyệt đối: ' + kq.khoa;
    if (Math.abs(B.tu) < 1 || Math.abs(B.tu) > 9) return 'tử số thứ hai ngoài 1..9 về trị tuyệt đối: ' + kq.khoa;
    if (!(kq.dap instanceof Frac)) return 'đáp án phải là Frac';
    let mongDoi;
    if (m[1] === '+') mongDoi = A.cong(B);
    else if (m[1] === '-') mongDoi = A.tru(B);
    else if (m[1] === 'x') mongDoi = A.nhan(B);
    else mongDoi = A.chia(B);
    if (!kq.dap.bang(mongDoi)) return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    if (soHoc.ucln(Math.abs(kq.dap.tu), kq.dap.mau) !== 1) return 'đáp án ' + kq.dap.chuoi() + ' chưa tối giản';
    if (kq.dap.mau <= 0) return 'mẫu số đáp án phải dương: ' + kq.dap.chuoi();
    return true;
  }
});

dangKy({
  id: 'l7-gia-tri-tuyet-doi', lop: 7, ten: 'Giá trị tuyệt đối', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('gtd+') === 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const m = kq.khoa.match(/^gtd([+-]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (a === 0 || b === 0) return 'toán hạng bằng 0 làm đề mất ý nghĩa: ' + kq.khoa;
    if (Math.abs(a) > 99 || Math.abs(b) > 99) return 'toán hạng vượt 99 về trị tuyệt đối: ' + kq.khoa;
    if (a > 0 && b > 0) return 'cả hai toán hạng đều dương, đề không luyện được giá trị tuyệt đối: ' + kq.khoa;
    const mongDoi = m[1] === '+' ? Math.abs(a) + Math.abs(b) : Math.abs(a) - Math.abs(b);
    if (kq.dap !== mongDoi) {
      return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa + ' (lấy trị tuyệt đối trước rồi mới tính)';
    }
    /* Nhánh trừ dựng ngược để hiệu không âm, nên batBien phải kiểm lại điều đó — đối xứng với
       l7-can-bac-hai. Không có dòng này thì bỏ hẳn ràng buộc trong sinh cũng không bài nào đỏ:
       đã đo, 4/4 bài vẫn đạt trong khi 49% số ca nhánh trừ cho đáp án âm. Đáp án âm không sai về
       toán ở lớp 7, nhưng nó là ràng buộc mà sinh đang tự đặt, và mọi ràng buộc sinh tự đặt thì
       batBien phải canh — nếu không thì một lần refactor sau này sẽ đánh mất nó lặng lẽ. */
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap + ' — nhánh trừ phải cho trị tuyệt đối thứ nhất lớn hơn';
    const mongDoiDe = '|' + inSoCoDauKhongNgoac(a) + '| ' + (m[1] === '+' ? '+' : DAU_TRU) + ' |' + inSoCoDauKhongNgoac(b) + '|';
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l7-can-bac-hai', lop: 7, ten: 'Căn bậc hai số học', bienThe: 200,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('cbh+') === 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const m = kq.khoa.match(/^cbh([+-]):(\d+),(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    const ca = Math.round(Math.sqrt(a)), cb = Math.round(Math.sqrt(b));
    if (ca * ca !== a) return a + ' không phải số chính phương: ' + kq.khoa;
    if (cb * cb !== b) return b + ' không phải số chính phương: ' + kq.khoa;
    if (ca < 2 || ca > 20 || cb < 2 || cb > 20) return 'căn ngoài 2..20: ' + kq.khoa;
    const mongDoi = m[1] === '+' ? ca + cb : ca - cb;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    if (kq.dap < 0) return 'đáp án âm ' + kq.dap + ' — nhánh trừ phải cho căn thứ nhất lớn hơn';
    const mongDoiDe = '√' + dinhDangSo(a) + ' ' + (m[1] === '+' ? '+' : DAU_TRU) + ' √' + dinhDangSo(b);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Cần một hàm dùng chung nữa.** `l7-gia-tri-tuyet-doi` in số âm **không** bọc ngoặc vì nó đã nằm trong hai vạch giá trị tuyệt đối: `|−7| + |3|`, không phải `|(−7)| + |3|`. Thêm cạnh `inSoCoDau`:

```js
/* Trong hai vạch giá trị tuyệt đối thì số âm không cần ngoặc nữa: |−7| chứ không |(−7)|. */
function inSoCoDauKhongNgoac(n) {
  return n < 0 ? DAU_TRU + dinhDangSo(-n) : dinhDangSo(n);
}
```

**Hai bộ mang cờ `khoaKhongPhaiSoDe`, một bộ không.** `l7-gia-tri-tuyet-doi` và `l7-can-bac-hai` mang cờ vì đề của chúng có ký tự `|` và `√` — danh sách chữ số vẫn khớp, nhưng phép kiểm quan trọng ở đây là **các ký tự ấy có đúng chỗ hay không**, và chỉ `mongDoiDe` thấy được. `l7-so-huu-ti` không mang cờ vì đề của nó là phân số xếp chồng, giống `l6-phan-so-am`. **Nhớ nới danh sách `duocPhep`** thêm hai id ấy.

**`l7-so-huu-ti` khai `cacNhom` bốn giá trị.** Đây là bộ sinh đầu tiên có bốn nhánh. Sàn 10% cho mỗi nhóm vẫn thoả vì bốn nhánh chia đều là 25% mỗi nhóm. `cacNhom` bắt được trường hợp một nhánh chết hẳn — đúng lý do nó tồn tại từ Giai đoạn 2.

- [ ] **Step 2: Chạy để xác nhận đỏ**

```
node chay-test.js l7- > .superpowers/gd3-task7-red.txt 2>&1
```

Kỳ vọng **12 bài HỎNG**: `l7-so-huu-ti` ba bài tự động cộng một bài nhánh; hai bộ mang cờ mỗi bộ ba bài tự động cộng một bài nhánh. Tự đếm lại và báo con số thật.

- [ ] **Step 3: Viết thân `sinh`**

`l7-so-huu-ti` — bốn phép, bốc đều:

```js
  sinh(r) {
    const PHEP = ['+', '-', 'x', ':'];
    const p = r.chon(PHEP);
    const to = r.nguyen(0, 2);
    const dauA = to === 1 ? 1 : -1;
    const dauB = to === 0 ? 1 : -1;
    const A = new Frac(dauA * r.nguyen(1, 9), r.nguyen(2, 12));
    const B = new Frac(dauB * r.nguyen(1, 9), r.nguyen(2, 12));
    let dap, kyHieu;
    if (p === '+') { dap = A.cong(B); kyHieu = ' + '; }
    else if (p === '-') { dap = A.tru(B); kyHieu = ' ' + DAU_TRU + ' '; }
    else if (p === 'x') { dap = A.nhan(B); kyHieu = ' ' + DAU_NHAN + ' '; }
    else { dap = A.chia(B); kyHieu = ' : '; }
    return {
      de: { nhan: 'Tính:', noiDung: [[A, kyHieu, B]] },
      dap: dap.rutGon(),
      khoa: 'sht ' + p + ':' + A.chuoi() + ',' + B.chuoi()
    };
  },
```

`B.tu` không bao giờ bằng 0 nên nhánh chia an toàn.

`l7-gia-tri-tuyet-doi` — nhánh trừ dựng ngược để hiệu không âm:

```js
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    const to = r.nguyen(0, 2);
    const dauA = to === 1 ? 1 : -1;
    const dauB = to === 0 ? 1 : -1;
    if (cong) {
      const a = dauA * r.nguyen(1, 99);
      const b = dauB * r.nguyen(1, 99);
      return {
        de: { nhan: null, noiDung: ['|' + inSoCoDauKhongNgoac(a) + '| + |' + inSoCoDauKhongNgoac(b) + '|'] },
        dap: Math.abs(a) + Math.abs(b),
        khoa: 'gtd+:' + a + ',' + b
      };
    }
    const triB = r.nguyen(1, 98);
    const triA = r.nguyen(triB, 99);
    const a = dauA * triA, b = dauB * triB;
    return {
      de: { nhan: null, noiDung: ['|' + inSoCoDauKhongNgoac(a) + '| ' + DAU_TRU + ' |' + inSoCoDauKhongNgoac(b) + '|'] },
      dap: triA - triB,
      khoa: 'gtd-:' + a + ',' + b
    };
  },
```

`l7-can-bac-hai` — dựng ngược từ căn nên số dưới căn luôn chính phương:

```js
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    if (cong) {
      const ca = r.nguyen(2, 20), cb = r.nguyen(2, 20);
      return {
        de: { nhan: null, noiDung: ['√' + dinhDangSo(ca * ca) + ' + √' + dinhDangSo(cb * cb)] },
        dap: ca + cb, khoa: 'cbh+:' + (ca * ca) + ',' + (cb * cb)
      };
    }
    const cb = r.nguyen(2, 19);
    const ca = r.nguyen(cb, 20);
    return {
      de: { nhan: null, noiDung: ['√' + dinhDangSo(ca * ca) + ' ' + DAU_TRU + ' √' + dinhDangSo(cb * cb)] },
      dap: ca - cb, khoa: 'cbh-:' + (ca * ca) + ',' + (cb * cb)
    };
  },
```

`bienThe: 200` cho `l7-can-bac-hai` là con số có chủ ý: không gian khóa chỉ có `19 × 19 = 361` cho nhánh cộng cộng khoảng `190` cho nhánh trừ. Tự đo số khóa khác nhau và báo lại; nếu dư quá mỏng thì báo cho tôi thay vì tự hạ ngưỡng.

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **276**, trình duyệt **325**.

Đo chiều cao cho `l7-so-huu-ti` (nhãn cộng phân số, tham chiếu 14,02mm) và cho `l7-can-bac-hai` (chuỗi phẳng, tham chiếu 4,23mm). Ký tự `√` là ký tự mới trong dự án — nếu phông của dải giấy không có nó thì trình duyệt sẽ thay bằng phông khác và chiều cao dòng có thể đổi. **Kiểm cả bề rộng**: `√400 − √361` là chuỗi dài nhất của bộ này.

- [ ] **Step 5: Chứng minh ba phép kiểm đều cắn**

Trên **một bản sao vứt đi**, ba phép, dán nguyên văn output:

1. Trong `sinh` của `l7-gia-tri-tuyet-doi`, bỏ hai vạch `|` khỏi đề → phải thấy `bất biến` báo HỎNG về đề không khớp khóa.
2. Trong `sinh` của `l7-can-bac-hai`, in `dinhDangSo(ca)` thay cho `dinhDangSo(ca * ca)` → phải thấy `bất biến` báo HỎNG về đề không khớp khóa.
3. Trong `sinh` của `l7-so-huu-ti`, ép `p` luôn là `'+'` → phải thấy bài nhánh của nó báo HỎNG với thông báo về `cacNhom`, nêu rõ ba nhóm vắng mặt.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 3 bộ sinh số hữu tỉ, giá trị tuyệt đối và căn bậc hai lớp 7"
```

---

## Task 8: Lớp 7 — tỉ lệ thức và dãy tỉ số bằng nhau

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `dangKy`, `dinhDangSo`, `Frac`
- Produces: `l7-ti-le-thuc`, `l7-day-ti-so`

**Đáp án của hai bộ này không phải một số đơn.** `l7-ti-le-thuc` tìm `x` nên đáp án là một số. `l7-day-ti-so` tìm cả `x` và `y` nên đáp án là một **cặp**. Spec có kiểu `Cap(x, y)` dành cho việc đó nhưng nó chỉ cần thiết từ Giai đoạn 4 (hệ phương trình); ở đây dùng kiểu `tapSo` đã có từ Giai đoạn 1 sẽ mất thông tin đâu là `x` đâu là `y`. Vì vậy task này thêm một kiểu nhẹ, chỉ có `chuoi()`.

- [ ] **Step 1: Kiểu `Cap` và bài kiểm tra của nó**

Viết bài kiểm tra trước, đặt trong khối `[7]`:

```js
baiKiemTra('Cap: chuỗi và so sánh', () => {
  const loi = [];
  const c = new Cap(12, 20);
  if (c.chuoi() !== 'x = 12; y = 20') loi.push('chuỗi là ' + JSON.stringify(c.chuoi()));
  if (!c.bang(new Cap(12, 20))) loi.push('hai cặp giống nhau phải bằng nhau');
  if (c.bang(new Cap(20, 12))) loi.push('Cap(12,20) và Cap(20,12) không được coi là bằng nhau');
  if (chuoiHoa(c) !== 'x = 12; y = 20') loi.push('chuoiHoa không dùng chuoi()');
  return loi;
});
```

Rồi kiểu, đặt trong khối `[3]` dưới `Poly`:

```js
/* Cặp nghiệm, dùng cho dãy tỉ số bằng nhau ở lớp 7 và cho hệ phương trình ở Giai đoạn 4.
   Thứ tự có nghĩa: Cap(12, 20) khác Cap(20, 12). */
function Cap(x, y) {
  this.kieu = 'cap';
  this.x = x;
  this.y = y;
}
Cap.prototype.chuoi = function () { return 'x = ' + dinhDangSo(this.x) + '; y = ' + dinhDangSo(this.y); };
Cap.prototype.bang = function (k) { return this.x === k.x && this.y === k.y; };
```

Thêm nhánh vào `chuoiHoa`, cạnh nhánh `Poly`:

```js
  if (pt instanceof Cap) return pt.chuoi();
```

`Cap` không cần nhánh trong `dungPhanTu` — `dungPhanTu` trả node văn bản cho mọi thứ không phải `Frac`, `LuyThua` hay `Poly`, và chuỗi `x = 12; y = 20` in ra như thế là đúng.

- [ ] **Step 2: Đăng ký hai bộ sinh với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l7-ti-le-thuc', lop: 7, ten: 'Tỉ lệ thức — tìm x', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^tlt:(\d+),(\d+),(\d+),(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const x = Number(m[1]), b = Number(m[2]), c = Number(m[3]), d = Number(m[4]);
    if (x < 2 || x > 60) return 'x ngoài 2..60: ' + kq.khoa;
    if (b < 2 || b > 20 || c < 2 || c > 60 || d < 2 || d > 60) return 'toán hạng ngoài khoảng cho phép: ' + kq.khoa;
    if (x * d !== b * c) return 'không phải tỉ lệ thức: ' + x + '×' + d + ' khác ' + b + '×' + c;
    if (kq.dap !== x) return 'đáp án ' + kq.dap + ' không khớp x = ' + x;
    if (c === x && d === b) return 'hai tỉ số y hệt nhau, đề tầm thường: ' + kq.khoa;
    const mongDoiDe = 'x/' + dinhDangSo(b) + ' = ' + dinhDangSo(c) + '/' + dinhDangSo(d);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l7-day-ti-so', lop: 7, ten: 'Dãy tỉ số bằng nhau', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^dts:(\d+),(\d+),(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const p = Number(m[1]), q = Number(m[2]), k = Number(m[3]);
    if (p < 2 || p > 9 || q < 2 || q > 9) return 'hai tỉ số ngoài 2..9: ' + kq.khoa;
    if (p === q) return 'hai tỉ số bằng nhau làm đề tầm thường: ' + kq.khoa;
    if (k < 2 || k > 12) return 'hệ số tỉ lệ ngoài 2..12: ' + kq.khoa;
    if (!(kq.dap instanceof Cap)) return 'đáp án phải là Cap';
    if (!kq.dap.bang(new Cap(p * k, q * k))) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa
        + ' (phải là x = ' + (p * k) + '; y = ' + (q * k) + ')';
    }
    const tong = (p + q) * k;
    const mongDoiDe = 'x/' + dinhDangSo(p) + ' = y/' + dinhDangSo(q) + ' và x + y = ' + dinhDangSo(tong);
    if (kq.de.noiDung.map(chuoiHoa).join('') !== mongDoiDe) {
      return 'đề in ra "' + kq.de.noiDung.map(chuoiHoa).join('') + '" không khớp khóa ' + kq.khoa
        + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Cả hai mang cờ `khoaKhongPhaiSoDe`.** Đề của chúng chứa chữ `x`, `y` và chữ `và` — không phải chữ số, nên danh sách chữ số vẫn khớp về mặt kỹ thuật. Nhưng thứ đáng canh là **cấu trúc đề**: chữ `x` có ở đúng chỗ không, tổng in ra có đúng không. Chỉ `mongDoiDe` thấy được. **Nhớ nới danh sách `duocPhep`** thêm hai id.

Đề in tỉ số dạng phẳng `x/6 = 15/18` chứ không dựng phân số xếp chồng. Lý do: một tỉ lệ thức có bốn số và hai gạch ngang xếp chồng sẽ chiếm hai dòng phân số, tức khoảng 17,5mm, sát ngân sách 20mm mà không thêm được gì cho việc hiểu đề. Dạng phẳng là cách SGK cũng dùng khi viết trên một dòng.

Hai bộ này **không** khai `nhomKhoa` vì không có nhánh sinh nào.

- [ ] **Step 3: Chạy để xác nhận đỏ**

Kỳ vọng **6 bài HỎNG**: hai bộ mang cờ, mỗi bộ ba bài tự động. Tự đếm lại.

- [ ] **Step 4: Viết thân `sinh`**

`l7-ti-le-thuc` — dựng ngược từ `x` và một hệ số tỉ lệ:

```js
  sinh(r) {
    /* Dựng ngược: chọn tỉ số tối giản p/q rồi nhân vế phải với k2. Khi đó x/q = (p·k2)/(q·k2)
       là tỉ lệ thức thật và x đúng bằng p.

       Bốc k2 TRƯỚC rồi mới giới hạn p theo nó — nhờ vậy c = p·k2 luôn ≤ 60 mà không cần nhánh
       dự phòng nào. Nếu bốc p trước rồi kiểm sau thì phần lớn số ca sẽ rơi vào dự phòng và
       bienThe không đạt. */
    const q = r.nguyen(2, 20);
    const k2 = r.nguyen(2, 3);
    const tranP = Math.floor(60 / k2);
    const hopLe = [];
    for (let p = 2; p <= tranP; p++) {
      if (soHoc.ucln(p, q) === 1) hopLe.push(p);
    }
    /* Khẳng định, không phải nhánh dự phòng — cùng lý do như l6-ucln. Với q ≤ 20 và tranP ≥ 20
       thì trong 2..20 luôn có số nguyên tố cùng nhau với q. */
    if (hopLe.length === 0) {
      throw new Error('l7-ti-le-thuc: không tìm được p nguyên tố cùng nhau với ' + q + ' trong 2..' + tranP);
    }
    const p = r.chon(hopLe);
    const b = q, c = p * k2, d = q * k2;
    return {
      de: { nhan: 'Tìm x:', noiDung: ['x/' + dinhDangSo(b) + ' = ' + dinhDangSo(c) + '/' + dinhDangSo(d)] },
      dap: p, khoa: 'tlt:' + p + ',' + b + ',' + c + ',' + d
    };
  },
```

`d = q · k2` tối đa là `20 × 3 = 60` nên luôn trong cận `2..60` mà `batBien` kiểm. `c = p · k2 ≤ tranP · k2 ≤ 60` theo đúng cách chọn `tranP`. Hãy tự đếm số ca chạm vào câu ném lỗi và báo con số; kỳ vọng là 0.

`l7-day-ti-so`:

```js
  sinh(r) {
    const p = r.nguyen(2, 9);
    const cac = [];
    for (let q = 2; q <= 9; q++) {
      if (q !== p) cac.push(q);
    }
    const q = r.chon(cac);
    const k = r.nguyen(2, 12);
    const tong = (p + q) * k;
    return {
      de: {
        nhan: 'Tìm x và y:',
        noiDung: ['x/' + dinhDangSo(p) + ' = y/' + dinhDangSo(q) + ' và x + y = ' + dinhDangSo(tong)]
      },
      dap: new Cap(p * k, q * k),
      khoa: 'dts:' + p + ',' + q + ',' + k
    };
  },
```

- [ ] **Step 5: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **283**, trình duyệt **334**. Task này thêm 7 bài: một bài cho kiểu `Cap`, cộng ba bài tự động cho mỗi bộ sinh (cả hai đều mang cờ nên không có bài đối chiếu).

**Đo bề rộng cẩn thận cho `l7-day-ti-so`.** Đề của nó là chuỗi dài nhất của cả giai đoạn: `x/9 = y/2 và x + y = 132` là **24 ký tự** — đã đếm bằng máy và quét toàn bộ không gian hợp lệ để xác nhận 24 là tối đa. Dải 48mm chứa khoảng 23 ký tự mỗi dòng nên đề này sẽ **xuống hai dòng**. Cộng nhãn `Tìm x và y:` là ba dòng, **đo thật được 13,76mm** — vẫn xa dưới ngân sách 20mm. (Bản kế hoạch đầu ghi 28 ký tự và ước lượng 12,7mm; cả hai đều do người viết đếm và ước thay vì đo.) Nếu tràn ngang thì đó là lỗi thật.

- [ ] **Step 6: Chứng minh hai phép kiểm đều cắn**

Trên **một bản sao vứt đi**, hai phép, dán nguyên văn output:

1. Trong `sinh` của `l7-day-ti-so`, in tổng sai — dùng `(p + q) * k + 1` ở phần đề mà giữ nguyên khóa → phải thấy `bất biến` báo HỎNG về đề không khớp khóa. Đây là lỗi nguy hiểm nhất của bộ này: đề cho tổng sai thì bài không có nghiệm, mà đáp án trên màn hình vẫn trông hợp lý.
2. Trong `sinh` của `l7-ti-le-thuc`, đổi `dap` thành `x + 1` → phải thấy `bất biến` báo HỎNG về đáp án không khớp.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu Cap và 2 bộ sinh tỉ lệ thức, dãy tỉ số bằng nhau lớp 7"
```

---

## Task 9: Lớp 7 — bốn bộ sinh đa thức

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Poly` (Task 3), `dangKy`
- Produces: `l7-cong-tru-da-thuc`, `l7-nhan-da-thuc`, `l7-chia-da-thuc`, `l7-gia-tri-da-thuc`

**Bốn bộ sinh này là phép thử thật của Task 3.** Nếu `Poly` còn thiếu gì thì task này lộ ra.

**Cả bốn đều mang cờ `khoaKhongPhaiSoDe`.** Khóa lưu **danh sách hệ số** (`0,-5,3`) còn đề in `3x² − 5x`. Hai danh sách chữ số không khớp: khóa cho `[0, 5, 3]` còn đề cho `[3, 2, 5]` — số `2` trong đề là **số mũ** chứ không phải hệ số, và hệ số `0` không xuất hiện trong đề. Vì vậy bài đối chiếu chung phải được gỡ và `batBien` phải tự dựng lại chuỗi đề. **Nhớ nới danh sách `duocPhep`** thêm cả bốn id.

**Một hàm dùng chung để đọc khóa.** Cả bốn `batBien` đều phải tách danh sách hệ số từ khóa. Viết một lần, đặt trong khối `[4]` trên bốn `dangKy`:

```js
/* Đọc một đa thức từ đoạn khóa dạng "0,-5,3" (hệ số của x^0, x^1, x^2). Trả về null nếu sai dạng
   để batBien tự báo lỗi với thông báo của riêng nó. */
function docPolyTuKhoa(s) {
  if (!/^-?\d+(,-?\d+)*$/.test(s)) return null;
  const hs = s.split(',').map(Number);
  for (const h of hs) {
    if (!Number.isInteger(h)) return null;
  }
  try { return new Poly(hs); } catch (e) { return null; }
}
```

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l7-cong-tru-da-thuc', lop: 7, ten: 'Cộng, trừ đa thức một biến', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('ctdt+') === 0 ? 'cong' : 'tru'; },
  batBien(kq) {
    const m = kq.khoa.match(/^ctdt([+-]):([^;]+);(.+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const A = docPolyTuKhoa(m[2]), B = docPolyTuKhoa(m[3]);
    if (!A || !B) return 'khóa sai dạng: ' + kq.khoa;
    if (A.bac() < 1 || A.bac() > 3 || B.bac() < 1 || B.bac() > 3) return 'bậc ngoài 1..3: ' + kq.khoa;
    for (const h of A.hs.concat(B.hs)) {
      if (Math.abs(h) > 9) return 'hệ số vượt 9 về trị tuyệt đối: ' + kq.khoa;
    }
    if (!(kq.dap instanceof Poly)) return 'đáp án phải là Poly';
    const mongDoi = m[1] === '+' ? A.cong(B) : A.tru(B);
    if (!kq.dap.bang(mongDoi)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + mongDoi.chuoi() + ')';
    }
    /* Dấu phép tính GIỮA hai ngoặc dùng DAU_TRU vì đó là thứ sinh() đặt vào noiDung và là thứ
       in ra giấy. Dấu trừ BÊN TRONG mỗi đa thức thì là '-' ASCII vì nó do Poly.chuoi() sinh ra,
       và chuoiHoa(Poly) cũng gọi đúng hàm ấy — nên hai bên khớp nhau. Đừng đồng nhất hai loại
       dấu trừ này: chúng đến từ hai đường khác nhau. */
    const mongDoiDe = '(' + A.chuoi() + ')' + (m[1] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + '(' + B.chuoi() + ')';
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l7-nhan-da-thuc', lop: 7, ten: 'Nhân đa thức một biến', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^ndt:([^;]+);(.+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const A = docPolyTuKhoa(m[1]), B = docPolyTuKhoa(m[2]);
    if (!A || !B) return 'khóa sai dạng: ' + kq.khoa;
    if (A.bac() !== 1 || B.bac() !== 1) return 'cả hai nhân tử phải bậc 1: ' + kq.khoa;
    for (const h of A.hs.concat(B.hs)) {
      if (Math.abs(h) > 9) return 'hệ số vượt 9 về trị tuyệt đối: ' + kq.khoa;
    }
    if (A.hs[1] === 0 || B.hs[1] === 0) return 'hệ số của x không được bằng 0: ' + kq.khoa;
    if (!(kq.dap instanceof Poly)) return 'đáp án phải là Poly';
    if (!kq.dap.bang(A.nhan(B))) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + A.nhan(B).chuoi() + ')';
    }
    const mongDoiDe = '(' + A.chuoi() + ')(' + B.chuoi() + ')';
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l7-chia-da-thuc', lop: 7, ten: 'Chia đa thức một biến', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^cdt:([^;]+);(.+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const thuong = docPolyTuKhoa(m[1]), chia = docPolyTuKhoa(m[2]);
    if (!thuong || !chia) return 'khóa sai dạng: ' + kq.khoa;
    if (thuong.bac() !== 1 || chia.bac() !== 1) return 'thương và số chia phải bậc 1: ' + kq.khoa;
    if (chia.hs[1] === 0) return 'hệ số của x trong số chia không được bằng 0: ' + kq.khoa;
    for (const h of thuong.hs.concat(chia.hs)) {
      if (Math.abs(h) > 9) return 'hệ số vượt 9 về trị tuyệt đối: ' + kq.khoa;
    }
    if (!(kq.dap instanceof Poly)) return 'đáp án phải là Poly';
    if (!kq.dap.bang(thuong)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp thương ' + thuong.chuoi();
    }
    /* Số bị chia dựng ngược từ thương × số chia. KHÔNG chia ngược lại để "kiểm tra" — phép ấy
       không thể phát hiện lỗi nào từ sinh, vì thuong.nhan(chia) luôn chia hết cho chia về mặt
       toán học, nên `còn dư` và `chia ngược không cho lại thương` là hai điều kiện không bao giờ
       đúng. Chúng chỉ canh chính Poly.chia, và việc ấy đã có hai bài kiểm tra riêng của Poly lo.
       Một phép kiểm không bao giờ đỏ được thì không ai kiểm được nó — cùng phán quyết đã áp cho
       nhánh "giá trị vượt một triệu" của l6-luy-thua.

       Thứ THẬT SỰ bắt được đề chia không hết là phép so chuỗi mongDoiDe phía dưới: nó dựng lại
       đề từ khóa, nên mọi sai khác giữa đề in ra và tích thương × số chia đều lộ ra. */
    const biChia = thuong.nhan(chia);
    const mongDoiDe = '(' + biChia.chuoi() + ') : (' + chia.chuoi() + ')';
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l7-gia-tri-da-thuc', lop: 7, ten: 'Tính giá trị đa thức tại x = a', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^gtdt:([^;]+);(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const f = docPolyTuKhoa(m[1]);
    if (!f) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]);
    if (f.bac() < 1 || f.bac() > 3) return 'bậc ngoài 1..3: ' + kq.khoa;
    for (const h of f.hs) {
      if (Math.abs(h) > 9) return 'hệ số vượt 9 về trị tuyệt đối: ' + kq.khoa;
    }
    if (a < -5 || a > 5 || a === 0) return 'giá trị x ngoài −5..5 hoặc bằng 0: ' + kq.khoa;
    if (kq.dap !== f.theTai(a)) {
      return 'đáp án ' + kq.dap + ' không khớp f(' + a + ') = ' + f.theTai(a);
    }
    const mongDoiDe = 'f(x) = ' + f.chuoi() + ', tính f(' + inSoCoDauKhongNgoac(a) + ')';
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Một điểm phải để ý về `mongDoiDe` của bốn bộ này.** `Poly.chuoi()` dùng `-` ASCII còn bản in dùng `DAU_TRU`. `chuoiHoa(Poly)` gọi `chuoi()` nên cho `-` ASCII, và `mongDoiDe` dựng từ `chuoi()` cũng cho `-` ASCII — **hai chuỗi khớp nhau**. Đây là lý do phép kiểm này chạy được: nó so **dạng phẳng với dạng phẳng**, không so với bản in. Việc bản in dùng `DAU_TRU` do `dungPhanTu` lo, và bài kiểm tra trình duyệt ở Task 3 đã canh chuyện đó.

Vì vậy `mongDoiDe` ở đây **không** canh được dấu trừ trên bản in. Đó là giới hạn có ý thức, không phải sơ suất: `dungPhanTu` là một đường duy nhất dùng chung cho mọi `Poly`, và Task 3 đã canh nó bằng một bài riêng.

- [ ] **Step 2: Chạy để xác nhận đỏ**

```
node chay-test.js l7- > .superpowers/gd3-task9-red.txt 2>&1
```

Kỳ vọng **13 bài HỎNG**: bốn bộ sinh × ba bài tự động, cộng một bài nhánh của `l7-cong-tru-da-thuc`. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

Một hàm dùng chung bốc đa thức, đặt cạnh `docPolyTuKhoa`:

```js
/* Bốc một đa thức bậc `bac` với hệ số trong −9..9, hệ số cao nhất khác 0 để bậc đúng như yêu cầu. */
function bocPoly(r, bac) {
  const hs = [];
  for (let i = 0; i < bac; i++) hs.push(r.nguyen(-9, 9));
  const cao = r.nguyen(1, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
  hs.push(cao);
  return new Poly(hs);
}
```

`l7-cong-tru-da-thuc`:

```js
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    const A = bocPoly(r, r.nguyen(1, 3));
    const B = bocPoly(r, r.nguyen(1, 3));
    return {
      de: {
        nhan: 'Tính:',
        noiDung: [['(', A, ')' + (cong ? ' + ' : ' ' + DAU_TRU + ' ') + '(', B, ')']]
      },
      dap: cong ? A.cong(B) : A.tru(B),
      khoa: 'ctdt' + (cong ? '+' : '-') + ':' + A.hs.join(',') + ';' + B.hs.join(',')
    };
  },
```

**Chú ý `noiDung` ở đây là mảng một phần tử, mà phần tử ấy là một mảng năm phần tử** — hai chuỗi, hai `Poly`, một chuỗi. Bộ dựng hình bóc **đúng một lớp** mảng nên dạng này hoạt động. Đừng lồng sâu hơn.

**Hai loại dấu trừ trong cùng một đề, đừng lẫn.** Dấu phép tính giữa hai ngoặc là `DAU_TRU` vì `sinh` đặt nó vào `noiDung` trực tiếp. Dấu trừ bên trong mỗi đa thức là `-` ASCII vì nó do `Poly.chuoi()` sinh ra, và `chuoiHoa(Poly)` gọi đúng hàm ấy. `mongDoiDe` ở Step 1 đã viết khớp với cả hai. Trên bản in thì `dungPhanTu` đổi luôn dấu trừ bên trong thành `DAU_TRU`, nên giấy chỉ có một loại dấu trừ — bài kiểm tra trình duyệt ở Task 3 canh việc đó.

`l7-nhan-da-thuc`:

```js
  sinh(r) {
    const A = bocPoly(r, 1);
    const B = bocPoly(r, 1);
    return {
      de: { nhan: 'Tính:', noiDung: [['(', A, ')(', B, ')']] },
      dap: A.nhan(B),
      khoa: 'ndt:' + A.hs.join(',') + ';' + B.hs.join(',')
    };
  },
```

`l7-chia-da-thuc` — dựng ngược từ thương và số chia nên phép chia luôn hết:

```js
  sinh(r) {
    const thuong = bocPoly(r, 1);
    const chia = bocPoly(r, 1);
    const biChia = thuong.nhan(chia);
    return {
      de: { nhan: 'Tính:', noiDung: [['(', biChia, ') : (', chia, ')']] },
      dap: thuong,
      khoa: 'cdt:' + thuong.hs.join(',') + ';' + chia.hs.join(',')
    };
  },
```

`l7-gia-tri-da-thuc`:

```js
  sinh(r) {
    const f = bocPoly(r, r.nguyen(1, 3));
    const a = r.nguyen(1, 5) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    return {
      de: { nhan: null, noiDung: [['f(x) = ', f, ', tính f(' + inSoCoDauKhongNgoac(a) + ')']] },
      dap: f.theTai(a),
      khoa: 'gtdt:' + f.hs.join(',') + ';' + a
    };
  },
```

`inSoCoDauKhongNgoac` cho `f(−2)` chứ không `f((−2))` — số đã nằm trong ngoặc của `f(...)` nên không bọc thêm. `mongDoiDe` ở Step 1 dùng đúng hàm ấy nên hai bên khớp.

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **296**, trình duyệt **351**.

**Đo bề rộng và chiều cao cho cả bốn bộ.** `l7-chia-da-thuc` là dạng dài nhất: `(6x² + 5x − 4) : (2x − 1)` khoảng 24 ký tự, nên xuống hai dòng, cộng nhãn `Tính:` là ba dòng. Có `sup` nên mỗi dòng chứa số mũ cao hơn dòng chữ thường một chút. Dán số đo cho cả bốn. Nếu bộ nào vượt 20mm thì báo cho tôi kèm số đo — **đừng nới ngân sách và đừng cắt bớt đề**.

- [ ] **Step 5: Kiểm bằng mắt trong trình duyệt không giao diện**

Dựng trang thử, gọi bộ dựng hình cho vài đề của cả bốn bộ, `--dump-dom`, và xác nhận:

- số mũ nằm trong `<sup>`, không phải dấu `^` hiện trên bản in;
- dấu trừ trên bản in là `DAU_TRU` (U+2212), không phải `-` ASCII;
- đáp án của ba bộ đầu cũng là `Poly` nên cột đáp án cũng phải xếp mũ trên.

Dán nguyên văn đoạn DOM.

- [ ] **Step 6: Chứng minh bốn phép kiểm đều cắn**

Trên **một bản sao vứt đi**, bốn phép, dán nguyên văn output:

1. Trong `sinh` của `l7-chia-da-thuc`, đổi `biChia` thành `thuong.nhan(chia).cong(new Poly([1]))` (cộng thêm 1 nên chia còn dư) → phải thấy `bất biến` báo HỎNG. Đây là lỗi tệ nhất của bộ này: đề chia không hết mà đáp án vẫn là thương nguyên.
2. Trong `sinh` của `l7-nhan-da-thuc`, đổi `dap` thành `A.cong(B)` → phải thấy `bất biến` báo HỎNG về đáp án.
3. Trong `sinh` của `l7-gia-tri-da-thuc`, in `f(' + a + ')'` với `-` ASCII thay cho `inSoCoDauKhongNgoac(a)` → phải thấy `bất biến` báo HỎNG về đề không khớp khóa.
4. Trong `bocPoly`, bỏ phần ép hệ số cao nhất khác 0 (dùng `r.nguyen(-9, 9)` cho cả hệ số cao nhất) → phải thấy `l7-nhan-da-thuc` báo HỎNG về `cả hai nhân tử phải bậc 1` ở các hạt cho ra hệ số 0.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 4 bộ sinh đa thức lớp 7, hoàn tất 17 bộ sinh Giai đoạn 3"
```

---

## Nghiệm thu Giai đoạn 3

Sau Task 9, kiểm những việc sau rồi viết `docs/superpowers/NGHIEM-THU-GD3.md` theo mẫu của `NGHIEM-THU-GD2.md`:

- `node chay-test.js` đạt hết, và `math-on-receipt.html?test=1` đạt hết.
- **55 bộ sinh** phủ lớp 1–7.
- **Danh sách `duocPhep` có đúng 15 mục**: 6 mục từ Giai đoạn 2, cộng 9 mục thêm ở Giai đoạn 3 (`l6-thua-so-nguyen-to` ở Task 5; `l7-gia-tri-tuyet-doi` và `l7-can-bac-hai` ở Task 7; `l7-ti-le-thuc` và `l7-day-ti-so` ở Task 8; bốn bộ đa thức ở Task 9). Đếm bằng tay và đối chiếu với số bộ sinh thật sự khai cờ — bài canh cờ chỉ báo khi có bộ **thừa** cờ mà chưa duyệt, nó **không** báo khi danh sách có mục thừa không còn bộ sinh nào dùng.
- Mở file trong trình duyệt, chọn từng lớp từ 1 đến 7, tạo đề, xác nhận không lớp nào lỗi.
- Kiểm bản in cho lớp 6 và lớp 7: đổi `@media print` thành `@media all` trên một bản sao rồi đo **tính được vẽ** bằng `getClientRects()` — **không** dùng `getComputedStyle(display)`, vì phần tử `display:block` nằm trong tổ tiên `display:none` vẫn báo `block`. Kèm đối chứng âm là vùng đề phải **vẫn** được vẽ.
- Chụp ảnh trang lớp 6 và lớp 7 rồi xem thật: số mũ có ở trên không, đa thức có đúng dạng không, dấu âm có dùng `DAU_TRU` không.
- Ghi lại các mục tồn đọng chuyển sang Giai đoạn 4.

## Giai đoạn còn lại

Giai đoạn 4 thêm 15 bộ sinh lớp 8–9: phân thức, phương trình, hệ phương trình, căn thức. Kiểu `Can(hệSố, cănSố, bậc)` trong spec sẽ cần đến ở đó, và `Cap` viết ở Task 8 sẽ dùng lại cho nghiệm hệ phương trình.

**Ba mục tồn đọng của Giai đoạn 2 chưa xử lý và không thuộc phạm vi Giai đoạn 3** — xem `NGHIEM-THU-GD2.md` mục 2, 3 và 4: cận hợp hai nhánh của `l4-so-sanh-phan-so`, độ nhạy của `bienThe: 250` ở `l5-ti-so-phan-tram`, và phần trùng lặp mã. Mục 1 (`soTrongChuoi` mù thứ tự) được xử lý ở Task 1 của kế hoạch này.
