# Giai đoạn 4 — phần nền thiết kế đã đo và đã chốt

Tài liệu này **không phải kế hoạch triển khai**. Nó ghi lại những gì đã được đo và quyết định trước khi viết kế hoạch, để phiên viết kế hoạch không phải làm lại và không phải đoán.

Trạng thái xuất phát: `master` sau khi gộp Giai đoạn 3. **55 bộ sinh** phủ lớp 1–7. `node chay-test.js` → **301/301**. `math-on-receipt.html?test=1` → **356/356**.

## Phạm vi: 15 bộ sinh

**Lớp 8 — 7 bộ:** `l8-hang-dang-thuc`, `l8-phan-tich-nhan-tu`, `l8-rut-gon-phan-thuc`, `l8-cong-tru-phan-thuc`, `l8-nhan-chia-phan-thuc`, `l8-pt-bac-nhat`, `l8-ham-bac-nhat`.

**Lớp 9 — 8 bộ:** `l9-rut-gon-can`, `l9-truc-can-thuc`, `l9-can-bac-ba`, `l9-he-pt`, `l9-pt-bac-hai`, `l9-viet`, `l9-bat-pt`, `l9-ham-ax2`.

`SO_DONG_THEO_LOP` đã có sẵn `8: 10, 9: 10` — không cần sửa.

## Quyết định đã chốt bằng đo, không bằng đoán

### 1. Phân thức đại số dựng XẾP CHỒNG, dùng lại CSS `.phan-so` sẵn có

Đây là câu hỏi quyết định hình dạng của ba bộ sinh lớp 8. Đã đo trên dải 48mm, ngân sách 20mm:

| Dạng | Chiều cao | Bề rộng |
|---|---|---|
| Một phân thức xếp chồng, có nhãn | **12,96mm** | 139/139, không tràn |
| Hai phân thức xếp chồng cộng dấu phép tính | **12,96mm** | không tràn |
| Bậc 2 trên bậc 2 | **12,96mm** | không tràn |
| *(đối chứng)* một dòng chữ thường | 4,23mm | |

Dư **7mm**. Không cần cơ chế dựng hình mới: đặt `Poly` vào `<span class="phan-so"><span class="tu">…</span><span class="mau">…</span></span>` là đủ, đúng cấu trúc mà `Frac` đã dùng từ Giai đoạn 2.

**Cách đo, để lặp lại được:** không thể nhét phần tử DOM dựng sẵn vào `de.noiDung` — đường dựng chỉ nhận **giá trị**, và `chuoiHoa` sẽ ném `Không chuyển được thành chuỗi: {}`. Phải dựng thẳng một `.noi-dung-de` bên trong `.khung-do` rồi đo `scrollHeight`, đúng như `doKhoGiay` làm. Các hàm dựng hình nằm trong `globalThis.__MOR__`, không phải biến toàn cục.

### 2. Bốn kiểu giá trị mới cần cho 15 bộ sinh

| Kiểu | Dùng cho | Ghi chú thiết kế |
|---|---|---|
| `PhanThuc(tu, mau)` — hai `Poly` | `l8-rut-gon-phan-thuc`, `l8-cong-tru-phan-thuc`, `l8-nhan-chia-phan-thuc` | Theo đúng khuôn hai đường ra: `chuoi()` cho dạng phẳng dùng cho khóa, `dungPhanTu` dựng xếp chồng |
| `Can(heSo, canSo)` | `l9-rut-gon-can`, `l9-truc-can-thuc` | Chỉ bậc hai. `l9-can-bac-ba` **không** cần kiểu này vì đề dựng ngược để căn bậc ba luôn ra số nguyên |
| dạng `kieu: 'nhanTu'` | `l8-phan-tich-nhan-tu` | Danh sách nhân tử `Poly` kèm số mũ, in ra `(x − 3)²` |
| dạng `kieu: 'batPt'` | `l9-bat-pt` | Dấu và giá trị, in ra `x > 4` |

`Cap` (Giai đoạn 3) dùng lại cho `l9-he-pt`. `tapSo` (Giai đoạn 1) dùng lại cho `l9-pt-bac-hai` và `l9-viet` — cả hai dựng ngược từ nghiệm nguyên nên tập nghiệm luôn là số nguyên.

### 3. Ba quy tắc bắt buộc, rút từ ba giai đoạn trước

**Mọi kiểu giá trị có hai đường ra.** `chuoi()` cho dạng phẳng — dùng cho chuỗi `khoa` và cho bài `'đề in ra khớp số với khóa'` — còn `dungPhanTu` dựng cấu trúc DOM thật. **Không dùng ký tự Unicode cho số mũ**: `soTrongChuoi` khớp `\d+` nên nó không thấy `³`, và bài đối chiếu sẽ đỏ oan ở mọi ca.

**Mọi bài kiểm tra dạng "phải ném lỗi" cần hai lớp bảo vệ**: kiểm kiểu hoặc phương thức tồn tại bằng `typeof` **trước** vòng lặp, và trong `catch` coi **cả `ReferenceError` lẫn `TypeError`** là lỗi hạ tầng. Giai đoạn 3 đã sai đúng khuôn này hai lần liên tiếp.

**Mọi hằng số ký hiệu SGK phải neo vào escape Unicode trong bài kiểm tra**, không neo vào ký tự thật — nếu không thì một công cụ chuẩn hoá file đổi cả hằng số lẫn giá trị đối chiếu cùng nhau và bài vẫn xanh.

### 4. Ba cái bẫy về ngưỡng `bienThe`, phải tính không gian khóa trước khi đặt

Giai đoạn 3 có **ba** ngưỡng bất khả — không cách viết nào đạt được, vì không gian khóa nhỏ hơn ngưỡng. Chúng chỉ lộ ra khi chạy thật. Với mỗi bộ sinh mới, **tính hoặc đo không gian khóa trước khi đặt `bienThe`**, và nhớ rằng bốc đều trên `N` khóa qua 1000 hạt cho khoảng `N(1 − e^{−1000/N})` khóa khác nhau, không phải `N`.

## Cách rà trước một task, đã chứng minh có hiệu quả

Trong chín task của Giai đoạn 3, việc **chạy thật mã mà kế hoạch đề xuất** trước khi giao đã tìm ra khiếm khuyết ở 3 trong 4 task được rà. Harness nạp các hàm dùng chung từ file thật qua `vm`, định nghĩa bộ sinh y như kế hoạch viết, rồi đối chiếu trên 1000 hạt:

1. `sinh` với `batBien` — bắt cận sai, ràng buộc bỏ sót.
2. **Bài `'đề in ra khớp số với khóa'`** cho bộ sinh không mang cờ — so `soTrongChuoi(khoa)` với `soTrongChuoi(de.noiDung.map(chuoiHoa).join(' '))`. **Bỏ sót phép này là lý do Task 6 bị chặn** dù đã "chạy thật".
3. Số khóa khác nhau so với `bienThe`.
4. Phân bố `nhomKhoa` so với sàn 10%.
5. Khổ giấy ca xấu nhất bằng Chrome không giao diện.

## Mười mục tồn đọng từ Giai đoạn 3

Xem `NGHIEM-THU-GD3.md` mục "Tồn đọng chuyển sang Giai đoạn 4". Nặng nhất và đáng làm sớm:

**Không `batBien` nào trong toàn dự án kiểm `de.nhan`** — nhãn của đề. Cả 55 bộ sinh đều hở. Giai đoạn 4 thêm 15 bộ nữa; nên bịt trước khi con số thành 70.

**Sàn 10% của bài kiểm tra nhánh là hằng số dùng chung**, nên bộ sinh nhiều nhánh phải canh chiều dấu bằng một bài riêng. `l9-he-pt` và `l9-pt-bac-hai` nhiều khả năng gặp lại chuyện này.

## Bài học đắt nhất, để không lặp lại

Lỗi nghiêm trọng nhất của cả dự án — đáp án hiện ra màn hình là rác — **sống sót qua chín lượt rà soát task** vì không lớp phòng thủ nào canh đúng thứ nó phá: `batBien` canh *dữ liệu*, còn bài `render` chỉ đòi *"chuỗi không rỗng"*.

Vì vậy mỗi kiểu giá trị mới của Giai đoạn 4 phải có **một bài khẳng định chuỗi đáp án chính xác**, không phải khẳng định tính chất. Và mỗi bài dựng DOM phải phủ **những nhánh mà bộ sinh thật sự tạo ra**, không chỉ một ca dễ — Giai đoạn 3 có hai lần bài dựng hình bỏ lọt vì ca kiểm tra không chạm nhánh nguy hiểm.
