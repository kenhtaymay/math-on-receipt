# Nghiệm thu Giai đoạn 2 — lớp 4 và lớp 5

**Nhánh:** `gd2-lop-4-5` · **Kế hoạch:** `docs/superpowers/plans/2026-07-29-math-on-receipt-gd2.md`

## Đã giao những gì

16 bộ sinh mới, nâng tổng số lên **38** và phủ trọn lớp 1–5:

| Lớp 4 | Lớp 5 |
|---|---|
| Cộng, trừ số có nhiều chữ số | Cộng, trừ số thập phân |
| Nhân với số có 2–3 chữ số | Nhân số thập phân |
| Chia cho số có 2 chữ số | Chia số thập phân |
| Dấu hiệu chia hết cho 2, 3, 5, 9 | So sánh số thập phân |
| Rút gọn phân số | Chuyển phân số và số thập phân |
| So sánh phân số | Tìm tỉ số phần trăm |
| Cộng, trừ phân số | Tìm giá trị phần trăm của một số |
| Nhân, chia phân số | Biểu thức có số thập phân |

Cùng ba thay đổi ở khung: kiểu `Frac` dựng **xếp chồng có gạch ngang** như sách giáo khoa; phép đo khổ giấy đổi từ đếm dòng sang **ngân sách chiều cao 20mm**; và ba cơ chế mới trong bộ máy kiểm tra (`khoaKhongPhaiSoDe`, sàn 10% cho nhóm, `cacNhom`).

## Các tầng kiểm chứng

| Tầng | Kết quả |
|---|---|
| `node chay-test.js` | **207/207** |
| `math-on-receipt.html?test=1` trong Chrome | **245/245** |
| Khổ giấy, đo trên dải 48mm so với ngân sách 20mm | chật nhất 18,26mm (`l5-chuyen-doi` nhánh phân-số-sang-thập-phân) |
| Bản in — đáp án không lên giấy | 20 dòng đáp án có nội dung thật, **0 dòng được vẽ**; đối chứng âm: 20 bài đề vẫn vẽ đủ |
| Hình thức, xem bằng ảnh chụp thật | phân số xếp chồng đúng ở cả đề lẫn đáp án; dấu phẩy thập phân đúng |

**Chưa làm được:** bấm nút trong trình duyệt thật và in ra máy in nhiệt thật. Mọi phép kiểm đều qua Chrome không giao diện.

## Nguyên tắc đã giữ

- Không bộ sinh nào có bài kiểm tra viết tay. Đăng ký một bộ sinh là tự sinh ra bài kiểm tra cho nó.
- Không bộ sinh lớp 1–5 nào có trường `ktra` — mọi bộ đều dựng đề ngược từ đáp án nên một phép kiểm xuôi sẽ chỉ chép lại phép dựng.
- Mọi phép kiểm mới đều phải được chứng minh là **đỏ được** trước khi nhận. Cận cứng, không vòng thử-lại dựa vào xác suất.

## Sáu lỗ "phép kiểm không bao giờ đỏ" đã bịt trong giai đoạn này

Đây là kiểu lỗi trở đi trở lại của dự án. Không lần nào bị phát hiện bằng cách chạy test — cả sáu đều lộ ra khi có người **cố tình phá thứ mà phép kiểm canh giữ**.

1. `nhomKhoa` cho `l3-bang-nhan` đỏ oan ngay trên mã lành (94,5%/5,5%) — loại bỏ, ghi rõ lý do tại chỗ.
2. `nhomKhoa` cho `l2-bang-nhan` chỉ bắt được **một chiều** chết nhánh; chiều kia cho 81,1%/18,9% và lọt lưới. Thay bằng phép thử thẳng lên `taoBangNhan` với bảng `[7]` và thừa số tự do `1..5` — phân biệt tuyệt đối, đỏ cả hai chiều.
3. Bài kiểm tra nhánh **mù với `nhomKhoa` ba giá trị**: một nhóm teo còn 1,8% vẫn qua. Bịt bằng sàn 10%.
4. Sàn 10% **không thấy được nhóm vắng mặt**. Với số thập phân, nhóm `bang` về đúng 0 với xác suất ~90% nếu nhánh ép bằng chết. Bịt bằng trường `cacNhom` khai báo trước.
5. Bài `render: chuoiHoa` gọi `sinh()` **ngoài `try`**: một bộ sinh ném lỗi thì mọi bộ đứng sau lặng lẽ không được kiểm.
6. **Phần bù của cờ `khoaKhongPhaiSoDe` không được máy nào canh** — xoá hẳn nó khỏi một `batBien` mà vẫn 206/206 và 244/244. Bịt bằng một bài ép `batBien` từ chối đề bịa.

Ngoài ra, bước "nhìn bằng mắt" của kế hoạch phát hiện 7–8% đáp án phân số in ra dạng `1/1`, `6/1`, `0/1` — không bài kiểm tra nào bắt được vì `ucln(n, 1) = 1` nên chúng vẫn "tối giản".

## Tồn đọng chuyển sang Giai đoạn 3

**1. `soTrongChuoi` mù thứ tự — đây là mục nặng nhất.**
Nó sắp xếp các số rồi so tập hợp, nên không thấy hoán vị. In đảo hai vế của một phép **không giao hoán** mà giữ nguyên đáp án thì mọi bài kiểm tra vẫn xanh: trẻ nhận `123 456 − 8 765 432` còn đáp án là một số dương. Lỗi kế thừa từ Giai đoạn 1, ảnh hưởng **32 bộ sinh**.

Có một nghịch lý chỉ ra hướng sửa: **6 bộ sinh mang cờ `khoaKhongPhaiSoDe` lại được canh chặt hơn 32 bộ còn lại**, vì `batBien` của chúng so **chuỗi đề nguyên văn** nên miễn nhiễm. Hướng đúng là mở rộng kiểu tái dựng chuỗi đó ra toàn sổ đăng ký, chứ không giữ nó như ngoại lệ.

**2. Cận của `l4-so-sanh-phan-so` là hợp của hai nhánh** (tử `1..18`, mẫu `2..24`) nên lỏng hơn thiết kế của nhánh bốc tự do (`1..9` / `2..12`). Đo thực nghiệm cho thấy gần như không khai thác được — nhánh nhân đôi khuếch đại mọi phép nới nên xác suất lọt cỡ 10⁻⁹. Muốn chặt thì `batBien` phải tự nhận nhánh, mà suy luận "hai vế bằng nhau ⇒ nhánh ép bằng" có ca nhập nhằng.

**3. `bienThe: 250` của `l5-ti-so-phan-tram` mất độ nhạy với thoái hoá nhỏ.** Ngưỡng 300 cũ bắt được việc lỡ xoá một phần tử vừa khỏi `MAU_TI_SO` (còn 263, 290, 289 khóa); ngưỡng 250 thì lọt. Đổi lại ngưỡng 300 chỉ dư 5 nên cực dễ vỡ trước bất kỳ thay đổi vô hại nào. Muốn cả hai thì phải làm phép lấy mẫu đều hơn trên không gian 360 khóa.

**4. Trùng lặp.** Khối tái dựng chuỗi đề lặp 7 lần; `nhomKhoa` dạng `cong`/`tru` lặp 7 lần y hệt; lô-gic so sánh ba nhánh viết lại độc lập ở 6 chỗ. Gộp khối tái dựng đề vào một hàm dùng chung sẽ làm mục 1 dễ bịt hơn.

**5. `dungPhanTu` dựng `Frac(3, 1)` thành `"3"` còn `chuoiHoa` dựng thành `"3/1"`.** Chưa lệch vì đề chưa bao giờ có mẫu số 1, nhưng mọi phép đối chiếu đề đều đi qua `chuoiHoa`, nên ngày nào đề có mẫu 1 thì chúng sẽ so nhầm với thứ không được vẽ ra.

**6. Danh sách `duocPhep` và `cacNhom` là hằng viết tay.** Cố ý — chúng buộc mỗi lần gỡ guard phải là quyết định có người duyệt. Nhưng nếu một bộ sinh bị xoá thì mục thừa nằm lại mà không ai báo.

**7. Sàn 10% là hằng số dùng chung cho mọi `nhomKhoa`.** Nếu Giai đoạn 3 cần một nhóm hiếm chính đáng dưới 10% thì phải cho ngoại lệ theo bộ sinh.
