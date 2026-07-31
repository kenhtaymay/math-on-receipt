# Toán trên giấy in nhiệt

Sinh đề toán ngẫu nhiên cho học sinh lớp 1 đến lớp 9, in ngay trên **máy in hóa đơn khổ 58mm** — thứ máy in đã có sẵn ở hầu hết quán xá, cửa hàng.

Một file HTML duy nhất. Nhấp đúp là chạy. Không cần cài gì, không cần mạng, không cần tài khoản.

**Dùng thử ngay:** https://kenhtaymay.github.io/math-on-receipt/

---

## Vì sao có nó

Hè đến, trẻ quên bài. Nhưng nhiều phụ huynh vừa trông con vừa bán hàng — không có thời gian ngồi soạn đề, không tiện mở máy tính lâu, và mua sách bài tập thì làm xong một lần là hết.

Cái máy in hóa đơn nằm ngay cạnh quầy thì lúc nào cũng rảnh.

Mở file, chọn lớp, bấm hai nút, xé tờ giấy đưa con. Con ngồi làm ngay tại quầy; **đáp án hiện trên màn hình** để bố mẹ liếc qua là chấm được, không phải tự tính lại. Hết tờ này thì bấm tạo tờ khác — đề mới hoàn toàn, không bao giờ trùng lặp đến mức con học thuộc.

Mỗi tờ tốn vài xu tiền giấy.

## Dùng thế nào

1. Tải file `math-on-receipt.html` về máy, **nhấp đúp** để mở bằng trình duyệt.
2. Chọn **Lớp**, số bài, số dòng kẻ để con làm, và những **dạng bài** muốn ôn (mặc định chọn hết).
3. Bấm **Tạo đề** → xem thử trên màn hình → bấm **In đề**.

Cột **Đáp án** nằm bên phải màn hình, dành cho người lớn.

## Cái gì ra giấy, cái gì không

**Giấy chỉ có đề.** Đáp án không bao giờ được in ra — dù bạn bấm In từ trình duyệt, bấm Ctrl+P, hay xuất PDF. Đây là ràng buộc được kiểm tra tự động bằng máy, không phải lời hứa suông: có một phép kiểm đo xem phần đáp án có được vẽ ra khi in hay không, và nó được chứng minh là bắt lỗi được bằng cách cố tình phá rồi xem nó có báo đỏ không.

Nói cách khác: con không nhìn trộm được đáp án ở mặt sau tờ giấy, vì đáp án chưa từng ở đó.

## Nội dung theo lớp

70 dạng bài, bám chương trình sách giáo khoa. **Chỉ có bài tính toán** — không có bài giải toán có lời văn, không có hình học.

| Lớp | Dạng bài |
|---|---|
| **1** (7) | Cộng, trừ trong phạm vi 10 · trong phạm vi 20 · cộng, trừ không nhớ trong phạm vi 100 · điền số còn thiếu · so sánh số |
| **2** (7) | Cộng, trừ có nhớ trong phạm vi 100 · cộng, trừ số đến 1 000 · bảng nhân, bảng chia 2 và 5 · dãy hai phép tính · so sánh số |
| **3** (8) | Bảng nhân, bảng chia 2–9 · nhân, chia với số có một chữ số · chia có dư · cộng, trừ trong phạm vi 100 000 · tính giá trị biểu thức · biểu thức có dấu ngoặc |
| **4** (8) | Nhân, chia số nhiều chữ số · cộng, trừ số nhiều chữ số · rút gọn, so sánh phân số · cộng, trừ, nhân, chia phân số · dấu hiệu chia hết |
| **5** (8) | Bốn phép tính với số thập phân · so sánh số thập phân · chuyển phân số ↔ số thập phân · tìm tỉ số phần trăm · tìm giá trị phần trăm của một số |
| **6** (8) | Cộng, trừ, nhân, chia số nguyên · phân số có số âm · lũy thừa · thứ tự thực hiện phép tính · ƯCLN, BCNN · phân tích ra thừa số nguyên tố |
| **7** (9) | Bốn phép tính với số hữu tỉ · giá trị tuyệt đối · căn bậc hai số học · tỉ lệ thức, dãy tỉ số bằng nhau · cộng, trừ, nhân, chia đa thức một biến · tính giá trị đa thức |
| **8** (7) | Hằng đẳng thức · phân tích đa thức thành nhân tử · rút gọn, cộng, trừ, nhân, chia phân thức · phương trình bậc nhất · hàm số bậc nhất |
| **9** (8) | Rút gọn căn thức · trục căn thức ở mẫu · căn bậc ba · hệ hai phương trình · phương trình bậc hai · định lý Vi-ét · bất phương trình bậc nhất · hàm số y = ax² |

Số dòng kẻ để con làm bài tự đổi theo lớp (lớp 1–2 là 3 dòng, lớp 8–9 là 10 dòng), và bạn chỉnh lại được.

## Khổ giấy

| | Bề rộng | Cách bày |
|---|---|---|
| **58mm** (mặc định) | giấy in nhiệt, nội dung 48mm | một cột |
| **A4** | giấy thường | **ba cột** (mỗi cột 58mm, cách nhau 8mm), đỡ phí giấy |

Chọn ở ô **Khổ giấy**. Mỗi đề được thiết kế để cao không quá 20mm — ngân sách này áp cho **cả hai khổ giấy**, không riêng giấy nhiệt — và có phép kiểm tự động đo từng dạng bài để bảo đảm không có đề nào tràn ra ngoài mép giấy.

Ba cột tiết kiệm được bao nhiêu: một tờ 30 bài lớp 9 (10 dòng kẻ mỗi bài) xuất ra PDF hết **3 trang**, so với **4 trang** của bản hai cột trước đây.

## Máy in của tôi in bị lệch thì sao

Máy in nhiệt mỗi hãng cắt mép một kiểu. Mở file bằng trình soạn thảo văn bản, tìm dòng này ở gần đầu file:

```css
:root { --kho-in: 48mm; --kho-to: 48mm; --co-chu: 11px; --so-cot: 1; }
```

- Giấy bị cắt mất mép → **giảm** `--kho-in` và `--kho-to` cùng nhau (thử `44mm`).
- Chữ quá nhỏ hoặc quá to → chỉnh `--co-chu`.

Nếu muốn đổi luôn cho cả hai khổ giấy, sửa bảng `KHO_GIAY` trong phần script.

## Không thu thập gì

Không tài khoản, không đăng nhập, không máy chủ, không gửi gì đi đâu. File chạy hoàn toàn trong trình duyệt của bạn, kể cả khi rút mạng.

Cũng **không lưu gì lại** — không cookie, không `localStorage`, không lịch sử. Đóng trang là sạch. Đề đã tạo không được ghi ở đâu cả, nên muốn giữ thì phải in ra hoặc lưu PDF.

---

## Dành cho người muốn sửa mã

Toàn bộ chương trình nằm trong `math-on-receipt.html`. Không có bước build, không có phụ thuộc ngoài. Phần script chia thành bảy khối được đánh số: bộ sinh số ngẫu nhiên · số học và định dạng số · các kiểu giá trị (phân số, đa thức, căn thức, phân thức…) · sổ đăng ký dạng bài · dựng DOM · giao diện · bài kiểm tra.

**Mỗi dạng bài là một lời gọi `dangKy`** gồm `sinh(r)` (sinh ra đề, đáp án, và một chuỗi `khoa` mô tả đầy đủ ca ấy) và `batBien(kq)` (từ `khoa` dựng lại đề và đáp án kỳ vọng rồi đối chiếu). `batBien` vừa là đặc tả vừa là phép kiểm — thêm một dạng bài là khung **tự sinh ra** cả chùm bài kiểm tra cho nó, không phải viết tay.

Chạy kiểm tra:

```bash
node chay-test.js          # 404 bài, chạy trong Node
```

hoặc mở `math-on-receipt.html?test=1` trong trình duyệt để chạy đủ **479 bài** (bao gồm các bài đo khổ giấy và bài dựng DOM chỉ chạy được khi có trình duyệt thật).

`chay-test.js` là công cụ chỉ dùng lúc phát triển — nó bóc phần script ra khỏi file HTML rồi chạy trong Node. Sản phẩm giao cho người dùng vẫn là đúng một file HTML.

Một nguyên tắc xuyên suốt: **một phép kiểm chỉ được tính là phép kiểm khi đã chứng minh được nó báo đỏ.** Mỗi lần thêm một lớp phòng thủ, cách làm là cố tình phá đúng thứ nó canh rồi xem nó có bắt được không. Nhiều lỗi trong dự án này từng sống sót qua hàng loạt lượt rà soát vì có phép kiểm trông rất chắc chắn nhưng thật ra không canh gì cả.

## Giới hạn đã biết

- **Chỉ có bài tính toán.** Không có toán có lời văn, không hình học, không biểu đồ.
- **Ở khổ A4, hành vi ngắt trang chưa được kiểm tự động.** Việc bài không bị cắt ngang giữa các cột thì đã có phép kiểm; còn việc trình duyệt chia trang khi in nhiều trang thì chưa có cách đo tự động, mới chỉ xem bằng mắt trên bản PDF.
- **Cột A4 sát ngưỡng xuống dòng.** Ở bề rộng cột dưới 57mm, dạng bài `l5-chuyen-doi` xuống thêm một dòng và cao 19,6mm trên ngân sách 20mm. Cột hiện tại là 58mm nên ca cao nhất chỉ 15,1mm, nhưng ai nới khe cột (`column-gap`) hay phóng to `--co-chu` của khổ A4 thì phải chỉnh `--kho-in` theo và chạy lại phép kiểm.
- Đã thử trên Chrome. Các trình duyệt khác nhiều khả năng chạy được nhưng chưa kiểm.

## Giấy phép

[0BSD](LICENSE) — dùng, sửa, phân phối vào bất kỳ mục đích gì, thương mại hay không, **không cần xin phép và không cần ghi nguồn**. Không kèm bảo hành.

Cứ lấy về, sửa cho hợp lớp con bạn, đưa cho hàng xóm. Không phải hỏi ai.

## Ghi chú về các file trong repo

| File | Là gì |
|---|---|
| `math-on-receipt.html` | **Toàn bộ ứng dụng.** Chỉ cần file này. |
| `index.html` | Vài dòng chuyển hướng, chỉ để GitHub Pages mở được ứng dụng từ địa chỉ gốc. Không chứa chương trình. |
| `chay-test.js` | Công cụ chạy kiểm tra dưới Node, chỉ dùng lúc phát triển. |
| `docs/` | Bản thiết kế và hồ sơ nghiệm thu từng giai đoạn. |
