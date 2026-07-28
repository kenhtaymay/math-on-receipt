# Toán trên giấy in nhiệt — Thiết kế

Ngày: 2026-07-28
Trạng thái: đã được duyệt, sẵn sàng lập kế hoạch triển khai

## 1. Mục tiêu

Một trang web cho **cha mẹ tự tạo đề toán ngẫu nhiên** để con ôn tập tại nhà. Đề được in ra
**máy in nhiệt khổ 58mm**, mỗi bài chừa sẵn các dòng kẻ trống để học sinh trình bày phép tính.
Đáp án hiện ngay trên màn hình để cha mẹ đối chiếu khi con làm xong.

Độ khó đi theo **chương trình phổ thông Việt Nam, lớp 1 đến lớp 9**.

### Ba ràng buộc định hình toàn bộ thiết kế

1. **Đáp án không bao giờ được in ra giấy.** Máy in chỉ nhận phần câu hỏi.
2. **Không có cơ sở dữ liệu, không lưu trữ gì.** Không tài khoản, không lịch sử, không mã đề.
   Mỗi lần bấm "Tạo đề" là một phiên độc lập; tạo đề mới thì đề cũ mất.
3. **Khổ giấy 58mm.** Vùng in thực tế khoảng 48mm — chỉ vừa 26–28 ký tự mỗi dòng.
   Mọi đề bài phải được thiết kế để vừa khổ đó.

## 2. Người dùng và luồng sử dụng

Người dùng là **cha mẹ**, không phải học sinh và không phải giáo viên. Họ ngồi cạnh con,
in một tờ, chờ con làm, rồi so đáp án trên màn hình.

```
Mở math-on-receipt.html
        │
        ├─ Chọn Lớp (1–9)
        ├─ Tích các dạng bài của lớp đó   (mặc định tích hết)
        ├─ Số bài                          (mặc định 20)
        ├─ Số dòng kẻ                      (mặc định theo lớp)
        │
        └─ [ Tạo đề ]
                │
                ▼
        Màn hình hiện ĐỀ và ĐÁP ÁN cạnh nhau
                │
                ├─ [ In đề ]        → chỉ câu hỏi ra máy in 58mm
                └─ [ Tạo đề khác ]  → sinh bộ mới, bộ cũ mất
```

Không có điều hướng, không có trang thứ hai, không có nút quay lại.

## 3. Giao diện màn hình

```
┌──────────────────────────────────────────────────────┐
│  TOÁN TRÊN GIẤY IN NHIỆT                             │
├──────────────────────────────────────────────────────┤
│  Lớp: [ Lớp 4 ▾ ]   Số bài: [20]   Số dòng: [6]     │
│                                                       │
│  Dạng bài:  [Chọn hết] [Bỏ hết]                      │
│   ☑ Cộng, trừ số nhiều chữ số   ☑ Rút gọn phân số    │
│   ☑ Nhân với số có 2–3 chữ số   ☑ So sánh phân số    │
│   ☑ Chia cho số có 2 chữ số     ☑ Cộng, trừ phân số  │
│   ☑ Dấu hiệu chia hết 2,3,5,9   ☑ Nhân, chia phân số │
│                                                       │
│              [  Tạo đề  ]                             │
├───────────────────────────┬──────────────────────────┤
│  ĐỀ BÀI                   │  ĐÁP ÁN                  │
│                           │                          │
│  1)  4 725 + 3 896        │   1)  8 621              │
│           3     2         │              23          │
│  2)     ──  +  ──         │   2)      ──             │
│           4     5         │              20          │
│  3)  Rút gọn:  18/24      │   3)  3/4                │
│  ...                      │   ...                    │
│                           │                          │
│        [ 🖨 In đề ]        │  (không bao giờ in)      │
└───────────────────────────┴──────────────────────────┘
```

Chi tiết hành vi:

- Đổi lựa chọn ở ô **Lớp** thì danh sách dạng bài được dựng lại và **tích hết**, ô Số dòng
  nhảy về mặc định của lớp đó.
- Cột **Đáp án** mang lớp CSS bị `@media print` ẩn đi. Nút In chỉ đẩy cột Đề sang máy in.
- Trên màn hình hẹp (điện thoại) hai cột xếp dọc, Đề ở trên, Đáp án ở dưới.
- Toàn bộ chữ trên giao diện là **tiếng Việt**.

Giá trị mặc định và khoảng hợp lệ:

| Ô nhập | Mặc định | Khoảng hợp lệ |
|---|---|---|
| Lớp | Lớp 1 | 1–9 |
| Số bài | 20 | 1–50 |
| Số dòng kẻ | theo lớp (bảng dưới) | 0–15 |

Số dòng kẻ mặc định theo lớp:

| Lớp | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Số dòng | 3 | 3 | 6 | 6 | 6 | 8 | 8 | 10 | 10 |

## 4. Bản in 58mm

```
     TOÁN LỚP 4
  Họ tên: ..............
  Ngày:  ..../..../.....
 ──────────────────────

  1)   4 725 + 3 896

   ____________________
   ____________________
   ____________________
   ____________________
   ____________________
   ____________________

           3     2
  2)      ───  +  ───
           4     5

   ____________________
   ____________________
   ____________________
   ____________________
   ____________________
   ____________________

  3)  Rút gọn phân số:
                18
               ───
                24

   ____________________
   ...
```

### Thông số kỹ thuật in

| Thông số | Giá trị |
|---|---|
| Khai báo trang | `@page { size: 58mm auto; margin: 0 }` |
| Chiều rộng nội dung | 48mm, căn giữa trong 58mm (chừa 5mm mỗi bên) |
| Cỡ chữ | 11px |
| Phông chữ | monospace có dấu tiếng Việt (`Consolas`, `DejaVu Sans Mono`, `monospace`) |
| Ngắt trang | `break-inside: avoid` trên mỗi khối bài, để không cắt giữa một bài |
| Chiều dài giấy | tự co theo số bài; 20 bài × 6 dòng ≈ 1,1 mét |

Chiều rộng nội dung và cỡ chữ được khai báo bằng **biến CSS đặt ở đầu file**
(`--kho-in`, `--co-chu`) để chỉnh được khi máy in cụ thể cắt mất mép giấy.

### Quy ước ký hiệu theo sách giáo khoa Việt Nam

| Ký hiệu | Cách viết | Ví dụ |
|---|---|---|
| Dấu thập phân | dấu phẩy | `12,45` |
| Phân cách hàng nghìn | khoảng trắng | `41 507` |
| Phép chia | dấu hai chấm | `56 : 7` |
| Phép nhân (số học) | dấu nhân | `7 × 8` |
| Phép nhân (đại số) | viết liền | `(x + 3)(2x − 5)` |
| Dấu trừ | dấu trừ toán học `−` (U+2212), không phải gạch nối |
| Phân số | xếp chồng: tử trên, gạch ngang, mẫu dưới |
| Lũy thừa | chữ số trên: `x²`, `2³` |
| Căn thức | dấu căn có vạch trên: `√48`, `∛64` |

## 5. Danh mục dạng bài

Chỉ gồm dạng **tính toán thuần (Số học – Đại số)**. Mỗi dòng là một bộ sinh đề độc lập.
Tổng cộng **70 bộ sinh**.

### Lớp 1 — 7 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l1-cong-pv10` | Cộng trong phạm vi 10 | `3 + 5` |
| `l1-tru-pv10` | Trừ trong phạm vi 10 | `9 − 4` |
| `l1-cong-tru-pv20` | Cộng, trừ trong phạm vi 20 | `13 + 6` |
| `l1-cong-pv100` | Cộng không nhớ trong phạm vi 100 | `34 + 25` |
| `l1-tru-pv100` | Trừ không nhớ trong phạm vi 100 | `78 − 43` |
| `l1-so-sanh` | So sánh số trong phạm vi 100 | `47 … 74` |
| `l1-dien-so` | Điền số còn thiếu | `6 + … = 9` |

### Lớp 2 — 7 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l2-cong-co-nho` | Cộng có nhớ trong phạm vi 100 | `47 + 38` |
| `l2-tru-co-nho` | Trừ có nhớ trong phạm vi 100 | `62 − 27` |
| `l2-bang-nhan` | Bảng nhân 2 và 5 | `5 × 7` |
| `l2-bang-chia` | Bảng chia 2 và 5 | `35 : 5` |
| `l2-cong-tru-1000` | Cộng, trừ số đến 1 000 | `456 + 231` |
| `l2-so-sanh-1000` | So sánh số đến 1 000 | `458 … 485` |
| `l2-day-hai-phep` | Dãy hai phép tính | `24 + 15 − 9` |

### Lớp 3 — 8 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l3-bang-nhan` | Bảng nhân 2–9 | `7 × 8` |
| `l3-bang-chia` | Bảng chia 2–9 | `56 : 7` |
| `l3-cong-tru-100k` | Cộng, trừ trong phạm vi 100 000 | `41 507 + 28 396` |
| `l3-nhan-1cs` | Nhân số 2–3 chữ số với số 1 chữ số | `247 × 6` |
| `l3-chia-1cs` | Chia số 2–3 chữ số cho số 1 chữ số | `396 : 4` |
| `l3-chia-co-du` | Chia có dư | `47 : 5` |
| `l3-bieu-thuc` | Tính giá trị biểu thức | `36 + 4 × 7` |
| `l3-bieu-thuc-ngoac` | Biểu thức có dấu ngoặc | `(25 + 15) : 8` |

### Lớp 4 — 8 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l4-cong-tru-lon` | Cộng, trừ số có nhiều chữ số | `1 245 738 + 892 456` |
| `l4-nhan-2-3cs` | Nhân với số có 2–3 chữ số | `436 × 27` |
| `l4-chia-2cs` | Chia cho số có 2 chữ số | `8 645 : 23` |
| `l4-rut-gon-phan-so` | Rút gọn phân số | `18/24` |
| `l4-so-sanh-phan-so` | So sánh phân số | `3/4 … 5/7` |
| `l4-cong-tru-phan-so` | Cộng, trừ phân số | `3/4 + 2/5` |
| `l4-nhan-chia-phan-so` | Nhân, chia phân số | `2/3 × 6/7` |
| `l4-dau-hieu-chia-het` | Dấu hiệu chia hết cho 2, 3, 5, 9 | `4 725 chia hết cho những số nào?` |

### Lớp 5 — 8 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l5-cong-tru-thap-phan` | Cộng, trừ số thập phân | `12,45 + 8,7` |
| `l5-nhan-thap-phan` | Nhân số thập phân | `4,25 × 3,6` |
| `l5-chia-thap-phan` | Chia số thập phân | `18,6 : 1,5` |
| `l5-so-sanh-thap-phan` | So sánh số thập phân | `3,08 … 3,8` |
| `l5-chuyen-doi` | Chuyển phân số ↔ số thập phân | `3/4 = …` |
| `l5-ti-so-phan-tram` | Tìm tỉ số phần trăm | `18 và 40 → …%` |
| `l5-gia-tri-phan-tram` | Tìm giá trị phần trăm của một số | `35% của 240` |
| `l5-bieu-thuc-thap-phan` | Biểu thức có số thập phân | `2,5 × 4 + 1,8` |

### Lớp 6 — 8 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l6-thua-so-nguyen-to` | Phân tích ra thừa số nguyên tố | `180 = …` |
| `l6-ucln` | Tìm ƯCLN | `ƯCLN(48, 72)` |
| `l6-bcnn` | Tìm BCNN | `BCNN(12, 18)` |
| `l6-cong-tru-nguyen` | Cộng, trừ số nguyên | `(−17) + 25` |
| `l6-nhan-chia-nguyen` | Nhân, chia số nguyên | `(−6) × 9` |
| `l6-luy-thua` | Lũy thừa với số mũ tự nhiên | `2³ × 2⁴` |
| `l6-thu-tu-phep-tinh` | Thứ tự thực hiện phép tính | `18 − 2 × 3²` |
| `l6-phan-so-am` | Phân số có số âm | `−3/4 + 5/6` |

### Lớp 7 — 9 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l7-so-huu-ti` | Bốn phép tính với số hữu tỉ | `−2/3 + 3/4` |
| `l7-gia-tri-tuyet-doi` | Giá trị tuyệt đối | `\|−7\| + \|3\|` |
| `l7-can-bac-hai` | Căn bậc hai số học | `√81 + √16` |
| `l7-ti-le-thuc` | Tỉ lệ thức — tìm x | `x/6 = 15/18` |
| `l7-day-ti-so` | Dãy tỉ số bằng nhau | `x/3 = y/5 và x + y = 32` |
| `l7-cong-tru-da-thuc` | Cộng, trừ đa thức một biến | `(3x² − 5x) + (x² + 2x)` |
| `l7-nhan-da-thuc` | Nhân đa thức một biến | `(x + 3)(2x − 5)` |
| `l7-chia-da-thuc` | Chia đa thức một biến | `(6x² + 5x − 4) : (2x − 1)` |
| `l7-gia-tri-da-thuc` | Tính giá trị đa thức tại x = a | `f(x) = 2x² − 3x, tính f(−2)` |

### Lớp 8 — 7 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l8-hang-dang-thuc` | Khai triển hằng đẳng thức | `(2x + 5)²` |
| `l8-phan-tich-nhan-tu` | Phân tích đa thức thành nhân tử | `x² − 6x + 9` |
| `l8-rut-gon-phan-thuc` | Rút gọn phân thức | `(x² − 4)/(x + 2)` |
| `l8-cong-tru-phan-thuc` | Cộng, trừ phân thức | `1/x + 2/(x + 1)` |
| `l8-nhan-chia-phan-thuc` | Nhân, chia phân thức | `2x/3 × 9/(4x)` |
| `l8-pt-bac-nhat` | Giải phương trình bậc nhất một ẩn | `5x − 7 = 3x + 9` |
| `l8-ham-bac-nhat` | Hàm số bậc nhất | `y = 2x − 3, tính y khi x = 4` |

### Lớp 9 — 8 bộ sinh
| Mã | Dạng bài | Ví dụ |
|---|---|---|
| `l9-rut-gon-can` | Rút gọn căn thức bậc hai | `√48 − √27` |
| `l9-truc-can-thuc` | Trục căn thức ở mẫu | `6/√3` |
| `l9-can-bac-ba` | Căn bậc ba | `∛64 + ∛(−27)` |
| `l9-he-pt` | Giải hệ hai phương trình bậc nhất hai ẩn | `2x + y = 7 ; x − y = 2` |
| `l9-pt-bac-hai` | Giải phương trình bậc hai | `x² − 5x + 6 = 0` |
| `l9-viet` | Định lý Vi-ét | `Tìm hai số có tổng 7, tích 12` |
| `l9-bat-pt` | Bất phương trình bậc nhất một ẩn | `3x − 5 > 7` |
| `l9-ham-ax2` | Hàm số y = ax² | `y = 2x², tính y khi x = −3` |

## 6. Ngoài phạm vi

Ghi rõ để không có hiểu nhầm về sau. Những mảng dưới đây **không** được triển khai:

- **Hình học chứng minh** — tam giác bằng nhau/đồng dạng, đường tròn, định lý Thales,
  tứ giác nội tiếp. Cần hình vẽ và lời giải tự luận, không sinh ngẫu nhiên thành phép tính được.
- **Hình học tính theo công thức** — chu vi, diện tích, thể tích.
- **Toán có lời văn** — Tổng–Hiệu, Tổng–Tỉ, Hiệu–Tỉ, chuyển động đều.
- **Thống kê – Xác suất.**
- **Tỉ số lượng giác lớp 9** — thuộc mảng hình học nên bị loại theo.
- **Đổi đơn vị đo** — thuộc chương Đo lường, không phải Số học.

Ngoài phạm vi về mặt tính năng:

- Không có cơ sở dữ liệu, không lưu trữ, không `localStorage`.
- Không có mã đề, không tra lại đề cũ, không lịch sử.
- Không in đáp án ra giấy trong bất kỳ trường hợp nào.
- Không có tài khoản, không có nhiều người dùng.
- Không tạo nhiều đề cùng lúc.

## 7. Kiến trúc

Một file HTML duy nhất, không cần Node, không cần bước build. Mở bằng cách nhấp đúp là chạy.
Bên trong chia thành các khối có ranh giới rõ ràng:

```
math-on-receipt.html
│
├─ <style>
│   ├─ Biến CSS (--kho-in, --co-chu)
│   ├─ CSS màn hình
│   └─ @media print   ← @page 58mm auto, ẩn form, ẩn cột đáp án
│
├─ <body>   form + khu vực kết quả hai cột
│
└─ <script>
    ├─ [1] rng          số ngẫu nhiên: nguyên, khác 0, chọn phần tử mảng
    ├─ [2] soHoc        gcd, lcm, nguyenTo, phanTichThuaSo, uocSo
    ├─ [3] kieuGiaTri   Frac, Poly, Can, Cap — các kiểu giá trị toán học
    ├─ [4] boSinh       70 bộ sinh đề, nhóm theo lớp
    ├─ [5] render       dựng DOM: phân số xếp chồng, lũy thừa, căn thức
    ├─ [6] ui           form, sinh đề, in
    └─ [7] tuKiemTra    chạy khi mở với ?test=1
```

Đánh đổi đã chấp nhận: file lớn (ước lượng 2 500–3 500 dòng) và không chạy được test bằng
`npm test`. Bù lại bằng khối tự kiểm tra ở mục 9.

### Điểm kiến trúc quan trọng nhất: tách sinh đề khỏi hiển thị

Bộ sinh **không trả về HTML**. Nó trả về giá trị toán học có cấu trúc; khối `render` mới dựng
thành hình. Nhờ vậy khối tự kiểm tra mới đối chiếu được đáp án bằng thuật toán, thay vì so chuỗi.

## 8. Giao diện chung của một bộ sinh đề

Mọi bộ sinh tuân theo đúng một giao diện:

```js
{
  id:   'l4-cong-tru-phan-so',   // mã duy nhất
  lop:  4,                        // lớp
  ten:  'Cộng, trừ phân số',      // nhãn hiện trên ô tích chọn
  sinh(r) {                       // r = bộ sinh số ngẫu nhiên
    const a = new Frac(3, 4);
    const b = new Frac(2, 5);
    return {
      de:   ['Tính:', a, '+', b], // dữ liệu có cấu trúc, không phải chữ
      dap:  a.cong(b),            // Frac(23, 20)
      khoa: '3/4+2/5',            // khóa so trùng trong cùng một tờ đề
      ktra: (dap) => /* kiểm tra ngược, xem mục 9 */
    };
  }
}
```

Mỗi bộ sinh là một **hàm thuần**: đưa vào bộ số ngẫu nhiên, trả ra đề và đáp án. Không đọc DOM,
không gọi bộ sinh khác, không giữ trạng thái. Đọc một bộ sinh là hiểu ngay nó làm gì; sửa nó
không ảnh hưởng bộ sinh nào khác.

### Kiểu giá trị toán học

| Kiểu | Dùng cho | Phép toán chính |
|---|---|---|
| số nguyên / số thực | lớp 1–3, 5 | phép tính thường |
| `Frac(tu, mau)` | phân số, phân thức hệ số | `cong`, `tru`, `nhan`, `chia`, `rutGon`, `bang` |
| `Poly([hệ số])` | đa thức một biến | `cong`, `tru`, `nhan`, `chia`, `theTai`, `bang` |
| `Can(hệSố, cănSố, bậc)` | căn thức, `bậc` là 2 hoặc 3 | `rutGon`, `giaTriSo`, `bang` |
| `Cap(x, y)` | nghiệm hệ phương trình | `bang` |
| mảng | tập nghiệm phương trình bậc hai | so sánh theo tập hợp |

`Frac` luôn tự rút gọn và giữ dấu ở tử số. `Poly.chia` trả về đồng thời thương và phần dư.
Số thực được so sánh theo sai số cho phép, không so bằng dấu bằng trực tiếp.

## 9. Tự kiểm tra — `math-on-receipt.html?test=1`

Mở file với tham số `?test=1`, trang chạy toàn bộ bộ kiểm tra rồi hiện bảng pass/fail.
Đây là phần bù lại cho việc không có test tự động chạy bằng npm. **Đáp án sai là loại lỗi tệ nhất
ứng dụng này có thể mắc**, nên nó được kiểm tra nghiêm ngặt nhất.

Quy mô: **1 000 ca cho mỗi bộ sinh** ở tầng kiểm tra logic (70 000 ca), và **100 ca cho mỗi bộ sinh**
ở tầng kiểm tra tràn khổ giấy (7 000 lần dựng DOM). Chạy theo lô bất đồng bộ kèm thanh tiến độ để
trình duyệt không bị treo.

### Tầng 1 — bất biến

| Bất biến | Áp dụng cho |
|---|---|
| Kết quả không âm | lớp 1–4 (chưa học số âm) |
| Không chia cho 0 | mọi phép chia |
| Mẫu số khác 0 | phân số, phân thức |
| Số nằm trong phạm vi đã nêu ở danh mục | mọi bộ sinh |
| Cộng, trừ *không nhớ* thật sự không nhớ | `l1-cong-pv100`, `l1-tru-pv100` |
| Cộng, trừ *có nhớ* thật sự có nhớ | `l2-cong-co-nho`, `l2-tru-co-nho` |
| Phép chia hết chia hết thật | lớp 2–4 |
| Phân số kết quả đã tối giản | mọi bộ sinh phân số |
| **Không tràn khổ giấy** | mọi bộ sinh |

Kiểm tra tràn khổ giấy được đo **thật**, không đếm ký tự: dựng đề vào một khung ẩn rộng đúng 48mm
với cỡ chữ in, rồi so `scrollWidth` với `clientWidth`. Cách này bắt được cả trường hợp phân số xếp
chồng và căn thức làm rộng dòng, điều mà đếm ký tự không thấy.

### Tầng 2 — kiểm tra đáp án bằng con đường độc lập

Không dùng lại phép tính đã sinh ra đáp án, mà đi ngược:

| Dạng bài | Cách kiểm tra ngược |
|---|---|
| Giải phương trình bậc hai | Thế nghiệm vào `ax² + bx + c`, phải bằng 0 |
| Phân tích thành nhân tử | Nhân ngược các nhân tử, phải trùng đa thức gốc |
| Chia có dư | `thương × số chia + dư` phải bằng số bị chia |
| Rút gọn phân số | Tích chéo với phân số gốc, và ƯCLN của kết quả phải bằng 1 |
| Tìm ƯCLN | Chia hết cả hai số, và không số nào lớn hơn nó làm được vậy |
| Tìm BCNN | Chia hết cho cả hai số, và không số nào nhỏ hơn nó làm được vậy |
| Phân tích thừa số nguyên tố | Nhân lại các thừa số phải ra số gốc, và mọi thừa số là số nguyên tố |
| Giải hệ phương trình | Thế `(x, y)` vào cả hai phương trình |
| Chia đa thức | `thương × số chia + dư` phải trùng đa thức bị chia |
| Khai triển hằng đẳng thức | Thế 5 giá trị `x` ngẫu nhiên vào hai vế, phải bằng nhau |
| Rút gọn phân thức | Thế 5 giá trị `x` ngẫu nhiên (tránh nghiệm mẫu) vào hai vế |
| Rút gọn căn thức | So sánh giá trị số thực của hai vế theo sai số cho phép |
| Giải bất phương trình | Lấy mẫu giá trị hai bên biên, kiểm tra đúng/sai đúng như tập nghiệm |
| Các phép tính số học còn lại | Tính lại bằng phép toán JavaScript trực tiếp |

## 10. Xử lý lỗi và ca biên

| Tình huống | Cách xử lý |
|---|---|
| Không tích dạng bài nào | Nút "Tạo đề" mờ đi, hiện nhắc "Hãy chọn ít nhất một dạng bài" |
| Số bài ngoài khoảng 1–50 | Kẹp về khoảng hợp lệ, không báo lỗi đỏ |
| Số dòng ngoài khoảng 0–15 | Kẹp về khoảng hợp lệ |
| Ô nhập bỏ trống hoặc không phải số | Dùng giá trị mặc định |
| Bộ sinh ném lỗi bất ngờ | Bỏ ca đó, sinh lại tối đa 50 lần, rồi mới báo — không bao giờ để trang trắng |
| Đề trùng nhau trong cùng một tờ | Xem dưới |

**Ca trùng đề là bẫy dễ bỏ sót nhất.** Đề trong cùng một tờ không được trùng nhau, so bằng trường
`khoa`. Nhưng `l2-bang-nhan` chỉ có khoảng 20 đề khác nhau — xin 30 bài thì không thể không trùng.
Một vòng lặp "sinh lại đến khi không trùng" sẽ treo vĩnh viễn. Cách xử lý: thử tối đa 50 lần, nếu
vẫn trùng thì **chấp nhận trùng** và hiện dòng nhắc trên màn hình rằng dạng bài đang chọn có ít
biến thể. Dòng nhắc này không được in ra giấy.

Khi nhiều dạng bài được tích, các bài được phân bổ **đều** cho các dạng rồi xáo trộn thứ tự,
để không có dạng nào bị bỏ sót khi số bài nhỏ.

## 11. Phân kỳ triển khai

Bốn giai đoạn. **Mỗi giai đoạn cho ra một file chạy được đầy đủ** — tạo đề, in, tự kiểm tra đều
hoạt động; chỉ khác ở số lớp được hỗ trợ.

| GĐ | Nội dung | Bộ sinh | Phần mới phải xây |
|---|---|---|---|
| 1 | Khung + lớp 1–3 | 22 | Toàn bộ khung: form, in 58mm, tự kiểm tra, số nguyên |
| 2 | Lớp 4–5 | 16 | Kiểu `Frac`, dựng phân số xếp chồng, số thập phân kiểu Việt |
| 3 | Lớp 6–7 | 17 | Số nguyên âm, lũy thừa, căn bậc hai, kiểu `Poly` |
| 4 | Lớp 8–9 | 15 | Phân thức, phương trình, hệ phương trình, căn thức |

Giai đoạn 1 nặng nhất vì phải dựng toàn bộ khung. Ba giai đoạn sau chủ yếu là thêm bộ sinh vào
một khung đã chạy.

## 12. Tiêu chí hoàn thành

Áp dụng cho từng giai đoạn:

1. Mở file bằng nhấp đúp chạy được, không cần máy chủ và không cần internet.
2. Chọn lớp, tích dạng bài, nhập số bài và số dòng, bấm Tạo đề — đề và đáp án hiện đúng.
3. Bấm In: bản xem trước chỉ có câu hỏi, **không có đáp án**, không có form, rộng đúng khổ 58mm.
4. `?test=1` chạy hết và **không có ca nào fail**.
5. Không bài nào tràn khổ giấy khi in.
6. Toàn bộ chữ trên màn hình và trên giấy là tiếng Việt, ký hiệu toán theo quy ước ở mục 4.
