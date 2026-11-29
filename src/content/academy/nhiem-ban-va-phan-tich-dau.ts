import type { Course } from "./types";

// Draft written from general condition-monitoring practice (ASTM/ISO test
// methods, ISO 4406) — to be reviewed by Phúc Thọ's engineer before the
// status becomes "published".
export const nhiemBanVaPhanTichDau: Course = {
  slug: "nhiem-ban-va-phan-tich-dau",
  title: "Kiểm soát nhiễm bẩn và phân tích dầu",
  summary:
    "Lấy mẫu đúng cách, ý nghĩa các chỉ tiêu phân tích, kim loại trong dầu nói lên điều gì, mã sạch ISO 4406, kiểm soát hạt bẩn và nước, đọc báo cáo để quyết định thay dầu hay xử lý máy.",
  audience: "Kỹ sư bảo trì, quản lý thiết bị",
  status: "review",
  lessons: [
    {
      slug: "vi-sao-phan-tich-dau",
      title: "Phân tích dầu dùng để làm gì?",
      minutes: 8,
      body: `Dầu tuần hoàn qua mọi chi tiết của máy nên mang theo dấu vết của những gì đang xảy ra bên trong. Phân tích một mẫu dầu nhỏ giống như xét nghiệm máu: không cần tháo máy vẫn biết được nhiều điều về cả dầu lẫn thiết bị.

## Ba câu hỏi phân tích dầu trả lời
- Dầu còn tốt không? Độ nhớt, mức oxy hóa, lượng phụ gia còn lại — để quyết định thay dầu theo tình trạng thực thay vì theo lịch cố định.
- Dầu có bị nhiễm bẩn không? Bụi, nước, nhiên liệu, nước làm mát, lẫn nhầm dầu khác — để tìm và chặn nguồn nhiễm bẩn.
- Máy có đang mòn bất thường không? Lượng và loại kim loại trong dầu cho biết chi tiết nào đang mòn và mòn nhanh đến đâu.

## Lợi ích
- Kéo dài chu kỳ thay dầu một cách an toàn khi dầu còn tốt, và thay sớm khi dầu đã hỏng dù chưa tới hạn.
- Phát hiện hư hỏng đang hình thành để chủ động lên kế hoạch sửa chữa, đặt phụ tùng, thay vì dừng máy đột xuất.
- Tìm nguyên nhân gốc: thay ổ lăn mới mà không xử lý nguồn bụi hay nước thì ổ mới cũng sẽ hỏng tiếp.

## Giới hạn cần biết
- Phân tích dầu không báo trước được hư hỏng đột ngột như gãy trục do quá tải tức thời. Nó phát hiện các quá trình diễn ra dần dần.
- Kết quả chỉ đúng khi mẫu đại diện cho dầu trong máy. Mẫu lấy sai cho kết luận sai — bài sau dành riêng cho việc lấy mẫu.
- Một mẫu đơn lẻ ít ý nghĩa. Giá trị thật nằm ở xu hướng qua nhiều lần lấy mẫu cùng vị trí, cùng cách lấy.

## Nên theo dõi thiết bị nào?
Ưu tiên thiết bị mà dừng máy gây thiệt hại lớn, lượng dầu nhiều hoặc chi phí sửa chữa cao: hệ thủy lực trung tâm, hộp số lớn, máy nén khí, tuabin, máy phát điện, động cơ diesel của đội xe và máy công trình. Tần suất lấy mẫu tính theo giờ vận hành, dày hơn với máy quan trọng hoặc làm việc khắc nghiệt và theo khuyến cáo của nhà sản xuất thiết bị.

## Thông tin gửi kèm mẫu
Phòng thí nghiệm chẩn đoán càng đúng khi biết càng nhiều: tên và kiểu thiết bị, loại dầu đang dùng, tổng giờ chạy của máy, số giờ dầu đã dùng, lượng dầu châm thêm, lần thay lọc gần nhất và hiện tượng bất thường đã thấy (nóng, ồn, rung, rò rỉ).`,
      quiz: [
        {
          question: "Phân tích dầu trả lời những nhóm câu hỏi nào?",
          options: [
            "Chỉ cho biết khi nào thay dầu",
            "Tình trạng dầu, mức nhiễm bẩn và mức mài mòn của máy",
            "Chỉ cho biết giá trị của dầu",
            "Chỉ dùng cho dầu động cơ",
          ],
          answer: 1,
          explanation: "Ba nhóm thông tin: dầu còn tốt không, có bị nhiễm bẩn không, máy có mòn bất thường không.",
        },
        {
          question: "Hư hỏng nào phân tích dầu khó phát hiện trước?",
          options: [
            "Ổ lăn mòn dần do bụi lọt vào",
            "Gãy trục do quá tải đột ngột",
            "Dầu bị oxy hóa dần",
            "Nước rò dần từ két làm mát",
          ],
          answer: 1,
          explanation: "Phân tích dầu phát hiện các quá trình diễn ra dần dần, không báo trước được hư hỏng tức thời.",
        },
        {
          question: "Vì sao cần lấy mẫu định kỳ cùng vị trí, cùng cách lấy?",
          options: [
            "Để tiết kiệm chai đựng mẫu",
            "Để so sánh được xu hướng giữa các lần — giá trị thật của phân tích dầu nằm ở xu hướng",
            "Vì phòng thí nghiệm bắt buộc",
            "Không cần, lấy ở đâu cũng được",
          ],
          answer: 1,
          explanation: "Một mẫu đơn lẻ ít ý nghĩa; chỉ khi lấy nhất quán mới so sánh được các lần với nhau.",
        },
      ],
    },
    {
      slug: "lay-mau-dau",
      title: "Lấy mẫu dầu đúng cách",
      minutes: 9,
      body: `Phần lớn kết quả phân tích "lạ" bắt nguồn từ mẫu lấy sai chứ không phải từ máy. Mục tiêu là mẫu phải đại diện cho dầu đang tuần hoàn và làm việc trong máy.

## Lấy ở đâu?
- Hệ tuần hoàn (thủy lực, bôi trơn tuabin, máy nén): lấy trên đường dầu hồi về bể, trước bộ lọc — sau lọc thì hạt bẩn và mạt kim loại đã bị giữ lại. Tốt nhất là lắp sẵn van lấy mẫu chuyên dụng ở vị trí cố định.
- Bể không tuần hoàn (hộp số vung té, bể dầu nhỏ): dùng bơm hút chân không với ống nhựa mới, đưa đầu ống vào khoảng giữa bể, cách xa đáy và thành bể.
- Không lấy ở van xả đáy: nước và cặn lắng dồn xuống đó làm kết quả xấu hơn thực tế. Không lấy ở bề mặt dầu tĩnh.

## Lấy lúc nào?
- Khi máy đang chạy ở nhiệt độ làm việc, hoặc ngay sau khi dừng (trong khoảng 30 phút) lúc dầu còn nóng và hạt bẩn còn lơ lửng.
- Không lấy ngay sau khi thay dầu, châm nhiều dầu mới hoặc thay lọc — mẫu lúc đó không phản ánh tình trạng làm việc.
- Giữ cùng thời điểm tương đối mỗi lần (ví dụ luôn lấy khi máy đang chạy) để các kết quả so sánh được.

## Lấy thế nào?
- Xả bỏ lượng dầu đọng trong van và ống trước khi hứng mẫu, khoảng vài lần thể tích đường ống.
- Dùng chai lấy mẫu sạch chuyên dụng. Không dùng chai nước, chai đã qua sử dụng.
- Mỗi mẫu một ống hút mới, tránh mang bẩn từ máy này sang máy khác.
- Đổ khoảng ba phần tư chai để phòng thí nghiệm lắc đều được; đóng nắp ngay, lau sạch bên ngoài.
- An toàn: dầu nóng và hệ có áp suất có thể gây bỏng — dùng găng tay, kính và tuân thủ quy trình khóa an toàn của nhà máy.

## Ghi nhãn và gửi mẫu
Ghi nhãn ngay tại chỗ: mã thiết bị, vị trí lấy, ngày lấy, loại dầu, số giờ dầu đã dùng và lượng châm thêm. Gửi mẫu sớm — để lâu thì nước có thể lắng, hạt bẩn bám vào thành chai.`,
      quiz: [
        {
          question: "Với hệ thủy lực tuần hoàn, vị trí lấy mẫu tốt nhất là?",
          options: [
            "Van xả đáy bể",
            "Đường dầu hồi, trước bộ lọc, qua van lấy mẫu cố định",
            "Sau bộ lọc tinh",
            "Mặt trên của bể khi máy đã nguội",
          ],
          answer: 1,
          explanation: "Trước bộ lọc, dầu còn mang đủ hạt bẩn và mạt kim loại phản ánh tình trạng máy.",
        },
        {
          question: "Lấy mẫu ở van xả đáy bể thường dẫn đến?",
          options: [
            "Kết quả chính xác nhất",
            "Kết quả xấu hơn thực tế do nước và cặn lắng dồn ở đáy",
            "Kết quả tốt hơn thực tế",
            "Không ảnh hưởng",
          ],
          answer: 1,
          explanation: "Nước và cặn lắng tập trung ở đáy nên mẫu không đại diện cho dầu đang làm việc.",
        },
        {
          question: "Thời điểm nào KHÔNG nên lấy mẫu?",
          options: [
            "Khi máy đang chạy ở nhiệt độ làm việc",
            "Ngay sau khi máy dừng, dầu còn nóng",
            "Ngay sau khi vừa thay lọc và châm nhiều dầu mới",
            "Đúng lịch lấy mẫu định kỳ",
          ],
          answer: 2,
          explanation: "Dầu mới và lọc mới làm mẫu sạch giả tạo, không phản ánh tình trạng làm việc.",
        },
      ],
    },
    {
      slug: "chi-tieu-phan-tich",
      title: "Các chỉ tiêu phân tích và ý nghĩa",
      minutes: 12,
      body: `Một báo cáo phân tích dầu thường có các nhóm chỉ tiêu dưới đây. Mỗi chỉ tiêu cần được so với dầu mới cùng loại và với các lần lấy mẫu trước của chính thiết bị đó.

## Độ nhớt
Đo độ nhớt động học ở 40°C (dầu công nghiệp) hoặc 100°C (dầu động cơ). Độ nhớt là chỉ tiêu quan trọng nhất nhưng tự nó chưa cho biết nguyên nhân, vì có nhiều lý do làm độ nhớt thay đổi:
- Tăng: dầu bị oxy hóa, muội than tích tụ (động cơ), lẫn nước thành nhũ, lẫn nước làm mát, châm nhầm dầu đặc hơn.
- Giảm: lẫn nhiên liệu hoặc dung môi, châm nhầm dầu loãng hơn, phụ gia cải thiện chỉ số độ nhớt bị cắt mạch.

Nhiều phòng thí nghiệm cảnh báo khi độ nhớt lệch khoảng ±10% so với dầu mới và coi là nghiêm trọng khi lệch khoảng ±20%.

## Nước
Nước trong dầu tồn tại ở ba dạng: hòa tan (không nhìn thấy), nhũ tương (dầu đục, sữa) và nước tự do (lắng thành lớp dưới đáy). Nước gây gỉ, tăng tốc oxy hóa, làm một số phụ gia bị phân hủy và giảm mạnh tuổi thọ ổ lăn.
- Phương pháp Karl Fischer đo chính xác đến phần triệu (ppm); 1% nước = 10.000 ppm.
- Thử nhanh tại hiện trường: nhỏ dầu lên tấm kim loại nóng, nghe tiếng lách tách là dấu hiệu có nước đáng kể.
- Nguồn nước thường gặp: ngưng tụ hơi ẩm qua lỗ thông hơi, rò két làm mát, phớt hỏng, rửa máy bằng nước, phuy dầu để ngoài trời.

## Trị số axit (TAN) và trị số kiềm (TBN)
- TAN (mg KOH/g) đo lượng axit trong dầu, tăng dần khi dầu bị oxy hóa. Dầu mới có phụ gia chống mài mòn đã có sẵn một TAN nhỏ, nên phải so với dầu mới cùng loại. TAN tăng rõ rệt là dấu hiệu dầu đã oxy hóa, có nguy cơ ăn mòn và tạo cặn.
- TBN (mg KOH/g) chủ yếu dùng cho dầu động cơ: lượng phụ gia kiềm còn lại để trung hòa axit từ quá trình đốt nhiên liệu. TBN giảm dần theo thời gian; nhiều phòng thí nghiệm cảnh báo khi TBN còn khoảng một nửa so với dầu mới.

## Oxy hóa, muội than, nhiên liệu
- Phổ hồng ngoại (FTIR) so sánh dầu đã dùng với dầu mới để thấy mức oxy hóa, nitrat hóa, muội than, lượng phụ gia chống mài mòn còn lại và dấu hiệu lẫn glycol.
- Nhiên liệu lẫn vào dầu động cơ làm độ nhớt và điểm chớp cháy giảm — thường do kim phun hỏng, chạy không tải quá lâu.

## Hạt bẩn và mạt mài mòn
- Phân tích nguyên tố cho biết loại kim loại (bài sau).
- Đếm hạt theo ISO 4406 cho biết độ sạch (bài mã sạch).
- Chỉ số PQ hoặc phân tích mạt sắt (ferrography) phát hiện mạt sắt kích thước lớn mà phân tích nguyên tố dễ bỏ sót — dấu hiệu mòn đang ở giai đoạn nặng.`,
      quiz: [
        {
          question: "Độ nhớt dầu thủy lực tăng 25% so với dầu mới. Nguyên nhân nào hợp lý?",
          options: [
            "Lẫn nhiên liệu",
            "Dầu bị oxy hóa nặng hoặc bị châm nhầm dầu đặc hơn",
            "Phụ gia cải thiện VI bị cắt mạch",
            "Nhiệt độ phòng thí nghiệm thấp",
          ],
          answer: 1,
          explanation: "Oxy hóa và châm nhầm dầu đặc hơn làm độ nhớt tăng; nhiên liệu và cắt mạch VI làm độ nhớt giảm.",
        },
        {
          question: "Kết quả Karl Fischer 2.000 ppm tương đương bao nhiêu phần trăm nước?",
          options: ["2%", "0,2%", "0,02%", "20%"],
          answer: 1,
          explanation: "10.000 ppm = 1%, nên 2.000 ppm = 0,2%.",
        },
        {
          question: "Trị số kiềm TBN của dầu động cơ giảm dần cho biết điều gì?",
          options: [
            "Dầu đang đặc lên",
            "Phụ gia trung hòa axit đang bị tiêu hao",
            "Dầu bị lẫn bụi",
            "Động cơ chạy quá mát",
          ],
          answer: 1,
          explanation: "TBN là lượng phụ gia kiềm còn lại; nó giảm khi phải trung hòa axit sinh ra từ quá trình đốt.",
        },
        {
          question: "Vì sao cần thêm chỉ số PQ hoặc phân tích mạt sắt bên cạnh phân tích nguyên tố?",
          options: [
            "Để đo độ nhớt chính xác hơn",
            "Vì phân tích nguyên tố dễ bỏ sót mạt sắt kích thước lớn sinh ra khi mòn nặng",
            "Để đo lượng nước",
            "Không cần thiết",
          ],
          answer: 1,
          explanation: "Phân tích nguyên tố chủ yếu thấy hạt rất nhỏ; mạt lớn — dấu hiệu mòn nặng — cần phương pháp riêng.",
        },
      ],
    },
    {
      slug: "phan-tich-nguyen-to",
      title: "Kim loại trong dầu nói lên điều gì?",
      minutes: 10,
      body: `Phân tích nguyên tố (thường bằng phương pháp quang phổ phát xạ ICP) đo hàm lượng khoảng hai mươi nguyên tố trong dầu, đơn vị ppm. Các nguyên tố chia thành ba nhóm: kim loại mài mòn, chất nhiễm bẩn và nguyên tố của phụ gia.

Lưu ý: phương pháp này chủ yếu "thấy" các hạt rất nhỏ, cỡ vài micromet. Khi máy mòn nặng tạo mạt lớn, hàm lượng sắt có thể không tăng tương xứng — cần kết hợp chỉ số PQ hoặc soi mạt.

## Kim loại mài mòn
- Sắt (Fe): bánh răng, ổ lăn, trục, xi-lanh, vỏ bơm — kim loại mài mòn phổ biến nhất.
- Crom (Cr): xéc-măng, trục và cần piston mạ crom, một số thép ổ lăn.
- Đồng (Cu): bạc lót đồng, bánh vít, vòng cách ổ lăn bằng đồng, ống két làm mát. Đồng có thể tăng do dầu hòa tan đồng từ ống làm mát mà không phải do mài mòn, nhất là ngay sau khi thay dầu mới — cần xem xu hướng.
- Chì (Pb), thiếc (Sn): lớp hợp kim babbitt của ổ trượt, bạc lót.
- Nhôm (Al): piston, vỏ bơm, bạc nhôm, cánh quạt.

Nguồn của từng kim loại khác nhau theo thiết bị. Nên lập danh sách vật liệu chính của từng máy để biết nguyên tố nào gắn với chi tiết nào.

## Chất nhiễm bẩn
- Silic (Si): dấu hiệu bụi đất cát lọt vào. Silic đi kèm nhôm tăng cùng lúc càng củng cố nghi ngờ bụi. Lưu ý: phụ gia chống tạo bọt gốc silicone và keo silicone cũng làm silic tăng nhẹ — so với dầu mới.
- Natri (Na), kali (K), bo (B): dấu hiệu lẫn nước làm mát có glycol, nhất là khi tăng cùng nhau và có nước trong dầu. Natri cao kèm nước cũng có thể do nước biển. Một số dầu có sẵn natri hoặc bo trong phụ gia — luôn so với dầu mới.

## Nguyên tố phụ gia
- Kẽm (Zn), phốt pho (P): phụ gia chống mài mòn.
- Canxi (Ca), magie (Mg): phụ gia tẩy rửa trong dầu động cơ.
- Molypden (Mo): phụ gia giảm ma sát.

Nguyên tố phụ gia khác hẳn dầu mới thường có nghĩa là đã châm nhầm hoặc lẫn sang dầu khác — ví dụ thấy nhiều canxi trong dầu thủy lực không chứa canxi.

## Đọc theo tổ hợp, không đọc từng con số
- Silic + nhôm + sắt cùng tăng: bụi lọt vào và đang gây mòn.
- Sắt + crom tăng ở động cơ: mòn xi-lanh, xéc-măng.
- Natri + kali + bo + nước: rò nước làm mát.
- Chì + thiếc tăng ở máy có ổ trượt: lớp babbitt đang mòn.

Tốc độ tăng quan trọng hơn giá trị tuyệt đối: sắt 40 ppm ổn định qua nhiều lần có thể bình thường với một hộp số lớn, nhưng sắt tăng từ 15 lên 40 ppm giữa hai lần lấy mẫu là tín hiệu cần kiểm tra.`,
      quiz: [
        {
          question: "Silic và nhôm cùng tăng mạnh trong dầu hộp số thường là dấu hiệu?",
          options: [
            "Phụ gia chống mài mòn đang tốt",
            "Bụi đất cát lọt vào hộp số",
            "Dầu bị lẫn nhiên liệu",
            "Bánh vít bằng đồng đang mòn",
          ],
          answer: 1,
          explanation: "Bụi đất chứa cả silic và nhôm; hai nguyên tố cùng tăng củng cố nghi ngờ bụi xâm nhập.",
        },
        {
          question: "Natri, kali, bo cùng tăng và có nước trong dầu động cơ gợi ý?",
          options: [
            "Rò nước làm mát có glycol vào dầu",
            "Mòn xéc-măng",
            "Dầu quá đặc",
            "Bụi lọt qua lọc gió",
          ],
          answer: 0,
          explanation: "Đây là tổ hợp đặc trưng của nước làm mát (glycol có chất ức chế chứa Na, K, B).",
        },
        {
          question: "Đồng tăng cao ngay sau khi thay dầu mới ở máy có két làm mát ống đồng. Nên làm gì trước?",
          options: [
            "Thay ngay bạc lót",
            "Theo dõi xu hướng ở các lần sau — có thể do dầu mới hòa tan đồng từ ống làm mát",
            "Bỏ qua mọi kết quả đồng",
            "Đổi sang dầu khác ngay",
          ],
          answer: 1,
          explanation: "Đồng có thể tăng do hòa tan hóa học, không phải mài mòn; xu hướng các lần sau sẽ cho câu trả lời.",
        },
        {
          question: "Điều gì quan trọng hơn khi đánh giá kim loại mài mòn?",
          options: [
            "Giá trị tuyệt đối của một lần đo",
            "Tốc độ tăng giữa các lần lấy mẫu",
            "Màu của dầu",
            "Số nguyên tố được đo",
          ],
          answer: 1,
          explanation: "Cùng một mức sắt có thể bình thường với máy này nhưng bất thường nếu nó vừa tăng vọt.",
        },
      ],
    },
    {
      slug: "ma-sach-iso-4406",
      title: "Mã sạch ISO 4406 và kiểm soát nhiễm bẩn",
      minutes: 12,
      body: `Hạt bẩn rắn là nguyên nhân hàng đầu gây hỏng bơm, van thủy lực và ổ lăn. Khe hở làm việc trong các chi tiết này chỉ cỡ vài micromet đến vài chục micromet — nhỏ hơn sợi tóc nhiều lần — nên hạt mắt thường không thấy được vẫn đủ để cày xước, làm kẹt van.

## Đọc mã sạch ISO 4406
Máy đếm hạt đếm số hạt có kích thước từ 4, từ 6 và từ 14 micromet trở lên trong mỗi mililit dầu. Mỗi số được quy đổi thành một mã theo bảng ISO 4406 và viết thành ba số, ví dụ 18/16/13:
- 18: số hạt từ 4 µm trở lên trong mỗi mL nằm trong khoảng hơn 1.300 đến 2.500.
- 16: số hạt từ 6 µm trở lên trong khoảng hơn 320 đến 640.
- 13: số hạt từ 14 µm trở lên trong khoảng hơn 40 đến 80.

Mỗi mã tăng thêm 1 thì số hạt tăng khoảng gấp đôi. Vì vậy 20/18/15 bẩn hơn 18/16/13 khoảng bốn lần chứ không chỉ "hơn một chút".

## Mức sạch cần đạt
Mức sạch mục tiêu do nhà sản xuất thiết bị khuyến cáo và phụ thuộc vào độ nhạy của thiết bị:
- Hệ thủy lực có van servo, van tỉ lệ cần sạch nhất — thường quanh 16/14/11 hoặc sạch hơn.
- Hệ thủy lực công nghiệp thông thường thường quanh 18/16/13.
- Hộp số công nghiệp chịu được mức bẩn cao hơn, nhưng dầu sạch hơn vẫn giúp ổ lăn và bánh răng bền hơn.

Dầu mới trong phuy chưa chắc đã đạt độ sạch mà hệ thủy lực chính xác yêu cầu — nên lọc khi châm vào máy.

## Hạt bẩn vào từ đâu?
- Từ bên ngoài: lỗ thông hơi bể dầu (mỗi lần mức dầu hạ xuống, không khí mang bụi và hơi ẩm bị hút vào), phớt cần piston, phớt trục, nắp châm dầu mở, khi sửa chữa, tháo lắp.
- Dầu mới và dụng cụ châm dầu bẩn: can, phễu để hở, dùng chung cho nhiều loại dầu.
- Sinh ra bên trong: mạt mài mòn, cặn oxy hóa, mảnh vụn của gioăng, ống mềm. Hạt bẩn sinh ra mài mòn, mài mòn lại sinh thêm hạt — một vòng lặp tự tăng nếu không lọc.

## Biện pháp kiểm soát
- Lọc dầu mới khi châm bằng xe lọc hoặc bộ lọc chuyển dầu.
- Thay nắp thông hơi thường bằng lọc thông hơi chặn bụi; nơi ẩm dùng loại có hạt hút ẩm.
- Dụng cụ châm dầu kín, sạch, dán nhãn riêng cho từng loại dầu.
- Bảo quản phuy có mái che, đặt nằm ngang hoặc nghiêng để nước không đọng trên nắp; phuy đang dùng đậy kín.
- Thay lọc theo báo chênh áp hoặc kết quả đếm hạt, không chỉ theo lịch; dùng lọc có cấp lọc phù hợp mức sạch mục tiêu.
- Với hệ lớn, lọc tuần hoàn ngoài (lọc bypass) để giữ mức sạch ổn định.
- Vệ sinh khu vực và chi tiết trước khi mở hệ thống để sửa chữa.

## Kiểm soát nước
- Xả nước tự do ở đáy bể định kỳ nếu bể có van xả.
- Kiểm tra két làm mát, phớt khi thấy nước tăng.
- Với dầu tuabin và hệ thủy lực lớn bị nhiễm nước, dùng máy lọc tách nước (lọc chân không, ly tâm hoặc lọc kết tụ tùy loại dầu) thay vì thay dầu ngay.

Giữ dầu sạch và khô là cách rẻ nhất để kéo dài tuổi thọ cả dầu lẫn thiết bị.`,
      quiz: [
        {
          question: "Mã sạch 18/16/13 — con số 16 nói về?",
          options: [
            "Số hạt từ 4 µm trở lên",
            "Số hạt từ 6 µm trở lên trong mỗi mL",
            "Số hạt từ 14 µm trở lên",
            "Độ nhớt của dầu",
          ],
          answer: 1,
          explanation: "Ba số lần lượt ứng với hạt từ 4, 6 và 14 µm trở lên trong mỗi mililit dầu.",
        },
        {
          question: "Dầu có mã 20/18/15 so với 18/16/13 thì?",
          options: [
            "Bẩn hơn khoảng 4 lần",
            "Bẩn hơn khoảng 2%",
            "Sạch hơn",
            "Như nhau",
          ],
          answer: 0,
          explanation: "Mỗi mã tăng 1 thì số hạt tăng khoảng gấp đôi; tăng 2 mã là khoảng 4 lần.",
        },
        {
          question: "Nguồn nhiễm bẩn nào dễ bị bỏ qua nhất ở bể dầu thủy lực?",
          options: [
            "Lỗ thông hơi hút bụi và hơi ẩm mỗi khi mức dầu hạ xuống",
            "Màu sơn của bể",
            "Đồng hồ áp suất",
            "Nhãn dán trên bể",
          ],
          answer: 0,
          explanation: "Bể dầu \"thở\" qua lỗ thông hơi liên tục; không có lọc thông hơi thì bụi và hơi ẩm đi thẳng vào dầu.",
        },
        {
          question: "Vì sao nên lọc dầu mới khi châm vào hệ thủy lực chính xác?",
          options: [
            "Vì dầu mới luôn bị pha nước",
            "Vì dầu mới trong phuy chưa chắc đạt độ sạch mà hệ thống yêu cầu",
            "Để làm dầu loãng hơn",
            "Không cần, dầu mới luôn sạch",
          ],
          answer: 1,
          explanation: "Dầu mới qua nhiều khâu đóng rót, vận chuyển, có thể chưa đạt mức sạch của hệ có van servo, van tỉ lệ.",
        },
      ],
    },
    {
      slug: "doc-bao-cao-phan-tich",
      title: "Đọc báo cáo phân tích và ra quyết định",
      minutes: 10,
      body: `Báo cáo phân tích chỉ có giá trị khi dẫn tới hành động. Phần lớn báo cáo xếp kết quả thành ba mức: bình thường, cần theo dõi và nghiêm trọng, kèm nhận xét của phòng thí nghiệm.

## Các bước đọc báo cáo
- Kiểm tra thông tin mẫu: đúng thiết bị, đúng loại dầu, số giờ dầu hợp lý. Sai thông tin là nguồn kết luận sai phổ biến.
- So với dầu mới và các lần trước: xem xu hướng của từng chỉ tiêu, đặc biệt là tốc độ thay đổi.
- Tìm các chỉ tiêu cùng thay đổi: một chỉ tiêu bất thường đơn lẻ có thể do lấy mẫu; nhiều chỉ tiêu cùng kể một câu chuyện thì đáng tin hơn.
- Đọc nhận xét và khuyến nghị của phòng thí nghiệm, đối chiếu với tình trạng thực tế của máy (nhiệt độ, tiếng ồn, rung, rò rỉ).

## Từ kết quả đến hành động
- Bình thường: tiếp tục vận hành, giữ chu kỳ lấy mẫu.
- Cần theo dõi: rút ngắn chu kỳ lấy mẫu, tìm và xử lý nguồn nhiễm bẩn (thông hơi, phớt, cách châm dầu), lọc dầu nếu cần.
- Nghiêm trọng: lấy mẫu xác nhận ngay nếu nghi ngờ mẫu sai, rồi xử lý — thay hoặc lọc dầu, kiểm tra thiết bị bằng các phương pháp khác như đo rung, đo nhiệt, nội soi, lên kế hoạch dừng máy.

Sau mỗi lần xử lý, lấy mẫu lại để kiểm chứng biện pháp có hiệu quả hay không.

## Ví dụ tình huống
### Hộp số băng tải: sắt và silic cùng tăng
Sắt tăng gấp đôi so với lần trước, silic tăng, mã sạch xấu đi hai cấp, độ nhớt vẫn bình thường. Dầu chưa hỏng nhưng bụi đang lọt vào và gây mòn. Hành động: kiểm tra nắp thông hơi, phớt trục; lọc dầu hoặc thay dầu; lắp lọc thông hơi; lấy mẫu lại sau một chu kỳ ngắn.

### Hệ thủy lực: dầu đục, nước cao
Nước khoảng 1.500 ppm, dầu đục, trị số axit bắt đầu tăng. Hành động: tìm nguồn nước (két làm mát, ngưng tụ, rửa máy), tách nước bằng máy lọc phù hợp hoặc thay dầu; theo dõi TAN và độ nhớt ở lần sau.

### Động cơ diesel: độ nhớt giảm mạnh
Độ nhớt giảm khoảng 25%, điểm chớp cháy giảm. Dấu hiệu lẫn nhiên liệu. Hành động: kiểm tra kim phun, hệ thống nhiên liệu, thói quen chạy không tải; thay dầu sau khi khắc phục.

## Lưu hồ sơ
Lưu tất cả báo cáo theo từng thiết bị, kèm ghi chép bảo trì (thay lọc, châm dầu, sửa chữa). Hồ sơ này giúp nhận ra xu hướng, đánh giá hiệu quả của từng loại dầu và chứng minh lợi ích khi đề xuất kéo dài chu kỳ thay dầu.`,
      quiz: [
        {
          question: "Báo cáo cho thấy một chỉ tiêu bất thường đột ngột trong khi mọi chỉ tiêu khác bình thường. Nên làm gì trước?",
          options: [
            "Dừng máy và thay toàn bộ ổ lăn",
            "Kiểm tra thông tin mẫu và lấy mẫu xác nhận",
            "Bỏ qua",
            "Đổi sang dầu khác",
          ],
          answer: 1,
          explanation: "Một chỉ tiêu bất thường đơn lẻ có thể do lấy mẫu hoặc ghi nhãn sai; lấy mẫu xác nhận trước khi quyết định lớn.",
        },
        {
          question: "Sắt và silic cùng tăng, độ nhớt bình thường ở hộp số. Hành động phù hợp nhất?",
          options: [
            "Chỉ thay dầu và giữ nguyên mọi thứ",
            "Tìm và chặn đường bụi lọt vào (thông hơi, phớt), lọc hoặc thay dầu, lấy mẫu lại sớm",
            "Tăng cấp độ nhớt",
            "Không cần làm gì vì độ nhớt bình thường",
          ],
          answer: 1,
          explanation: "Chỉ thay dầu mà không xử lý nguồn bụi thì dầu mới cũng sẽ bẩn lại nhanh chóng.",
        },
        {
          question: "Sau khi xử lý một vấn đề phát hiện qua phân tích dầu, bước tiếp theo là?",
          options: [
            "Không cần lấy mẫu nữa",
            "Lấy mẫu lại để kiểm chứng biện pháp có hiệu quả",
            "Đổi phòng thí nghiệm",
            "Tăng gấp đôi chu kỳ thay dầu ngay",
          ],
          answer: 1,
          explanation: "Lấy mẫu lại cho biết vấn đề đã được xử lý tận gốc hay chưa.",
        },
      ],
    },
  ],
};
