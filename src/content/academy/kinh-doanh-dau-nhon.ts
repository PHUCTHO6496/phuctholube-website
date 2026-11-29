import type { Course } from "./types";

// Draft for trading customers (dealers, shops reselling lubricants), written
// from public classification systems (SAE, API, ACEA, JASO, ISO, DIN, NLGI)
// and general trading practice; brand-neutral, no legal citations — to be
// reviewed by Phúc Thọ's engineer before the status becomes "published".
export const kinhDoanhDauNhon: Course = {
  slug: "kinh-doanh-dau-nhon",
  title: "Kiến thức kinh doanh dầu nhờn cho đại lý và cửa hàng",
  summary:
    "Đọc tiêu chuẩn và phân loại trên nhãn, tư vấn chọn dầu cho khách, sản phẩm tương đương và câu hỏi khách hay hỏi, nhận biết hàng giả, quy định và chứng từ khi mua bán dầu nhờn.",
  audience: "Đại lý, cửa hàng, nhân viên kinh doanh dầu nhờn",
  status: "review",
  lessons: [
    {
      slug: "phan-loai-dau-dong-co",
      title: "Đọc phân loại dầu động cơ: SAE, API, ACEA, JASO",
      minutes: 12,
      body: `Khách mua dầu động cơ thường chỉ nhớ "dầu 15W-40" hay "dầu xe máy". Người bán cần đọc được toàn bộ nhãn để biết sản phẩm có đúng yêu cầu của xe hay không.

## Ba lớp thông tin trên nhãn
[[hinh:nhan-dau-dong-co]]

## Cấp độ nhớt SAE
Ví dụ 10W-40: số trước chữ W cho biết khả năng khởi động và bơm dầu khi lạnh (số càng nhỏ càng tốt khi lạnh), số sau cho biết độ nhớt ở nhiệt độ vận hành. Xe đời mới ngày càng dùng dầu loãng hơn (0W-20, 5W-30) để tiết kiệm nhiên liệu — không tự ý đổi sang dầu đặc hơn cho các xe này.

## API — Viện Dầu khí Hoa Kỳ
- Nhóm S dùng cho động cơ xăng: chữ cái thứ hai càng về sau thì càng mới (ví dụ SN, rồi SP). Cấp mới thường dùng thay được cho cấp cũ trong cùng nhóm.
- Nhóm C dùng cho động cơ diesel: ví dụ CI-4, CK-4. Riêng FA-4 là dầu có độ nhớt HTHS thấp dành cho một số động cơ diesel đời mới, không dùng thay cho các cấp cũ.
- Biểu tượng hình tròn (donut) của API chỉ được in trên sản phẩm đã đăng ký với API. Các cấp API được cập nhật theo thời gian — kiểm tra danh sách cấp hiện hành trên trang của API.

## ILSAC
Tiêu chuẩn cho dầu động cơ xăng xe con, chú trọng tiết kiệm nhiên liệu, ký hiệu GF-… Biểu tượng hình ngôi sao chỉ in trên sản phẩm được chứng nhận.

## ACEA — Hiệp hội các nhà sản xuất ô tô châu Âu
[[hinh:acea-nhom]]

## JASO — tiêu chuẩn Nhật Bản cho xe máy
[[hinh:jaso-ma-mb]]

Dầu xe 2 thì dùng phân loại riêng: FB, FC, FD.

## Phê duyệt của hãng xe, hãng động cơ
Nhiều hãng có tiêu chuẩn riêng (ví dụ các tiêu chuẩn của Mercedes-Benz, Volkswagen, Volvo, Cummins, MAN…). Cần phân biệt:
- "Đạt phê duyệt" (approved): dầu đã được hãng thử và cấp số phê duyệt — quan trọng với xe còn bảo hành.
- "Đáp ứng yêu cầu" (meets): nhà sản xuất dầu tự công bố đạt yêu cầu, chưa được hãng xác nhận.

[[ghi-nho]] Đúng cấp độ nhớt chưa đủ: sản phẩm phải đạt cả cấp chất lượng và phê duyệt mà xe yêu cầu.`,
      quiz: [
        {
          question: "Xe máy số (ly hợp ướt) nên dùng dầu đạt tiêu chuẩn JASO nào?",
          options: ["JASO MB", "JASO MA (MA1, MA2)", "JASO FD", "Không cần tiêu chuẩn"],
          answer: 1,
          explanation: "JASO MA dành cho xe 4 thì ly hợp ướt; dầu giữ đủ ma sát để ly hợp không trượt.",
        },
        {
          question: "Xe tải đời mới có bộ lọc muội than (DPF) cần chú ý cấp chất lượng nào?",
          options: [
            "Dầu tro thấp, như ACEA nhóm C hoặc cấp diesel mà nhà sản xuất xe chỉ định",
            "Dầu có càng nhiều tro càng tốt",
            "Chỉ cần đúng cấp độ nhớt",
            "JASO MB",
          ],
          answer: 0,
          explanation: "Tro từ phụ gia làm tắc DPF; xe có DPF cần dầu tro thấp đúng yêu cầu của hãng.",
        },
        {
          question: "Sự khác nhau giữa \"đạt phê duyệt\" và \"đáp ứng yêu cầu\" của hãng xe là?",
          options: [
            "Không khác nhau",
            "\"Đạt phê duyệt\" là hãng xe đã thử và cấp số phê duyệt; \"đáp ứng\" là nhà sản xuất dầu tự công bố",
            "\"Đáp ứng\" cao cấp hơn \"đạt phê duyệt\"",
            "Chỉ khác về giá",
          ],
          answer: 1,
          explanation: "Với xe còn bảo hành, phê duyệt chính thức của hãng có giá trị hơn lời tự công bố.",
        },
        {
          question: "Dầu API FA-4 có dùng thay cho xe yêu cầu API CK-4 hoặc CI-4 không?",
          options: [
            "Có, vì FA-4 mới hơn",
            "Không nên — FA-4 có độ nhớt HTHS thấp, chỉ dành cho động cơ được hãng cho phép",
            "Có, nếu thay dầu thường xuyên hơn",
            "Chỉ dùng cho xe xăng",
          ],
          answer: 1,
          explanation: "FA-4 là ngoại lệ: không tương thích ngược với các cấp diesel cũ.",
        },
      ],
    },
    {
      slug: "tieu-chuan-dau-cong-nghiep-va-mo",
      title: "Tiêu chuẩn dầu công nghiệp và mỡ trên nhãn",
      minutes: 10,
      body: `Dầu công nghiệp ít khi ghi "cấp chất lượng" kiểu API. Thay vào đó là tên nhóm theo ISO, tiêu chuẩn DIN và phê duyệt của hãng thiết bị.

## Cấp độ nhớt ISO VG
Con số ISO VG là độ nhớt trung bình ở 40°C (32, 46, 68, 100, 150, 220, 320, 460…). Đây là thông tin đầu tiên cần khớp với yêu cầu của máy.

## Phân loại theo ISO 6743 và DIN
- Dầu thủy lực: ISO HM (có phụ gia chống mài mòn), HV (thêm chỉ số độ nhớt cao, cho thiết bị làm việc trong dải nhiệt độ rộng). Theo DIN 51524: HL (chống gỉ, chống oxy hóa), HLP (thêm chống mài mòn), HVLP (thêm chỉ số độ nhớt cao).

[[hinh:thuy-luc-hl-hlp-hvlp]]

- Dầu bánh răng công nghiệp kín: ISO CKC, CKD; DIN 51517 phần 3 ký hiệu CLP (có phụ gia cực áp).
- Dầu máy nén khí: ISO 6743-3 chia theo loại máy (máy nén piston, máy nén trục vít); DIN 51506 ký hiệu VDL cho máy nén piston.
- Dầu tuabin: ISO 8068, DIN 51515.

## Phê duyệt của hãng thiết bị
Nhiều hãng bơm, hộp số, máy nén có danh sách dầu được phê duyệt, ví dụ các phân loại Denison HF-0, HF-1, HF-2 cho dầu thủy lực, hay danh sách dầu được phê duyệt cho hộp số Flender. Thiết bị còn bảo hành thường phải dùng dầu có trong danh sách.

## Các đặc điểm đáng chú ý khác
- Dầu thủy lực có kẽm và không kẽm (ashless): một số hệ thống, thiết bị có chi tiết mạ bạc, hoặc nơi yêu cầu thân thiện môi trường cần dầu không kẽm.
- Dầu dùng trong nhà máy thực phẩm: NSF H1 cho phép tiếp xúc ngẫu nhiên với thực phẩm; H2 chỉ dùng ở nơi không có khả năng tiếp xúc.
- Dầu gốc PAG: không trộn với dầu khoáng — phải ghi rõ khi tư vấn.

## Đọc ký hiệu mỡ theo DIN 51825
[[hinh:din-51825]]

Kèm theo đó là loại chất làm đặc (lithium, lithium phức, canxi sulfonate phức, polyurea…) — xem khóa Mỡ bôi trơn.

[[ghi-nho]] Với dầu công nghiệp, đọc cấp ISO VG, tiêu chuẩn DIN/ISO và phê duyệt của hãng thiết bị — thiết bị còn bảo hành phải dùng dầu trong danh sách được phê duyệt.`,
      quiz: [
        {
          question: "Dầu thủy lực DIN 51524 HVLP khác HLP ở điểm nào?",
          options: [
            "HVLP có thêm chỉ số độ nhớt cao, hợp dải nhiệt độ rộng",
            "HVLP không có phụ gia chống mài mòn",
            "HVLP là dầu động cơ",
            "Không khác nhau",
          ],
          answer: 0,
          explanation: "HLP có phụ gia chống mài mòn; HVLP có thêm chỉ số độ nhớt cao.",
        },
        {
          question: "Ký hiệu mỡ KP2K-30 cho biết điều gì?",
          options: [
            "Mỡ NLGI 2 có phụ gia EP, làm việc khoảng -30°C đến 120°C",
            "Mỡ dùng cho động cơ ô tô",
            "Mỡ có 30% chất làm đặc",
            "Mỡ chỉ dùng ở nhiệt độ dưới 0°C",
          ],
          answer: 0,
          explanation: "K: mỡ ổ lăn; P: có EP; 2: NLGI 2; K: tới khoảng 120°C; -30: thấp nhất -30°C.",
        },
        {
          question: "Nhà máy thực phẩm cần dầu cho vị trí có thể tiếp xúc ngẫu nhiên với thực phẩm. Cần chứng nhận nào?",
          options: ["NSF H2", "NSF H1", "API SP", "JASO MA"],
          answer: 1,
          explanation: "NSF H1 dành cho chất bôi trơn có thể tiếp xúc ngẫu nhiên với thực phẩm.",
        },
      ],
    },
    {
      slug: "tu-van-chon-dau",
      title: "Tư vấn chọn dầu cho khách hàng",
      minutes: 10,
      body: `Khách hàng tin người bán khi được hỏi đúng câu hỏi và nhận được lời khuyên có lý do rõ ràng. Một lần tư vấn sai có thể làm mất khách — và gây hỏng máy của họ.

## Những câu cần hỏi
[[hinh:cau-hoi-tu-van]]

## Nguyên tắc chọn
[[hinh:quy-trinh-chon-dau]]

- Không bao giờ đề xuất sản phẩm có cấp chất lượng thấp hơn yêu cầu; đề xuất cấp cao hơn chỉ khi chắc chắn tương thích ngược — nhớ các ngoại lệ như API FA-4, dầu ô tô cho xe máy ly hợp ướt.
- Trường hợp đặc biệt: xe có bộ lọc muội than (dầu tro thấp), hộp số trục vít có bánh vít bằng đồng, máy nén khí (không dùng dầu động cơ), nhà máy thực phẩm (NSF H1), hệ thống đang dùng dầu PAG.

## Bán theo giá trị, không chỉ theo giá
Giá dầu thường chỉ là một phần nhỏ trong chi phí vận hành của khách. Một sản phẩm giá cao hơn có thể có lợi hơn nếu kéo dài được chu kỳ thay dầu, giảm thời gian dừng máy hoặc giảm hư hỏng — nhưng chỉ khi phù hợp với thiết bị và điều kiện của khách.
- Dùng công cụ tính chi phí vận hành trong Học viện để cùng khách so sánh tổng chi phí mỗi năm bằng chính số liệu của họ.
- Không hứa hẹn mức tiết kiệm cụ thể khi chưa có số liệu thực tế.

## Khi nào cần chuyên gia
Hỏng hóc lặp lại, thiết bị lớn hoặc đắt tiền, khách muốn đổi loại dầu cho cả nhà máy, hoặc khách yêu cầu phân tích dầu — liên hệ bộ phận kỹ thuật của nhà cung cấp để cùng tư vấn.

[[ghi-nho]] Bắt đầu từ yêu cầu của thiết bị, không phải từ hàng tồn kho. Đề xuất bằng văn bản và không hứa mức tiết kiệm khi chưa có số liệu.`,
      quiz: [
        {
          question: "Khi tư vấn chọn dầu, nên bắt đầu từ đâu?",
          options: [
            "Sản phẩm đang tồn kho nhiều nhất",
            "Yêu cầu của nhà sản xuất thiết bị: cấp độ nhớt, cấp chất lượng, phê duyệt",
            "Sản phẩm rẻ nhất",
            "Sản phẩm có bao bì đẹp nhất",
          ],
          answer: 1,
          explanation: "Yêu cầu của nhà sản xuất thiết bị là mức tối thiểu mà mọi đề xuất phải đáp ứng.",
        },
        {
          question: "Khách hỏi dùng dầu động cơ cho máy nén khí trục vít để tiện mua chung. Tư vấn đúng là?",
          options: [
            "Được, dầu nào cũng như nhau",
            "Không nên — máy nén khí cần dầu chuyên dùng theo yêu cầu của hãng máy",
            "Được nếu pha thêm phụ gia",
            "Chỉ cần cùng cấp độ nhớt",
          ],
          answer: 1,
          explanation: "Dầu động cơ có hệ phụ gia không phù hợp máy nén khí, dễ tạo cặn và tạo bọt.",
        },
        {
          question: "Vì sao nên ghi đề xuất sản phẩm thành văn bản cho khách?",
          options: [
            "Để tăng giá bán",
            "Giúp khách dễ quyết định và tránh hiểu lầm về sau",
            "Vì pháp luật bắt buộc cho mọi đơn hàng",
            "Không cần thiết",
          ],
          answer: 1,
          explanation: "Văn bản ghi rõ sản phẩm, tiêu chuẩn và lý do giúp cả hai bên thống nhất.",
        },
        {
          question: "Cách thuyết phục khách dùng sản phẩm giá cao hơn một cách đúng đắn là?",
          options: [
            "Hứa chắc tiết kiệm 30%",
            "Cùng khách tính tổng chi phí vận hành bằng số liệu thực của họ",
            "Nói sản phẩm rẻ là hàng giả",
            "Giảm giá thật sâu",
          ],
          answer: 1,
          explanation: "So sánh tổng chi phí bằng số liệu của chính khách hàng thuyết phục hơn và không hứa hẹn quá mức.",
        },
      ],
    },
    {
      slug: "san-pham-tuong-duong",
      title: "Sản phẩm tương đương và câu hỏi khách hay hỏi",
      minutes: 10,
      body: `Khách thường mang đến một tên sản phẩm của hãng khác và hỏi "bên anh có loại nào tương đương?". Trả lời đúng cần hiểu "tương đương" nghĩa là gì.

## Thế nào là tương đương?
[[hinh:tieu-chi-tuong-duong]]

Không có hai sản phẩm nào giống hệt nhau. Bảng tương đương của các hãng hoặc của bên thứ ba chỉ là điểm khởi đầu; luôn kiểm tra lại bảng thông số kỹ thuật. Công cụ Tra cứu tương đương trên website Phúc Thọ giúp tìm nhanh các sản phẩm cùng nhóm.

## Khi khách chuyển sang sản phẩm tương đương
- Cùng loại dầu gốc và cùng hệ phụ gia: thường thay toàn bộ được; hạn chế châm lẫn lâu dài.
- Khác loại dầu gốc (đặc biệt là PAG) hoặc khác hệ phụ gia: phải xả sạch, súc rửa theo hướng dẫn.
- Theo dõi thiết bị trong thời gian đầu sau khi chuyển.

## Câu hỏi khách hay hỏi
### Máy cũ dùng dầu tổng hợp được không?
Được, nếu sản phẩm đúng cấp độ nhớt và tiêu chuẩn mà máy yêu cầu. Nếu sau khi đổi thấy rò rỉ, nguyên nhân thường là phớt đã lão hóa sẵn — cần kiểm tra phớt.

### Dầu chuyển đen nhanh có phải dầu kém?
Không nhất thiết. Dầu động cơ diesel đen nhanh vì phụ gia phân tán giữ muội than lơ lửng — đó là dầu đang làm đúng việc. Màu không phải thước đo chất lượng.

### Pha hai hãng dầu với nhau được không?
Dầu động cơ cùng cấp tiêu chuẩn thường có thể châm bổ sung tạm thời, nhưng nên dùng một loại. Với dầu công nghiệp, tránh trộn; với dầu gốc PAG thì tuyệt đối không trộn với dầu khoáng.

### Máy cũ hao dầu, dùng dầu đặc hơn được không?
Có thể giảm hao dầu tạm thời, nhưng chỉ trong phạm vi cấp độ nhớt nhà sản xuất cho phép. Hao dầu là triệu chứng — nguyên nhân (xéc-măng, phớt, rò rỉ) vẫn cần được sửa.

### Vì sao sản phẩm này rẻ hơn hẳn chỗ khác?
So sánh tiêu chuẩn, phê duyệt và quy cách trước khi so giá. Giá thấp bất thường so với mặt bằng thị trường là dấu hiệu cần kiểm tra nguồn gốc hàng.

[[ghi-nho]] Không có hai sản phẩm giống hệt nhau — bảng tương đương chỉ là điểm khởi đầu, luôn kiểm tra lại thông số kỹ thuật.`,
      quiz: [
        {
          question: "Yếu tố nào KHÔNG cần thiết khi xác định hai dầu thủy lực tương đương?",
          options: ["Cùng cấp độ nhớt", "Cùng tiêu chuẩn chính", "Cùng màu dầu", "Cùng loại dầu gốc và hệ phụ gia"],
          answer: 2,
          explanation: "Màu dầu không phản ánh tính năng; tiêu chuẩn, cấp độ nhớt, dầu gốc và phụ gia mới quan trọng.",
        },
        {
          question: "Khách muốn chuyển hộp số đang dùng dầu PAG sang dầu gốc khoáng. Tư vấn đúng là?",
          options: [
            "Châm thẳng dầu khoáng vào",
            "Phải xả sạch, súc rửa theo hướng dẫn trước khi dùng dầu mới",
            "Trộn 50/50 cho an toàn",
            "Không thể chuyển đổi",
          ],
          answer: 1,
          explanation: "PAG không hòa trộn với dầu khoáng; chuyển đổi phải xả sạch và súc rửa.",
        },
        {
          question: "Khách phàn nàn dầu động cơ diesel chuyển đen sau vài ngày. Giải thích đúng là?",
          options: [
            "Dầu chắc chắn là hàng giả",
            "Phụ gia phân tán đang giữ muội than lơ lửng — dầu đang làm đúng việc",
            "Dầu bị lẫn nước",
            "Phải thay dầu ngay",
          ],
          answer: 1,
          explanation: "Màu đen ở dầu diesel là bình thường; màu không phải thước đo chất lượng.",
        },
      ],
    },
    {
      slug: "nhan-biet-hang-gia",
      title: "Nhận biết hàng giả, hàng kém chất lượng",
      minutes: 10,
      body: `Hàng giả, hàng nhái và hàng kém chất lượng gây hại cho cả ba bên: máy của khách bị hỏng, người bán mất uy tín và có thể bị xử phạt, thương hiệu thật bị ảnh hưởng. Cách phòng chính là kiểm soát nguồn hàng.

## Nguồn rủi ro
- Hàng trôi nổi không rõ nhà cung cấp, không có hóa đơn.
- Giá thấp bất thường so với mặt bằng thị trường.
- Bao bì cũ thu gom về rồi đóng lại dầu kém chất lượng.
- Dầu rời không rõ nguồn gốc rót vào can, chai mang nhãn hiệu.

## Dấu hiệu trên bao bì
[[hinh:dau-hieu-bao-bi]]

## Dấu hiệu khi mở ra
- Màu, mùi, độ đặc khác hẳn so với sản phẩm cùng loại từng bán.
- Có cặn, nước, tách lớp.

## Cách phòng tránh
- Mua từ kênh phân phối chính thức của hãng hoặc nhà cung cấp có uy tín, luôn có hóa đơn.
- Với lô hàng lớn, yêu cầu phiếu kiểm nghiệm (COA) và giấy chứng nhận xuất xứ (CO) khi cần.
- Giữ lại một mẫu nhỏ của mỗi lô nhập để đối chứng khi có khiếu nại.
- Nhiều hãng có tem, mã hoặc kênh xác thực sản phẩm — làm theo hướng dẫn chính thức của từng hãng.
- Khi nghi ngờ: tạm ngừng bán lô đó, liên hệ nhà cung cấp hoặc đại diện hãng, có thể gửi mẫu đi phân tích và so với bảng thông số kỹ thuật (độ nhớt, chỉ số độ nhớt, hàm lượng các nguyên tố phụ gia).

## Không tự tạo ra rủi ro
- Không thu mua bao bì rỗng mang nhãn hiệu, không rót dầu rời vào bao bì mang nhãn hiệu.
- Bán lẻ dầu chiết từ phuy thì phải ghi nhãn trung thực, đúng tên sản phẩm và nguồn gốc.

[[ghi-nho]] Cách phòng hàng giả tốt nhất là kiểm soát nguồn hàng: kênh chính thức, có hóa đơn, lưu mẫu mỗi lô.`,
      quiz: [
        {
          question: "Dấu hiệu nào là rủi ro hàng không rõ nguồn gốc?",
          options: [
            "Giá thấp bất thường so với thị trường, không có hóa đơn",
            "Có phiếu kiểm nghiệm của lô hàng",
            "Mua từ kênh phân phối chính thức",
            "Bao bì có số lô rõ ràng",
          ],
          answer: 0,
          explanation: "Giá thấp bất thường và không có hóa đơn là hai dấu hiệu rủi ro phổ biến nhất.",
        },
        {
          question: "Nghi ngờ một lô hàng không đúng chất lượng. Việc nên làm trước tiên là?",
          options: [
            "Bán nhanh cho hết hàng",
            "Tạm ngừng bán, liên hệ nhà cung cấp hoặc đại diện hãng, gửi mẫu phân tích nếu cần",
            "Đổ bỏ toàn bộ",
            "Dán lại nhãn mới",
          ],
          answer: 1,
          explanation: "Ngừng bán để tránh rủi ro cho khách, rồi xác minh với nhà cung cấp và bằng phân tích.",
        },
        {
          question: "Vì sao nên giữ lại một mẫu nhỏ của mỗi lô hàng nhập?",
          options: [
            "Để bán lại sau",
            "Để đối chứng khi có khiếu nại về chất lượng",
            "Để tặng khách",
            "Không cần thiết",
          ],
          answer: 1,
          explanation: "Mẫu lưu giúp xác định lỗi do sản phẩm hay do bảo quản, sử dụng.",
        },
      ],
    },
    {
      slug: "quy-dinh-va-chung-tu",
      title: "Quy định, chứng từ và trách nhiệm của người bán",
      minutes: 9,
      body: `Bài này nêu những điểm cần lưu ý ở mức hướng dẫn chung. Quy định có thể thay đổi — với các vấn đề cụ thể, hãy đối chiếu văn bản pháp luật hiện hành hoặc hỏi cơ quan quản lý, kế toán, luật sư của doanh nghiệp.

## Chứng từ nguồn gốc hàng hóa
- Mua hàng phải có hóa đơn; lưu hóa đơn mua vào và chứng từ liên quan (với hàng nhập khẩu, nhà nhập khẩu có tờ khai hải quan, giấy chứng nhận xuất xứ).
- Hàng hóa không chứng minh được nguồn gốc hợp pháp có thể bị xử phạt và tịch thu khi kiểm tra.
- Bán hàng xuất hóa đơn điện tử theo quy định; ghi đúng tên sản phẩm, quy cách, số lượng.

[[hinh:chung-tu]]

## Nhãn hàng hóa
- Hàng nhập khẩu lưu thông tại Việt Nam cần có nhãn phụ tiếng Việt với các thông tin bắt buộc, như tên hàng hóa, tổ chức chịu trách nhiệm về hàng hóa, xuất xứ, định lượng, ngày sản xuất… theo quy định hiện hành về nhãn hàng hóa.
- Không bóc, che hoặc sửa nhãn của nhà sản xuất, nhà nhập khẩu.
- Dầu chiết lẻ từ phuy phải được ghi nhãn trung thực.

## Trách nhiệm với khách hàng
- Tư vấn đúng sản phẩm theo yêu cầu thiết bị; không quảng cáo công dụng mà sản phẩm không có.
- Cung cấp phiếu an toàn hóa chất (SDS) và bảng thông số kỹ thuật (TDS) khi khách yêu cầu.
- Khi có khiếu nại: ghi nhận thông tin (sản phẩm, số lô, ngày mua, thiết bị, hiện tượng), giữ lại mẫu dầu và bao bì, liên hệ nhà cung cấp để cùng xác minh trước khi kết luận.

## Bảo quản tại cửa hàng, kho đại lý
Áp dụng các nguyên tắc của khóa Bảo quản và quản lý dầu nhớt: kho có mái che, không để phuy đứng ngoài trời, nhập trước xuất trước, tách riêng hàng nghi ngờ hoặc hàng bị trả lại.

## Dầu thải tại cửa hàng có dịch vụ thay dầu
- Dầu nhớt thải là chất thải nguy hại: thu gom vào thùng chứa kín, có nhãn, đặt trong khu vực có gờ chống tràn.
- Chuyển giao cho đơn vị có giấy phép xử lý chất thải nguy hại và lưu chứng từ chuyển giao; thực hiện các thủ tục của chủ nguồn thải theo quy định.
- Lọc dầu, giẻ lau và bao bì dính dầu cũng thu gom và xử lý như chất thải nguy hại.

[[ghi-nho]] Lưu đủ chứng từ nguồn gốc, ghi nhãn trung thực và xử lý khiếu nại dựa trên số lô và mẫu lưu.`,
      quiz: [
        {
          question: "Vì sao người bán cần lưu hóa đơn mua vào của hàng hóa?",
          options: [
            "Để chứng minh nguồn gốc hợp pháp của hàng khi được kiểm tra",
            "Để tăng giá bán",
            "Không cần thiết",
            "Chỉ để làm đẹp hồ sơ",
          ],
          answer: 0,
          explanation: "Hàng không chứng minh được nguồn gốc có thể bị xử phạt và tịch thu.",
        },
        {
          question: "Khách khiếu nại dầu gây hỏng máy. Việc đầu tiên nên làm là?",
          options: [
            "Phủ nhận ngay",
            "Ghi nhận thông tin, giữ mẫu dầu và bao bì, liên hệ nhà cung cấp để cùng xác minh",
            "Hoàn tiền rồi bỏ qua",
            "Đổi sang sản phẩm khác mà không ghi nhận",
          ],
          answer: 1,
          explanation: "Thông tin, số lô và mẫu lưu là cơ sở để xác định nguyên nhân thật sự.",
        },
        {
          question: "Cửa hàng có dịch vụ thay dầu xử lý dầu thải thế nào là đúng?",
          options: [
            "Đổ xuống cống",
            "Bán cho bất kỳ ai thu mua",
            "Thu gom vào thùng kín có nhãn, chuyển giao cho đơn vị có giấy phép và lưu chứng từ",
            "Trộn với dầu mới để bán lại",
          ],
          answer: 2,
          explanation: "Dầu nhớt thải là chất thải nguy hại và phải được chuyển giao cho đơn vị có giấy phép.",
        },
      ],
    },
  ],
};
