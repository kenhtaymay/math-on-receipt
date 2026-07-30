# Toán trên giấy in nhiệt — Kế hoạch triển khai Giai đoạn 4

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm 15 bộ sinh đề lớp 8–9, hoàn tất chương trình lớp 1–9, và bịt lỗ phòng thủ cuối cùng còn lại của khung.

**Architecture:** Khung không đổi. Giai đoạn 4 nới bốn chỗ đã thiết kế sẵn để nới: thêm kiểu `Can` và `PhanThuc` vào khối `[3]`, thêm hai dạng đáp án nhẹ (`nhanTu`, `batPt`), cho `dungPhanTu` dựng thêm bốn dạng ấy, và thêm một cơ chế canh nhãn đề cho toàn bộ sổ đăng ký.

**Tech Stack:** JavaScript thuần (ES2020), HTML, CSS. Không thư viện, không bước build.

**Spec:** `docs/superpowers/specs/2026-07-28-math-on-receipt-design.md`
**Nền thiết kế đã đo:** `docs/superpowers/GD4-NEN-THIET-KE.md`
**Nghiệm thu GĐ3 và tồn đọng:** `docs/superpowers/NGHIEM-THU-GD3.md`

## Global Constraints

Giữ nguyên từ ba giai đoạn trước, không mục nào được nới.

- **Sản phẩm giao ra là đúng một file `math-on-receipt.html`** — nhấp đúp mở được, không máy chủ, không internet, không bước build. `chay-test.js` là công cụ chỉ dùng lúc phát triển.
- **Không lưu trữ gì:** không `localStorage`, `sessionStorage`, cookie, cơ sở dữ liệu, không gọi mạng, không tài nguyên ngoài trong CSS.
- **Đáp án không bao giờ được in ra giấy.** Mọi phần tử chứa đáp án nằm trong vùng mang class `khong-in`.
- Toàn bộ chữ hiển thị là **tiếng Việt**. Ký hiệu theo SGK: dấu phẩy thập phân, khoảng trắng không ngắt (U+00A0) phân cách hàng nghìn, `:` chia, `×` nhân, `−` (U+2212) cho dấu trừ **và dấu âm**. Chuỗi `khoa` dùng dấu tách ASCII.
- Khổ in `@page { size: 58mm auto; margin: 0 }`, bề rộng nội dung 48mm, cỡ chữ 11px. **Ngân sách chiều cao một đề 20mm.**
- Số dòng kẻ: lớp 8–9 là **10** (`SO_DONG_THEO_LOP` đã có sẵn, không cần sửa).
- **Không bộ sinh nào có trường `ktra`.**
- **Mọi lời gọi `dangKy` phải nằm TRÊN** `dangKyKiemTraChoMoiBoSinh()`.
- Mỗi task kết thúc bằng một commit. `node chay-test.js` phải đạt hết trước mỗi commit.

## Trạng thái xuất phát

`master` sau khi gộp Giai đoạn 3. **55 bộ sinh** phủ lớp 1–7. Node **301/301**, trình duyệt **356/356**.

## Ba quy tắc bắt buộc, rút từ ba giai đoạn trước

**1. Mọi kiểu giá trị có hai đường ra.** `chuoi()` cho dạng phẳng — dùng cho chuỗi `khoa` và cho bài `'đề in ra khớp số với khóa'` — còn `dungPhanTu` dựng cấu trúc DOM thật. **Không dùng ký tự Unicode cho số mũ**: `soTrongChuoi` khớp `\d+` nên nó không thấy `³`, và bài đối chiếu sẽ đỏ oan ở mọi ca.

**2. Mọi bài kiểm tra dạng "phải ném lỗi" cần hai lớp bảo vệ**: kiểm kiểu hoặc phương thức tồn tại bằng `typeof` **trước** vòng lặp, và trong `catch` coi **cả `ReferenceError` lẫn `TypeError`** là lỗi hạ tầng. Giai đoạn 3 đã sai đúng khuôn này hai lần liên tiếp — lần hai vì thiếu một *phương thức* trên object có thật thì JavaScript ném `TypeError` chứ không phải `ReferenceError`.

**3. Mọi kiểu giá trị mới phải có một bài khẳng định CHUỖI ĐÁP ÁN CHÍNH XÁC**, không phải khẳng định tính chất. Lý do nằm ở lỗi nghiêm trọng nhất của Giai đoạn 3: đáp án của một bộ sinh hiện ra màn hình là `213171111` thay vì `2 × 3 × 7 × 11`, và nó sống sót qua chín lượt rà soát vì `batBien` canh *dữ liệu* còn bài `render` chỉ đòi *"chuỗi không rỗng"*.

## Ba cái bẫy về ngưỡng `bienThe`

Giai đoạn 3 có **ba** ngưỡng bất khả — không cách viết nào đạt được vì không gian khóa nhỏ hơn ngưỡng, và cả ba chỉ lộ ra khi chạy thật. Với mỗi bộ sinh, **tính hoặc đo không gian khóa trước khi đặt `bienThe`**, và nhớ rằng bốc đều trên `N` khóa qua 1000 hạt cho khoảng `N(1 − e^(−1000/N))` khóa khác nhau, không phải `N`.

## Số bài kiểm tra kỳ vọng

| Sau task | Node | Trình duyệt | Bộ sinh |
|---|---|---|---|
| xuất phát | 301 | 356 | 55 |
| 1 — canh nhãn đề | 323 | 378 | 55 |
| 2 — kiểu `Can` | 329 | 384 | 55 |
| 3 — kiểu `PhanThuc` | 336 | 391 | 55 |
| 4 — lớp 8, hằng đẳng thức và nhân tử | 347 | 404 | 57 |
| 5 — lớp 8, ba bộ phân thức | 361 | 421 | 60 |
| 6 — lớp 8, phương trình và hàm bậc nhất | 369 | 431 | 62 |
| 7 — lớp 9, ba bộ căn thức | 381 | 446 | 65 |
| 8 — lớp 9, hệ, bậc hai, Vi-ét | 393 | 461 | 68 |
| 9 — lớp 9, bất phương trình và hàm ax² | 402 | 472 | 70 |

Cột trình duyệt **luôn** bằng cột Node cộng số bộ sinh — mỗi bộ có đúng một bài đo khổ giấy chỉ đăng ký khi có `document`. Hiệu số ở mọi dòng phải đúng bằng cột thứ ba; nếu không, một trong hai con số sai.

Cách tính mỗi bộ sinh, dùng để tự đối chiếu: **3** bài tự động nếu mang cờ `khoaKhongPhaiSoDe`, **4** nếu không; **+1** nếu khai `cacNhan`; **+1** nếu khai `nhomKhoa`; **+1** bài khổ giấy chỉ trong trình duyệt.

Bài `render:` viết ở Task 2 và Task 3 tự thoát rỗng dưới Node nhưng **vẫn được đăng ký ở cả hai nơi**, nên nó cộng vào cả hai cột.

**Đây là kỳ vọng của người viết kế hoạch, không phải sự thật.** Kỳ vọng ấy đã sai **năm lần** ở Giai đoạn 3 và mỗi lần đều do người triển khai báo cáo trung thực mà phát hiện. Tự đếm lại ở mỗi task và **báo chỗ lệch chứ đừng chỉnh cho khớp**.

## Toàn bộ mã trong kế hoạch này đã được chạy thật trước khi giao

Không phải suy luận — đã chạy. Một harness nạp `Poly`, `soHoc`, `taoRng`, `Cap`, `soTrongChuoi`, `dinhDangSo` từ chính `math-on-receipt.html` qua `vm`, rồi định nghĩa `Can`, `PhanThuc`, hai dạng `nhanTu`/`batPt` và **cả 15 bộ sinh** đúng như kế hoạch viết, và đối chiếu trên **1000 hạt cho mỗi bộ**. Kết quả:

- **13/13** bài kiểm tra khung ở Task 2 và Task 3 đạt.
- **15/15** bộ sinh: `batBien` sạch 1000/1000, không hạt nào lệch.
- **Không gian khóa** của mọi bộ đều vượt ngưỡng `bienThe` đã đặt. Chật nhất là `l9-viet` (45 khóa, ngưỡng 40, dư 5), rồi `l8-rut-gon-phan-thuc` (81/70) và `l9-ham-ax2` (100/80).
- **Phân bố nhánh** của cả 6 bộ có `nhomKhoa` đều trong khoảng 33–52%, không bộ nào chạm sàn 10%.
- **Bài đối chiếu khóa–đề** đã được chạy cho bộ duy nhất không mang cờ (`l8-ham-bac-nhat`): khớp 1000/1000. Bỏ sót đúng phép này là lý do Task 6 của Giai đoạn 3 bị chặn dù đã "chạy thật".

Điều này **không** miễn cho bạn việc tự chạy và tự đếm. Harness kia dựng lại các hàm dùng chung trong `vm` chứ không sửa file thật, nên nó **không** kiểm được: phần dựng DOM (`dungPhanTu`), khổ giấy, số bài kiểm tra thật sau khi đăng ký, và tương tác với 55 bộ sinh sẵn có. Ba lỗi tệ nhất của Giai đoạn 3 đều nằm đúng ở những chỗ ấy.

**Cái bẫy về con số ĐỎ.** Bài `'<id>: đề in ra khớp số với khóa'` có `try/catch` chủ động `continue` khi `sinh` ném lỗi, nên ở bước đỏ nó **đạt một cách trống rỗng**. Với `n` bộ sinh mới không mang cờ, số bài đỏ khi lọc theo tiền tố lớp là `3n` cộng số bài nhánh và bài nhãn, không phải `4n`.

---

## Task 1: Canh nhãn đề cho toàn bộ sổ đăng ký

**Files:** Modify `math-on-receipt.html` — khối `[4]` và `[7]`

**Interfaces:**
- Consumes: `dangKyKiemTraChoMoiBoSinh()` (Giai đoạn 1)
- Produces: trường tùy chọn `cacNhan`; một bài kiểm tra tự động cho mỗi bộ sinh khai nó

**Vì sao làm trước tiên.** Rà soát toàn nhánh Giai đoạn 3 phát hiện: **không `batBien` nào trong toàn dự án kiểm `de.nhan`** — nhãn của đề. Nếu một bộ sinh in nhãn sai, chẳng hạn `'Tìm x:'` cho bài hỏi `y`, hoặc một lần sao chép để lại nhãn của bộ sinh khác, thì không gì bắt được. Cả 55 bộ sinh đều hở lớp này, và Giai đoạn 4 sắp thêm 15 bộ nữa.

**Đã đo trước, nên biết việc này rẻ:** trong 55 bộ sinh, **33 bộ không có nhãn** (`nhan: null`), **22 bộ có nhãn**, và chỉ **1 bộ có nhiều hơn một nhãn** (`l5-chuyen-doi`, hai nhánh hai nhãn). Tổng cộng 23 nhãn khác nhau. Vậy bịt lỗ cho cả 55 bộ chỉ tốn 22 khai báo.

- [ ] **Step 1: Thêm cơ chế `cacNhan`**

Trong `dangKyKiemTraChoMoiBoSinh()` ở khối `[7]`, thêm một bài kiểm tra tự động, đặt cạnh bài kiểm tra nhánh:

```js
    if (Array.isArray(bs.cacNhan)) {
      baiKiemTra(bs.id + ': nhãn đề nằm trong danh sách đã khai', (function (bs) {
        return function () {
          /* Nhãn đề là thứ DUY NHẤT của một bài mà không phép kiểm nào khác chạm tới: batBien tách
             lại toán hạng từ khóa và so đáp án, còn bài "đề in ra khớp số với khóa" chỉ nhìn chữ số.
             Một nhãn sai — "Tìm x:" cho bài hỏi y, hay nhãn còn sót lại sau một lần sao chép bộ sinh —
             đi thẳng ra giấy mà không gì báo. Bài này canh đúng chỗ đó.

             Danh sách viết tay là cố ý, giống duocPhep và cacNhom: nó buộc mỗi lần đổi nhãn phải là
             một quyết định có người duyệt, chứ không phải một dòng lọt qua rà soát. */
          const loi = [];
          const thay = new Set();
          for (let hat = 1; hat <= SO_CA_MAC_DINH; hat++) {
            let kq;
            try { kq = bs.sinh(taoRng(hat)); } catch (e) { continue; }
            const n = kq.de.nhan;
            thay.add(n);
            if (bs.cacNhan.indexOf(n) < 0 && loi.length < TOI_DA_LOI_BAO) {
              loi.push('hạt ' + hat + ': nhãn ' + JSON.stringify(n) + ' không nằm trong cacNhan');
            }
          }
          for (const n of bs.cacNhan) {
            if (!thay.has(n)) {
              loi.push('nhãn ' + JSON.stringify(n) + ' được khai trong cacNhan nhưng không xuất hiện '
                + 'lần nào — hoặc nhánh sinh ra nó đã chết, hoặc khai thừa');
            }
          }
          return loi;
        };
      })(bs));
    }
```

Chú ý bài này canh **hai chiều**: nhãn lạ xuất hiện, và nhãn đã khai mà vắng mặt. Chiều thứ hai bắt được cả trường hợp một nhánh sinh chết lẫn trường hợp khai thừa — đúng bài học của `cacNhom` ở Giai đoạn 2.

- [ ] **Step 2: Khai `cacNhan` cho 22 bộ sinh có nhãn**

**Đừng chép danh sách nhãn từ trí nhớ — hãy đo.** Viết một script tạm nạp file thật qua `vm`, quét 300 hạt cho mỗi bộ sinh, in ra `id` và tập nhãn thật của nó, rồi khai đúng những chuỗi ấy. Kỳ vọng: **22 bộ có nhãn, 23 nhãn khác nhau, đúng một bộ có hai nhãn**. Nếu số bạn đo khác, báo chỗ lệch.

Bộ sinh có `nhan: null` ở mọi hạt thì **không khai** `cacNhan` — chúng không có gì để canh.

- [ ] **Step 3: Chạy cả hai bộ test**

```
node chay-test.js > .superpowers/gd4-task1-green.txt 2>&1
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --no-sandbox \
  --virtual-time-budget=180000 --dump-dom \
  "file:///D:/Projects/math_on_receipt/math-on-receipt.html?test=1" \
  > .superpowers/gd4-task1-browser.html 2>/dev/null
grep -o 'id="tien-do"[^<]*<[^>]*>[^<]*' .superpowers/gd4-task1-browser.html | head -1
```

Kỳ vọng: Node **323**, trình duyệt **378**.

- [ ] **Step 4: Chứng minh bài mới cắn theo cả hai chiều**

Trên **bản sao vứt đi** trong thư mục tạm, hai phép, dán nguyên văn output:

1. Đổi nhãn của một bộ sinh trong `sinh` thành một chuỗi khác → bài của bộ ấy phải báo HỎNG với thông báo `không nằm trong cacNhan`.
2. Thêm một nhãn thừa vào `cacNhan` của một bộ sinh → bài phải báo HỎNG với thông báo `không xuất hiện lần nào`.

Phép thứ hai quan trọng ngang phép thứ nhất: không có nó thì khai thừa và nhánh chết đều lọt.

- [ ] **Step 5: Commit**

```bash
git add math-on-receipt.html
git commit -m "Canh nhãn đề: thêm cacNhan và khai cho 22 bộ sinh có nhãn"
```

---

## Task 2: Kiểu `Can` — căn thức bậc hai

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[5]`, `[7]`

**Interfaces:**
- Consumes: `soHoc`, `chuoiHoa`, `dungPhanTu`
- Produces: `Can(heSo, canSo)` với `rutGon()`, `giaTriSo()`, `bang()`, `chuoi()`

**Biểu diễn.** `Can(3, 2)` là `3√2`. `heSo` là số nguyên (có thể âm), `canSo` là số nguyên dương. `rutGon()` rút thừa số chính phương ra ngoài: `Can(1, 48)` thành `Can(4, 3)`.

**Hai đường ra.** `chuoi()` cho dạng phẳng `3can2` — dùng `can` chứ không dùng `√`, vì chuỗi `khoa` phải là ASCII theo ràng buộc toàn dự án. `dungPhanTu` dựng `3√2` với ký tự `√` thật. **Hai chữ số vẫn ở nguyên trong cả hai dạng** nên `soTrongChuoi` thấy đủ và bài đối chiếu khóa–đề hoạt động.

`√` đã được dùng từ `l7-can-bac-hai` và đã đo: không đổi chiều cao dòng, không tràn ngang.

- [ ] **Step 1: Viết bài kiểm tra trước, chạy để thấy đỏ**

```js
baiKiemTra('Can: rút gọn thừa số chính phương ra ngoài', () => {
  const loi = [];
  const ca = [
    [1, 48, 4, 3], [1, 27, 3, 3], [1, 50, 5, 2], [2, 18, 6, 2],
    [1, 7, 1, 7], [3, 4, 6, 1], [1, 1, 1, 1], [-2, 12, -4, 3]
  ];
  for (const [h, c, mh, mc] of ca) {
    const r = new Can(h, c).rutGon();
    if (r.heSo !== mh || r.canSo !== mc) {
      loi.push(h + 'can' + c + ' rút gọn thành ' + r.chuoi() + ', phải là ' + mh + 'can' + mc);
    }
  }
  return loi;
});

baiKiemTra('Can: chuỗi phẳng đúng dạng chuẩn tắc', () => {
  const loi = [];
  const ca = [
    [3, 2, '3can2'], [1, 5, 'can5'], [-1, 5, '-can5'], [4, 1, '4'],
    [-3, 7, '-3can7'], [1, 1, '1'], [0, 5, '0']
  ];
  for (const [h, c, s] of ca) {
    const co = new Can(h, c).chuoi();
    if (co !== s) loi.push('Can(' + h + ', ' + c + ') cho ' + JSON.stringify(co) + ', phải là ' + JSON.stringify(s));
  }
  return loi;
});

baiKiemTra('Can: giá trị số và so sánh sau khi rút gọn', () => {
  const loi = [];
  if (Math.abs(new Can(1, 48).giaTriSo() - 4 * Math.sqrt(3)) > 1e-9) loi.push('giaTriSo của can48 sai');
  if (!new Can(1, 48).bang(new Can(4, 3))) loi.push('can48 phải bằng 4can3');
  if (new Can(2, 3).bang(new Can(3, 2))) loi.push('2can3 và 3can2 không được coi là bằng nhau');
  if (!new Can(3, 4).bang(new Can(6, 1))) loi.push('3can4 phải bằng 6');
  return loi;
});

baiKiemTra('Can: chặn căn số không dương và không nguyên', () => {
  /* Hai lớp bảo vệ, cùng khuôn đã dùng cho LuyThua và Poly ở Giai đoạn 3. Bài dạng "phải ném lỗi"
     mà chỉ bọc try/catch rồi coi mọi ngoại lệ là thành công thì ĐẠT ngay khi kiểu chưa được viết. */
  if (typeof Can !== 'function') return ['thiếu kiểu Can'];
  const loi = [];
  for (const [h, c] of [[1, 0], [1, -4], [1, 2.5], [1.5, 4]]) {
    let nem = false;
    try {
      new Can(h, c);
    } catch (e) {
      if (e instanceof ReferenceError || e instanceof TypeError) {
        return ['Can hoặc phụ thuộc của nó chưa gọi được: ' + e.message];
      }
      nem = true;
    }
    if (!nem) loi.push('Can(' + h + ', ' + c + ') phải ném lỗi mà không ném');
  }
  return loi;
});

baiKiemTra('Can: chuoiHoa dùng dạng phẳng để soTrongChuoi thấy đủ số', () => {
  const loi = [];
  const s = chuoiHoa(new Can(3, 2));
  if (s !== '3can2') loi.push('chuoiHoa cho ' + JSON.stringify(s) + ', phải là "3can2"');
  const so = soTrongChuoi(s);
  if (JSON.stringify(so) !== JSON.stringify([3, 2])) {
    loi.push('soTrongChuoi("' + s + '") cho ' + JSON.stringify(so) + ', phải là [3,2]');
  }
  return loi;
});
```

Và một bài chỉ chạy trong trình duyệt:

```js
baiKiemTra('render: dungPhanTu dựng Can với ký tự căn thật', () => {
  const loi = [];
  if (typeof document === 'undefined') return loi;
  const CAN = '\u221a';
  const TRU = '\u2212';
  const ca = [
    { h: 3, c: 2, van: '3' + CAN + '2' },
    { h: 1, c: 5, van: CAN + '5' },
    { h: -1, c: 5, van: TRU + CAN + '5' },
    { h: -3, c: 7, van: TRU + '3' + CAN + '7' },
    { h: 4, c: 1, van: '4' }
  ];
  for (const x of ca) {
    const e = dungPhanTu(new Can(x.h, x.c));
    const van = e.textContent !== undefined ? e.textContent : String(e.nodeValue);
    if (van !== x.van) {
      loi.push('Can(' + x.h + ', ' + x.c + ') dựng ra ' + JSON.stringify(van)
        + ', phải là ' + JSON.stringify(x.van));
    }
    if (van.indexOf('-') >= 0) loi.push('Can(' + x.h + ', ' + x.c + ') dùng dấu trừ ASCII');
    if (van.indexOf('can') >= 0) loi.push('Can(' + x.h + ', ' + x.c + ') còn chữ "can" trên bản in');
  }
  return loi;
});
```

Chạy `node chay-test.js` — kỳ vọng **5 bài HỎNG** (bài trình duyệt tự thoát rỗng dưới Node nên không tính).

- [ ] **Step 2: Viết kiểu `Can`**

Đặt trong khối `[3]`, dưới `Poly`:

```js
/* Can(heSo, canSo) là heSo × căn bậc hai của canSo. Hai đường ra như mọi kiểu khác: chuoi() cho
   dạng phẳng "3can2" — dùng chữ "can" chứ không dùng √ vì chuỗi khoa phải là ASCII — còn dungPhanTu
   dựng "3√2" với ký tự thật. Hai chữ số ở nguyên trong cả hai dạng nên soTrongChuoi thấy đủ. */
function Can(heSo, canSo) {
  if (!Number.isInteger(heSo)) throw new Error('Hệ số của căn phải nguyên: ' + heSo);
  if (!Number.isInteger(canSo)) throw new Error('Số dưới căn phải nguyên: ' + canSo);
  if (canSo < 1) throw new Error('Số dưới căn phải dương: ' + canSo);
  this.kieu = 'can';
  this.heSo = heSo;
  this.canSo = canSo;
}

/* Rút mọi thừa số chính phương ra ngoài. Chia thử tới căn của canSo là đủ. */
Can.prototype.rutGon = function () {
  let h = this.heSo, c = this.canSo;
  for (let p = 2; p * p <= c; p++) {
    while (c % (p * p) === 0) { c /= p * p; h *= p; }
  }
  return new Can(h, c);
};

Can.prototype.giaTriSo = function () { return this.heSo * Math.sqrt(this.canSo); };

Can.prototype.bang = function (k) {
  const a = this.rutGon(), b = k.rutGon();
  return a.heSo === b.heSo && a.canSo === b.canSo;
};

/* Dạng chuẩn tắc: căn số 1 thì chỉ còn hệ số; hệ số ±1 thì không viết số (trừ khi căn số bằng 1);
   hệ số 0 cho "0". */
Can.prototype.chuoi = function () {
  if (this.heSo === 0) return '0';
  if (this.canSo === 1) return String(this.heSo);
  if (this.heSo === 1) return 'can' + this.canSo;
  if (this.heSo === -1) return '-can' + this.canSo;
  return this.heSo + 'can' + this.canSo;
};
```

Thêm nhánh vào `chuoiHoa`, cạnh nhánh `Poly`:

```js
  if (pt instanceof Can) return pt.chuoi();
```

- [ ] **Step 3: Dựng căn thức trong DOM**

Thêm nhánh vào `dungPhanTu` trong khối `[5]`, sau nhánh `Poly`. Nó đi lại đúng vòng của `chuoi()` nhưng phát ra ký tự thật:

```js
  if (pt instanceof Can) {
    const CAN = '\u221a';
    if (pt.heSo === 0) return document.createTextNode('0');
    if (pt.canSo === 1) return document.createTextNode(dinhDangSo(pt.heSo));
    let van = '';
    if (pt.heSo === -1) van = DAU_TRU;
    else if (pt.heSo !== 1) van = dinhDangSo(pt.heSo);
    return document.createTextNode(van + CAN + dinhDangSo(pt.canSo));
  }
```

`dinhDangSo` lo dấu âm thành `DAU_TRU`, nên `heSo` âm khác −1 tự ra đúng.

- [ ] **Step 4: Chạy test và đo khổ giấy**

Kỳ vọng: Node **329**, trình duyệt **384**.

Đo chiều cao một dòng có `Can` so với tham chiếu **4,23mm** của một dòng chữ thường. Ký tự `√` đã dùng ở lớp 7 và không đổi chiều cao, nhưng hãy đo lại để chắc.

- [ ] **Step 5: Chứng minh bốn cơ chế đều cắn**

Trên **bản sao vứt đi**, bốn phép, dán nguyên văn output:

1. Bỏ vòng rút thừa số chính phương trong `rutGon` → bài `'Can: rút gọn thừa số chính phương ra ngoài'` phải đỏ.
2. Trong `chuoi()`, luôn viết hệ số kể cả khi bằng 1 → bài `'Can: chuỗi phẳng đúng dạng chuẩn tắc'` phải đỏ.
3. Trong `bang()`, so thẳng `heSo` và `canSo` không rút gọn → bài `'Can: giá trị số và so sánh sau khi rút gọn'` phải đỏ.
4. Trong `dungPhanTu`, dùng chữ `'can'` thay cho ký tự `√` → bài trình duyệt phải đỏ. Phép này chỉ thấy được trong Chrome không giao diện.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu Can: chuỗi phẳng 3can2 cho khóa, ký tự căn thật cho bản in"
```

---

## Task 3: Kiểu `PhanThuc` — phân thức đại số

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[5]`, `[7]`

**Interfaces:**
- Consumes: `Poly` (Giai đoạn 3), `soHoc.ucln`
- Produces: `PhanThuc(tu, mau)` với `rutGon()`, `nhan()`, `chia()`, `bang()`, `chuoi()`

**Biểu diễn.** Tử và mẫu đều là `Poly`. `PhanThuc` **không tự rút gọn** — `rutGon()` là hàm riêng, đúng như `Frac` từ Giai đoạn 2.

**Đã đo trước, đây là quyết định thiết kế quan trọng nhất của task này.** Phân thức dựng **xếp chồng**, dùng lại đúng CSS `.phan-so` sẵn có:

| Dạng | Chiều cao | Bề rộng |
|---|---|---|
| Một phân thức xếp chồng, có nhãn | **12,96mm** | 139/139, không tràn |
| Hai phân thức xếp chồng cộng dấu phép tính | **12,96mm** | không tràn |
| Bậc 2 trên bậc 2 | **12,96mm** | không tràn |

Dư 7mm so với ngân sách 20mm. Không cần cơ chế dựng hình mới.

**`rutGon()` chỉ rút nhân tử chung dạng đơn giản.** Rút gọn phân thức tổng quát cần phân tích đa thức thành nhân tử, việc ấy vượt phạm vi một kiểu giá trị. Ba bộ sinh dùng nó ở Task 5 đều **dựng ngược từ kết quả đã rút gọn**, nên `rutGon()` chỉ cần xử lý trường hợp tử chia hết cho mẫu hoặc ngược lại, cộng ước chung của các hệ số. Nếu không rút được thì trả về chính nó.

- [ ] **Step 1: Viết bài kiểm tra trước, chạy để thấy đỏ**

```js
baiKiemTra('PhanThuc: chuỗi phẳng đúng dạng chuẩn tắc', () => {
  const loi = [];
  const P = h => new Poly(h);
  const ca = [
    [[-4, 0, 1], [2, 1], '(x^2-4)/(x+2)'],
    [[0, 1], [1], 'x'],
    [[6], [3], '6/3'],
    [[0, 2], [3], '2x/3'],
    [[1], [0, 1], '1/x']
  ];
  for (const [t, m, s] of ca) {
    const co = new PhanThuc(P(t), P(m)).chuoi();
    if (co !== s) loi.push(JSON.stringify(t) + '/' + JSON.stringify(m) + ' cho ' + JSON.stringify(co)
      + ', phải là ' + JSON.stringify(s));
  }
  return loi;
});

baiKiemTra('PhanThuc: rút gọn — chia hết, ước chung hệ số, và thừa số chung x^k', () => {
  /* So bằng chuoi() chứ KHÔNG bằng bang(): bang() là tích chéo nên 3x/2x "bằng" 3/2, và một
     rutGon() bỏ mất bước rút x vẫn qua sạch mọi ca. Rút gọn là câu hỏi về DẠNG, phải so dạng. */
  const loi = [];
  const P = h => new Poly(h);
  const ca = [
    [[-4, 0, 1], [2, 1], 'x-2'],        /* tử chia hết cho mẫu */
    [[6, 4], [3], '(4x+6)/3'],          /* không rút được, giữ nguyên */
    [[0, 4], [0, 2], '2'],              /* rút x rồi chia hết */
    [[0, 0, 6], [0, 4], '3x/2'],        /* rút x một lần, còn lại ước chung hệ số */
    [[0, 18], [0, 12], '3/2']           /* ca mà bỏ bước rút x sẽ cho "3x/2x" */
  ];
  for (const [t, m, s] of ca) {
    const co = new PhanThuc(P(t), P(m)).rutGon().chuoi();
    if (co !== s) {
      loi.push(new PhanThuc(P(t), P(m)).chuoi() + ' rút gọn thành ' + JSON.stringify(co)
        + ', phải là ' + JSON.stringify(s));
    }
  }
  return loi;
});

baiKiemTra('PhanThuc: nhân và chia', () => {
  const loi = [];
  const P = h => new Poly(h);
  const a = new PhanThuc(P([0, 2]), P([3]));
  const b = new PhanThuc(P([9]), P([0, 4]));
  if (!a.nhan(b).rutGon().bang(new PhanThuc(P([3]), P([2])))) {
    loi.push('2x/3 × 9/(4x) phải cho 3/2, nhận ' + a.nhan(b).rutGon().chuoi());
  }
  const c = new PhanThuc(P([0, 1]), P([2]));
  const d = new PhanThuc(P([0, 1]), P([4]));
  if (!c.chia(d).rutGon().bang(new PhanThuc(P([2]), P([1])))) {
    loi.push('(x/2) : (x/4) phải cho 2, nhận ' + c.chia(d).rutGon().chuoi());
  }
  return loi;
});

baiKiemTra('PhanThuc: bang() so theo tích chéo, không so chuỗi', () => {
  /* Ca thứ ba là ca quan trọng nhất: hai phân thức KHÁC nhau ở tử nhưng GIỐNG ở mẫu. Không có nó
     thì một bang() thoái hóa chỉ so mẫu vẫn qua được hai ca đầu — đúng lỗi mà Poly.bang và Cap.bang
     đều đã mắc ở Giai đoạn 3. */
  const loi = [];
  const P = h => new Poly(h);
  if (!new PhanThuc(P([0, 2]), P([4])).bang(new PhanThuc(P([0, 1]), P([2])))) {
    loi.push('2x/4 và x/2 phải bằng nhau');
  }
  if (new PhanThuc(P([0, 1]), P([2])).bang(new PhanThuc(P([2]), P([0, 1])))) {
    loi.push('x/2 và 2/x không được coi là bằng nhau');
  }
  if (new PhanThuc(P([1, 1]), P([2])).bang(new PhanThuc(P([3, 1]), P([2])))) {
    loi.push('(x+1)/2 và (x+3)/2 chỉ khác ở tử, không được coi là bằng nhau');
  }
  return loi;
});

baiKiemTra('PhanThuc: chặn mẫu số bằng đa thức không', () => {
  if (typeof PhanThuc !== 'function') return ['thiếu kiểu PhanThuc'];
  const loi = [];
  let nem = false, thongBao = '';
  try {
    new PhanThuc(new Poly([1]), new Poly([0]));
  } catch (e) {
    if (e instanceof ReferenceError || e instanceof TypeError) {
      return ['PhanThuc hoặc phụ thuộc chưa gọi được: ' + e.message];
    }
    nem = true; thongBao = e.message;
  }
  if (!nem) loi.push('mẫu là đa thức không phải ném lỗi mà không ném');
  else if (thongBao.indexOf('mẫu') < 0) loi.push('thông báo "' + thongBao + '" không nói về mẫu số');
  return loi;
});

baiKiemTra('PhanThuc: chuoiHoa dùng dạng phẳng để soTrongChuoi thấy đủ số', () => {
  const loi = [];
  const s = chuoiHoa(new PhanThuc(new Poly([-4, 0, 1]), new Poly([2, 1])));
  if (s !== '(x^2-4)/(x+2)') loi.push('chuoiHoa cho ' + JSON.stringify(s));
  const so = soTrongChuoi(s);
  if (JSON.stringify(so) !== JSON.stringify([2, 4, 2])) {
    loi.push('soTrongChuoi("' + s + '") cho ' + JSON.stringify(so) + ', phải là [2,4,2]');
  }
  return loi;
});
```

Và một bài chỉ chạy trong trình duyệt:

```js
baiKiemTra('render: dungPhanTu dựng PhanThuc xếp chồng', () => {
  const loi = [];
  if (typeof document === 'undefined') return loi;
  const e = dungPhanTu(new PhanThuc(new Poly([-4, 0, 1]), new Poly([2, 1])));
  if (!e || e.nodeType !== 1 || e.className !== 'phan-so') {
    loi.push('phải cho ra phần tử class "phan-so", dùng lại CSS sẵn có');
    return loi;
  }
  const tu = e.querySelector('.tu'), mau = e.querySelector('.mau');
  if (!tu || !mau) { loi.push('thiếu .tu hoặc .mau'); return loi; }
  const TRU = '\u2212';
  if (tu.textContent !== 'x2 ' + TRU + ' 4') {
    loi.push('tử dựng ra ' + JSON.stringify(tu.textContent) + ', phải là "x2 ' + TRU + ' 4"');
  }
  if (mau.textContent !== 'x + 2') {
    loi.push('mẫu dựng ra ' + JSON.stringify(mau.textContent) + ', phải là "x + 2"');
  }
  if (!tu.querySelector('sup')) loi.push('số mũ trong tử phải nằm trong thẻ sup');
  if (e.textContent.indexOf('/') >= 0) loi.push('bản in còn dấu / — phân thức phải xếp chồng');
  return loi;
});
```

Chạy `node chay-test.js` — kỳ vọng **6 bài HỎNG** (bài `render:` tự thoát rỗng dưới Node nên xanh).

- [ ] **Step 2: Viết kiểu `PhanThuc`**

Đặt trong khối `[3]`, dưới `Can`:

```js
/* Tử và mẫu đều là Poly. KHÔNG tự rút gọn — rutGon() là hàm riêng, đúng như Frac.

   rutGon() chỉ xử lý hai trường hợp đơn giản: một vế chia hết cho vế kia, và ước chung của các hệ
   số. Rút gọn tổng quát cần phân tích đa thức thành nhân tử, việc ấy vượt phạm vi một kiểu giá trị.
   Ba bộ sinh dùng nó đều dựng ngược từ kết quả đã rút gọn nên không cần hơn. */
function PhanThuc(tu, mau) {
  if (!(tu instanceof Poly) || !(mau instanceof Poly)) {
    throw new Error('PhanThuc cần tử và mẫu đều là Poly');
  }
  if (mau.laKhong()) throw new Error('Phân thức có mẫu là đa thức không');
  this.kieu = 'phanThuc';
  this.tu = tu;
  this.mau = mau;
}

PhanThuc.prototype.nhan = function (k) {
  return new PhanThuc(this.tu.nhan(k.tu), this.mau.nhan(k.mau));
};

PhanThuc.prototype.chia = function (k) {
  if (k.tu.laKhong()) throw new Error('Chia cho phân thức bằng không');
  return new PhanThuc(this.tu.nhan(k.mau), this.mau.nhan(k.tu));
};

/* So theo tích chéo: a/b = c/d khi a·d = c·b. Đúng với mọi phân thức, không cần rút gọn trước. */
PhanThuc.prototype.bang = function (k) {
  return this.tu.nhan(k.mau).bang(k.tu.nhan(this.mau));
};

PhanThuc.prototype.rutGon = function () {
  let t = this.tu, m = this.mau;
  /* Bước 0: rút thừa số chung dạng x^k. Hệ số tự do bằng 0 ở CẢ hai vế nghĩa là cả hai chia hết
     cho x. Không có bước này thì 18x/12x rút thành 3x/2x chứ không phải 3/2 — vẫn đúng về giá trị
     nhưng không phải dạng mà học sinh lớp 8 được chấm là đã rút gọn. */
  while (t.hs.length > 1 && m.hs.length > 1 && t.hs[0] === 0 && m.hs[0] === 0) {
    t = new Poly(t.hs.slice(1));
    m = new Poly(m.hs.slice(1));
  }
  /* Bước 1: nếu một vế chia hết cho vế kia thì chia. Poly.chia ném lỗi khi hệ số không nguyên,
     nên bọc try/catch — không chia được thì bỏ qua, đó là ca thường gặp chứ không phải lỗi. */
  if (m.bac() >= 1 || m.hs[0] !== 1) {
    try {
      const kq = t.chia(m);
      if (kq.du.laKhong()) return new PhanThuc(kq.thuong, new Poly([1]));
    } catch (e) { /* không chia hết, đi tiếp */ }
  }
  /* Bước 2: rút ước chung của mọi hệ số. */
  let d = 0;
  for (const h of t.hs.concat(m.hs)) d = soHoc.ucln(d, Math.abs(h));
  if (d > 1) {
    t = new Poly(t.hs.map(h => h / d));
    m = new Poly(m.hs.map(h => h / d));
  }
  /* Bước 3: mẫu âm thì đổi dấu cả hai vế, để mẫu luôn có hệ số cao nhất dương. */
  if (m.hs[m.hs.length - 1] < 0) {
    t = new Poly(t.hs.map(h => -h));
    m = new Poly(m.hs.map(h => -h));
  }
  return new PhanThuc(t, m);
};

/* Dạng chuẩn tắc: mẫu bằng 1 thì chỉ còn tử; đa thức nhiều hạng tử thì bọc ngoặc. */
PhanThuc.prototype.chuoi = function () {
  const bocNeuCan = p => {
    const s = p.chuoi();
    return s.indexOf('+') > 0 || s.lastIndexOf('-') > 0 ? '(' + s + ')' : s;
  };
  if (this.mau.hs.length === 1 && this.mau.hs[0] === 1) return this.tu.chuoi();
  return bocNeuCan(this.tu) + '/' + bocNeuCan(this.mau);
};
```

Thêm nhánh vào `chuoiHoa`, cạnh nhánh `Can`:

```js
  if (pt instanceof PhanThuc) return pt.chuoi();
```

- [ ] **Step 3: Dựng phân thức xếp chồng**

Thêm nhánh vào `dungPhanTu` trong khối `[5]`, sau nhánh `Can`:

```js
  if (pt instanceof PhanThuc) {
    /* Dùng lại CSS .phan-so của Frac — đã đo: một phân thức xếp chồng có nhãn cho 12,96mm trên
       ngân sách 20mm, kể cả bậc 2 trên bậc 2, và không tràn ngang. */
    if (pt.mau.hs.length === 1 && pt.mau.hs[0] === 1) return dungPhanTu(pt.tu);
    const g = document.createElement('span');
    g.className = 'phan-so';
    const t = document.createElement('span');
    t.className = 'tu';
    t.appendChild(dungPhanTu(pt.tu));
    const m = document.createElement('span');
    m.className = 'mau';
    m.appendChild(dungPhanTu(pt.mau));
    g.appendChild(t); g.appendChild(m);
    return g;
  }
```

- [ ] **Step 4: Chạy test và đo khổ giấy**

Kỳ vọng: Node **336**, trình duyệt **391**.

Đo lại ba dạng đã nêu ở đầu task và xác nhận vẫn cho **12,96mm**. Nếu lệch, báo chỗ lệch.

- [ ] **Step 5: Chứng minh năm cơ chế đều cắn**

Trên **bản sao vứt đi**, năm phép, dán nguyên văn output:

1. Bỏ bước rút ước chung hệ số trong `rutGon` → bài rút gọn phải đỏ.
2. Trong `bang()`, so thẳng chuỗi thay vì tích chéo → bài `bang()` phải đỏ ở ca `2x/4` và `x/2`.
3. Trong `bang()`, chỉ so mẫu → bài `bang()` phải đỏ ở ca thứ ba.
4. Bỏ phép bọc ngoặc trong `chuoi()` → bài chuỗi phẳng phải đỏ.
5. Trong `dungPhanTu`, dựng dạng phẳng `tu/mau` thay vì xếp chồng → bài trình duyệt phải đỏ.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm kiểu PhanThuc: xếp chồng dùng lại CSS phan-so, so sánh theo tích chéo"
```

---

## Ghi chú chung cho Task 4–9

Nhịp TDD giống ba giai đoạn trước: đăng ký bộ sinh với `bienThe`, `cacNhan` và `batBien` **viết đầy đủ** nhưng thân `sinh` chỉ có `throw new Error('chưa làm')`, chạy để thấy đỏ, rồi mới viết thân.

**`batBien` là phương tiện kiểm chứng duy nhất.** Mỗi `batBien` phải kiểm **mọi cận** mà `sinh` có thể vi phạm, kể cả những cận trông hiển nhiên, và **mọi ràng buộc mà `sinh` tự đặt** — Giai đoạn 3 có hai lần một ràng buộc do `sinh` tự đặt mà `batBien` không canh, và cả hai lần đều lộ ra bằng phép so tính đối xứng với bộ sinh cùng dạng bên cạnh.

**Cận cứng, không vòng thử lại dựa vào xác suất.** Dựng tập hợp thỏa điều kiện rồi bốc đều, hoặc dùng phép biến đổi chỉ số. Nhánh không bao giờ chạy thì viết thành câu **ném lỗi**, không viết thành đề dự phòng.

**Mọi bộ sinh mới đều khai `cacNhan`** nếu đề có nhãn.

**Khóa lưu số nguyên hoặc danh sách hệ số** thì phải khai cờ `khoaKhongPhaiSoDe` và nới danh sách `duocPhep`; khi ấy `batBien` phải tự dựng lại chuỗi đề từ khóa rồi so với `de.noiDung` thật.

---

## Task 4: Lớp 8 — hằng đẳng thức và phân tích nhân tử

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[4]`, `[5]`, `[7]`

**Interfaces:**
- Consumes: `Poly`, `dangKy`
- Produces: dạng đáp án `kieu: 'nhanTu'`; `l8-hang-dang-thuc`, `l8-phan-tich-nhan-tu`

**Dạng đáp án `nhanTu`.** `l8-phan-tich-nhan-tu` cho đáp án là một **tích các nhân tử**, ví dụ `(x − 3)²` hay `(x − 2)(x + 5)`. Dùng dạng nhẹ theo khuôn `tapSo` và `thuaSo`: `{ kieu: 'nhanTu', cac: [[Poly, số mũ], …] }`.

- [ ] **Step 1: Dạng `nhanTu` và bài kiểm tra chuỗi chính xác**

Nhánh trong `chuoiHoa`, đặt cạnh nhánh `thuaSo`:

```js
  if (pt && pt.kieu === 'nhanTu') {
    return pt.cac.map(function (x) {
      const s = '(' + x[0].chuoi() + ')';
      return x[1] === 1 ? s : s + '^' + x[1];
    }).join('');
  }
```

Nhánh trong `dungPhanTu`, đặt cạnh nhánh `thuaSo`:

```js
  if (pt && pt.kieu === 'nhanTu') {
    const g = document.createElement('span');
    g.className = 'nhan-tu';
    for (const x of pt.cac) {
      g.appendChild(document.createTextNode('('));
      g.appendChild(dungPhanTu(x[0]));
      g.appendChild(document.createTextNode(')'));
      if (x[1] !== 1) {
        const m = document.createElement('sup');
        m.textContent = dinhDangSo(x[1]);
        g.appendChild(m);
      }
    }
    return g;
  }
```

Thêm `.nhan-tu sup` vào bộ chọn CSS của số mũ, thành `.luy-thua sup, .da-thuc sup, .nhan-tu sup`.

Bài kiểm tra **khẳng định chuỗi chính xác** — đây là quy tắc số 3 ở đầu kế hoạch:

```js
baiKiemTra('nhanTu: chuỗi đáp án chính xác', () => {
  const loi = [];
  const P = h => new Poly(h);
  const ca = [
    [[[P([-3, 1]), 2]], '(x-3)^2'],
    [[[P([-2, 1]), 1], [P([5, 1]), 1]], '(x-2)(x+5)'],
    [[[P([0, 1]), 1], [P([1, 1]), 2]], '(x)(x+1)^2']
  ];
  for (const [cac, s] of ca) {
    const co = chuoiHoa({ kieu: 'nhanTu', cac: cac });
    if (co !== s) loi.push('cho ' + JSON.stringify(co) + ', phải là ' + JSON.stringify(s));
  }
  return loi;
});
```

- [ ] **Step 2: Đăng ký hai bộ sinh với `batBien` đầy đủ, thân `sinh` để trống**

```js
/* ---- Lớp 8 ---- */

dangKy({
  id: 'l8-hang-dang-thuc', lop: 8, ten: 'Khai triển hằng đẳng thức', bienThe: 200,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Khai triển:'],
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.charAt(4); },
  cacNhom: ['c', 't', 'h'],
  batBien(kq) {
    /* c = (a+b)^2, t = (a-b)^2, h = (a+b)(a-b) — ba hằng đẳng thức đáng nhớ đầu tiên. */
    const m = kq.khoa.match(/^hdt ([cth]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (a < 1 || a > 9) return 'hệ số của x ngoài 1..9: ' + kq.khoa;
    if (b < 1 || b > 9) return 'hạng tử hằng ngoài 1..9: ' + kq.khoa;
    if (!(kq.dap instanceof Poly)) return 'đáp án phải là Poly';
    let mongDoi, cac;
    if (m[1] === 'c') {
      mongDoi = new Poly([b * b, 2 * a * b, a * a]);
      cac = [[new Poly([b, a]), 2]];
    } else if (m[1] === 't') {
      mongDoi = new Poly([b * b, -2 * a * b, a * a]);
      cac = [[new Poly([-b, a]), 2]];
    } else {
      mongDoi = new Poly([-b * b, 0, a * a]);
      cac = [[new Poly([b, a]), 1], [new Poly([-b, a]), 1]];
    }
    const mongDoiDe = chuoiHoa({ kieu: 'nhanTu', cac: cac });
    if (!kq.dap.bang(mongDoi)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + mongDoi.chuoi() + ')';
    }
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l8-phan-tich-nhan-tu', lop: 8, ten: 'Phân tích đa thức thành nhân tử', bienThe: 130,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Phân tích thành nhân tử:'],
  sinh(r) { throw new Error('chưa làm'); },
  /* charAt(5), KHÔNG phải charAt(4): tiền tố ở đây là "ptnt " dài 5 ký tự, còn của
     l8-hang-dang-thuc là "hdt " dài 4. Chép nhomKhoa từ bộ sinh bên cạnh mà quên đếm lại thì hàm
     trả về dấu cách ở mọi khóa, cả hai nhóm khai trong cacNhom cùng vắng mặt, và bài nhánh đỏ. */
  nhomKhoa(khoa) { return khoa.charAt(5); },
  cacNhom: ['b', 'h'],
  batBien(kq) {
    /* b = bình phương một hiệu hoặc tổng, h = hiệu hai bình phương. */
    const m = kq.khoa.match(/^ptnt ([bh]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (a < 1 || a > 9) return 'hệ số của x ngoài 1..9: ' + kq.khoa;
    if (b < 1 || b > 9) return 'hạng tử hằng ngoài 1..9: ' + kq.khoa;
    if (!kq.dap || kq.dap.kieu !== 'nhanTu') return 'đáp án phải có kiểu nhanTu';
    let de, mongDap;
    if (m[1] === 'b') {
      de = new Poly([b * b, -2 * a * b, a * a]);
      mongDap = [[new Poly([-b, a]), 2]];
    } else {
      de = new Poly([-b * b, 0, a * a]);
      mongDap = [[new Poly([b, a]), 1], [new Poly([-b, a]), 1]];
    }
    const mongChuoi = chuoiHoa({ kieu: 'nhanTu', cac: mongDap });
    const dapChuoi = chuoiHoa(kq.dap);
    if (dapChuoi !== mongChuoi) {
      return 'đáp án ' + dapChuoi + ' không khớp ' + kq.khoa + ' (phải là ' + mongChuoi + ')';
    }
    /* Nhân lại các nhân tử phải cho đúng đề — một con đường độc lập với phép dựng ở trên. */
    let tich = new Poly([1]);
    for (const x of kq.dap.cac) {
      for (let i = 0; i < x[1]; i++) tich = tich.nhan(x[0]);
    }
    if (!tich.bang(de)) return 'nhân lại các nhân tử cho ' + tich.chuoi() + ', không bằng đề ' + de.chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== de.chuoi()) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + de.chuoi() + '")';
    }
    return true;
  }
});
```

**Nhớ nới danh sách `duocPhep`** thêm cả hai id.

Phép kiểm "nhân lại các nhân tử" của `l8-phan-tich-nhan-tu` là con đường **độc lập** với phép dựng đáp án: nó dùng `Poly.nhan` để quay ngược về đề, nên nó bắt được cả trường hợp `mongDap` viết sai.

- [ ] **Step 3: Chạy để xác nhận đỏ**

```
node chay-test.js l8- > .superpowers/gd4-task4-red.txt 2>&1
```

Kỳ vọng **10 bài HỎNG**: hai bộ sinh × ba bài tự động, cộng hai bài nhánh, cộng hai bài nhãn. Bài `nhanTu` ở Step 1 đã xanh vì nhánh `chuoiHoa` viết cùng lúc với nó. Tự đếm lại và báo con số thật.

- [ ] **Step 4: Viết thân `sinh`**

`l8-hang-dang-thuc`:

```js
  sinh(r) {
    const loai = r.chon(['c', 't', 'h']);
    const a = r.nguyen(1, 9);
    const b = r.nguyen(1, 9);
    /* Dạng nhanTu dựng cả phần ĐỀ, không chỉ phần đáp án: không kiểu nào khác trong dự án in được
       "ngoặc mũ hai". LuyThua chỉ nhận cơ số là số, không nhận đa thức. */
    const cac = loai === 'h'
      ? [[new Poly([b, a]), 1], [new Poly([-b, a]), 1]]
      : [[new Poly([loai === 'c' ? b : -b, a]), 2]];
    const dap = loai === 'c' ? new Poly([b * b, 2 * a * b, a * a])
      : loai === 't' ? new Poly([b * b, -2 * a * b, a * a])
        : new Poly([-b * b, 0, a * a]);
    return {
      de: { nhan: 'Khai triển:', noiDung: [[{ kieu: 'nhanTu', cac: cac }]] },
      dap: dap,
      khoa: 'hdt ' + loai + ':' + a + ',' + b
    };
  },
```

`l8-phan-tich-nhan-tu`:

```js
  sinh(r) {
    const loai = r.nguyen(0, 1) === 0 ? 'b' : 'h';
    const a = r.nguyen(1, 9);
    const b = r.nguyen(1, 9);
    const de = loai === 'b'
      ? new Poly([b * b, -2 * a * b, a * a])
      : new Poly([-b * b, 0, a * a]);
    const dap = loai === 'b'
      ? { kieu: 'nhanTu', cac: [[new Poly([-b, a]), 2]] }
      : { kieu: 'nhanTu', cac: [[new Poly([b, a]), 1], [new Poly([-b, a]), 1]] };
    return {
      de: { nhan: 'Phân tích thành nhân tử:', noiDung: [[de]] },
      dap: dap,
      khoa: 'ptnt ' + loai + ':' + a + ',' + b
    };
  },
```

- [ ] **Step 5: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **347**, trình duyệt **404**.

Đo ca xấu nhất: `(9x + 9)²` khai triển cho `81x² + 162x + 81`, và đề của `l8-phan-tich-nhan-tu` là một đa thức bậc hai hệ số ba chữ số. Tham chiếu: một dòng đa thức có nhãn khoảng 8,5mm, ngân sách 20mm.

- [ ] **Step 6: Chứng minh ba phép kiểm đều cắn**

Trên **bản sao vứt đi**, ba phép, dán nguyên văn output:

1. Trong `sinh` của `l8-hang-dang-thuc` nhánh `t`, dùng `+2ab` thay vì `−2ab` trong đáp án → `bất biến` phải đỏ.
2. Trong `sinh` của `l8-phan-tich-nhan-tu`, đổi một nhân tử thành `new Poly([b, a])` cho nhánh `b` → phép kiểm "nhân lại các nhân tử" phải đỏ.
3. Ép `loai` luôn là `'c'` ở `l8-hang-dang-thuc` → bài nhánh phải đỏ với thông báo về `cacNhom`, nêu hai nhóm vắng mặt.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm dạng nhanTu và 2 bộ sinh hằng đẳng thức, phân tích nhân tử lớp 8"
```

---

## Task 5: Lớp 8 — ba bộ sinh phân thức

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `PhanThuc` (Task 3), `Poly`, `dangKy`
- Produces: `l8-rut-gon-phan-thuc`, `l8-cong-tru-phan-thuc`, `l8-nhan-chia-phan-thuc`

**Cả ba mang cờ `khoaKhongPhaiSoDe`** vì khóa lưu danh sách hệ số. **Nhớ nới `duocPhep`** thêm cả ba id.

**Cả ba dựng ngược từ kết quả đã rút gọn**, nên `PhanThuc.rutGon()` chỉ cần xử lý hai trường hợp đơn giản như đã nêu ở Task 3.

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l8-rut-gon-phan-thuc', lop: 8, ten: 'Rút gọn phân thức', bienThe: 70,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Rút gọn:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Khóa lưu a và b của hiệu hai bình phương: đề là (a^2x^2 - b^2)/(ax + b), đáp án là ax - b. */
    const m = kq.khoa.match(/^rgpt:(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[1]), b = Number(m[2]);
    if (a < 1 || a > 9) return 'hệ số của x ngoài 1..9: ' + kq.khoa;
    if (b < 1 || b > 9) return 'hạng tử hằng ngoài 1..9: ' + kq.khoa;
    if (!(kq.dap instanceof Poly)) return 'đáp án phải là Poly';
    if (!kq.dap.bang(new Poly([-b, a]))) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + new Poly([-b, a]).chuoi() + ')';
    }
    const tu = new Poly([-b * b, 0, a * a]);
    const mau = new Poly([b, a]);
    const mongDoiDe = new PhanThuc(tu, mau).chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    /* Rút gọn đề bằng chính PhanThuc.rutGon phải cho lại đáp án — con đường độc lập. */
    const rg = new PhanThuc(tu, mau).rutGon();
    if (!rg.bang(new PhanThuc(kq.dap, new Poly([1])))) {
      return 'rút gọn đề cho ' + rg.chuoi() + ', không khớp đáp án ' + kq.dap.chuoi();
    }
    return true;
  }
});

dangKy({
  id: 'l8-cong-tru-phan-thuc', lop: 8, ten: 'Cộng, trừ phân thức', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Tính:'],
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('ctpt+') === 0 ? 'cong' : 'tru'; },
  cacNhom: ['cong', 'tru'],
  batBien(kq) {
    /* Khóa lưu bốn số: tử1, mẫu1 là hằng, tử2, mẫu2 là hằng — hai phân thức mẫu bậc nhất khác nhau.
       Dạng đề: p/(x+m) ± q/(x+n). */
    const m = kq.khoa.match(/^ctpt([+-]):(-?\d+),(-?\d+),(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const p = Number(m[2]), mm = Number(m[3]), q = Number(m[4]), nn = Number(m[5]);
    if (p < 1 || p > 9 || q < 1 || q > 9) return 'tử số ngoài 1..9: ' + kq.khoa;
    if (mm < 1 || mm > 9 || nn < 1 || nn > 9) return 'hạng tử hằng của mẫu ngoài 1..9: ' + kq.khoa;
    if (mm === nn) return 'hai mẫu giống nhau, đề không luyện được quy đồng: ' + kq.khoa;
    if (!(kq.dap instanceof PhanThuc)) return 'đáp án phải là PhanThuc';
    const A = new PhanThuc(new Poly([p]), new Poly([mm, 1]));
    const B = new PhanThuc(new Poly([q]), new Poly([nn, 1]));
    /* Cộng hai phân thức bằng quy đồng: a/b ± c/d = (ad ± cb)/(bd). */
    const tu = m[1] === '+'
      ? A.tu.nhan(B.mau).cong(B.tu.nhan(A.mau))
      : A.tu.nhan(B.mau).tru(B.tu.nhan(A.mau));
    const mongDoi = new PhanThuc(tu, A.mau.nhan(B.mau));
    if (!kq.dap.bang(mongDoi)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + mongDoi.chuoi() + ')';
    }
    const mongDoiDe = A.chuoi() + (m[1] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + B.chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l8-nhan-chia-phan-thuc', lop: 8, ten: 'Nhân, chia phân thức', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Tính:'],
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('ncpt x') === 0 ? 'nhan' : 'chia'; },
  cacNhom: ['nhan', 'chia'],
  batBien(kq) {
    /* Dạng đề: (ax)/b × c/(dx) hoặc (ax)/b : (dx)/c — đơn thức trên hằng. */
    const m = kq.khoa.match(/^ncpt ([x:]):(-?\d+),(-?\d+),(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]), c = Number(m[4]), d = Number(m[5]);
    for (const x of [a, b, c, d]) {
      if (x < 1 || x > 9) return 'hệ số ngoài 1..9: ' + kq.khoa;
    }
    if (!(kq.dap instanceof PhanThuc)) return 'đáp án phải là PhanThuc';
    const A = new PhanThuc(new Poly([0, a]), new Poly([b]));
    const B = m[1] === 'x'
      ? new PhanThuc(new Poly([c]), new Poly([0, d]))
      : new PhanThuc(new Poly([0, d]), new Poly([c]));
    const mongDoi = m[1] === 'x' ? A.nhan(B) : A.chia(B);
    if (!kq.dap.bang(mongDoi)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + mongDoi.chuoi() + ')';
    }
    if (kq.dap.mau.hs[kq.dap.mau.hs.length - 1] < 0) {
      return 'mẫu đáp án có hệ số cao nhất âm, phải rút gọn dấu: ' + kq.dap.chuoi();
    }
    /* `sinh` tự đặt ràng buộc "đáp án đã rút gọn", nên batBien PHẢI canh nó — nếu không thì bỏ
       .rutGon() khỏi sinh vẫn xanh sạch. Phép kiểm bang() ở trên không thay được: nó so bằng tích
       chéo nên 18x/12x "bằng" 3/2. Và phép kiểm mẫu âm ngay trên cũng không thay được: mọi hệ số
       ở bộ này đều lấy trong 1..9 nên mẫu không bao giờ âm — đó là một câu lệnh không bao giờ
       chạy tới nhánh return, giữ lại chỉ để chặn hồi quy nếu miền hệ số được nới về sau. */
    if (kq.dap.chuoi() !== kq.dap.rutGon().chuoi()) {
      return 'đáp án ' + kq.dap.chuoi() + ' chưa rút gọn, phải là ' + kq.dap.rutGon().chuoi();
    }
    const mongDoiDe = A.chuoi() + (m[1] === 'x' ? ' ' + DAU_NHAN + ' ' : ' : ') + B.chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

- [ ] **Step 2: Chạy để xác nhận đỏ**

Kỳ vọng **14 bài HỎNG**: ba bộ sinh × ba bài tự động, cộng hai bài nhánh, cộng ba bài nhãn. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

```js
  /* l8-rut-gon-phan-thuc */
  sinh(r) {
    const a = r.nguyen(1, 9);
    const b = r.nguyen(1, 9);
    const tu = new Poly([-b * b, 0, a * a]);
    const mau = new Poly([b, a]);
    return {
      de: { nhan: 'Rút gọn:', noiDung: [[new PhanThuc(tu, mau)]] },
      dap: new Poly([-b, a]),
      khoa: 'rgpt:' + a + ',' + b
    };
  },
```

```js
  /* l8-cong-tru-phan-thuc — hai mẫu phải khác nhau, dùng vòng dịch chỉ số chứ không thử lại */
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    const p = r.nguyen(1, 9);
    const q = r.nguyen(1, 9);
    const mm = r.nguyen(1, 9);
    let nn = r.nguyen(1, 8);
    if (nn >= mm) nn++;
    const A = new PhanThuc(new Poly([p]), new Poly([mm, 1]));
    const B = new PhanThuc(new Poly([q]), new Poly([nn, 1]));
    const tu = cong
      ? A.tu.nhan(B.mau).cong(B.tu.nhan(A.mau))
      : A.tu.nhan(B.mau).tru(B.tu.nhan(A.mau));
    return {
      de: { nhan: 'Tính:', noiDung: [[A, cong ? ' + ' : ' ' + DAU_TRU + ' ', B]] },
      dap: new PhanThuc(tu, A.mau.nhan(B.mau)),
      khoa: 'ctpt' + (cong ? '+' : '-') + ':' + p + ',' + mm + ',' + q + ',' + nn
    };
  },
```

`nn` bốc trong `1..8` rồi dịch lên nếu trùng `mm` — cận cứng, không thử lại, và cho đúng 8 giá trị khác `mm`.

```js
  /* l8-nhan-chia-phan-thuc */
  sinh(r) {
    const nhan = r.nguyen(0, 1) === 0;
    const a = r.nguyen(1, 9), b = r.nguyen(1, 9), c = r.nguyen(1, 9), d = r.nguyen(1, 9);
    const A = new PhanThuc(new Poly([0, a]), new Poly([b]));
    const B = nhan
      ? new PhanThuc(new Poly([c]), new Poly([0, d]))
      : new PhanThuc(new Poly([0, d]), new Poly([c]));
    return {
      de: { nhan: 'Tính:', noiDung: [[A, nhan ? ' ' + DAU_NHAN + ' ' : ' : ', B]] },
      dap: (nhan ? A.nhan(B) : A.chia(B)).rutGon(),
      khoa: 'ncpt ' + (nhan ? 'x' : ':') + ':' + a + ',' + b + ',' + c + ',' + d
    };
  },
```

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **361**, trình duyệt **421**.

**Đo cả ba dạng.** Số tham chiếu đã đo ở Task 3: một phân thức xếp chồng có nhãn cho **12,96mm**, hai phân thức cộng dấu cũng **12,96mm**. Nếu số bạn đo lệch xa, báo chỗ lệch.

- [ ] **Step 5: Chứng minh bốn phép kiểm đều cắn**

Trên **bản sao vứt đi**, bốn phép, dán nguyên văn output:

1. Trong `sinh` của `l8-rut-gon-phan-thuc`, đổi mẫu thành `new Poly([-b, a])` → phép kiểm "rút gọn đề cho lại đáp án" phải đỏ.
2. Trong `sinh` của `l8-cong-tru-phan-thuc`, bỏ phép dịch `nn` → `batBien` phải đỏ với thông báo `hai mẫu giống nhau`.
3. Trong `sinh` của `l8-nhan-chia-phan-thuc`, bỏ `.rutGon()` khỏi đáp án → `batBien` phải đỏ với `chưa rút gọn`.
4. Ép `cong` luôn `true` ở `l8-cong-tru-phan-thuc` → bài nhánh phải đỏ.

Phép thứ ba là phép quan trọng nhất của task, vì nó canh một ràng buộc mà **`sinh` tự đặt** — Giai đoạn 3 có hai lần một ràng buộc như vậy trôi qua không ai canh. Nếu nó **không** đỏ thì phép kiểm `chưa rút gọn` đang vô dụng; báo lại thay vì bỏ qua.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 3 bộ sinh phân thức lớp 8"
```

---

## Task 6: Lớp 8 — phương trình và hàm bậc nhất

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Frac`, `Poly`, `dangKy`
- Produces: `l8-pt-bac-nhat`, `l8-ham-bac-nhat`

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l8-pt-bac-nhat', lop: 8, ten: 'Giải phương trình bậc nhất một ẩn', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Giải phương trình:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Khóa lưu bốn hệ số của ax + b = cx + d. Dựng ngược từ nghiệm nguyên nên nghiệm luôn nguyên. */
    const m = kq.khoa.match(/^ptbn:(-?\d+),(-?\d+),(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[1]), b = Number(m[2]), c = Number(m[3]), d = Number(m[4]);
    if (a === c) return 'hai vế cùng hệ số x, phương trình không bậc nhất: ' + kq.khoa;
    if (Math.abs(a) > 9 || Math.abs(c) > 9) return 'hệ số của x vượt 9: ' + kq.khoa;
    if (Math.abs(b) > 99 || Math.abs(d) > 99) return 'hạng tử hằng vượt 99: ' + kq.khoa;
    if ((d - b) % (a - c) !== 0) return 'nghiệm không nguyên: ' + kq.khoa;
    const nghiem = (d - b) / (a - c);
    if (kq.dap !== nghiem) return 'đáp án ' + kq.dap + ' không khớp nghiệm ' + nghiem;
    if (Math.abs(nghiem) > 20) return 'nghiệm ' + nghiem + ' vượt 20 về trị tuyệt đối';
    if (nghiem === 0) return 'nghiệm bằng 0, đề mất ý nghĩa luyện tập: ' + kq.khoa;
    const mongDoiDe = new Poly([b, a]).chuoi() + ' = ' + new Poly([d, c]).chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l8-ham-bac-nhat', lop: 8, ten: 'Hàm số bậc nhất', bienThe: 400,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Không mang cờ: khóa lưu đúng ba số a, b, x và đề in ra cũng đúng ba số ấy theo thứ tự. */
    const p = kq.khoa.replace('hbn:', '').split(',').map(Number);
    if (p.length !== 3) return 'khóa sai dạng: ' + kq.khoa;
    const [a, b, x] = p;
    if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(x)) return 'khóa sai dạng: ' + kq.khoa;
    /* a bắt đầu từ 2 chứ không phải 1, và đó là ràng buộc BẮT BUỘC chứ không phải chọn cho đẹp:
       Poly.chuoi() bỏ hệ số 1, nên với a = 1 đề in ra "y = x + 5" mất hẳn chữ số 1 trong khi khóa
       vẫn ghi nó. Bộ này KHÔNG mang cờ khoaKhongPhaiSoDe nên bài "đề in ra khớp số với khóa" áp
       cho nó, và mọi hạt có a = 1 sẽ đỏ. */
    if (a < 2 || a > 9) return 'hệ số góc ngoài 2..9: ' + kq.khoa;
    if (b < -9 || b > 9 || b === 0) return 'hệ số tự do ngoài −9..9 hoặc bằng 0: ' + kq.khoa;
    if (x < -9 || x > 9 || x === 0) return 'giá trị x ngoài −9..9 hoặc bằng 0: ' + kq.khoa;
    if (kq.dap !== a * x + b) return 'đáp án ' + kq.dap + ' không khớp ' + (a * x + b);
    return true;
  }
});
```

**Nhớ nới `duocPhep`** thêm `'l8-pt-bac-nhat'` — chỉ bộ này, `l8-ham-bac-nhat` không mang cờ.

- [ ] **Step 2: Chạy để xác nhận đỏ**

Kỳ vọng **7 bài HỎNG**: `l8-pt-bac-nhat` ba bài tự động cộng một bài nhãn là 4; `l8-ham-bac-nhat` có bốn bài tự động nhưng bài đối chiếu khóa–đề *đạt trống rỗng* ở bước đỏ (nó `continue` khi `sinh` ném), nên chỉ 3 đỏ, và nó không có nhãn. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

```js
  /* l8-pt-bac-nhat — dựng ngược từ nghiệm nguyên */
  sinh(r) {
    const a = r.nguyen(2, 9);
    let c = r.nguyen(1, 8);
    if (c >= a) c++;               /* c khác a — cận cứng, không thử lại */
    const b = r.nguyen(-9, 9);
    /* d suy ra từ nghiệm: a·n + b = c·n + d  =>  d = (a − c)·n + b.
       Cận của d là |a − c|·|n| + |b| ≤ 90 + 9 = 99, khớp đúng cận mà batBien kiểm — nên phải chặn
       nghiệm theo |a − c| TRƯỚC khi bốc, chứ không bốc nghiệm rồi hy vọng d vừa. */
    const gh = Math.min(20, Math.floor(90 / Math.abs(a - c)));
    let nghiem = r.nguyen(-gh, gh - 1);
    if (nghiem >= 0) nghiem++;     /* nghiệm khác 0 — cận cứng */
    const d = (a - c) * nghiem + b;
    return {
      de: { nhan: 'Giải phương trình:', noiDung: [[new Poly([b, a]), ' = ', new Poly([d, c])]] },
      dap: nghiem,
      khoa: 'ptbn:' + a + ',' + b + ',' + c + ',' + d
    };
  },
```

Hai phép dịch chỉ số ở đây thay cho hai vòng thử lại: `c` khác `a`, và `nghiem` khác 0. `|a − c|` lớn nhất là 8 nên `gh` nhỏ nhất là 11 — khoảng bốc không bao giờ rỗng.

**Không gian khóa** trên 20 000; đo thật trên 1000 hạt cho **988** khóa khác nhau, thừa xa ngưỡng 400.

```js
  /* l8-ham-bac-nhat */
  sinh(r) {
    const a = r.nguyen(2, 9);      /* KHÔNG lấy 1 — xem lời chú trong batBien */
    let b = r.nguyen(-9, 8);
    if (b >= 0) b++;               /* b khác 0 */
    let x = r.nguyen(-9, 8);
    if (x >= 0) x++;               /* x khác 0 */
    return {
      de: {
        nhan: null,
        noiDung: [['y = ', new Poly([b, a]), ', tính y khi x = ' + inSoCoDauKhongNgoac(x)]]
      },
      dap: a * x + b,
      khoa: 'hbn:' + a + ',' + b + ',' + x
    };
  },
```

**`l8-ham-bac-nhat` không mang cờ**, nên bài `'đề in ra khớp số với khóa'` áp cho nó, và đây là chỗ đã chặn hẳn một task ở Giai đoạn 3. Đối chiếu bằng tay trước khi chạy: khóa `hbn:3,-5,4` cho `[3, 5, 4]` — `soTrongChuoi` khớp `\d+` nên nó bỏ dấu trừ. Đề in `y = 3x−5, tính y khi x = 4` cũng cho `[3, 5, 4]`. Khớp.

Với `a = 1` thì `Poly.chuoi()` bỏ hệ số, đề thành `y = x−5, …` cho `[5, 4]` trong khi khóa vẫn có `[1, 5, 4]` — đỏ ở **mọi** hạt có `a = 1`. Vì thế `a` bắt đầu từ 2. **Không gian khóa** còn `8 × 18 × 18 = 2592`; đo thật cho **835** khóa khác nhau trên 1000 hạt, thừa xa ngưỡng 400.

`noiDung` truyền thẳng đối tượng `Poly` chứ không truyền `Poly.chuoi()`: chuỗi phẳng dùng dấu trừ ASCII, còn `dungPhanTu` mới dựng `−` (U+2212) đúng ký hiệu SGK.

- [ ] **Step 4: Chạy cả hai bộ test**

Kỳ vọng: Node **369**, trình duyệt **431**.

- [ ] **Step 5: Chứng minh ba phép kiểm đều cắn**

1. Trong `sinh` của `l8-pt-bac-nhat`, bỏ phép dịch `c` → `batBien` phải đỏ với `hai vế cùng hệ số x`.
2. Đổi `d` thành `d + 1` → `batBien` phải đỏ với `nghiệm không nguyên` hoặc đáp án không khớp.
3. Trong `sinh` của `l8-ham-bac-nhat`, bỏ phép dịch `x` → `batBien` phải đỏ với `giá trị x … bằng 0`.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 2 bộ sinh phương trình và hàm bậc nhất lớp 8, hoàn tất lớp 8"
```

---

## Task 7: Lớp 9 — ba bộ sinh căn thức

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Can` (Task 2), `dangKy`
- Produces: `l9-rut-gon-can`, `l9-truc-can-thuc`, `l9-can-bac-ba`

**Đây là ba bộ sinh đầu tiên phát ra `Can`**, nên chúng là phép thử thật của Task 2.

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
/* ---- Lớp 9 ---- */

dangKy({
  id: 'l9-rut-gon-can', lop: 9, ten: 'Rút gọn căn thức bậc hai', bienThe: 200,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('rgc+') === 0 ? 'cong' : 'tru'; },
  cacNhom: ['cong', 'tru'],
  batBien(kq) {
    /* Khóa lưu căn số gốc và hai hệ số: đề là h1·can(c) ± h2·can(c) sau khi rút, tức
       can(h1^2·c) ± can(h2^2·c). Cùng căn số nên cộng trừ được. */
    const m = kq.khoa.match(/^rgc([+-]):(\d+),(\d+),(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const c = Number(m[2]), h1 = Number(m[3]), h2 = Number(m[4]);
    if (c < 2 || c > 15) return 'căn số ngoài 2..15: ' + kq.khoa;
    if (h1 < 1 || h1 > 9 || h2 < 1 || h2 > 9) return 'hệ số ngoài 1..9: ' + kq.khoa;
    const cp = Math.round(Math.sqrt(c));
    if (cp * cp === c) return 'căn số ' + c + ' là số chính phương, đề không luyện được rút gọn';
    if (!(kq.dap instanceof Can)) return 'đáp án phải là Can';
    const mongDoi = new Can(m[1] === '+' ? h1 + h2 : h1 - h2, c);
    if (!kq.dap.bang(mongDoi)) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa + ' (phải là ' + mongDoi.chuoi() + ')';
    }
    if (kq.dap.heSo < 0) return 'đáp án âm ' + kq.dap.chuoi() + ' — nhánh trừ phải cho hệ số thứ nhất lớn hơn';
    const mongDoiDe = new Can(1, h1 * h1 * c).chuoi()
      + (m[1] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + new Can(1, h2 * h2 * c).chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l9-truc-can-thuc', lop: 9, ten: 'Trục căn thức ở mẫu', bienThe: 80,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Trục căn thức ở mẫu:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Khóa lưu tử và căn số của mẫu: đề là t/can(c), đáp án là (t/c)·can(c) sau khi trục. */
    const m = kq.khoa.match(/^tct:(\d+),(\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const t = Number(m[1]), c = Number(m[2]);
    if (c < 2 || c > 15) return 'căn số ngoài 2..15: ' + kq.khoa;
    const cp = Math.round(Math.sqrt(c));
    if (cp * cp === c) return 'căn số ' + c + ' là số chính phương, không cần trục';
    if (t % c !== 0) return 'tử ' + t + ' không chia hết cho căn số ' + c + ', đáp án sẽ không nguyên';
    if (t < c || t > 9 * c) return 'tử ngoài khoảng cho phép: ' + kq.khoa;
    if (!(kq.dap instanceof Can)) return 'đáp án phải là Can';
    if (!kq.dap.bang(new Can(t / c, c))) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    }
    const mongDoiDe = dinhDangSo(t) + '/' + new Can(1, c).chuoi();
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l9-can-bac-ba', lop: 9, ten: 'Căn bậc ba', bienThe: 300,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.indexOf('cbb+') === 0 ? 'cong' : 'tru'; },
  cacNhom: ['cong', 'tru'],
  batBien(kq) {
    /* Dựng ngược từ hai căn bậc ba nguyên nên không cần kiểu Can — đáp án là số nguyên. */
    const m = kq.khoa.match(/^cbb([+-]):(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]);
    if (Math.abs(a) < 2 || Math.abs(a) > 9) return 'căn bậc ba thứ nhất ngoài 2..9 về trị tuyệt đối: ' + kq.khoa;
    if (Math.abs(b) < 2 || Math.abs(b) > 9) return 'căn bậc ba thứ hai ngoài 2..9 về trị tuyệt đối: ' + kq.khoa;
    const mongDoi = m[1] === '+' ? a + b : a - b;
    if (kq.dap !== mongDoi) return 'đáp án ' + kq.dap + ' không khớp ' + kq.khoa;
    const CBB = '\u221b';
    const inCan = n => CBB + (n < 0 ? '(' + DAU_TRU + dinhDangSo(-n * n * n) + ')' : dinhDangSo(n * n * n));
    const mongDoiDe = inCan(a) + (m[1] === '+' ? ' + ' : ' ' + DAU_TRU + ' ') + inCan(b);
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Nhớ nới `duocPhep`** thêm cả ba id.

**`∛` (U+221B) là ký tự mới trong dự án.** Step 4 đòi đo cả chiều cao và bề rộng, vì nếu phông của dải giấy không có nó thì trình duyệt thay bằng phông khác.

- [ ] **Step 2: Chạy để xác nhận đỏ**

Kỳ vọng **12 bài HỎNG**: ba bộ sinh × ba bài tự động, cộng hai bài nhánh, cộng một bài nhãn. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

```js
  /* l9-rut-gon-can — bốc căn số KHÔNG chính phương từ danh sách tính sẵn */
  sinh(r) {
    const c = r.chon(L9_CAN_KHONG_CHINH_PHUONG);
    const cong = r.nguyen(0, 1) === 0;
    let h1, h2;
    if (cong) { h1 = r.nguyen(1, 9); h2 = r.nguyen(1, 9); }
    else { h2 = r.nguyen(1, 8); h1 = r.nguyen(h2 + 1, 9); }
    return {
      de: {
        nhan: null,
        noiDung: [[new Can(1, h1 * h1 * c), cong ? ' + ' : ' ' + DAU_TRU + ' ', new Can(1, h2 * h2 * c)]]
      },
      dap: new Can(cong ? h1 + h2 : h1 - h2, c),
      khoa: 'rgc' + (cong ? '+' : '-') + ':' + c + ',' + h1 + ',' + h2
    };
  },
```

Nhánh trừ bốc `h2` trước rồi `h1` lớn hơn — cận cứng, hiệu luôn dương.

Danh sách căn số, đặt trong khối `[4]` trên ba `dangKy`:

```js
/* Mọi số trong 2..15 KHÔNG phải số chính phương. Tính ra từ chính điều kiện, không viết tay. */
const L9_CAN_KHONG_CHINH_PHUONG = (function () {
  const ds = [];
  for (let c = 2; c <= 15; c++) {
    const cp = Math.round(Math.sqrt(c));
    if (cp * cp !== c) ds.push(c);
  }
  return ds;
})();
```

**Không gian khóa:** danh sách có **12** phần tử (2..15 bỏ 4 và 9); nhánh cộng cho `12 × 9 × 9 = 972` khóa, nhánh trừ cho `12 × 36 = 432`, tổng 1404. Đo thật trên 1000 hạt cho **658** khóa khác nhau — thừa xa ngưỡng 200.

```js
  /* l9-truc-can-thuc */
  sinh(r) {
    const c = r.chon(L9_CAN_KHONG_CHINH_PHUONG);
    const k = r.nguyen(1, 9);
    const t = k * c;
    /* Truyền thẳng đối tượng Can, KHÔNG truyền Can.chuoi(): chuỗi phẳng cho "can3" còn dungPhanTu
       mới dựng "√3". Ghép chuỗi ở đây là cách in ra "6/can3" trên giấy. */
    return {
      de: { nhan: 'Trục căn thức ở mẫu:', noiDung: [[dinhDangSo(t) + '/', new Can(1, c)]] },
      dap: new Can(k, c),
      khoa: 'tct:' + t + ',' + c
    };
  },
```

**Không gian khóa** chỉ 12 căn số × 9 bội = **108**, đo thật cũng đúng 108, nên ngưỡng đã đặt ở `80`. Đây là bộ sinh chật nhất của Task 7.

```js
  /* l9-can-bac-ba — dựng ngược từ hai căn nguyên, có thể âm */
  sinh(r) {
    const cong = r.nguyen(0, 1) === 0;
    const a = r.nguyen(2, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const b = r.nguyen(2, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const CBB = '\u221b';
    const inCan = n => CBB + (n < 0 ? '(' + DAU_TRU + dinhDangSo(-n * n * n) + ')' : dinhDangSo(n * n * n));
    return {
      de: { nhan: null, noiDung: [inCan(a) + (cong ? ' + ' : ' ' + DAU_TRU + ' ') + inCan(b)] },
      dap: cong ? a + b : a - b,
      khoa: 'cbb' + (cong ? '+' : '-') + ':' + a + ',' + b
    };
  },
```

**`l9-can-bac-ba` mang cờ nhưng đề và khóa lưu số khác nhau** — khóa lưu `a` và `b` (căn bậc ba) còn đề in `a³` và `b³`. Đó chính là lý do nó cần cờ.

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **381**, trình duyệt **446**.

**Đo cả chiều cao lẫn bề rộng cho `l9-can-bac-ba`** — đề dài nhất của nó là `∛(−729) − ∛(−729)`, và `∛` là ký tự mới. Tham chiếu: một dòng chữ thường 4,23mm, dải chứa khoảng 23 ký tự mỗi dòng.

- [ ] **Step 5: Chứng minh bốn phép kiểm đều cắn**

1. Trong `sinh` của `l9-rut-gon-can`, bốc `c` thẳng trong `2..15` → `batBien` phải đỏ với `là số chính phương` ở các hạt cho `c` chính phương.
2. Trong `sinh` của `l9-rut-gon-can` nhánh trừ, bốc `h1` và `h2` độc lập → `batBien` phải đỏ với `đáp án âm`.
3. Trong `sinh` của `l9-truc-can-thuc`, đổi `t` thành `t + 1` → `batBien` phải đỏ với `không chia hết`.
4. Ép `cong` luôn `true` ở `l9-can-bac-ba` → bài nhánh phải đỏ.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 3 bộ sinh căn thức lớp 9"
```

---

## Task 8: Lớp 9 — hệ phương trình, phương trình bậc hai, Vi-ét

**Files:** Modify `math-on-receipt.html` — khối `[4]`

**Interfaces:**
- Consumes: `Cap` (Giai đoạn 3), dạng `tapSo` (Giai đoạn 1), `Poly`, `dangKy`
- Produces: `l9-he-pt`, `l9-pt-bac-hai`, `l9-viet`

**Cả ba dựng ngược từ nghiệm nguyên**, nên nghiệm luôn nguyên và `tapSo` dùng được.

- [ ] **Step 1: Đăng ký với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l9-he-pt', lop: 9, ten: 'Giải hệ hai phương trình bậc nhất hai ẩn', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Giải hệ:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Khóa lưu hai nghiệm và bốn hệ số: a1·x + b1·y = c1 ; a2·x + b2·y = c2. */
    const m = kq.khoa.match(/^hpt:(-?\d+),(-?\d+),(-?\d+),(-?\d+),(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const x = Number(m[1]), y = Number(m[2]);
    const a1 = Number(m[3]), b1 = Number(m[4]), a2 = Number(m[5]), b2 = Number(m[6]);
    if (Math.abs(x) > 9 || Math.abs(y) > 9) return 'nghiệm vượt 9 về trị tuyệt đối: ' + kq.khoa;
    for (const h of [a1, b1, a2, b2]) {
      if (h === 0) return 'hệ số bằng 0 làm hệ suy biến: ' + kq.khoa;
      if (Math.abs(h) > 9) return 'hệ số vượt 9 về trị tuyệt đối: ' + kq.khoa;
    }
    const dinhThuc = a1 * b2 - a2 * b1;
    if (dinhThuc === 0) return 'định thức bằng 0, hệ không có nghiệm duy nhất: ' + kq.khoa;
    if (!(kq.dap instanceof Cap)) return 'đáp án phải là Cap';
    if (!kq.dap.bang(new Cap(x, y))) {
      return 'đáp án ' + kq.dap.chuoi() + ' không khớp ' + kq.khoa;
    }
    const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
    /* Hai vế dựng bằng CHÍNH hàm mà sinh dùng — chép mã sang đây là cách chắc chắn để hai bên lệch
       nhau về sau. de.noiDung có hai dòng, một phương trình mỗi dòng, nên join('') không cần dấu
       ngăn: mỗi dòng đã là một phương trình trọn vẹn. */
    const mongDoiDe = l9VePt(a1, b1, c1) + l9VePt(a2, b2, c2);
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l9-pt-bac-hai', lop: 9, ten: 'Giải phương trình bậc hai', bienThe: 140,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Giải phương trình:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Khóa lưu hai nghiệm. Đề là x^2 − (n1+n2)·x + n1·n2 = 0, dựng ngược nên nghiệm luôn nguyên. */
    const m = kq.khoa.match(/^ptbh:(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const n1 = Number(m[1]), n2 = Number(m[2]);
    if (Math.abs(n1) > 9 || Math.abs(n2) > 9) return 'nghiệm vượt 9 về trị tuyệt đối: ' + kq.khoa;
    if (n1 > n2) return 'hai nghiệm phải ghi theo thứ tự tăng dần trong khóa: ' + kq.khoa;
    if (!kq.dap || kq.dap.kieu !== 'tapSo') return 'đáp án phải có kiểu tapSo';
    const mong = n1 === n2 ? [n1] : [n1, n2];
    if (kq.dap.cac.join(',') !== mong.join(',')) {
      return 'đáp án [' + kq.dap.cac.join(',') + '] sai, phải là [' + mong.join(',') + ']';
    }
    const de = new Poly([n1 * n2, -(n1 + n2), 1]);
    const mongDoiDe = de.chuoi() + ' = 0';
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l9-viet', lop: 9, ten: 'Định lý Vi-ét — tìm hai số', bienThe: 40,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Tìm hai số:'],
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    const m = kq.khoa.match(/^viet:(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const n1 = Number(m[1]), n2 = Number(m[2]);
    if (n1 < 1 || n1 > 9 || n2 < 1 || n2 > 9) return 'hai số ngoài 1..9: ' + kq.khoa;
    if (n1 > n2) return 'hai số phải ghi theo thứ tự tăng dần trong khóa: ' + kq.khoa;
    if (!kq.dap || kq.dap.kieu !== 'tapSo') return 'đáp án phải có kiểu tapSo';
    const mong = n1 === n2 ? [n1] : [n1, n2];
    if (kq.dap.cac.join(',') !== mong.join(',')) {
      return 'đáp án [' + kq.dap.cac.join(',') + '] sai, phải là [' + mong.join(',') + ']';
    }
    const mongDoiDe = 'tổng ' + dinhDangSo(n1 + n2) + ', tích ' + dinhDangSo(n1 * n2);
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Nhớ nới `duocPhep`** thêm cả ba id.

`l9VePt` là hàm dựng một phương trình, đặt trong khối `[4]` **trên** cả ba lời gọi `dangKy`. Cả `sinh` lẫn `batBien` gọi chung nó — đó là cách duy nhất giữ hai bên khớp mà không chép mã:

```js
/* Dựng một phương trình hai ẩn thành chuỗi: "2x + y = 7", "3x − 2y = 11", "x + 5y = 4".
   Hệ số 1 không viết số. Hệ số y âm chuyển thành dấu trừ của phép tính, không thành dấu âm dính
   vào số — "3x − 2y" chứ không phải "3x + −2y". a luôn dương nên vế trái không mở đầu bằng dấu. */
function l9VePt(a, b, c) {
  return (a === 1 ? 'x' : dinhDangSo(a) + 'x')
    + (b < 0 ? ' ' + DAU_TRU + ' ' : ' + ')
    + (Math.abs(b) === 1 ? 'y' : dinhDangSo(Math.abs(b)) + 'y')
    + ' = ' + inSoCoDauKhongNgoac(c);
}
```

- [ ] **Step 2: Chạy để xác nhận đỏ**

Kỳ vọng **12 bài HỎNG**: ba bộ sinh × ba bài tự động, cộng ba bài nhãn. Tự đếm lại.

- [ ] **Step 3: Viết thân `sinh`**

```js
  /* l9-he-pt — dựng ngược từ nghiệm, định thức khác 0 */
  sinh(r) {
    const x = r.nguyen(1, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const y = r.nguyen(1, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const a1 = r.nguyen(1, 9);
    let b1 = r.nguyen(-9, 8);
    if (b1 >= 0) b1++;             /* b1 khác 0, nhận cả giá trị âm */
    /* Chọn a2, b2 sao cho định thức a1·b2 − a2·b1 khác 0. Dựng tập hợp rồi bốc đều — cận cứng.
       b2 quét cả âm lẫn dương: nếu chỉ quét dương thì nhánh "b < 0" của l9VePt không bao giờ chạy,
       và một nhánh không chạy của hàm dùng chung là đúng thứ mà không phép kiểm nào bắt được. */
    const hopLe = [];
    for (let a2 = 1; a2 <= 9; a2++) {
      for (let b2 = -9; b2 <= 9; b2++) {
        if (b2 !== 0 && a1 * b2 - a2 * b1 !== 0) hopLe.push([a2, b2]);
      }
    }
    if (hopLe.length === 0) {
      throw new Error('l9-he-pt: không tìm được cặp hệ số cho định thức khác 0 — cận đã bị sửa');
    }
    const cap = r.chon(hopLe);
    const a2 = cap[0], b2 = cap[1];
    return {
      de: {
        nhan: 'Giải hệ:',
        noiDung: [l9VePt(a1, b1, a1 * x + b1 * y), l9VePt(a2, b2, a2 * x + b2 * y)]
      },
      dap: new Cap(x, y),
      khoa: 'hpt:' + x + ',' + y + ',' + a1 + ',' + b1 + ',' + a2 + ',' + b2
    };
  },
```

Hai phương trình là **hai dòng riêng** của `de.noiDung`, không phải một dòng ghép bằng dấu chấm phẩy: dải 48mm chứa khoảng 23 ký tự mỗi dòng, mà một phương trình đã chiếm tới 14. Cộng nhãn là ba dòng, khoảng 12,7mm trên ngân sách 20mm.

```js
  /* l9-pt-bac-hai — dựng ngược từ hai nghiệm */
  sinh(r) {
    const p = r.nguyen(1, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const q = r.nguyen(1, 9) * (r.nguyen(0, 1) === 0 ? 1 : -1);
    const n1 = Math.min(p, q), n2 = Math.max(p, q);
    const de = new Poly([n1 * n2, -(n1 + n2), 1]);
    return {
      de: { nhan: 'Giải phương trình:', noiDung: [[de, ' = 0']] },
      dap: { kieu: 'tapSo', cac: n1 === n2 ? [n1] : [n1, n2] },
      khoa: 'ptbh:' + n1 + ',' + n2
    };
  },
```

```js
  /* l9-viet */
  sinh(r) {
    const p = r.nguyen(1, 9), q = r.nguyen(1, 9);
    const n1 = Math.min(p, q), n2 = Math.max(p, q);
    return {
      de: { nhan: 'Tìm hai số:', noiDung: ['tổng ' + dinhDangSo(n1 + n2) + ', tích ' + dinhDangSo(n1 * n2)] },
      dap: { kieu: 'tapSo', cac: n1 === n2 ? [n1] : [n1, n2] },
      khoa: 'viet:' + n1 + ',' + n2
    };
  },
```

**`l9-viet` không mơ hồ, và điều đó chứng minh được chứ không cần quét:** với tổng `s` và tích `p` cho trước, hai số cần tìm là hai nghiệm của `t² − st + p = 0`, mà một đa thức bậc hai có đúng một cặp nghiệm không kể thứ tự. Nên mỗi `(tổng, tích)` ứng với đúng một cặp `(n1 ≤ n2)`.

**Không gian khóa** là số cặp `n1 ≤ n2` trong `1..9`, tức `C(9,2) + 9 = 36 + 9 = 45`; đo thật cũng đúng 45. Ngưỡng đã đặt ở `40` — đây là bộ sinh chật nhất của cả Giai đoạn 4, chỉ dư 5. Đừng tự nới miền số nếu nó chật hơn dự kiến: miền rộng hơn làm tích lên ba chữ số và đề dài thêm; báo lại thay vì tự sửa.

- [ ] **Step 4: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **393**, trình duyệt **461**.

**Đề của `l9-he-pt` là dài nhất giai đoạn** — hai dòng phương trình cộng một dòng nhãn. Ca xấu nhất là hệ số hai chữ số ở vế phải: `|c| = |a·x + b·y|` lên tới `9·9 + 9·9 = 162`, nên một vế có thể là `9x − 9y = −162`, khoảng 15 ký tự. Đo thật và dán số. Tham chiếu: dải chứa khoảng 23 ký tự mỗi dòng, một dòng chữ thường 4,23mm, ngân sách 20mm.

Nếu ca xấu nhất tràn sang dòng thứ tư thì vẫn còn trong ngân sách, nhưng hãy báo lại con số.

- [ ] **Step 5: Chứng minh bốn phép kiểm đều cắn**

1. Trong `sinh` của `l9-he-pt`, bốc `a2`, `b2` thẳng trong `1..9` → `batBien` phải đỏ với `định thức bằng 0`.
2. Trong `sinh` của `l9-pt-bac-hai`, bỏ `Math.min`/`Math.max` → `batBien` phải đỏ với `thứ tự tăng dần`.
3. Trong `sinh` của `l9-pt-bac-hai`, đổi hệ số hằng thành `n1 * n2 + 1` → `batBien` phải đỏ về đề không khớp khóa.
4. Trong `sinh` của `l9-viet`, in tổng sai → `batBien` phải đỏ. Đây là lỗi tệ nhất của bộ này: đề cho tổng sai thì bài không có nghiệm, mà đáp án vẫn trông hợp lý.

- [ ] **Step 6: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 3 bộ sinh hệ phương trình, phương trình bậc hai và Vi-ét lớp 9"
```

---

## Task 9: Lớp 9 — bất phương trình và hàm y = ax²

**Files:** Modify `math-on-receipt.html` — khối `[3]`, `[4]`, `[5]`, `[7]`

**Interfaces:**
- Consumes: `Poly`, `dangKy`
- Produces: dạng đáp án `kieu: 'batPt'`; `l9-bat-pt`, `l9-ham-ax2`

- [ ] **Step 1: Dạng `batPt` và bài kiểm tra chuỗi chính xác**

Đáp án của `l9-bat-pt` là một bất phương trình đã giải, ví dụ `x > 4`. Dùng dạng nhẹ theo khuôn `tapSo`:

Nhánh trong `chuoiHoa`, đặt cạnh nhánh `nhanTu`:

```js
  if (pt && pt.kieu === 'batPt') {
    return 'x ' + pt.dau + ' ' + dinhDangSo(pt.gt);
  }
```

`dau` là một trong bốn chuỗi `'>'`, `'<'`, `'>='`, `'<='`. Trên bản in nên dùng `≥` và `≤` thật, nên thêm nhánh trong `dungPhanTu`:

```js
  if (pt && pt.kieu === 'batPt') {
    const DAU = { '>': '>', '<': '<', '>=': '\u2265', '<=': '\u2264' };
    return document.createTextNode('x ' + DAU[pt.dau] + ' ' + dinhDangSo(pt.gt));
  }
```

Bài kiểm tra **khẳng định chuỗi chính xác**:

```js
baiKiemTra('batPt: chuỗi đáp án chính xác ở cả hai đường ra', () => {
  const loi = [];
  const ca = [['>', 4, 'x > 4'], ['<', -3, 'x < ' + DAU_TRU + '3'], ['>=', 0, 'x >= 0'], ['<=', 7, 'x <= 7']];
  for (const [dau, gt, s] of ca) {
    const co = chuoiHoa({ kieu: 'batPt', dau: dau, gt: gt });
    if (co !== s) loi.push('chuoiHoa cho ' + JSON.stringify(co) + ', phải là ' + JSON.stringify(s));
  }
  if (typeof document !== 'undefined') {
    const e = dungPhanTu({ kieu: 'batPt', dau: '>=', gt: 4 });
    const van = e.textContent !== undefined ? e.textContent : String(e.nodeValue);
    if (van !== 'x \u2265 4') loi.push('bản in cho ' + JSON.stringify(van) + ', phải là "x ≥ 4"');
  }
  return loi;
});
```

- [ ] **Step 2: Đăng ký hai bộ sinh với `batBien` đầy đủ, thân `sinh` để trống**

```js
dangKy({
  id: 'l9-bat-pt', lop: 9, ten: 'Bất phương trình bậc nhất một ẩn', bienThe: 400,
  khoaKhongPhaiSoDe: true,
  cacNhan: ['Giải bất phương trình:'],
  sinh(r) { throw new Error('chưa làm'); },
  nhomKhoa(khoa) { return khoa.charAt(4); },
  cacNhom: ['>', '<'],
  batBien(kq) {
    /* Khóa lưu dấu và ba hệ số của a·x + b (dấu) c. Hệ số a luôn dương để dấu không đảo — lớp 9
       có học phép đảo dấu khi nhân với số âm, nhưng bộ này giữ a dương cho đề một bước. */
    const m = kq.khoa.match(/^bpt ([<>]):(-?\d+),(-?\d+),(-?\d+)$/);
    if (!m) return 'khóa sai dạng: ' + kq.khoa;
    const a = Number(m[2]), b = Number(m[3]), c = Number(m[4]);
    if (a < 1 || a > 9) return 'hệ số của x ngoài 1..9: ' + kq.khoa;
    if (Math.abs(b) > 20 || Math.abs(c) > 20) return 'hạng tử hằng vượt 20: ' + kq.khoa;
    if ((c - b) % a !== 0) return 'nghiệm không nguyên: ' + kq.khoa;
    const nghiem = (c - b) / a;
    if (!kq.dap || kq.dap.kieu !== 'batPt') return 'đáp án phải có kiểu batPt';
    if (kq.dap.dau !== m[1]) return 'đáp án dùng dấu ' + kq.dap.dau + ', phải là ' + m[1];
    if (kq.dap.gt !== nghiem) return 'đáp án x ' + kq.dap.dau + ' ' + kq.dap.gt + ' không khớp nghiệm ' + nghiem;
    const mongDoiDe = new Poly([b, a]).chuoi() + ' ' + m[1] + ' ' + inSoCoDauKhongNgoac(c);
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});

dangKy({
  id: 'l9-ham-ax2', lop: 9, ten: 'Hàm số y = ax²', bienThe: 80,
  khoaKhongPhaiSoDe: true,
  sinh(r) { throw new Error('chưa làm'); },
  batBien(kq) {
    /* Bộ này PHẢI mang cờ. Khóa cho [a, x] còn đề in "y = 3x^2, tính y khi x = 4" cho [3, 2, 4] —
       số mũ 2 cũng là một chữ số nên soTrongChuoi thấy nó. Hai danh sách không bao giờ khớp, vậy
       bài "đề in ra khớp số với khóa" phải nhường chỗ cho phép so chuỗi đầy đủ ở dưới. */
    const p = kq.khoa.replace('hax2:', '').split(',').map(Number);
    if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) return 'khóa sai dạng: ' + kq.khoa;
    const [a, x] = p;
    if (a === 0 || Math.abs(a) > 5) return 'hệ số a bằng 0 hoặc vượt 5: ' + kq.khoa;
    if (x === 0 || Math.abs(x) > 5) return 'giá trị x bằng 0 hoặc vượt 5: ' + kq.khoa;
    if (kq.dap !== a * x * x) return 'đáp án ' + kq.dap + ' không khớp ' + (a * x * x);
    const mongDoiDe = 'y = ' + new Poly([0, 0, a]).chuoi()
      + ', tính y khi x = ' + inSoCoDauKhongNgoac(x);
    const deThat = kq.de.noiDung.map(chuoiHoa).join('');
    if (deThat !== mongDoiDe) {
      return 'đề in ra "' + deThat + '" không khớp khóa ' + kq.khoa + ' (phải là "' + mongDoiDe + '")';
    }
    return true;
  }
});
```

**Nhớ nới `duocPhep`** thêm cả `'l9-bat-pt'` lẫn `'l9-ham-ax2'`.

- [ ] **Step 3: Chạy để xác nhận đỏ**

Kỳ vọng **8 bài HỎNG**: `l9-bat-pt` ba bài tự động cộng một bài nhãn cộng một bài nhánh là 5; `l9-ham-ax2` ba bài tự động là 3. Bài `batPt` ở Step 1 đã xanh. Tự đếm lại.

- [ ] **Step 4: Viết thân `sinh`**

```js
  /* l9-bat-pt — dựng ngược từ nghiệm nguyên */
  sinh(r) {
    const dau = r.nguyen(0, 1) === 0 ? '>' : '<';
    const a = r.nguyen(1, 9);
    /* Cả b lẫn c phải nằm trong −20..20, mà c = a·nghiem + b. Nên chặn nghiệm theo a TRƯỚC, rồi
       chặn b theo tích a·nghiem — bốc cả ba độc lập thì c tràn cận ở phần lớn tổ hợp. */
    const gh = Math.floor(20 / a);
    const nghiem = r.nguyen(-gh, gh);
    const t = a * nghiem;
    const b = r.nguyen(Math.max(-20, -20 - t), Math.min(20, 20 - t));
    const c = t + b;
    return {
      de: { nhan: 'Giải bất phương trình:', noiDung: [[new Poly([b, a]), ' ' + dau + ' ', c]] },
      dap: { kieu: 'batPt', dau: dau, gt: nghiem },
      khoa: 'bpt ' + dau + ':' + a + ',' + b + ',' + c
    };
  },
```

Hai cận suy ra nhau nên `c` luôn trong `−20..20` mà không cần vòng thử lại: `b ≥ −20 − t` cho `c ≥ −20`, và `b ≤ 20 − t` cho `c ≤ 20`. Khoảng bốc `b` rộng `41 − |t|` phần tử, không bao giờ rỗng vì `|t| ≤ 20`.

**Không gian khóa:** riêng `a = 1` đã cho `Σ(41 − |t|)` trên `t` từ −20 đến 20, tức 1261 khóa mỗi chiều dấu; tổng trên cả 9 giá trị `a` và hai dấu là vài nghìn. Đo thật cho **895** khóa khác nhau trên 1000 hạt — thừa xa ngưỡng 400.

`nghiem` được phép bằng 0: `2x − 6 > −6` cho `x > 0` là đề hợp lệ.

```js
  /* l9-ham-ax2 */
  sinh(r) {
    let a = r.nguyen(-5, 4);
    if (a >= 0) a++;
    let x = r.nguyen(-5, 4);
    if (x >= 0) x++;
    return {
      de: { nhan: null, noiDung: [['y = ', new Poly([0, 0, a]), ', tính y khi x = ' + inSoCoDauKhongNgoac(x)]] },
      dap: a * x * x,
      khoa: 'hax2:' + a + ',' + x
    };
  },
```

**Không gian khóa** chỉ `a` 10 giá trị × `x` 10 = 100, đo thật cũng đúng 100, nên ngưỡng đã đặt ở `80`.

- [ ] **Step 5: Chạy cả hai bộ test và đo khổ giấy**

Kỳ vọng: Node **402**, trình duyệt **472**, và **70 bộ sinh** — hiệu hai cột phải đúng bằng 70.

- [ ] **Step 6: Chứng minh ba phép kiểm đều cắn**

1. Trong `sinh` của `l9-bat-pt`, đổi `dap.dau` thành dấu ngược lại → `batBien` phải đỏ.
2. Trong `sinh` của `l9-bat-pt`, đổi `c` thành `c + 1` → `batBien` phải đỏ với `nghiệm không nguyên` hoặc đáp án không khớp.
3. Trong `sinh` của `l9-ham-ax2`, bỏ phép dịch `x` → `batBien` phải đỏ với `giá trị x bằng 0`.

- [ ] **Step 7: Commit**

```bash
git add math-on-receipt.html
git commit -m "Thêm 2 bộ sinh bất phương trình và hàm ax² lớp 9, hoàn tất chương trình lớp 1–9"
```

---

## Nghiệm thu Giai đoạn 4

Sau Task 9, kiểm những việc sau rồi viết `docs/superpowers/NGHIEM-THU-GD4.md` theo mẫu của `NGHIEM-THU-GD3.md`:

- `node chay-test.js` đạt hết, và `math-on-receipt.html?test=1` đạt hết.
- **70 bộ sinh** phủ lớp 1–9, khớp đúng danh mục trong spec cho từng lớp.
- Danh sách `duocPhep` khớp đúng số bộ sinh khai cờ — đếm bằng tay và đối chiếu.
- Mọi bộ sinh có nhãn đều khai `cacNhan`.
- Mở file trong trình duyệt, chọn từng lớp từ 1 đến 9, tạo đề, xác nhận không lớp nào lỗi.
- **Đọc cột đáp án của cả 70 bộ sinh bằng mắt**, qua ảnh chụp thật. Đây là bước đã phát hiện lỗi nghiêm trọng nhất của Giai đoạn 3, và nó là bước duy nhất canh được ràng buộc lõi của sản phẩm.
- Kiểm bản in bằng cách đổi `@media print` thành `@media all` trên một bản sao rồi đo **tính được vẽ** bằng `getClientRects()` — **không** dùng `getComputedStyle(display)`. Kèm đối chứng âm là vùng đề phải **vẫn** được vẽ.
- Ghi lại các mục tồn đọng, gồm cả mười mục còn lại từ `NGHIEM-THU-GD3.md`.
