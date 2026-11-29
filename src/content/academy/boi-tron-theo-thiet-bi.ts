import type { Course } from "./types";

// Draft written from general maintenance practice and equipment makers'
// published guidance — to be reviewed by Phúc Thọ's engineer before the
// status becomes "published".
export const boiTronTheoThietBi: Course = {
  slug: "boi-tron-theo-thiet-bi",
  title: "Bôi trơn theo thiết bị",
  summary:
    "Hệ thủy lực, hộp số công nghiệp, máy nén khí, động cơ diesel và máy phát, bơm – quạt – động cơ điện: chọn dầu, theo dõi và các lỗi thường gặp; cách lập chương trình bôi trơn cho nhà máy.",
  audience: "Kỹ sư bảo trì, kỹ thuật viên",
  status: "review",
  lessons: [
    {
      slug: "he-thong-thuy-luc",
      title: "Hệ thống thủy lực",
      minutes: 12,
      body: `Trong hệ thủy lực, dầu vừa là chất bôi trơn vừa là môi chất truyền lực. Khe hở trong bơm và van chỉ vài micromet, nên hệ thủy lực nhạy với dầu bẩn hơn hầu hết các thiết bị khác.

## Chọn dầu
- Độ nhớt: nhà sản xuất bơm quy định một "cửa sổ" độ nhớt ở nhiệt độ làm việc. Ví dụ thường gặp trong tài liệu của các hãng bơm piston: tối ưu khoảng 16 – 36 mm²/s, không dưới khoảng 10 mm²/s, và khi khởi động lạnh không quá khoảng 1.000 mm²/s. Từ đó chọn cấp ISO VG phù hợp với nhiệt độ dầu thực tế — trong nhà xưởng ở Việt Nam thường là VG 46 hoặc 68.
- Loại dầu: HM (DIN HLP) cho máy trong nhà, nhiệt độ ổn định; HV (DIN HVLP) cho máy di động, ngoài trời, dải nhiệt độ rộng.
- Có kẽm hay không kẽm: theo yêu cầu của hãng bơm và hệ thống.
- Phê duyệt: nhiều hãng bơm, van có danh sách hoặc phân loại riêng; thiết bị còn bảo hành nên dùng dầu đạt phê duyệt.
- Nơi có nguy cơ cháy (lò nung, đúc, cán nóng): dùng chất lỏng thủy lực chống cháy như loại nước – glycol. Loại này không trộn với dầu khoáng, cần gioăng và sơn tương thích, phải theo dõi hàm lượng nước — chuyển đổi phải theo quy trình của nhà sản xuất.

## Theo dõi hằng ngày
- Mức dầu trong bể.
- Nhiệt độ dầu: thường nên giữ trong khoảng 40 – 60°C. Nguyên tắc kinh nghiệm: trên khoảng 60°C, mỗi khi nhiệt độ dầu tăng thêm 10°C thì tuổi thọ dầu do oxy hóa giảm khoảng một nửa.
- Chỉ báo chênh áp của bộ lọc.
- Tiếng bơm: tiếng lạo xạo như có sỏi là dấu hiệu xâm thực hoặc lọt khí.
- Mặt dầu trong bể: có bọt, dầu đục.

## Lỗi thường gặp
### Dầu quá nóng
Két làm mát bẩn, quạt hỏng; van an toàn đặt sai hoặc bị kẹt mở; rò rỉ nội bộ ở bơm, xi-lanh đã mòn; dầu sai cấp độ nhớt. Nhiệt độ cao làm dầu nhanh oxy hóa, tạo cặn và làm gioăng chóng hỏng.

### Bọt và lọt khí
Mức dầu thấp; đường hồi xả trên mặt dầu; hở đường hút; dầu bị lẫn nước hoặc lẫn dầu khác. Khí trong dầu làm hệ thống chạy giật, ồn và tăng tốc độ oxy hóa.

### Van kẹt, điều khiển không chính xác
Hạt bẩn và cặn vecni (lớp màng dính màu nâu do dầu bị oxy hóa) bám trên con trượt van. Hệ có van servo, van tỉ lệ đặc biệt nhạy cảm.

### Bơm mòn nhanh
Dầu bẩn, xâm thực ở đường hút, dầu quá loãng ở nhiệt độ làm việc.

### Nước trong dầu
Ngưng tụ qua lỗ thông hơi, rò két làm mát, rửa máy bằng nước. Dầu đục là dấu hiệu dễ thấy nhất.

Phần lớn các lỗi trên phòng được bằng ba việc: giữ dầu sạch (lọc thông hơi, lọc khi châm, thay lọc đúng lúc), giữ dầu mát và phân tích dầu định kỳ — xem khóa Kiểm soát nhiễm bẩn và phân tích dầu.`,
      quiz: [
        {
          question: "Vì sao hệ thủy lực nhạy với dầu bẩn hơn nhiều thiết bị khác?",
          options: [
            "Vì dầu thủy lực rất đắt",
            "Vì khe hở trong bơm và van chỉ vài micromet",
            "Vì hệ thủy lực không có lọc",
            "Vì dầu thủy lực có màu sáng",
          ],
          answer: 1,
          explanation: "Hạt bẩn cỡ khe hở làm mòn bơm, kẹt van và gây rò rỉ nội bộ.",
        },
        {
          question: "Nhiệt độ dầu thủy lực tăng từ 60°C lên 70°C thì tuổi thọ dầu do oxy hóa thay đổi thế nào?",
          options: [
            "Không đổi",
            "Giảm khoảng một nửa theo nguyên tắc kinh nghiệm",
            "Tăng gấp đôi",
            "Giảm 10%",
          ],
          answer: 1,
          explanation: "Tốc độ oxy hóa tăng khoảng gấp đôi khi nhiệt độ tăng 10°C, nên tuổi thọ dầu giảm khoảng một nửa.",
        },
        {
          question: "Máy xúc làm việc ngoài trời, khởi động sáng sớm rồi chạy nóng cả ngày nên dùng loại dầu thủy lực nào?",
          options: [
            "HM/HLP thông thường",
            "HV/HVLP có chỉ số độ nhớt cao",
            "Dầu động cơ",
            "Dầu bánh răng",
          ],
          answer: 1,
          explanation: "Dầu chỉ số độ nhớt cao giữ độ nhớt ổn định hơn trong dải nhiệt độ rộng.",
        },
        {
          question: "Dầu trong bể có nhiều bọt. Nguyên nhân nào nên kiểm tra đầu tiên?",
          options: [
            "Màu sơn của bể",
            "Mức dầu thấp, đường hồi xả trên mặt dầu, hở đường hút",
            "Dầu quá mới",
            "Nhiệt độ phòng quá thấp",
          ],
          answer: 1,
          explanation: "Đây là các nguyên nhân cơ học phổ biến nhất làm khí lọt vào và tạo bọt.",
        },
      ],
    },
    {
      slug: "hop-so-cong-nghiep",
      title: "Hộp số công nghiệp",
      minutes: 11,
      body: `Bánh răng chịu áp suất tiếp xúc rất lớn, vừa lăn vừa trượt. Dầu bánh răng phải giữ được màng dầu đàn hồi thủy động và có phụ gia bảo vệ khi màng dầu mỏng.

## Hai nhóm hộp số
- Bánh răng trụ, bánh răng nghiêng, bánh răng côn: tiếp xúc vừa lăn vừa trượt. Dùng dầu bánh răng có phụ gia cực áp (ISO CKD, DIN 51517-3 CLP).
- Hộp số trục vít – bánh vít: chủ yếu là trượt, sinh nhiều nhiệt, hiệu suất thấp hơn. Bánh vít thường bằng đồng thanh nên phải tránh dầu có phụ gia lưu huỳnh hoạt tính ăn mòn đồng. Dầu tổng hợp (PAG hoặc PAO) thường giúp giảm nhiệt độ và tăng hiệu suất — chọn theo khuyến cáo của hãng.

## Chọn dầu
- Cấp độ nhớt theo nhà sản xuất hộp số, phụ thuộc tốc độ vòng của bánh răng, tải và nhiệt độ: tốc độ càng thấp, tải càng nặng thì độ nhớt càng cao. Hộp số kín công nghiệp thường dùng ISO VG 150 – 460; hộp số trục vít thường cần độ nhớt cao hơn.
- Hộp số hiện đại có bánh răng tôi cứng bề mặt thường yêu cầu dầu chống vi rỗ (micropitting) — kiểm tra trong tài liệu và danh sách dầu được phê duyệt của hãng.
- Đổi từ dầu khoáng sang dầu tổng hợp: kiểm tra tương thích với gioăng, sơn bên trong; PAG phải xả sạch, súc rửa.

## Theo dõi
- Mức dầu: đúng vạch. Quá đầy làm dầu bị khuấy, nóng và tạo bọt; quá thấp làm bánh răng và ổ thiếu dầu.
- Nhiệt độ vỏ hộp số, tiếng ồn, độ rung.
- Rò rỉ ở phớt; nắp thông hơi có sạch không.
- Mở nắp thăm (khi dừng máy) để xem bề mặt răng: vết tiếp xúc, rỗ, xước.
- Nút xả từ tính: lượng mạt sắt bám vào.
- Phân tích dầu: độ nhớt, nước, sắt, đồng (hộp số trục vít), chỉ số PQ, độ sạch.

## Lỗi thường gặp
### Cào xước (scuffing)
Vết xước theo chiều cao răng do màng dầu bị phá vỡ: quá tải, dầu loãng hơn yêu cầu, thiếu phụ gia cực áp, chạy rà không đúng.

### Rỗ và vi rỗ
Do mỏi bề mặt: tải lặp lại, độ nhớt không đủ, dầu không có khả năng chống vi rỗ, nước trong dầu.

### Quá nhiệt
Quá đầy dầu, sai cấp độ nhớt, môi trường nóng, hộp số trục vít quá tải, quạt làm mát bẩn.

### Nước và bụi
Hộp số ngoài trời, nơi rửa máy: nước lọt qua phớt và nắp thông hơi, nhất là khi hộp số nguội đi sau ca làm việc. Dùng lọc thông hơi hút ẩm, kiểm tra phớt.

### Mòn bánh vít
Đồng trong dầu tăng dần qua các lần phân tích; thường do tải nặng, dầu không phù hợp hoặc nhiệt độ cao.`,
      quiz: [
        {
          question: "Hộp số trục vít có bánh vít bằng đồng thanh cần lưu ý gì khi chọn dầu?",
          options: [
            "Dùng dầu có càng nhiều lưu huỳnh hoạt tính càng tốt",
            "Tránh phụ gia lưu huỳnh hoạt tính ăn mòn đồng; chọn dầu theo khuyến cáo của hãng",
            "Dùng dầu động cơ",
            "Dùng dầu thủy lực VG 32",
          ],
          answer: 1,
          explanation: "Phụ gia lưu huỳnh hoạt tính có thể tấn công đồng ở nhiệt độ làm việc cao của hộp số trục vít.",
        },
        {
          question: "Đổ dầu quá vạch mức trong hộp số dẫn đến?",
          options: [
            "Bánh răng được bảo vệ tốt hơn",
            "Dầu bị khuấy, hộp số nóng lên và dễ tạo bọt",
            "Giảm tiếng ồn vĩnh viễn",
            "Không ảnh hưởng",
          ],
          answer: 1,
          explanation: "Bánh răng khuấy lượng dầu thừa sinh nhiệt và cuốn khí vào dầu.",
        },
        {
          question: "Vết xước chạy theo chiều cao răng xuất hiện sau khi tăng tải. Nguyên nhân hợp lý là?",
          options: [
            "Màng dầu bị phá vỡ: quá tải, dầu loãng hoặc thiếu phụ gia cực áp",
            "Dầu quá đặc",
            "Bánh răng quá mới",
            "Nắp thăm bị mở",
          ],
          answer: 0,
          explanation: "Cào xước (scuffing) là dạng mài mòn dính khi màng dầu không chịu nổi tải.",
        },
      ],
    },
    {
      slug: "may-nen-khi",
      title: "Máy nén khí",
      minutes: 10,
      body: `Dầu máy nén khí làm việc trong điều kiện khắc nghiệt: nhiệt độ cao, tiếp xúc liên tục với không khí nén giàu oxy và hơi nước. Chọn sai dầu không chỉ làm hỏng máy mà còn có thể gây cháy.

## Các loại máy nén và vai trò của dầu
- Máy nén trục vít ngâm dầu (phổ biến nhất trong nhà máy): dầu được phun vào buồng nén để bôi trơn ổ và rô-to, làm kín khe hở giữa các rô-to và hấp thụ nhiệt nén, sau đó được tách khỏi khí nén ở bình tách dầu và đi qua két làm mát.
- Máy nén piston: dầu bôi trơn xi-lanh, van và cơ cấu tay quay. Cặn dầu bám ở van xả và đường ống xả nóng là nguyên nhân của nhiều vụ cháy, nổ máy nén.
- Máy nén ly tâm: dầu chỉ bôi trơn ổ và hộp số tăng tốc, không tiếp xúc khí nén — thường dùng dầu loại tuabin.

## Chọn dầu
- Dùng đúng loại dầu máy nén khí theo hãng máy. Không dùng dầu động cơ: phụ gia của dầu động cơ dễ tạo cặn carbon ở nhiệt độ cao.
- Máy nén trục vít: thường ISO VG 32 hoặc 46. Dầu khoáng chất lượng cao cho chu kỳ thay ngắn hơn; dầu tổng hợp (PAO, ester, polyglycol) cho chu kỳ dài hơn và chịu nhiệt tốt hơn. Nhiều hãng máy có dầu riêng cho máy còn bảo hành.
- Máy nén piston: thường ISO VG 68 – 150, theo DIN 51506 VDL hoặc yêu cầu của hãng; dầu ít tạo cặn carbon.
- Không trộn các loại dầu tổng hợp khác nhau; polyglycol đặc biệt không tương thích với dầu khoáng và PAO.

## Theo dõi
- Nhiệt độ khí và dầu sau cấp nén theo khuyến cáo của hãng. Quá nóng làm dầu oxy hóa nhanh, tạo vecni. Quá mát cũng có hại: hơi nước trong khí nén ngưng tụ trong dầu, gây nhũ hóa và gỉ — dễ xảy ra ở Việt Nam vì độ ẩm cao, nhất là máy chạy non tải.
- Mức dầu; lượng dầu hao hụt theo khí nén (bình tách dầu bị hỏng hoặc quá đầy dầu).
- Chênh áp lọc dầu, lọc tách dầu.
- Phân tích dầu: độ nhớt, trị số axit (TAN), nước, cặn oxy hóa — để quyết định thay dầu đúng lúc.

## Lỗi thường gặp
### Cặn, vecni và quá nhiệt
Dầu bị oxy hóa tạo vecni bám trên két làm mát, van nhiệt, làm máy nóng hơn — vòng lặp tự tăng. Xử lý: tìm nguyên nhân nóng, súc rửa bằng dung dịch phù hợp khi thay dầu, rút ngắn chu kỳ.

### Dầu nhũ hóa, có nước
Máy chạy quá mát, chạy non tải nhiều, phòng máy ẩm nóng. Kiểm tra van điều nhiệt, xả nước ngưng định kỳ.

### Hao dầu theo khí nén
Lọc tách dầu hỏng, đường hồi dầu tắc, mức dầu quá cao hoặc dầu tạo bọt.

### Cặn carbon ở máy nén piston
Nhiệt độ xả cao, dầu sai loại hoặc quá nhiều dầu ở xi-lanh. Vệ sinh van, đường ống xả định kỳ — đây là vấn đề an toàn.`,
      quiz: [
        {
          question: "Vì sao không nên dùng dầu động cơ cho máy nén khí?",
          options: [
            "Vì dầu động cơ quá rẻ",
            "Vì phụ gia của dầu động cơ dễ tạo cặn carbon ở nhiệt độ cao, gây hỏng máy và nguy cơ cháy",
            "Vì dầu động cơ không có màu",
            "Vì dầu động cơ quá loãng",
          ],
          answer: 1,
          explanation: "Máy nén khí cần dầu chuyên dùng, ít tạo cặn và bền oxy hóa trong không khí nén nóng.",
        },
        {
          question: "Máy nén trục vít chạy non tải nhiều trong phòng máy ẩm, dầu bị đục. Nguyên nhân có thể là?",
          options: [
            "Dầu quá nóng",
            "Máy chạy quá mát, hơi nước ngưng tụ trong dầu",
            "Dầu quá mới",
            "Lọc gió quá sạch",
          ],
          answer: 1,
          explanation: "Nhiệt độ dầu thấp hơn điểm sương làm nước ngưng tụ và nhũ hóa dầu.",
        },
        {
          question: "Vấn đề an toàn nghiêm trọng ở máy nén piston liên quan đến dầu là?",
          options: [
            "Dầu bay hơi",
            "Cặn carbon ở van xả và đường ống xả nóng có thể gây cháy, nổ",
            "Dầu đổi màu",
            "Dầu quá đặc khi nguội",
          ],
          answer: 1,
          explanation: "Cặn carbon kết hợp nhiệt độ xả cao là nguyên nhân của nhiều vụ cháy máy nén piston.",
        },
      ],
    },
    {
      slug: "dong-co-diesel-va-may-phat",
      title: "Động cơ diesel và máy phát điện",
      minutes: 10,
      body: `Động cơ diesel của xe tải, máy công trình và máy phát điện là nơi dầu chịu nhiều tác động nhất: muội than, axit từ quá trình cháy, nhiệt độ cao và nhiên liệu có thể lọt vào dầu.

## Chọn dầu
- Theo sổ tay của nhà sản xuất động cơ: cấp độ nhớt SAE, cấp chất lượng (API C…, ACEA E…) và phê duyệt của hãng — xem khóa Kinh doanh dầu nhờn để đọc các ký hiệu này.
- Động cơ có bộ lọc muội than (DPF) hoặc hệ xử lý khí thải hiện đại: dùng dầu tro thấp đúng yêu cầu của hãng.
- Nhiên liệu nhiều lưu huỳnh sinh nhiều axit hơn — cần dầu có trị số kiềm (TBN) đủ cao và chu kỳ thay phù hợp.
- Động cơ chạy khí (khí thiên nhiên, khí sinh học) cần dầu động cơ gas chuyên dùng, không dùng dầu diesel thông thường.

## Máy phát điện dự phòng
Máy phát ít chạy vẫn cần được chăm sóc:
- Dầu vẫn lão hóa theo thời gian và hơi ẩm ngưng tụ dù máy ít chạy. Nhiều nhà sản xuất khuyến cáo thay dầu ít nhất mỗi năm một lần, kể cả khi chưa đủ số giờ chạy.
- Chạy thử định kỳ đủ lâu và có tải để động cơ đạt nhiệt độ làm việc; chạy không tải ngắn hạn làm nhiên liệu và hơi nước tích tụ trong dầu.
- Kiểm tra mức dầu, nước làm mát và ắc quy trước mỗi lần chạy thử.

## Theo dõi
- Mức dầu hằng ngày; lượng dầu châm thêm (hao dầu tăng là dấu hiệu mòn xéc-măng, xi-lanh hoặc rò rỉ).
- Áp suất dầu, nhiệt độ nước làm mát.
- Lọc gió: bụi lọt qua lọc gió làm mòn xi-lanh, xéc-măng rất nhanh.
- Phân tích dầu: độ nhớt, nhiên liệu lẫn vào, muội than, TBN, nước làm mát (glycol, natri, kali), kim loại mài mòn (sắt, crom, nhôm, chì, đồng), silic (bụi).

## Lỗi thường gặp
### Lẫn nhiên liệu
Độ nhớt và điểm chớp cháy giảm. Do kim phun hỏng, chạy không tải lâu, khởi động nhiều lần không nổ.

### Lẫn nước làm mát
Dầu như sữa, natri – kali – bo tăng. Do gioăng nắp máy, két làm mát dầu, ống lót xi-lanh bị thủng. Phải dừng máy và sửa ngay.

### Bụi lọt vào ("hít bụi")
Silic, sắt, crom, nhôm cùng tăng. Kiểm tra lọc gió, đường ống nạp, kẹp ống.

### Dầu đặc lên vì muội than
Đốt cháy không tốt, hệ thống tuần hoàn khí thải (EGR), kim phun, chạy quá chu kỳ thay dầu.

### Dùng sai dầu
Dầu xe con cho động cơ diesel tải nặng, hoặc dầu tro cao cho động cơ có DPF.`,
      quiz: [
        {
          question: "Máy phát điện dự phòng một năm chỉ chạy 30 giờ. Về thay dầu, khuyến cáo phổ biến là?",
          options: [
            "Chỉ thay khi đủ số giờ chạy",
            "Thay ít nhất mỗi năm một lần vì dầu vẫn lão hóa và nhiễm ẩm theo thời gian",
            "Không bao giờ cần thay",
            "Thay mỗi tuần",
          ],
          answer: 1,
          explanation: "Dầu lão hóa và tích tụ hơi ẩm theo thời gian, kể cả khi máy ít chạy.",
        },
        {
          question: "Phân tích dầu động cơ thấy silic, sắt, crom, nhôm cùng tăng. Cần kiểm tra gì trước?",
          options: [
            "Hệ thống lọc gió và đường ống nạp",
            "Kim phun",
            "Ắc quy",
            "Màu sơn động cơ",
          ],
          answer: 0,
          explanation: "Tổ hợp này là dấu hiệu bụi lọt vào đường nạp và gây mòn xi-lanh, xéc-măng, piston.",
        },
        {
          question: "Dầu động cơ có màu như sữa và natri, kali tăng. Nguyên nhân là?",
          options: [
            "Lẫn nhiên liệu",
            "Nước làm mát lọt vào dầu",
            "Dầu quá mới",
            "Lọc gió quá sạch",
          ],
          answer: 1,
          explanation: "Nước làm mát có glycol và chất ức chế chứa natri, kali; cần dừng máy và sửa ngay.",
        },
      ],
    },
    {
      slug: "bom-quat-dong-co-dien",
      title: "Bơm, quạt và động cơ điện",
      minutes: 9,
      body: `Bơm ly tâm, quạt và động cơ điện là những thiết bị có số lượng nhiều nhất trong nhà máy. Mỗi máy dùng ít dầu mỡ, nhưng vì số lượng lớn nên lỗi bôi trơn ở nhóm này gây ra rất nhiều lần dừng máy.

## Gối đỡ bôi trơn bằng bể dầu
Nhiều bơm và quạt lớn có ổ lăn ngâm trong bể dầu nhỏ ở gối đỡ.

[[hinh:muc-dau-o-lan]]

- Mức dầu khi máy dừng thường ngang tâm viên bi (con lăn) thấp nhất của ổ — luôn ưu tiên mức do nhà sản xuất quy định.
- Cao hơn: ổ khuấy dầu, sinh nhiệt, dầu nhanh hỏng. Thấp hơn: ổ thiếu dầu.
- Bình châm dầu tự động mức không đổi giữ mức dầu ổn định; phải lắp đúng chiều quay của trục và chỉnh đúng mức.
- Một số gối đỡ dùng vòng vung dầu: vòng phải quay tự do, không bị kẹt hay mòn.
- Dầu thường là loại chống gỉ, chống oxy hóa ISO VG 46 hoặc 68 theo hướng dẫn của hãng bơm.
- Bể dầu nhỏ dễ bị nước và bụi lọt vào: thay dầu theo chu kỳ, kiểm tra dầu qua kính thăm (đục, sẫm màu, có cặn).

## Ổ trượt bôi trơn bằng dầu
Ở máy lớn (quạt lớn, máy nén ly tâm, tuabin), ổ trượt làm việc trong chế độ bôi trơn thủy động. Nhiệt độ ổ, áp suất và lưu lượng dầu là các thông số chính cần theo dõi. Khởi động và dừng là lúc ổ dễ mòn nhất.

## Động cơ điện
- Phần lớn ổ lăn của động cơ điện được bôi trơn bằng mỡ; động cơ nhỏ thường dùng ổ kín bơm sẵn mỡ cho cả đời ổ.
- Với động cơ có vú mỡ: tra đúng loại mỡ, đúng lượng, mở nút xả khi tra — xem khóa Mỡ bôi trơn. Tra mỡ quá nhiều là lỗi rất phổ biến, có thể làm mỡ tràn vào cuộn dây.
- Không trộn mỡ khác loại với mỡ có sẵn (động cơ mới thường dùng mỡ polyurea).

## Quạt và khớp nối
- Ổ quạt làm việc ở nhiệt độ cao (quạt khói, quạt lò) cần mỡ hoặc dầu chịu nhiệt và chu kỳ ngắn hơn.
- Khớp nối răng cần mỡ chuyên dùng cho khớp nối; khớp nối đàn hồi không cần bôi trơn.

## Theo dõi
Với số lượng thiết bị lớn, nên đi tuyến kiểm tra định kỳ: nhìn mức dầu và màu dầu qua kính thăm, đo nhiệt độ gối đỡ, nghe tiếng ổ, đo rung với thiết bị quan trọng — ghi lại để thấy xu hướng.`,
      quiz: [
        {
          question: "Mức dầu đúng trong gối đỡ ổ lăn bôi trơn bằng bể dầu (khi máy dừng) thường là?",
          options: [
            "Ngập toàn bộ ổ lăn",
            "Ngang tâm viên bi thấp nhất, hoặc theo mức nhà sản xuất quy định",
            "Chỉ cần vài giọt",
            "Ngang tâm trục",
          ],
          answer: 1,
          explanation: "Mức này đủ bôi trơn mà không làm ổ khuấy dầu sinh nhiệt.",
        },
        {
          question: "Lỗi bôi trơn rất phổ biến ở động cơ điện có vú mỡ là?",
          options: [
            "Tra mỡ quá nhiều, mỡ có thể tràn vào cuộn dây",
            "Dùng mỡ quá sạch",
            "Tra mỡ khi động cơ còn mới",
            "Lau sạch vú mỡ",
          ],
          answer: 0,
          explanation: "Tra quá nhiều làm ổ nóng và mỡ có thể bị đẩy vào trong động cơ.",
        },
        {
          question: "Vì sao nên đi tuyến kiểm tra định kỳ với bơm, quạt, động cơ?",
          options: [
            "Vì số lượng thiết bị lớn, kiểm tra đều đặn giúp phát hiện sớm và thấy xu hướng",
            "Để tăng giờ làm",
            "Vì thiết bị này không bao giờ hỏng",
            "Không cần thiết",
          ],
          answer: 0,
          explanation: "Nhìn mức dầu, đo nhiệt độ, nghe tiếng ổ đều đặn là cách rẻ nhất để phát hiện vấn đề sớm.",
        },
      ],
    },
    {
      slug: "chuong-trinh-boi-tron",
      title: "Lập chương trình bôi trơn cho nhà máy",
      minutes: 10,
      body: `Bôi trơn tốt không đến từ một loại dầu tốt mà từ một hệ thống: ai làm, làm gì, ở đâu, khi nào, bằng gì, và kiểm tra lại ra sao. Bài này tổng hợp các khóa trong Học viện thành một chương trình áp dụng được.

## Bước 1: Khảo sát thiết bị
Lập danh sách toàn bộ máy và điểm bôi trơn. Với mỗi điểm ghi: loại dầu hoặc mỡ đang dùng, yêu cầu của nhà sản xuất, lượng, chu kỳ, phương pháp (châm tay, súng mỡ, bể dầu, hệ thống tập trung) và tình trạng (rò rỉ, thông hơi, có lọc hay không).

## Bước 2: Phân loại mức độ quan trọng
Xếp hạng thiết bị theo hậu quả khi hỏng: dừng cả dây chuyền, ảnh hưởng an toàn, chi phí sửa chữa lớn. Thiết bị quan trọng được ưu tiên về kiểm soát nhiễm bẩn và phân tích dầu.

## Bước 3: Chuẩn hóa sản phẩm
Rà soát và giảm số loại dầu mỡ đang dùng — nhiều nhà máy dùng nhiều sản phẩm khác nhau cho cùng một ứng dụng. Mỗi sản phẩm còn lại phải đáp ứng yêu cầu của mọi thiết bị dùng nó.

## Bước 4: Lịch và tuyến bôi trơn
Gom các điểm bôi trơn thành tuyến đi theo khu vực và chu kỳ (hằng ngày, hằng tuần, hằng tháng…). Mỗi tuyến có danh sách điểm, sản phẩm, lượng và người phụ trách.

## Bước 5: Nhận biết và dụng cụ
Một mã nhận biết cho mỗi sản phẩm, dán từ kho đến điểm bôi trơn; dụng cụ châm dầu và súng mỡ riêng cho từng loại — xem khóa Bảo quản và quản lý dầu nhớt.

## Bước 6: Kiểm soát nhiễm bẩn
Lọc thông hơi, lọc khi châm, châm kín qua khớp nối nhanh, giữ phớt tốt — ưu tiên thiết bị quan trọng.

## Bước 7: Theo dõi tình trạng
Phân tích dầu định kỳ cho thiết bị quan trọng; kết hợp đo nhiệt độ, rung, siêu âm. Chuyển dần từ thay dầu theo lịch cố định sang thay theo tình trạng.

## Bước 8: Ghi chép và chỉ số
Ghi lại mọi việc bôi trơn đã làm. Một vài chỉ số đơn giản để theo dõi chương trình:
- Tỷ lệ hoàn thành lịch bôi trơn đúng hạn.
- Số lần dừng máy có nguyên nhân liên quan đến bôi trơn.
- Lượng dầu châm thêm theo từng máy (phát hiện rò rỉ).
- Kết quả phân tích dầu nằm trong mức bình thường.

## Bước 9: Đào tạo và cải tiến
Người làm bôi trơn cần hiểu vì sao phải làm như vậy — các khóa trong Học viện này là điểm khởi đầu. Mỗi lần hỏng hóc liên quan đến bôi trơn, tìm nguyên nhân gốc và sửa quy trình, không chỉ thay chi tiết.

Bắt đầu nhỏ: chọn một khu vực hoặc vài thiết bị quan trọng, làm đủ các bước, đo kết quả rồi mở rộng.`,
      quiz: [
        {
          question: "Bước đầu tiên khi xây dựng chương trình bôi trơn là?",
          options: [
            "Mua thật nhiều dầu dự trữ",
            "Khảo sát và lập danh sách toàn bộ máy và điểm bôi trơn",
            "Đổi sang dầu đắt nhất",
            "Cắt giảm nhân sự bảo trì",
          ],
          answer: 1,
          explanation: "Không thể quản lý những gì chưa được liệt kê; khảo sát là nền móng của chương trình.",
        },
        {
          question: "Vì sao nên giảm số loại dầu mỡ đang dùng trong nhà máy?",
          options: [
            "Để giảm tồn kho và giảm nguy cơ châm nhầm, miễn là vẫn đáp ứng yêu cầu của thiết bị",
            "Vì một loại dầu dùng được cho mọi máy",
            "Để dùng dầu rẻ nhất",
            "Không có lợi ích gì",
          ],
          answer: 0,
          explanation: "Ít sản phẩm hơn thì quản lý đơn giản hơn, nhưng mỗi sản phẩm vẫn phải đúng yêu cầu thiết bị.",
        },
        {
          question: "Chỉ số nào giúp phát hiện rò rỉ dầu ở từng máy?",
          options: [
            "Lượng dầu châm thêm theo từng máy",
            "Số nhân viên bảo trì",
            "Màu sơn của máy",
            "Số lần mở cửa kho",
          ],
          answer: 0,
          explanation: "Lượng châm thêm tăng bất thường thường là dấu hiệu rò rỉ hoặc hao dầu.",
        },
        {
          question: "Khi xảy ra hỏng hóc liên quan đến bôi trơn, cách làm đúng là?",
          options: [
            "Chỉ thay chi tiết hỏng",
            "Tìm nguyên nhân gốc và sửa quy trình để không lặp lại",
            "Đổ lỗi cho nhà cung cấp dầu",
            "Tăng gấp đôi lượng dầu",
          ],
          answer: 1,
          explanation: "Không sửa nguyên nhân gốc thì chi tiết mới cũng sẽ hỏng tương tự.",
        },
      ],
    },
  ],
};
