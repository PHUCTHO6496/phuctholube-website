import type { Course } from "./types";

// Draft written from general grease and rolling-bearing lubrication practice
// (NLGI grades, ASTM test methods, bearing makers' relubrication rules) — to
// be reviewed by Phúc Thọ's engineer before the status becomes "published".
export const moBoiTron: Course = {
  slug: "mo-boi-tron",
  title: "Mỡ bôi trơn và kỹ thuật tra mỡ",
  summary:
    "Mỡ được cấu tạo và làm việc ra sao, các loại chất làm đặc, cấp NLGI và thông số kỹ thuật, tính tương thích khi đổi mỡ, tính lượng và chu kỳ tra mỡ cho ổ lăn, kỹ thuật tra mỡ và bảo quản.",
  audience: "Kỹ thuật viên bảo trì",
  status: "review",
  lessons: [
    {
      slug: "mo-boi-tron-la-gi",
      title: "Mỡ bôi trơn là gì và làm việc thế nào?",
      minutes: 8,
      body: `Mỡ bôi trơn không phải là "dầu đặc". Nó là dầu được giữ trong một bộ khung, và chính dầu đó mới là thứ bôi trơn.

## Ba thành phần của mỡ
- Dầu gốc: chiếm phần lớn khối lượng, thường trên 70%. Có thể là dầu khoáng hoặc dầu tổng hợp (PAO, ester, silicone…). Độ nhớt của dầu gốc quyết định độ dày màng bôi trơn.
- Chất làm đặc: thường khoảng 5 – 20%. Đó là xà phòng kim loại (lithium, canxi, nhôm…) hoặc chất không xà phòng (polyurea, đất sét bentonite) tạo thành mạng sợi li ti giữ dầu lại.
- Phụ gia: chống oxy hóa, chống gỉ, chống mài mòn, cực áp (EP); một số mỡ có thêm chất bôi trơn rắn như molypden disulfide (MoS₂) hoặc graphite cho tải nặng, chuyển động chậm, dao động hoặc va đập.

## Mỡ bôi trơn như thế nào?
Mạng chất làm đặc giữ dầu giống miếng bọt biển giữ nước. Khi ổ quay, nhiệt độ và lực cơ học làm mỡ nhả dần một lượng dầu nhỏ ra bề mặt tiếp xúc; phần mỡ còn lại nằm hai bên làm "kho chứa" và làm kín. Khi máy dừng, mỡ vẫn ở yên tại chỗ thay vì chảy đi như dầu.

Khi dầu trong mỡ cạn dần hoặc bị oxy hóa, mỡ mất khả năng bôi trơn dù trong ổ vẫn còn "mỡ" — đó là lý do phải tra bổ sung theo chu kỳ.

## Ưu và nhược điểm so với dầu
### Ưu điểm
- Ở lại tại vị trí bôi trơn, không cần vỏ kín hay hệ tuần hoàn.
- Tự làm kín, chặn bụi và nước xâm nhập.
- Ít rò rỉ, ít bẩn khu vực xung quanh; bám tốt ở trục đứng, chuyển động dao động.

### Nhược điểm
- Không mang nhiệt ra ngoài được như dầu tuần hoàn, nên giới hạn tốc độ và nhiệt độ thấp hơn.
- Không cuốn hạt bẩn ra bộ lọc; bẩn đã lọt vào thì nằm luôn trong mỡ.
- Khó đo lượng chính xác; mỡ cũ phải được đẩy ra ngoài khi tra mỡ mới.

## Mỡ hỏng trông ra sao?
- Sẫm màu, cứng lại, có mùi khét: quá nhiệt, bị oxy hóa.
- Khô, vón cục, dầu đã tách hết: quá chu kỳ tra mỡ hoặc nhiệt độ cao.
- Trắng đục, nhão, chảy ra khỏi ổ: lẫn nước, hoặc mỡ bị cắt nhỏ cơ học, hoặc trộn với mỡ không tương thích.
- Lợn cợn hạt khi miết giữa hai ngón tay: nhiễm bụi bẩn, mạt kim loại.`,
      quiz: [
        {
          question: "Trong mỡ bôi trơn, thành phần nào tạo màng bôi trơn trên bề mặt ổ lăn?",
          options: ["Chất làm đặc", "Dầu gốc được mỡ nhả ra", "Màu của mỡ", "Không khí trong mỡ"],
          answer: 1,
          explanation: "Chất làm đặc chỉ giữ dầu; dầu gốc nhả ra từ mỡ mới là thứ tạo màng bôi trơn.",
        },
        {
          question: "Nhược điểm chính của mỡ so với dầu tuần hoàn là?",
          options: [
            "Dễ rò rỉ ra ngoài",
            "Không mang nhiệt và hạt bẩn ra khỏi vị trí bôi trơn",
            "Không bám được ở trục đứng",
            "Không chặn được bụi",
          ],
          answer: 1,
          explanation: "Mỡ đứng yên tại chỗ nên không tản nhiệt và không đưa hạt bẩn về bộ lọc như dầu tuần hoàn.",
        },
        {
          question: "Mỡ lấy ra từ ổ có màu trắng đục, nhão và chảy ra ngoài. Nguyên nhân hay gặp là?",
          options: [
            "Mỡ bị lẫn nước hoặc trộn với mỡ không tương thích",
            "Mỡ còn quá mới",
            "Ổ quay quá chậm",
            "Mỡ có cấp NLGI quá cao",
          ],
          answer: 0,
          explanation: "Nước và việc trộn mỡ không tương thích đều làm mỡ mềm nhão, mất cấu trúc và chảy khỏi ổ.",
        },
      ],
    },
    {
      slug: "chat-lam-dac",
      title: "Các loại chất làm đặc và cách chọn mỡ",
      minutes: 11,
      body: `Chất làm đặc quyết định phần lớn "tính cách" của mỡ: chịu nhiệt đến đâu, chịu nước ra sao, bền cơ học thế nào và có trộn được với mỡ khác không.

## Mỡ xà phòng đơn
- Lithium: loại đa dụng phổ biến nhất. Nhiệt độ nhỏ giọt khoảng 180 – 200°C, chịu nước khá, thường dùng cho ổ lăn làm việc đến khoảng 120°C.
- Canxi (loại ngậm nước): chịu nước rất tốt nhưng chịu nhiệt kém — nhiệt độ nhỏ giọt chỉ khoảng 100°C, dùng ở nhiệt độ thấp, nơi ẩm ướt.
- Natri: tan trong nước, không dùng ở nơi ẩm ướt; nay ít gặp.

## Mỡ xà phòng phức
Xà phòng phức có cấu trúc bền hơn, nhiệt độ nhỏ giọt thường trên 250°C.
- Lithium phức: chịu nhiệt và chịu nước tốt hơn lithium đơn; dùng cho ổ bánh xe, ổ làm việc nóng, mỡ đa dụng cao cấp.
- Nhôm phức: chịu nước tốt, bám dính tốt; nhiều loại mỡ dùng trong nhà máy thực phẩm thuộc nhóm này.
- Canxi sulfonate phức: chịu nước, chống gỉ và chịu tải rất tốt ngay cả khi không thêm nhiều phụ gia EP; hợp với môi trường ướt, tải nặng như nhà máy thép, giấy, khai thác mỏ.

## Mỡ không xà phòng
- Polyurea: bền oxy hóa, tuổi thọ dài ở nhiệt độ cao; thường được bơm sẵn trong ổ lăn kín của động cơ điện.
- Đất sét (bentonite): không có điểm nóng chảy rõ ràng, dùng cho nhiệt độ cao và chuyển động chậm. Giới hạn thực tế là do dầu gốc bị oxy hóa, nên vẫn phải tra lại thường xuyên.

Polyurea và bentonite thường kém tương thích với nhiều loại mỡ khác — xem bài tương thích.

## Chọn mỡ theo điều kiện làm việc
- Nhiệt độ: chọn mỡ có dải nhiệt độ làm việc khuyến nghị bao trùm nhiệt độ thực của ổ. Nhiệt độ nhỏ giọt cao không có nghĩa mỡ làm việc được đến gần nhiệt độ đó.
- Nước: nơi rửa máy, mưa, hơi nước — ưu tiên canxi sulfonate phức, nhôm phức, lithium phức chịu nước.
- Tải nặng, va đập, chậm: mỡ có phụ gia EP, dầu gốc độ nhớt cao, có thể có chất bôi trơn rắn.
- Tốc độ cao: dầu gốc độ nhớt thấp hơn, mỡ bền cơ học, thường NLGI 2 hoặc 3.
- Yêu cầu đặc biệt: nhà máy thực phẩm cần mỡ đạt chứng nhận NSF H1 (cho phép tiếp xúc ngẫu nhiên với thực phẩm); nơi nhạy cảm môi trường dùng mỡ phân hủy sinh học.
- Luôn ưu tiên loại mỡ và phê duyệt mà nhà sản xuất thiết bị yêu cầu.`,
      quiz: [
        {
          question: "Mỡ canxi loại ngậm nước có đặc điểm nào?",
          options: [
            "Chịu nhiệt rất cao",
            "Chịu nước rất tốt nhưng chịu nhiệt kém",
            "Tan trong nước",
            "Không tương thích với bất kỳ loại mỡ nào",
          ],
          answer: 1,
          explanation: "Mỡ canxi ngậm nước chịu nước tốt nhưng nhiệt độ nhỏ giọt chỉ khoảng 100°C.",
        },
        {
          question: "Ổ lăn ở dây chuyền thường xuyên bị rửa bằng nước và chịu tải nặng. Loại chất làm đặc nào hợp lý?",
          options: ["Natri", "Canxi sulfonate phức", "Lithium đơn loại rẻ nhất", "Bất kỳ loại nào"],
          answer: 1,
          explanation: "Canxi sulfonate phức chịu nước, chống gỉ và chịu tải rất tốt; natri thì tan trong nước.",
        },
        {
          question: "Mỡ có nhiệt độ nhỏ giọt 260°C có dùng được cho ổ làm việc ở 240°C không?",
          options: [
            "Có, vì vẫn dưới nhiệt độ nhỏ giọt",
            "Không nên — nhiệt độ làm việc cho phép thấp hơn nhiều so với nhiệt độ nhỏ giọt",
            "Có, nếu tra mỡ nhiều hơn",
            "Có, nếu dùng NLGI 3",
          ],
          answer: 1,
          explanation: "Nhiệt độ nhỏ giọt chỉ là điểm mỡ hóa lỏng trong phép thử; dải làm việc khuyến nghị thấp hơn nhiều.",
        },
        {
          question: "Nhà máy chế biến thực phẩm nên dùng mỡ có chứng nhận nào cho vị trí có thể tiếp xúc ngẫu nhiên với thực phẩm?",
          options: ["NLGI 2", "NSF H1", "ISO VG 220", "API SN"],
          answer: 1,
          explanation: "NSF H1 là chứng nhận cho chất bôi trơn được phép tiếp xúc ngẫu nhiên với thực phẩm.",
        },
      ],
    },
    {
      slug: "cap-nlgi-va-thong-so",
      title: "Cấp NLGI và thông số kỹ thuật của mỡ",
      minutes: 11,
      body: `Bảng thông số kỹ thuật của mỡ có nhiều chỉ tiêu khác với dầu. Quan trọng nhất là độ đặc (cấp NLGI) và độ nhớt của dầu gốc.

## Độ xuyên kim và cấp NLGI
Độ đặc của mỡ được đo bằng độ xuyên kim: thả một côn chuẩn rơi vào mẫu mỡ ở 25°C trong 5 giây và đo độ lún, đơn vị 0,1 mm. Mẫu được nhào trước 60 lần để giống mỡ đang làm việc. Lún càng sâu thì mỡ càng mềm.

Viện Mỡ bôi trơn Quốc gia Hoa Kỳ (NLGI) chia độ xuyên kim thành 9 cấp, từ 000 (gần như lỏng) đến 6 (dạng khối):

[[hinh:nlgi]]

- 000 – 00: mỡ bán lỏng cho hộp số kín dùng mỡ, hệ bôi trơn tập trung có đường ống dài.
- 0 – 1: hệ bôi trơn tập trung, nơi lạnh, cần mỡ dễ bơm.
- 2: phổ biến nhất cho ổ lăn và vú mỡ thông thường.
- 3: ổ lăn tốc độ cao, trục đứng, nơi cần mỡ ít chảy.
- 4 – 6: ít gặp, dùng cho ứng dụng đặc biệt.

## NLGI không nói lên chất lượng
Cấp NLGI chỉ cho biết mỡ cứng hay mềm, không nói gì về khả năng chịu tải, chịu nhiệt hay tuổi thọ. Hai mỡ cùng NLGI 2 có thể khác nhau hoàn toàn.

Với ổ lăn, độ nhớt dầu gốc mới quyết định màng bôi trơn có đủ dày hay không: ổ tải nặng, quay chậm cần dầu gốc độ nhớt cao (ví dụ ISO VG 220 – 460 hoặc hơn); ổ tốc độ cao cần dầu gốc loãng hơn để ít sinh nhiệt. Mỡ đa dụng thường có dầu gốc khoảng ISO VG 100 – 220.

## Các chỉ tiêu khác trên bảng thông số
- Nhiệt độ nhỏ giọt: nhiệt độ mà giọt đầu tiên rơi ra khi nung mẫu mỡ. Đây là chỉ tiêu so sánh, không phải nhiệt độ làm việc tối đa.
- Dải nhiệt độ làm việc khuyến nghị: con số nên dùng khi chọn mỡ.
- Thử bốn bi: tải hàn dính (kg, càng cao càng chịu tải) và đường kính vết mòn (mm, càng nhỏ càng tốt).
- Tải Timken OK: tải lớn nhất mà bề mặt thử chưa bị cào xước — chỉ tiêu chịu cực áp.
- Rửa trôi bởi nước: phần trăm mỡ bị nước phun cuốn khỏi ổ thử — càng thấp càng chịu nước.
- Tách dầu: phần trăm dầu tách ra khi bảo quản hoặc ở nhiệt độ cao. Tách quá nhiều làm mỡ nhanh khô; quá ít lại không nhả đủ dầu.
- Độ ổn định cơ học (thử lăn cán): mức thay đổi độ xuyên kim sau khi bị nhào cán mạnh — mỡ kém bền sẽ mềm nhão nhanh ở ổ rung, tốc độ cao.
- Chống gỉ, ăn mòn đồng: "Đạt" hoặc cấp đánh giá; quan trọng khi có nước hoặc chi tiết đồng.
- Màu sắc: chỉ để nhận biết sản phẩm, không phản ánh chất lượng.`,
      quiz: [
        {
          question: "Mỡ có độ xuyên kim 280 (0,1 mm) thuộc cấp NLGI nào?",
          options: ["NLGI 1", "NLGI 2", "NLGI 3", "NLGI 00"],
          answer: 1,
          explanation: "NLGI 2 có độ xuyên kim sau khi nhào từ 265 đến 295.",
        },
        {
          question: "Hai mỡ cùng NLGI 2 thì?",
          options: [
            "Chắc chắn thay thế được cho nhau",
            "Chỉ giống nhau về độ đặc; chất làm đặc, dầu gốc, phụ gia có thể khác hoàn toàn",
            "Có cùng nhiệt độ nhỏ giọt",
            "Có cùng khả năng chịu tải",
          ],
          answer: 1,
          explanation: "Cấp NLGI chỉ nói mỡ cứng hay mềm, không nói về chất lượng hay khả năng chịu tải.",
        },
        {
          question: "Ổ lăn tải rất nặng, quay chậm (ví dụ con lăn lò quay) cần mỡ có đặc điểm nào?",
          options: [
            "Dầu gốc độ nhớt thấp",
            "Dầu gốc độ nhớt cao và phụ gia chịu cực áp",
            "NLGI 000",
            "Mỡ màu đỏ",
          ],
          answer: 1,
          explanation: "Tốc độ chậm khó tạo màng dầu, nên cần dầu gốc nhớt cao và phụ gia EP để bảo vệ khi màng mỏng.",
        },
        {
          question: "Hệ bôi trơn tập trung có đường ống dài, khí hậu lạnh thường dùng mỡ cấp nào?",
          options: ["NLGI 0 – 1 (mềm, dễ bơm)", "NLGI 4 – 5", "NLGI 6", "Cấp nào cũng được"],
          answer: 0,
          explanation: "Mỡ mềm dễ bơm qua đường ống dài; mỡ cứng gây tắc và áp suất cao.",
        },
      ],
    },
    {
      slug: "tuong-thich-mo",
      title: "Tính tương thích khi đổi loại mỡ",
      minutes: 8,
      body: `Tra mỡ mới lên mỡ cũ khác loại là lỗi rất hay gặp khi đổi nhà cung cấp hoặc khi mỗi ca dùng một súng mỡ khác nhau. Hai mỡ tốt khi trộn vào nhau có thể thành một hỗn hợp tồi.

## Trộn mỡ không tương thích gây ra gì?
- Mỡ mềm nhão rồi chảy khỏi ổ, để ổ chạy khô.
- Hoặc ngược lại, mỡ cứng lại, không nhả dầu.
- Nhiệt độ nhỏ giọt giảm mạnh, mỡ hóa lỏng ở nhiệt độ làm việc bình thường.
- Tách dầu nhiều, phụ gia của hai mỡ phản ứng với nhau.

## Vì sao không tương thích?
- Chất làm đặc khác loại: cấu trúc của mạng sợi bị phá vỡ khi hai loại xà phòng gặp nhau.
- Dầu gốc không hòa trộn: ví dụ dầu khoáng với dầu silicone, với PAG.
- Hệ phụ gia khác nhau.

## Nguyên tắc
- Tốt nhất là không trộn. Khi phải đổi mỡ, coi như đổi một sản phẩm mới.
- Mỡ cùng loại chất làm đặc thường an toàn hơn, nhưng vẫn nên hỏi nhà cung cấp.
- Mỡ bentonite và polyurea thường được xếp kém tương thích với nhiều loại khác.
- Bảng tương thích do các hãng công bố không hoàn toàn giống nhau ở một số cặp. Khi cần chắc chắn, có thể thử theo tiêu chuẩn ASTM D6185 hoặc hỏi nhà sản xuất mỡ.

## Quy trình đổi sang mỡ mới
- Xác định chính xác mỡ đang dùng (tên sản phẩm, chất làm đặc, dầu gốc).
- Cách tốt nhất: tháo, rửa sạch ổ và vỏ ổ, tra mỡ mới.
- Nếu không tháo được: mở nút xả, bơm mỡ mới để đẩy mỡ cũ ra cho đến khi thấy mỡ mới xuất hiện, cho máy chạy để mỡ thừa thoát ra; lặp lại sau một thời gian ngắn và rút ngắn chu kỳ tra mỡ trong giai đoạn đầu.
- Theo dõi nhiệt độ và tiếng ồn của ổ trong những tuần đầu.
- Cập nhật sổ bôi trơn, thay nhãn ở vú mỡ.

## Phòng nhầm lẫn
- Mỗi loại mỡ một súng bơm riêng, dán nhãn rõ ràng.
- Đánh dấu vú mỡ bằng nắp hoặc nhãn màu theo loại mỡ.
- Giảm số loại mỡ trong nhà máy xuống mức tối thiểu cần thiết.`,
      quiz: [
        {
          question: "Ổ lăn chạy nóng và mỡ chảy ra ngoài ngay sau khi chuyển sang mỡ mới khác loại. Nguyên nhân có thể là?",
          options: [
            "Mỡ mới và mỡ cũ không tương thích, hỗn hợp bị mềm nhão",
            "Mỡ mới quá tốt",
            "Ổ quay quá chậm",
            "Vú mỡ bị tắc",
          ],
          answer: 0,
          explanation: "Trộn mỡ không tương thích thường làm hỗn hợp mềm nhão, giảm nhiệt độ nhỏ giọt và chảy khỏi ổ.",
        },
        {
          question: "Khi không tháo được ổ để rửa, cách đổi sang mỡ mới đúng là?",
          options: [
            "Tra thật nhiều mỡ mới một lần rồi đóng nút xả",
            "Mở nút xả, bơm mỡ mới đẩy hết mỡ cũ ra, chạy máy cho mỡ thừa thoát, tra lại sau thời gian ngắn",
            "Trộn hai mỡ trong thùng trước rồi mới tra",
            "Không cần làm gì đặc biệt",
          ],
          answer: 1,
          explanation: "Mục tiêu là đẩy mỡ cũ ra càng nhiều càng tốt và theo dõi sát trong giai đoạn đầu.",
        },
        {
          question: "Biện pháp nào giúp tránh tra nhầm mỡ?",
          options: [
            "Dùng chung một súng mỡ cho mọi loại",
            "Mỗi loại mỡ một súng riêng, dán nhãn và đánh dấu màu tại vú mỡ",
            "Đổi mỡ mỗi tháng",
            "Chỉ mua mỡ màu giống nhau",
          ],
          answer: 1,
          explanation: "Súng riêng, nhãn và mã màu tại điểm bôi trơn là cách đơn giản nhất để tránh nhầm.",
        },
      ],
    },
    {
      slug: "luong-va-chu-ky-tra-mo",
      title: "Tính lượng và chu kỳ tra mỡ cho ổ lăn",
      minutes: 12,
      body: `Thiếu mỡ làm ổ lăn mòn nhanh; thừa mỡ làm ổ nóng vì mỡ bị khuấy liên tục, mỡ bị oxy hóa nhanh và có thể bung phớt. Lượng và chu kỳ tra mỡ nên được tính, không nên ước chừng.

## Lượng mỡ khi lắp mới
- Điền đầy khoảng trống bên trong ổ lăn.
- Khoang vỏ ổ chỉ điền khoảng 30 – 50% thể tích trống; ổ quay rất chậm có thể điền nhiều hơn theo hướng dẫn của nhà sản xuất ổ.
- Ổ mới tra mỡ thường nóng lên trong vài giờ đầu rồi ổn định — đó là giai đoạn mỡ thừa được đẩy ra hai bên.

## Lượng mỡ tra bổ sung
Các nhà sản xuất ổ lăn thường dùng công thức kinh nghiệm:
- Tra từ bên hông ổ: G = 0,005 × D × B
- Tra qua rãnh và lỗ ở vòng ngoài ổ: G = 0,002 × D × B

Trong đó G là lượng mỡ (gam), D là đường kính ngoài của ổ (mm), B là bề rộng ổ (mm).

Ví dụ: ổ bi 6312 có D = 130 mm, B = 31 mm. Tra từ bên hông: G = 0,005 × 130 × 31 ≈ 20 g.

## Đổi gam thành số lần bóp
Mỗi lần bóp súng mỡ tay thường chỉ ra khoảng 1 – 2 g tùy loại súng. Cách chính xác: bóp 10 lần vào một tờ giấy trên cân, chia cho 10 để biết số gam mỗi lần bóp, rồi ghi lên súng. Với ví dụ trên, nếu súng ra 1,5 g mỗi lần thì cần khoảng 13 lần bóp.

## Chu kỳ tra mỡ
Chu kỳ phụ thuộc loại ổ, tốc độ, nhiệt độ, tải và môi trường. Nhà sản xuất ổ lăn có biểu đồ tra chu kỳ theo hệ số tốc độ n × dm:
- n là tốc độ quay (vòng/phút); dm là đường kính trung bình của ổ = (d + D) ÷ 2, với d là đường kính lỗ (mm).
- Ví dụ ổ 6312 (d = 60, D = 130) quay 1.480 vòng/phút: dm = 95 mm, n × dm ≈ 140.000.

Sau khi tra được chu kỳ cơ bản, điều chỉnh theo điều kiện thực tế:
- Nhiệt độ ổ trên 70°C: mỗi khi tăng thêm khoảng 15°C thì giảm chu kỳ đi một nửa.
- Trục đứng: giảm chu kỳ khoảng một nửa vì mỡ dễ chảy xuống khỏi ổ.
- Môi trường bụi, ẩm, rung mạnh, tải va đập: rút ngắn chu kỳ.
- Ổ quay rất chậm hoặc chịu dao động nhỏ: theo hướng dẫn riêng của nhà sản xuất.

## Kiểm tra sau khi tra mỡ
- Nhiệt độ tăng nhẹ rồi trở lại bình thường sau vài giờ: bình thường.
- Nhiệt độ cao kéo dài: thừa mỡ hoặc sai loại mỡ — mở nút xả, cho chạy để mỡ thừa thoát.
- Tiếng ồn, nhiệt độ tăng dần giữa hai lần tra: lượng tra chưa đủ hoặc chu kỳ quá dài.
- Thiết bị siêu âm giúp nghe tiếng ổ trong lúc bơm: dừng bơm khi tiếng ma sát giảm xuống thấp nhất, tránh bơm thừa.`,
      quiz: [
        {
          question: "Ổ 6312 (D = 130 mm, B = 31 mm) tra mỡ từ bên hông. Lượng mỡ bổ sung theo công thức G = 0,005 × D × B là khoảng?",
          options: ["2 g", "Khoảng 20 g", "Khoảng 200 g", "Khoảng 4 g"],
          answer: 1,
          explanation: "0,005 × 130 × 31 ≈ 20 g.",
        },
        {
          question: "Khi lắp ổ mới, khoang vỏ ổ nên được điền mỡ bao nhiêu?",
          options: ["Đầy 100%", "Khoảng 30 – 50% thể tích trống", "Không cần mỡ trong vỏ", "Càng nhiều càng tốt"],
          answer: 1,
          explanation: "Ổ lăn điền đầy, còn vỏ ổ chỉ khoảng 30 – 50% để mỡ không bị khuấy gây nóng.",
        },
        {
          question: "Ổ làm việc ở 100°C, cao hơn 70°C khoảng 30°C. Chu kỳ tra mỡ nên điều chỉnh thế nào so với chu kỳ cơ bản?",
          options: [
            "Giữ nguyên",
            "Còn khoảng một phần tư (giảm một nửa cho mỗi 15°C)",
            "Tăng gấp đôi",
            "Tăng gấp bốn",
          ],
          answer: 1,
          explanation: "Vượt 70°C khoảng 30°C là hai lần 15°C: chu kỳ giảm một nửa hai lần, còn khoảng một phần tư.",
        },
        {
          question: "Làm sao biết chính xác mỗi lần bóp súng mỡ ra bao nhiêu gam?",
          options: [
            "Ước chừng bằng mắt",
            "Bóp 10 lần lên cân rồi chia cho 10",
            "Mọi súng mỡ đều ra đúng 5 g",
            "Không cần biết",
          ],
          answer: 1,
          explanation: "Mỗi súng mỡ ra lượng khác nhau; cân thử là cách đơn giản và chính xác.",
        },
      ],
    },
    {
      slug: "ky-thuat-tra-mo",
      title: "Kỹ thuật tra mỡ, thiết bị và bảo quản mỡ",
      minutes: 10,
      body: `Đúng loại mỡ, đúng lượng vẫn có thể thành công cốc nếu thao tác sai: mang bẩn vào ổ, bung phớt hoặc tra vào sai điểm.

## Trước khi tra
- Kiểm tra đúng loại mỡ theo nhãn tại điểm bôi trơn và nhãn trên súng.
- Lau sạch vú mỡ và đầu bơm. Bụi bám trên vú mỡ sẽ bị bơm thẳng vào ổ.
- Bơm bỏ một chút mỡ ở đầu súng để loại phần mỡ có thể đã bám bẩn.
- Kiểm tra vú mỡ có thông không; vú mỡ tắc thì thay, không cố bơm mạnh.

## Trong khi tra
- Bơm chậm và đều. Bơm nhanh tạo áp suất cao có thể đẩy bung phớt, nhất là phớt của động cơ điện.
- Mở nút xả hoặc van xả mỡ cũ nếu có, để mỡ cũ có đường thoát.
- Với ổ động cơ điện có nút xả: tra theo hướng dẫn của nhà sản xuất động cơ, thường là khi động cơ đang chạy nếu thao tác an toàn được; để nút xả mở cho động cơ chạy một thời gian để mỡ thừa thoát ra rồi mới lắp lại.
- Tuân thủ quy trình an toàn với chi tiết quay: không với tay qua che chắn, khóa nguồn khi phải tháo che chắn.

## Sau khi tra
- Lau sạch mỡ thừa quanh vú mỡ và phớt (mỡ thừa bám bụi).
- Ghi sổ: ngày, điểm bôi trơn, loại mỡ, lượng, người thực hiện.
- Theo dõi nhiệt độ ổ trong những giờ đầu.

## Thiết bị tra mỡ
- Súng mỡ tay: phổ biến, rẻ, nhưng phụ thuộc vào tay nghề và kỷ luật của người tra.
- Bộ tra mỡ tự động đơn điểm (chạy bằng điện hoặc phản ứng hóa học tạo khí): nhả lượng nhỏ đều đặn trong nhiều tháng; hợp với vị trí khó tiếp cận, nguy hiểm. Cần kiểm tra định kỳ xem còn mỡ và có hoạt động không.
- Hệ thống bôi trơn tập trung: một bơm cấp mỡ cho nhiều điểm qua đường ống — dùng cho máy có nhiều điểm bôi trơn như máy công trình, dây chuyền. Thường dùng mỡ NLGI 0 – 2 tùy chiều dài đường ống và nhiệt độ.

## Bảo quản mỡ
- Đậy kín thùng, ống mỡ; để nơi khô ráo, có mái che, tránh nắng trực tiếp và nguồn nhiệt.
- Dùng dụng cụ sạch để lấy mỡ từ thùng, không dùng tay hoặc que gỗ.
- Nhập trước dùng trước; theo dõi hạn sử dụng theo khuyến cáo của nhà sản xuất.
- Một lớp dầu mỏng tách ra trên mặt thùng mỡ để lâu là hiện tượng bình thường; tách nhiều, đổi màu, vón cục hoặc có nước thì không nên dùng.`,
      quiz: [
        {
          question: "Vì sao phải lau sạch vú mỡ trước khi bơm?",
          options: [
            "Để mỡ đẹp hơn",
            "Bụi trên vú mỡ sẽ bị bơm thẳng vào ổ lăn",
            "Để vú mỡ không bị gỉ",
            "Không cần thiết",
          ],
          answer: 1,
          explanation: "Bụi bám ở vú mỡ đi theo mỡ vào ổ và gây mài mòn hạt mài.",
        },
        {
          question: "Bơm mỡ thật nhanh, mạnh vào ổ động cơ điện có thể gây ra?",
          options: [
            "Ổ được bôi trơn tốt hơn",
            "Áp suất cao làm bung phớt, mỡ tràn vào cuộn dây động cơ",
            "Giảm nhiệt độ ổ",
            "Không có ảnh hưởng",
          ],
          answer: 1,
          explanation: "Bơm chậm, đều và mở nút xả để mỡ cũ có đường thoát, tránh áp suất cao trong vỏ ổ.",
        },
        {
          question: "Bộ tra mỡ tự động đơn điểm phù hợp nhất với vị trí nào?",
          options: [
            "Vị trí khó tiếp cận hoặc nguy hiểm, cần lượng nhỏ đều đặn",
            "Hộp số có bể dầu",
            "Hệ thống thủy lực",
            "Vị trí không cần bôi trơn",
          ],
          answer: 0,
          explanation: "Bộ tra tự động nhả mỡ đều trong nhiều tháng, giảm số lần người phải đến vị trí khó hoặc nguy hiểm.",
        },
        {
          question: "Mở thùng mỡ thấy một lớp dầu mỏng trên bề mặt. Đánh giá đúng là?",
          options: [
            "Mỡ đã hỏng, phải bỏ cả thùng",
            "Hiện tượng tách dầu nhẹ khi để lâu, thường là bình thường",
            "Mỡ bị lẫn nước",
            "Mỡ bị nhầm loại",
          ],
          answer: 1,
          explanation: "Tách một ít dầu khi bảo quản là bình thường; chỉ đáng lo khi tách nhiều, đổi màu, vón cục hoặc có nước.",
        },
      ],
    },
  ],
};
