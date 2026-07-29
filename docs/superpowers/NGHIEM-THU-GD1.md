# Nghiệm thu Giai đoạn 1

Ngày: 2026-07-29
Nhánh `gd1-khung-va-lop-1-3` đã gộp về `master` tại `39d3093`.

## Kết quả kiểm chứng

| Tầng | Ai chạy | Kết quả |
|---|---|---|
| Bộ test Node (`node chay-test.js`) | tự động | 129/129 |
| Trang tự kiểm tra (`?test=1`) | tự động, Chrome không giao diện | 151/151 |
| 9 mục giao diện (17 khẳng định con) | tự động, lái bằng kịch bản | 17/17 |
| 22 mục bản in (`getComputedStyle`) | tự động | 22/22 |
| **Bản xem trước khi in với máy in nhiệt 58mm** | **người dùng** | **ĐẠT** |

Mục cuối là mục duy nhất không tự động hóa được: Chrome ở chế độ không giao diện
luôn xuất khổ Letter nên không chứng minh được `@page { size: 58mm auto }` theo
cả hai chiều. Người dùng đã tự mở hộp thoại in và xác nhận.

## Phạm vi đã giao

22 bộ sinh đề lớp 1–3 theo chương trình Việt Nam, bộ chọn đề chống trùng,
giao diện, CSS in khổ 58mm, và trang tự kiểm tra chạy trong trình duyệt.
Sản phẩm là đúng một file `math-on-receipt.html` (68 KB), nhấp đúp là chạy.

## Tồn đọng chuyển sang Giai đoạn 2

1. `l2-day-hai-phep` và nhánh đảo thứ tự trong `taoBangNhan` (dùng bởi
   `l2-bang-nhan`, `l3-bang-nhan`) chưa có `nhomKhoa`, nên nếu một nhánh sinh
   chết thì không bài kiểm tra nào bắt được. Bài test đã có sẵn và tổng quát;
   chỉ cần thêm trường `nhomKhoa` vào hai chỗ.
2. `doKhoGiay` đếm số dòng bằng cách chia chiều cao cho chiều cao một dòng chữ.
   Phân số xếp chồng cao bằng hai dòng chữ, nên phép đếm này sẽ sai ngay khi
   Giai đoạn 2 bắt đầu. Phải đổi thành ngân sách chiều cao theo mm.
3. `dinhDangSo` chưa an toàn với số thập phân dấu phẩy động: lớp 5 sẽ sinh ra
   những giá trị như `0,30000000000000004`.
4. `dungDe` hiện dựng mỗi phần tử của `noiDung` thành đúng một dòng chứa đúng
   một nguyên tử. Phân số cần văn bản và phân số nằm xen kẽ trên cùng một dòng.
5. `dungDapAn` đặt thẳng `textContent`, bỏ qua bộ dựng hình, nên đáp án phân số
   sẽ hiện dạng phẳng `23/20`.
