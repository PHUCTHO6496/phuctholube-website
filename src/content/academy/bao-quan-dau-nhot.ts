import type { Course } from "./types";

// Draft written from general lubricant storage and handling practice — to be
// reviewed by Phúc Thọ's engineer before the status becomes "published".
export const baoQuanDauNhot: Course = {
  slug: "bao-quan-dau-nhot",
  title: "Bảo quản và quản lý dầu nhớt tại xưởng",
  summary:
    "Nhận hàng, xếp phuy, kho dầu, nhập trước xuất trước, dán nhãn, cấp phát và châm dầu sạch từ kho đến máy, an toàn và xử lý dầu thải.",
  audience: "Nhân viên kho, kỹ thuật viên",
  status: "review",
  lessons: [
    {
      slug: "vi-sao-can-bao-quan",
      title: "Vì sao dầu mới cũng cần bảo quản đúng?",
      minutes: 6,
      body: `Dầu ra khỏi nhà máy sạch và đúng chất lượng. Nhưng từ lúc nhận hàng đến lúc vào máy, dầu đi qua nhiều khâu: dỡ xuống xe, nằm trong kho hàng tháng, được rót ra can, châm vào máy. Ở mỗi khâu, dầu có thể bị nhiễm bẩn, lẫn nước hoặc bị dùng nhầm — và thiết bị phải chịu hậu quả.

## Những gì có thể xảy ra với dầu trong kho
[[hinh:rui-ro-kho]]

## Vì sao đáng quan tâm?
Dầu bẩn hoặc lẫn nước được châm vào máy sẽ gây đúng những hư hỏng mà người ta mua dầu tốt để tránh: mài mòn hạt mài, gỉ, dầu nhanh hỏng. Một lần châm nhầm dầu động cơ vào hệ thủy lực, hoặc dầu bánh răng vào máy nén khí, có thể phải xả bỏ toàn bộ dầu và súc rửa hệ thống.

## Bốn nguyên tắc xuyên suốt khóa học
[[hinh:bon-nguyen-tac]]

[[ghi-nho]] Dầu mới chỉ còn tốt khi được giữ sạch, khô, mát và đúng loại ở mọi khâu — từ lúc nhận hàng đến lúc vào máy.`,
      quiz: [
        {
          question: "Vì sao phuy dầu để đứng ngoài trời dễ bị nhiễm nước dù nắp vẫn đóng?",
          options: [
            "Vì nước thấm qua thành thép",
            "Vì phuy nở ra khi nóng, co lại khi nguội và hút nước đọng trên nắp vào trong",
            "Vì dầu tự sinh ra nước",
            "Vì nắp phuy luôn hở",
          ],
          answer: 1,
          explanation: "Không khí trong phuy giãn nở theo nhiệt độ; khi nguội, phuy hút vào những gì đang phủ trên nắp.",
        },
        {
          question: "Bốn nguyên tắc bảo quản dầu nhớt là?",
          options: [
            "Rẻ, nhanh, nhiều, tiện",
            "Sạch, khô, mát, đúng loại",
            "Mua nhiều, để lâu, dùng dần, không ghi chép",
            "Chỉ cần đóng nắp",
          ],
          answer: 1,
          explanation: "Dầu phải được giữ sạch, khô, mát và nhận biết đúng loại ở mọi khâu từ kho đến máy.",
        },
        {
          question: "Hậu quả nào có thể xảy ra khi châm nhầm dầu động cơ vào hệ thủy lực?",
          options: [
            "Không ảnh hưởng gì vì cùng là dầu",
            "Dầu dễ tạo bọt, nhũ hóa với nước; có thể phải xả bỏ và súc rửa hệ thống",
            "Hệ thủy lực chạy mát hơn",
            "Dầu thủy lực bền hơn",
          ],
          answer: 1,
          explanation: "Phụ gia của dầu động cơ không hợp với hệ thủy lực; châm nhầm có thể buộc phải xả và súc rửa.",
        },
      ],
    },
    {
      slug: "nhan-hang",
      title: "Nhận hàng và dỡ hàng an toàn",
      minutes: 8,
      body: `Kiểm tra kỹ khi nhận hàng giúp phát hiện sai sót ngay tại chỗ, khi còn dễ xử lý với nhà cung cấp, và tạo nền cho việc truy xuất lô hàng sau này.

## Kiểm tra khi nhận hàng
[[hinh:kiem-tra-nhan-hang]]

Nếu cần, yêu cầu phiếu kiểm nghiệm chất lượng (COA) của lô hàng và giấy chứng nhận xuất xứ (CO) để lưu hồ sơ.

Nếu có hàng hư hỏng hoặc niêm phong bị phá: chụp ảnh, ghi chú trên phiếu giao hàng có chữ ký của người giao, tách riêng hàng đó và báo nhà cung cấp.

## Dỡ hàng an toàn
Một phuy 209 lít đầy dầu nặng khoảng 200 kg.

[[hinh:do-phuy]]

- Dùng xe nâng, bàn nâng hoặc cầu dỡ hàng. Không thả phuy từ thùng xe xuống đất, không dùng lốp xe cũ để đỡ phuy rơi — phuy có thể bật nảy, nứt mối hàn, rò rỉ.
- Dùng dụng cụ chuyên dụng: kẹp phuy cho xe nâng, xe đẩy phuy.
- Khi phải lăn phuy, lăn trên nền phẳng, kiểm soát tốc độ, không để phuy va vào nhau gây móp mép.
- Mang găng tay và giày bảo hộ; không đứng phía dưới hoặc phía trước phuy đang di chuyển.

## Sau khi nhận
- Ghi ngày nhận lên bao bì để thực hiện nhập trước xuất trước.
- Đưa hàng vào kho ngay, không để phuy nằm ngoài sân chờ.
- Cập nhật sổ hoặc phần mềm theo dõi kho.

[[ghi-nho]] Kiểm tra và ghi nhận ngay tại chỗ khi nhận hàng — sau khi đã ký nhận, mọi sai sót đều khó xử lý hơn.`,
      quiz: [
        {
          question: "Khi nhận hàng, vì sao phải đọc kỹ cấp độ nhớt trên từng bao bì?",
          options: [
            "Vì nhiều sản phẩm cùng dòng chỉ khác nhau một con số, dễ giao nhầm",
            "Vì cấp độ nhớt quyết định giá bao bì",
            "Không cần, chỉ cần đếm số lượng",
            "Để biết màu của dầu",
          ],
          answer: 0,
          explanation: "Ví dụ dầu thủy lực VG 46 và VG 68 có bao bì giống nhau; nhầm lẫn rất dễ xảy ra.",
        },
        {
          question: "Phát hiện niêm phong nắp phuy bị phá khi nhận hàng. Nên làm gì?",
          options: [
            "Nhận bình thường",
            "Chụp ảnh, ghi chú trên phiếu giao có chữ ký người giao, tách riêng và báo nhà cung cấp",
            "Tự mở ra kiểm tra rồi nhập kho",
            "Đổ bỏ dầu",
          ],
          answer: 1,
          explanation: "Ghi nhận ngay tại chỗ giúp xử lý với nhà cung cấp dễ dàng và tránh dùng dầu không rõ tình trạng.",
        },
        {
          question: "Cách dỡ phuy dầu 209 lít khỏi xe tải đúng là?",
          options: [
            "Thả xuống lốp xe cũ cho đỡ va đập",
            "Dùng xe nâng, bàn nâng hoặc cầu dỡ hàng",
            "Đẩy rơi tự do xuống nền đất mềm",
            "Lăn theo tấm ván không có chặn",
          ],
          answer: 1,
          explanation: "Phuy nặng khoảng 200 kg; thả rơi có thể làm nứt mối hàn, rò rỉ và gây nguy hiểm.",
        },
      ],
    },
    {
      slug: "kho-dau-va-xep-phuy",
      title: "Kho dầu và cách xếp phuy",
      minutes: 10,
      body: `Kho dầu tốt nhất là kho trong nhà. Khi buộc phải để ngoài trời, cách đặt phuy quyết định dầu có bị nhiễm nước hay không.

## Yêu cầu của kho dầu
- Có mái che, khô ráo, thông gió; tránh nắng chiếu trực tiếp và xa nguồn nhiệt, khu vực hàn cắt.
- Nhiệt độ càng ổn định càng tốt — chênh lệch nóng lạnh ngày đêm làm bao bì "thở" và hút hơi ẩm.
- Nền chống thấm, có gờ bao hoặc khay hứng đủ chứa lượng dầu nếu một phuy bị rò.
- Sẵn vật liệu thấm hút dầu, bình chữa cháy phù hợp cho đám cháy dầu, biển cấm lửa.
- Có phiếu an toàn hóa chất (SDS) của các sản phẩm đang lưu kho.
- Lối đi đủ rộng cho xe nâng, nhãn sản phẩm quay ra ngoài để đọc được mà không phải xoay phuy.
- Tách riêng khu dầu mới, khu bao bì đang dùng dở và khu chứa dầu thải.

[[hinh:kho-dau]]

## Đặt phuy ngoài trời
Phuy đứng thẳng ngoài trời là cách đặt tệ nhất: nước mưa đọng trên mặt phuy, ngập quanh nắp và bị hút vào khi phuy nguội đi về đêm.

[[hinh:phuy]]

- Đặt phuy nằm ngang trên giá kê, xoay sao cho hai nắp (nắp lớn và nắp nhỏ) nằm ngang hàng ở vị trí 3 giờ và 9 giờ. Khi đó cả hai nắp nằm dưới mặt dầu, phuy không "thở" qua nắp được.
- Nếu phải để đứng: kê một bên đáy cho phuy hơi nghiêng để nước dồn về mép thấp và chảy đi, xoay phuy sao cho hai nắp ngang hàng nhau (đường nối hai nắp vuông góc với hướng nghiêng) để không nắp nào nằm ở chỗ nước dồn về; tốt hơn nữa là dùng nắp chụp phuy.
- Không đặt phuy trực tiếp trên nền đất ẩm; kê trên pallet hoặc giá.
- Che bạt nhưng chừa khoảng thông gió — trùm kín sát làm hơi nước ngưng tụ ngay bên trong lớp bạt.
- Coi đây là giải pháp tạm thời; dầu cho hệ thủy lực chính xác, tuabin nên được bảo quản trong nhà.

## Xếp chồng
- Xếp phuy trên pallet, số tầng theo hướng dẫn của nhà sản xuất bao bì và khả năng chịu tải của giá kệ.
- Can, xô, thùng nhỏ (18 – 20 lít) để trên kệ trong nhà, không xếp chồng quá cao.
- Thùng mỡ để nơi mát: nhiệt độ cao làm mỡ tách dầu nhiều hơn.

[[ghi-nho]] Không để phuy đứng ngoài trời. Nếu buộc phải để ngoài, đặt nằm ngang với hai nắp ở vị trí 3 giờ – 9 giờ.`,
      quiz: [
        {
          question: "Phuy dầu buộc phải để ngoài trời nên được đặt thế nào?",
          options: [
            "Đứng thẳng, nắp hướng lên trời",
            "Nằm ngang trên giá, hai nắp ở vị trí 3 giờ – 9 giờ để nắp nằm dưới mặt dầu",
            "Úp ngược xuống nền đất",
            "Đứng thẳng và trùm kín bạt sát phuy",
          ],
          answer: 1,
          explanation: "Khi hai nắp ngập dưới mặt dầu, phuy không hút được không khí và nước qua nắp.",
        },
        {
          question: "Vì sao không nên trùm kín bạt sát phuy?",
          options: [
            "Vì bạt đắt",
            "Vì hơi nước ngưng tụ ngay bên trong lớp bạt, đọng trên phuy",
            "Vì phuy cần ánh nắng",
            "Không có lý do",
          ],
          answer: 1,
          explanation: "Che bạt nhưng phải thông gió; trùm kín tạo môi trường ẩm ngay trên phuy.",
        },
        {
          question: "Kho dầu cần có gờ bao hoặc khay hứng để làm gì?",
          options: [
            "Để trang trí",
            "Chứa dầu khi phuy bị rò, không cho dầu chảy ra cống, đất",
            "Để phuy không bị gỉ",
            "Để xếp được nhiều phuy hơn",
          ],
          answer: 1,
          explanation: "Gờ bao, khay hứng giữ dầu tràn trong khu vực kho, bảo vệ môi trường và an toàn cháy nổ.",
        },
      ],
    },
    {
      slug: "nhap-truoc-xuat-truoc",
      title: "Nhập trước xuất trước, hạn dùng và tồn kho",
      minutes: 7,
      body: `Dầu nhớt có hạn sử dụng khi còn nguyên trong bao bì kín. Quản lý tồn kho tốt giúp dầu được dùng khi còn tốt nhất và không phải chạy đi mua gấp khi hết.

## Nhập trước xuất trước
[[hinh:fifo]]

Khi cấp phát, luôn lấy lô có ngày nhận sớm nhất.

## Hạn sử dụng
- Thời hạn bảo quản trong bao bì kín, điều kiện tốt thường là vài năm, nhưng khác nhau theo sản phẩm: một số loại như dầu gia công kim loại pha nước, dầu gốc ester, một số loại mỡ có thời hạn ngắn hơn. Tra thời hạn trong tài liệu của nhà sản xuất hoặc hỏi nhà cung cấp.
- Thời hạn chỉ đúng khi bao bì còn nguyên và được bảo quản đúng. Bao bì đã mở nên được dùng hết sớm.
- Dầu đã để lâu hoặc quá hạn: không nên dùng ngay cho thiết bị quan trọng. Kiểm tra ngoại quan và gửi mẫu phân tích (độ nhớt, nước, độ sạch) trước khi quyết định.

## Kiểm tra trước khi cấp phát
- Dầu phải trong, không đục, không có cặn lắng, không tách lớp.
- Không có nước đọng ở đáy (với phuy đứng lâu ngày, có thể kiểm tra bằng que thử nước hoặc lấy mẫu ở đáy).
- Mùi bình thường, không có mùi khét hoặc mùi lạ.

## Tồn kho tối thiểu
[[hinh:ton-kho]]

Rà soát danh mục: nhiều nhà máy dùng quá nhiều loại dầu cho những ứng dụng giống nhau. Giảm số loại dầu giúp giảm tồn kho và giảm nguy cơ châm nhầm — nhưng mỗi thay đổi phải bảo đảm vẫn đúng yêu cầu của nhà sản xuất thiết bị.

## Ghi chép
Sổ hoặc phần mềm kho theo dõi: ngày nhập, số lô, số lượng, ngày xuất, xuất cho máy nào. Số liệu xuất kho theo từng máy còn giúp phát hiện máy đang hao dầu bất thường — dấu hiệu rò rỉ.

[[ghi-nho]] Lô nhận trước dùng trước. Dầu để lâu hoặc quá hạn cần được kiểm tra trước khi dùng cho thiết bị quan trọng.`,
      quiz: [
        {
          question: "Nguyên tắc nhập trước xuất trước có nghĩa là?",
          options: [
            "Lô nhập sau dùng trước vì mới hơn",
            "Lô nhận sớm nhất được cấp phát trước",
            "Dùng lô nào cũng được",
            "Chỉ áp dụng cho mỡ",
          ],
          answer: 1,
          explanation: "Lấy lô cũ trước để dầu không nằm kho quá lâu và quá hạn.",
        },
        {
          question: "Một phuy dầu thủy lực đã nằm kho quá hạn. Cách xử lý hợp lý là?",
          options: [
            "Đổ bỏ ngay",
            "Kiểm tra ngoại quan và gửi mẫu phân tích trước khi quyết định dùng",
            "Dùng ngay cho hệ thủy lực chính xác",
            "Trộn với dầu mới cho đỡ phí",
          ],
          answer: 1,
          explanation: "Dầu quá hạn chưa chắc đã hỏng, nhưng phải kiểm tra trước khi dùng cho thiết bị quan trọng.",
        },
        {
          question: "Số liệu xuất kho theo từng máy giúp phát hiện điều gì?",
          options: [
            "Máy đang hao dầu bất thường — dấu hiệu rò rỉ",
            "Màu sơn của máy",
            "Tuổi của công nhân",
            "Không giúp gì",
          ],
          answer: 0,
          explanation: "Lượng dầu châm thêm tăng bất thường thường là dấu hiệu rò rỉ hoặc tiêu hao bất thường.",
        },
      ],
    },
    {
      slug: "nhan-cap-phat-va-cham-dau",
      title: "Dán nhãn, cấp phát và châm dầu sạch",
      minutes: 10,
      body: `Phần lớn trường hợp châm nhầm dầu và nhiễm bẩn xảy ra ở khâu rót dầu từ phuy ra can rồi châm vào máy. Một hệ thống nhận biết rõ ràng và dụng cụ riêng cho từng loại dầu giải quyết được hầu hết các lỗi này.

## Một mã nhận biết từ kho đến máy
[[hinh:ma-nhan-biet]]

Lập sơ đồ bôi trơn (danh sách điểm bôi trơn, loại dầu, lượng, chu kỳ) cho từng máy và để ở nơi dễ thấy.

## Lấy dầu ra khỏi phuy
- Dùng bơm tay hoặc bơm điện chuyên dụng cho từng loại dầu; không nghiêng phuy để rót.
- Lau sạch nắp phuy và khu vực xung quanh trước khi mở.
- Đậy nắp phuy, đậy đầu vòi bơm ngay sau khi lấy dầu.
- Với xưởng dùng nhiều dầu, có thể đầu tư hệ thống thùng chứa có bơm, lọc và lọc thông hơi riêng cho từng loại dầu — dầu được lọc ngay khi cấp phát.

## Dụng cụ châm dầu
[[hinh:dung-cu-cham]]

Vệ sinh dụng cụ định kỳ và cất trong tủ kín khi không dùng.

## Châm dầu vào máy
- Lau sạch nắp châm dầu và khu vực xung quanh trước khi mở nắp.
- Với hệ thủy lực và thiết bị nhạy cảm với bẩn: châm qua xe lọc hoặc bộ lọc chuyển dầu, lý tưởng nhất là qua khớp nối nhanh lắp sẵn trên máy để châm mà không cần mở nắp bể.
- Châm đến đúng vạch mức, kiểm tra khi máy ở trạng thái mà nhà sản xuất quy định (đang chạy hoặc đã dừng).
- Đậy nắp ngay sau khi châm; ghi lại lượng dầu đã châm.

[[ghi-nho]] Một mã nhận biết cho mỗi loại dầu, dán giống nhau từ phuy đến can châm và điểm châm trên máy.`,
      quiz: [
        {
          question: "Lợi ích chính của việc dùng một mã nhận biết chung trên phuy, can và điểm châm dầu là?",
          options: [
            "Làm kho đẹp hơn",
            "Người châm dầu chỉ cần so mã, tránh châm nhầm loại dầu",
            "Giảm giá dầu",
            "Không cần ghi chép nữa",
          ],
          answer: 1,
          explanation: "So mã trên dụng cụ với mã trên máy đơn giản hơn nhiều so với nhớ tên từng sản phẩm.",
        },
        {
          question: "Dụng cụ nào KHÔNG nên dùng để châm dầu?",
          options: [
            "Bình châm kín có nắp, dán nhãn riêng",
            "Xô hở và phễu dùng chung cho nhiều loại dầu",
            "Xe lọc dầu",
            "Bơm chuyên dụng cho từng loại dầu",
          ],
          answer: 1,
          explanation: "Xô hở hứng bụi, phễu dùng chung làm lẫn dầu — hai nguồn nhiễm bẩn và nhầm lẫn phổ biến.",
        },
        {
          question: "Với hệ thủy lực chính xác, cách châm dầu tốt nhất là?",
          options: [
            "Mở nắp bể và đổ trực tiếp từ phuy",
            "Châm qua xe lọc, lý tưởng là qua khớp nối nhanh lắp sẵn trên máy",
            "Dùng xô rồi đổ qua giẻ lọc",
            "Châm thật nhanh để giảm thời gian mở nắp",
          ],
          answer: 1,
          explanation: "Lọc khi châm và châm kín qua khớp nối nhanh giữ dầu sạch ngay từ lúc vào máy.",
        },
      ],
    },
    {
      slug: "an-toan-va-dau-thai",
      title: "An toàn, môi trường và dầu thải",
      minutes: 8,
      body: `Dầu nhớt không quá nguy hiểm nếu được xử lý đúng cách, nhưng vẫn có rủi ro về sức khỏe, cháy nổ và môi trường — nhất là với dầu đã qua sử dụng.

## Sức khỏe
- Đọc phiếu an toàn hóa chất (SDS) của sản phẩm trước khi sử dụng; phiếu có hướng dẫn bảo hộ, sơ cứu và xử lý sự cố.
- Mang găng tay chống dầu (ví dụ nitrile) và kính bảo hộ khi rót, châm dầu.
- Tránh để da tiếp xúc lâu với dầu, đặc biệt là dầu động cơ đã qua sử dụng.
- Không dùng dầu hoặc dung môi để rửa tay; dùng chất rửa tay chuyên dụng. Thay quần áo bị thấm dầu.
- Dầu bắn vào mắt: rửa ngay bằng nhiều nước sạch và đi khám nếu còn khó chịu.

## Phòng cháy
- Cấm lửa, hút thuốc và hàn cắt trong khu vực kho dầu.
- Giẻ lau dính dầu bỏ vào thùng kim loại có nắp đậy, đổ bỏ định kỳ; không vứt thành đống.
- Bình chữa cháy phù hợp cho đám cháy dầu (bột, bọt, CO₂) đặt ở vị trí dễ lấy. Không phun nước thẳng vào đám cháy dầu.

## Dầu tràn đổ
- Chặn ngay không cho dầu chảy vào cống, rãnh thoát nước hoặc xuống đất.
- Dùng vật liệu thấm hút (tấm thấm dầu, bột thấm, cát) để thu gom.
- Vật liệu thấm đã dính dầu được thu gom như chất thải nguy hại.

## Dầu thải
[[hinh:dau-thai]]

- Không đổ dầu thải xuống cống, ra đất hoặc đốt tự do.
- Phuy, can, giẻ lau và lọc dầu đã dùng còn dính dầu cũng phải được thu gom và chuyển giao cho đơn vị có chức năng theo quy định.

[[ghi-nho]] Dầu nhớt thải là chất thải nguy hại: thu gom riêng, đậy kín, có nhãn và chỉ giao cho đơn vị có giấy phép.`,
      quiz: [
        {
          question: "Ở Việt Nam, dầu nhớt thải cần được xử lý thế nào?",
          options: [
            "Đổ xuống cống thoát nước",
            "Bán cho bất kỳ ai thu mua",
            "Lưu giữ đúng quy định và chuyển giao cho đơn vị có giấy phép xử lý chất thải nguy hại",
            "Đốt tại xưởng",
          ],
          answer: 2,
          explanation: "Dầu nhớt thải là chất thải nguy hại; phải chuyển giao cho đơn vị được cấp phép và lưu chứng từ.",
        },
        {
          question: "Vì sao không nên trộn dầu thải với dung môi hoặc nhiên liệu?",
          options: [
            "Vì làm dầu thải nặng hơn",
            "Vì hỗn hợp khó tái chế, xử lý tốn kém hơn và nguy cơ cháy cao hơn",
            "Vì dầu thải sẽ đổi màu",
            "Không có vấn đề gì",
          ],
          answer: 1,
          explanation: "Thu gom riêng giúp dầu thải dễ tái chế và xử lý an toàn hơn.",
        },
        {
          question: "Giẻ lau dính dầu nên được xử lý thế nào?",
          options: [
            "Vứt thành đống trong góc xưởng",
            "Bỏ vào thùng kim loại có nắp đậy và đổ bỏ định kỳ theo quy định",
            "Phơi khô rồi dùng lại mãi",
            "Đốt ngay tại chỗ",
          ],
          answer: 1,
          explanation: "Giẻ dính dầu là chất dễ cháy; giữ trong thùng kim loại có nắp và thu gom như chất thải nguy hại.",
        },
      ],
    },
  ],
};
