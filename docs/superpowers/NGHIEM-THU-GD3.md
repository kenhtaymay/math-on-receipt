# Nghiệm thu Giai đoạn 3 — lớp 6 và lớp 7

**Nhánh:** `gd3-lop-6-7` · **Kế hoạch:** `docs/superpowers/plans/2026-07-30-math-on-receipt-gd3.md`

## Đã giao những gì

17 bộ sinh mới, nâng tổng số lên **55** và phủ trọn lớp 1–7:

| Lớp 6 | Lớp 7 |
|---|---|
| Phân tích ra thừa số nguyên tố | Bốn phép tính với số hữu tỉ |
| Tìm ƯCLN | Giá trị tuyệt đối |
| Tìm BCNN | Căn bậc hai số học |
| Cộng, trừ số nguyên | Tỉ lệ thức — tìm x |
| Nhân, chia số nguyên | Dãy tỉ số bằng nhau |
| Lũy thừa với số mũ tự nhiên | Cộng, trừ đa thức một biến |
| Thứ tự thực hiện phép tính | Nhân đa thức một biến |
| Phân số có số âm | Chia đa thức một biến |
| | Tính giá trị đa thức tại x = a |

Cùng ba kiểu giá trị mới — `LuyThua` (số mũ trên), `Poly` (đa thức một biến với bốn phép tính), `Cap` (cặp nghiệm) — hai hàm số học dùng chung (`soHoc.bcnn`, `soHoc.phanTichNguyenTo`), và một dạng đáp án mới (`kieu: 'thuaSo'`).

## Các tầng kiểm chứng

| Tầng | Kết quả |
|---|---|
| `node chay-test.js` | **301/301** |
| `math-on-receipt.html?test=1` trong Chrome | **356/356** |
| Khổ giấy, đo trên dải 48mm so với ngân sách 20mm | chật nhất 13,76mm |
| Đáp án trên màn hình, 55 bộ × 300 hạt qua `dungDapAn` thật | 16 500 mẫu, 0 lỗi, 0 rỗng, đọc được |
| Bản in — đáp án không lên giấy | `#cot-dap-an` mang `khong-in`, `@media print` ẩn bằng `!important` |

**Chưa làm được:** bấm nút trong trình duyệt thật và in ra máy in nhiệt thật. Mọi phép kiểm đều qua Chrome không giao diện.

## Mục tồn đọng nặng nhất của Giai đoạn 2 đã bịt

`soTrongChuoi` sắp xếp số trước khi so nên bài `'đề in ra khớp số với khóa'` **mù thứ tự** — in đảo hai vế của một phép không giao hoán mà giữ nguyên khóa và đáp án thì không bài nào báo đỏ. Ảnh hưởng 32 bộ sinh.

Hoá ra là sửa **một dòng**: bỏ `.sort()`. Đo trước cho thấy 207/207 vẫn xanh (không bộ nào phụ thuộc phép sắp xếp) còn phép đảo vế thì bị bắt ngay. Rà soát sau đó quét 200 000 hạt × 32 bộ sinh — 6,4 triệu ca, 0 lệch.

## Mười bốn lỗ "phép kiểm không bao giờ đỏ" đã bịt trong giai đoạn này

Đây là kiểu lỗi trở đi trở lại của dự án, và **tám** trong số đó xảy ra ở riêng giai đoạn này. Không lần nào bị phát hiện bằng cách chạy test — cả mười bốn đều lộ ra khi có người **cố tình phá thứ mà phép kiểm canh giữ**.

1. Bài dạng "phải ném lỗi" **đạt với zero dòng cài đặt**, vì `ReferenceError` bị `catch` tính là "đã ném lỗi đúng".
2. Cùng bài ấy, sau khi vá, **vẫn đạt** khi thiếu một *phương thức* trên object có thật — vì đó là `TypeError` chứ không phải `ReferenceError`. Đây mới là hình thái hay gặp, vì mọi kiểu và hàm dùng chung của dự án đều là phương thức trên object có sẵn.
3. `Poly.bang()` thoái hoá về so hệ số hằng mà cả chín bài `Poly` vẫn đạt — và `bang()` là trọng tài đúng/sai duy nhất cho các bài cộng, trừ, nhân, chia.
4. `Poly.cong` mất hạng tử bậc cao mà cả chín bài vẫn đạt, vì dữ liệu test đều cùng bậc nên `Math.min` bằng `Math.max`.
5. `nhomKhoa` phân theo phép tính nên **mù với tổ hợp dấu** — ba bộ sinh số nguyên âm có thể mất sạch một tổ hợp mà không ai báo.
6. `l7-so-huu-ti` có thể bị **xoá sạch số âm** mà 296/296 vẫn xanh: nó là bộ duy nhất trong bốn bộ cùng dạng thiếu *cả hai* lớp bảo vệ.
7. Một `batBien` thiếu dòng chặn đáp án âm mà bộ sinh cùng dạng bên cạnh thì có — tìm ra bằng **phép so tính đối xứng**.
8. Bài kiểm tra `Cap` không phân biệt được bản thoái hoá chỉ so `x`, vì cả ba ca đều lệch ở `x`. `Poly` đã học bài này; `Cap` thì không.
9. `inSoCoDau` và `inSoCoDauKhongNgoac` — đường in số âm ra **giấy** — không có bài nào canh. Chúng tự mù vì `batBien` dựng chuỗi mong đợi bằng **chính hàm ấy**, còn `soTrongChuoi` thì mù dấu.
10. Bài dựng DOM của `Poly` chỉ khẳng định *tính chất* trên **một** đa thức không chạm hai nhánh nguy hiểm nhất — bốn đột biến đường DOM sống sót, gồm cả "đáp án 0 in ra rỗng".
11. Cùng bài ấy sau khi siết, vẫn thiếu ca **hai thẻ `sup`** — mà đó là dạng `l7-cong-tru-da-thuc` sinh ra thật.
12. Nửa sau bài `Poly: chia ném lỗi` chỉ đòi "có ném lỗi", nên bỏ guard vẫn xanh trong khi `0 : 0` **lặng lẽ** trả về thương 0.
13. Ba phép kiểm không thể kích hoạt: `giá trị vượt một triệu` (hai cận đã bao hàm), `phép chia còn dư` (tích luôn chia hết), và hai phép kiểm `hs[1] === 0` (bất biến của lớp `Poly`).
14. Bài canh quy ước SGK dùng **ký tự thật** cho cả hằng số lẫn giá trị đối chiếu, nên một công cụ chuẩn hoá file đổi **cả hai cùng nhau** và bài vẫn xanh — trong khi sản phẩm lặng lẽ in dấu trừ ASCII lên giấy.

## Lỗi nghiêm trọng nhất, và vì sao mọi lớp phòng thủ bỏ qua nó

Đáp án của `l6-thua-so-nguyen-to` hiện ra màn hình là **rác**: đề `462 = ...` cho `213171111` thay vì `2 × 3 × 7 × 11`. `dap` là mảng lồng nên `chuoiHoa` nối phẳng không dấu phân cách.

Nó sống sót qua chín lượt rà soát task vì **không lớp nào canh đúng thứ nó phá**:

- `batBien` so `JSON.stringify(kq.dap)` — canh **dữ liệu**, và dữ liệu đúng.
- Bài `render: chuoiHoa` chỉ đòi **"chuỗi không rỗng"** — mà `"213171111"` không rỗng.

Cả 55 bộ sinh đi qua đúng hai lớp ấy, và chúng cùng mù một chỗ: **không ai khẳng định chuỗi đáp án phải bằng cái gì**. Đây là bộ sinh duy nhất có đáp án dạng mảng lồng nên là bộ duy nhất phơi ra lỗ.

Điều làm nó nghiêm trọng hơn một lỗi hiển thị thường: sản phẩm này tồn tại để cha mẹ **đối chiếu đáp án trên màn hình** với bài con làm trên giấy. Với bộ sinh ấy, vòng lặp đó đứt hẳn.

Đã bịt bằng dạng giá trị `kieu: 'thuaSo'` có nhánh riêng trong `chuoiHoa` và `dungPhanTu`, cộng một bài khẳng định **chuỗi đáp án chính xác**. Rà soát sau đó quét cả 55 bộ × 300 hạt qua đường dựng DOM thật và chụp màn hình để tự đọc — không còn bộ nào cùng loại.

## Tồn đọng chuyển sang Giai đoạn 4

**1. Không `batBien` nào trong toàn dự án kiểm `de.nhan` — nhãn của đề.** Nếu một bộ sinh in nhãn sai, chẳng hạn `"Tìm x:"` cho bài hỏi `y`, thì không gì bắt được. Cả 55 bộ sinh đều hở lớp này.

**2. Sàn 10% của bài kiểm tra nhánh là hằng số dùng chung.** `l7-so-huu-ti` cần 12 nhóm (4 phép × 3 tổ hợp dấu) nhưng đo được 11/12 nhóm dưới 10%, thấp nhất 7,0% — nên chiều dấu của nó phải canh bằng **một bài riêng**, không qua cơ chế dùng chung. Bộ sinh nào sau này cũng nhiều nhánh sẽ lại cần một bài riêng. Muốn cơ chế dùng chung thì phải cho `dangKyKiemTraChoMoiBoSinh` đọc sàn từ chính bộ sinh.

**3. `l7-gia-tri-tuyet-doi` có `nhomKhoa` hai nhóm, thiếu chiều dấu.** Nhẹ hơn mục 2 vì `batBien` vẫn chặn "cả hai dương", nên đề không mất hết số âm, chỉ mất tính đa dạng.

**4. Ba cờ `khoaKhongPhaiSoDe` không cần thiết** — `l6-thua-so-nguyen-to`, `l7-gia-tri-tuyet-doi`, `l7-can-bac-hai`. Bỏ cờ thì mọi bài vẫn xanh vì số trong khóa vốn khớp số trong đề. Không mất độ phủ thật (`batBien` của chúng dựng lại chuỗi đề, chặt hơn), nhưng danh sách `duocPhep` dài thêm ba mục không cần và biến danh sách duyệt thành con dấu.

**5. Bài `dinhDangSo: … dấu phẩy động` vẫn dùng ký tự thật** — cùng điểm yếu như mục 14 ở trên, chưa neo vào escape.

**6. `chuoi()` và `dungPhanTu` của `Poly` lệch nhau với hệ số ≥ 1000**, vì `dungPhanTu` gọi `dinhDangSo` (có dấu cách hàng nghìn) còn `chuoi()` ghép chuỗi thô. `batBien` chặn hệ số ở `±9` nên chưa tới được.

**7. `docPolyTuKhoa`: lập luận "regex đã bao hàm" là lập luận đo được, không tuyệt đối.** Một chuỗi từ 309 chữ số trở lên cho `Number(...) === Infinity`, và `Number.isInteger(Infinity)` là `false`. Không bộ sinh nào tạo được đầu vào ấy (quét 8 000 đoạn khóa, 0 ca), nhưng nếu Giai đoạn 4 cho nhập khóa thủ công thì phải kiểm lại.

**8. `Poly.prototype.chia` và `LuyThua.prototype.giaTriSo` chưa bộ sinh nào gọi.** Chúng là móc cho Giai đoạn 4 theo spec và đều có bài kiểm tra riêng, nhưng chưa từng chạy trong sản phẩm.

**9. Đáp án âm không sai về toán ở lớp 7** — trẻ học số âm từ lớp 6. `l7-gia-tri-tuyet-doi` và `l7-can-bac-hai` đang tự đặt ràng buộc "hiệu không âm"; có thể bỏ hẳn để đề đa dạng hơn.

**10. Ba mục tồn đọng của Giai đoạn 2 vẫn chưa xử lý** — xem `NGHIEM-THU-GD2.md` mục 2, 3 và 4: cận hợp hai nhánh của `l4-so-sanh-phan-so`, độ nhạy của `bienThe: 250` ở `l5-ti-so-phan-tram`, và phần trùng lặp mã.

## Một bài học về công cụ, không phải về mã

Ba lần trong dự án này một **công cụ đo của chính người điều phối** cho kết luận sai, và cả ba đều cùng khuôn — công cụ im lặng bỏ qua thứ nó lẽ ra phải kiểm:

- `getComputedStyle(e).display` báo `block` cho phần tử nằm trong tổ tiên `display:none`, suýt dẫn tới việc đi tìm một lỗi không tồn tại. Phải đo bằng `getClientRects()`.
- Một biểu thức chính quy khớp **0 ký tự**, khiến kết quả "vẫn xanh" chạy trên mã nguyên vẹn và chẳng chứng minh gì.
- Harness rà trước chạy suốt bốn task mà **chưa bao giờ chạy bài đối chiếu khóa–đề** — chính bài đã chặn hẳn Task 6.

Và một lần nữa ở đợt sửa cuối: một phép sửa trông như đã ăn (chú thích và hai phép kiểm mới đều vào file) nhưng hai dòng khai báo thì không — chỉ biết khi xem `od -c`, không phải khi xem `grep`.

Quy tắc rút ra: **mọi phép đo phải có đối chứng âm**, và mọi phép sửa mã phải được xác nhận bằng chính thứ nó vừa sửa, không phải bằng việc lệnh chạy xong không báo lỗi.
