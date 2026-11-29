import type { Course } from "./types";

// Draft written from general lubrication engineering knowledge — to be
// reviewed by Phúc Thọ's engineer before the status becomes "published".
export const nenTangBoiTron: Course = {
  slug: "nen-tang-boi-tron",
  title: "Nền tảng ma sát học và bôi trơn",
  summary:
    "Ma sát và mài mòn xảy ra thế nào, các chế độ bôi trơn, chức năng của dầu mỡ, độ nhớt, dầu gốc và phụ gia — nền móng để chọn và dùng dầu nhớt đúng.",
  audience: "Kỹ thuật viên bảo trì, kỹ sư cơ khí, nhân viên kho và mua hàng",
  status: "review",
  lessons: [
    {
      slug: "ma-sat-va-mai-mon",
      title: "Ma sát và mài mòn",
      minutes: 8,
      body: `Ma sát là lực cản khi hai bề mặt chuyển động tương đối với nhau. Trong máy móc, ma sát biến năng lượng thành nhiệt và gây mài mòn chi tiết. Bôi trơn không loại bỏ được ma sát, nhưng kiểm soát nó ở mức thấp và ổn định.

## Vì sao bề mặt "nhẵn" vẫn ma sát?
Dưới kính hiển vi, bề mặt kim loại gia công tinh vẫn là những đỉnh nhấp nhô. Khi hai bề mặt ép vào nhau, chúng chỉ chạm nhau ở đỉnh các nhấp nhô này. Diện tích tiếp xúc thực nhỏ hơn rất nhiều so với diện tích nhìn thấy, nên áp suất tại từng điểm tiếp xúc rất lớn.

- Hệ số ma sát μ là tỷ số giữa lực ma sát và tải trọng ép hai bề mặt.
- Ma sát tĩnh (lúc bắt đầu chuyển động) thường lớn hơn ma sát động (khi đã chuyển động).
- Ma sát lăn (ổ bi, ổ đũa) nhỏ hơn nhiều so với ma sát trượt (ổ trượt, sống trượt, bánh răng trục vít).

## Các cơ chế mài mòn chính
### Mài mòn dính
Khi màng bôi trơn bị phá vỡ, các đỉnh nhấp nhô kim loại chạm trực tiếp, nóng lên và "hàn" vi mô vào nhau rồi bị xé ra. Hậu quả nặng là cào xước, bó kẹt (scuffing, seizure) — thường gặp khi thiếu dầu, dầu quá loãng hoặc tải quá cao.

### Mài mòn hạt mài
Hạt cứng như bụi cát, mạt kim loại, gỉ sét lọt vào giữa hai bề mặt và cày xước chúng. Đây là lý do độ sạch của dầu và lọc dầu quan trọng, nhất là với hệ thủy lực có khe hở rất nhỏ.

### Mỏi bề mặt
Ứng suất lặp đi lặp lại ở tiếp xúc lăn (ổ lăn, răng bánh răng) làm vật liệu nứt dưới bề mặt rồi bong ra thành vết rỗ (pitting). Dạng rất nhỏ, li ti như vết mờ trên mặt răng gọi là vi rỗ (micropitting).

### Mài mòn ăn mòn
Nước, axit sinh ra khi dầu bị oxy hóa hoặc sản phẩm cháy (với động cơ) tấn công bề mặt kim loại. Rung động nhỏ ở mối ghép cố định có thể gây ăn mòn ma sát (fretting) với vệt bột màu nâu đỏ.

## Bôi trơn làm gì với ma sát?
Mục tiêu của bôi trơn là đặt một lớp màng giữa hai bề mặt để chúng chạm nhau càng ít càng tốt. Khi màng đủ dày, ma sát chỉ còn là lực cản bên trong của chính lớp dầu. Khi màng mỏng đi, vai trò chuyển sang các phụ gia tạo lớp bảo vệ trên bề mặt — nội dung của bài tiếp theo.

Trong thực tế bảo trì, bôi trơn sai (sai loại, sai lượng, sai chu kỳ) và dầu bị nhiễm bẩn là những nguyên nhân phổ biến gây hư hỏng ổ đỡ và bánh răng.`,
      quiz: [
        {
          question: "Vì sao hai bề mặt kim loại trông rất nhẵn vẫn có ma sát và mài mòn?",
          options: [
            "Chúng chỉ chạm nhau ở các đỉnh nhấp nhô nhỏ nên áp suất cục bộ rất cao",
            "Kim loại hút nhau do từ tính",
            "Không khí giữa hai bề mặt tạo lực cản",
            "Do kim loại luôn bị gỉ trên bề mặt",
          ],
          answer: 0,
          explanation:
            "Diện tích tiếp xúc thực chỉ là tổng diện tích các đỉnh nhấp nhô, nhỏ hơn nhiều so với diện tích nhìn thấy, nên áp suất tại đó rất lớn.",
        },
        {
          question: "Bụi cát lọt vào dầu thủy lực chủ yếu gây ra cơ chế mài mòn nào?",
          options: ["Mài mòn dính", "Mài mòn hạt mài", "Mỏi bề mặt", "Ăn mòn ma sát"],
          answer: 1,
          explanation: "Hạt cứng nằm giữa hai bề mặt và cày xước chúng — đó là mài mòn hạt mài.",
        },
        {
          question: "Những vết rỗ li ti trên mặt răng bánh răng sau thời gian dài vận hành thường là dấu hiệu của?",
          options: ["Mài mòn dính", "Ăn mòn do nước", "Mỏi bề mặt (rỗ, vi rỗ)", "Dầu quá đặc"],
          answer: 2,
          explanation: "Ứng suất lặp lại ở tiếp xúc lăn gây nứt dưới bề mặt và bong tróc thành vết rỗ, vi rỗ.",
        },
      ],
    },
    {
      slug: "che-do-boi-tron",
      title: "Các chế độ bôi trơn và đường cong Stribeck",
      minutes: 10,
      body: `Màng dầu giữa hai bề mặt dày hay mỏng quyết định chi tiết được bảo vệ ra sao. Người ta so độ dày màng dầu với độ nhám bề mặt và chia thành bốn chế độ bôi trơn.

## Bôi trơn thủy động (màng dầu hoàn toàn)
Khi tốc độ đủ lớn, chuyển động kéo dầu vào khe hở hình nêm và tạo áp suất đủ để nâng hai bề mặt tách hẳn nhau. Không có tiếp xúc kim loại, mài mòn gần như không đáng kể. Ví dụ: ổ trượt của tuabin, máy nén ly tâm khi đã chạy ổn định.

## Bôi trơn đàn hồi thủy động (EHL)
Ở ổ lăn và bánh răng, tiếp xúc chỉ là một điểm hoặc một đường nên áp suất cực lớn. Dưới áp suất đó, độ nhớt của dầu tăng vọt tức thời và bề mặt kim loại biến dạng đàn hồi một chút. Nhờ vậy, một màng dầu rất mỏng — thường dưới một micromet — vẫn tách được hai bề mặt.

## Bôi trơn hỗn hợp
Màng dầu mỏng dần, tải trọng được chia sẻ: một phần do màng dầu, một phần do các đỉnh nhấp nhô chạm nhau. Ma sát và mài mòn bắt đầu tăng.

## Bôi trơn biên
Màng dầu gần như không còn, tải đi qua các điểm tiếp xúc kim loại. Lúc này phụ gia chống mài mòn (AW) và cực áp (EP) phản ứng với bề mặt kim loại, tạo lớp màng hóa học bảo vệ. Chế độ biên xảy ra khi:
- Máy khởi động và dừng (tốc độ gần bằng 0);
- Tốc độ rất chậm, tải rất nặng hoặc tải va đập;
- Dầu quá loãng so với yêu cầu, hoặc thiếu dầu.

## Đường cong Stribeck
Đường cong Stribeck biểu diễn hệ số ma sát theo một tham số gộp: độ nhớt × tốc độ ÷ tải trọng.

[[hinh:stribeck]]

- Bên trái (tham số nhỏ): bôi trơn biên, ma sát cao nhất.
- Ở giữa: bôi trơn hỗn hợp, ma sát giảm nhanh khi màng dầu dày lên.
- Bên phải: bôi trơn thủy động, ma sát thấp nhất ở đáy đường cong rồi tăng nhẹ trở lại do lực cản của chính lớp dầu.

## Ý nghĩa khi chọn dầu
- Dầu quá loãng đẩy thiết bị về phía chế độ hỗn hợp và biên: mài mòn tăng, nhất là ở tải nặng, tốc độ chậm.
- Dầu quá đặc tăng ma sát trong lớp dầu: tốn năng lượng hơn, dầu nóng hơn, khó khởi động khi lạnh.
- Cấp độ nhớt do nhà sản xuất thiết bị chỉ định là điểm cân bằng giữa hai đầu này cho điều kiện làm việc dự kiến.`,
      quiz: [
        {
          question: "Chế độ bôi trơn nào xảy ra nhiều nhất khi máy khởi động và dừng?",
          options: ["Thủy động", "Đàn hồi thủy động", "Bôi trơn biên", "Không có ma sát"],
          answer: 2,
          explanation: "Khi tốc độ gần bằng 0, không đủ để tạo màng dầu, tải đi qua các điểm tiếp xúc kim loại — chế độ biên.",
        },
        {
          question: "Tiếp xúc giữa con lăn và rãnh lăn của ổ bi khi vận hành bình thường thuộc chế độ bôi trơn nào?",
          options: ["Thủy động", "Đàn hồi thủy động (EHL)", "Bôi trơn biên", "Bôi trơn khô"],
          answer: 1,
          explanation: "Áp suất cực lớn ở tiếp xúc điểm làm độ nhớt tăng và bề mặt biến dạng đàn hồi, tạo màng rất mỏng — EHL.",
        },
        {
          question: "Phụ gia chống mài mòn (AW) và cực áp (EP) phát huy tác dụng chủ yếu trong chế độ nào?",
          options: ["Thủy động", "Biên và hỗn hợp", "Chỉ khi dầu còn mới", "Khi máy dừng hẳn"],
          answer: 1,
          explanation: "Khi màng dầu không đủ tách bề mặt, phụ gia AW/EP tạo lớp màng hóa học bảo vệ kim loại.",
        },
        {
          question: "Dùng dầu có độ nhớt cao hơn nhiều so với yêu cầu thường dẫn đến?",
          options: [
            "Giảm tiêu thụ năng lượng",
            "Tăng tổn thất năng lượng, dầu nóng hơn và khó khởi động khi lạnh",
            "Kéo dài vô hạn tuổi thọ thiết bị",
            "Không ảnh hưởng gì",
          ],
          answer: 1,
          explanation: "Ở phía phải đường cong Stribeck, ma sát trong lớp dầu tăng theo độ nhớt.",
        },
      ],
    },
    {
      slug: "chuc-nang-dau-mo",
      title: "Chức năng của dầu và mỡ bôi trơn",
      minutes: 7,
      body: `Giảm ma sát chỉ là một trong nhiều việc chất bôi trơn phải làm. Hiểu đủ các chức năng giúp giải thích vì sao mỗi thiết bị cần một loại dầu riêng.

## Các chức năng chính
- Giảm ma sát và mài mòn: tạo màng ngăn cách bề mặt, hoặc lớp bảo vệ hóa học khi màng mỏng.
- Làm mát: dầu tuần hoàn mang nhiệt từ ổ đỡ, bánh răng, xi-lanh ra két làm mát hoặc thành vỏ.
- Làm sạch: cuốn mạt kim loại, cặn bẩn về bộ lọc; dầu động cơ còn giữ muội than lơ lửng để thải ra khi thay dầu.
- Làm kín: điền khe hở giữa xéc-măng và xi-lanh, giữa các chi tiết bơm thủy lực.
- Chống gỉ và ăn mòn: phủ bề mặt, trung hòa axit (dầu động cơ).
- Truyền công suất: dầu thủy lực truyền lực và chuyển động; dầu hộp số tự động truyền mô-men.
- Cách điện: dầu máy biến áp vừa cách điện vừa tản nhiệt.

## Khi nào dùng dầu, khi nào dùng mỡ?
Mỡ là dầu gốc được giữ trong một "bộ khung" chất làm đặc (như xà phòng lithium, canxi, polyurea). Chất làm đặc giữ dầu lại tại chỗ, còn dầu trong mỡ vẫn là thứ bôi trơn.

### Nên dùng mỡ khi
- Không giữ được dầu tại vị trí bôi trơn (không có vỏ kín, hộp chứa);
- Tốc độ thấp đến trung bình, tra định kỳ bằng bơm mỡ;
- Cần chặn bụi và nước xâm nhập (mỡ tự làm kín).

### Nên dùng dầu khi
- Tốc độ cao, cần mang nhiệt ra khỏi điểm ma sát;
- Có hệ thống tuần hoàn, cần lọc sạch liên tục;
- Thiết bị cần truyền lực (thủy lực) hoặc có nhiều điểm bôi trơn chung một bể.

Một dầu tốt cho việc này có thể không hợp việc khác: dầu động cơ có nhiều phụ gia tẩy rửa giữ cặn lơ lửng, nhưng đổ vào hệ thủy lực lại dễ gây nhũ hóa với nước và tạo bọt. Vì thế cần dùng đúng loại dầu cho từng thiết bị.`,
      quiz: [
        {
          question: "Chức năng nào KHÔNG phải của dầu thủy lực?",
          options: ["Truyền công suất", "Làm mát", "Làm kín khe hở bơm", "Giữ muội than lơ lửng như dầu động cơ"],
          answer: 3,
          explanation: "Giữ muội than lơ lửng là việc của phụ gia tẩy rửa – phân tán trong dầu động cơ.",
        },
        {
          question: "Trong mỡ bôi trơn, thành phần nào thực sự bôi trơn bề mặt?",
          options: ["Chất làm đặc", "Dầu gốc giữ trong mỡ", "Màu của mỡ", "Không khí trong mỡ"],
          answer: 1,
          explanation: "Chất làm đặc chỉ giữ dầu tại chỗ; dầu gốc tiết ra từ mỡ mới tạo màng bôi trơn.",
        },
        {
          question: "Trường hợp nào nên ưu tiên dùng mỡ thay vì dầu?",
          options: [
            "Ổ đỡ tốc độ rất cao cần làm mát liên tục",
            "Ổ đỡ hở, tốc độ vừa, môi trường bụi và ẩm",
            "Hệ thống thủy lực",
            "Hộp số có bể dầu tuần hoàn",
          ],
          answer: 1,
          explanation: "Mỡ ở lại tại chỗ và tự làm kín, phù hợp ổ đỡ không giữ được dầu trong môi trường bụi, ẩm.",
        },
      ],
    },
    {
      slug: "do-nhot",
      title: "Độ nhớt, cấp độ nhớt và chỉ số độ nhớt",
      minutes: 10,
      body: `Độ nhớt là tính chất quan trọng nhất của dầu bôi trơn: nó quyết định màng dầu dày hay mỏng trong từng điều kiện làm việc.

## Độ nhớt là gì?
Độ nhớt là sức cản chảy của chất lỏng. Dầu bôi trơn công nghiệp thường dùng độ nhớt động học, đơn vị mm²/s (còn gọi là cSt), đo ở 40°C và 100°C. Với dầu động cơ, còn đo thêm độ nhớt động lực học ở nhiệt độ thấp để đánh giá khả năng khởi động lạnh.

## Cấp độ nhớt ISO VG
Dầu công nghiệp (thủy lực, bánh răng, máy nén, tuabin) phân cấp theo ISO VG — con số là độ nhớt động học trung bình ở 40°C, mỗi cấp cho phép dao động ±10%:
- ISO VG 32: 28,8 – 35,2 mm²/s
- ISO VG 46: 41,4 – 50,6 mm²/s
- ISO VG 68: 61,2 – 74,8 mm²/s
- ISO VG 220: 198 – 242 mm²/s

## Cấp độ nhớt SAE
Dầu động cơ và dầu hộp số xe dùng cấp SAE. Ví dụ 15W-40: số trước chữ W (winter) cho biết khả năng làm việc khi lạnh, số sau cho biết độ nhớt ở nhiệt độ vận hành. Thang SAE của dầu hộp số (75W-90, 85W-140…) khác thang của dầu động cơ, nên không so sánh trực tiếp các con số với nhau.

## Chỉ số độ nhớt (VI)
Dầu loãng ra khi nóng và đặc lại khi lạnh. Chỉ số độ nhớt cho biết mức thay đổi đó: VI càng cao, độ nhớt càng ít thay đổi theo nhiệt độ.

[[hinh:vi]]

- Dầu khoáng thông thường có VI khoảng 95 – 105.
- Dầu gốc tổng hợp và dầu có phụ gia cải thiện chỉ số độ nhớt (ví dụ dầu thủy lực loại HV) có VI cao hơn nhiều, thích hợp thiết bị làm việc ngoài trời, khởi động lạnh rồi chạy nóng.

## Chọn và theo dõi độ nhớt
- Luôn bắt đầu từ cấp độ nhớt nhà sản xuất thiết bị chỉ định, rồi điều chỉnh theo nhiệt độ làm việc thực tế.
- Không tự ý pha trộn hai cấp độ nhớt để "ra" cấp ở giữa.
- Trong vận hành, độ nhớt tăng khi dầu bị oxy hóa hoặc lẫn dầu đặc hơn; giảm khi lẫn nhiên liệu, dầu loãng hơn hoặc phụ gia cải thiện VI bị cắt mạch. Phân tích dầu thường cảnh báo khi độ nhớt lệch khoảng ±10% so với dầu mới.`,
      quiz: [
        {
          question: "ISO VG 46 có nghĩa là gì?",
          options: [
            "Độ nhớt động học trung bình khoảng 46 mm²/s ở 40°C, dao động ±10%",
            "Dầu dùng được đến 46°C",
            "Độ nhớt 46 mm²/s ở 100°C",
            "Dầu chứa 46% phụ gia",
          ],
          answer: 0,
          explanation: "Cấp ISO VG là độ nhớt động học trung bình ở 40°C; VG 46 nằm trong khoảng 41,4 – 50,6 mm²/s.",
        },
        {
          question: "Dầu có chỉ số độ nhớt (VI) cao thì?",
          options: [
            "Độ nhớt thay đổi ít hơn khi nhiệt độ thay đổi",
            "Luôn đặc hơn dầu VI thấp",
            "Không cần thay dầu",
            "Chỉ dùng được cho động cơ",
          ],
          answer: 0,
          explanation: "VI đo mức thay đổi độ nhớt theo nhiệt độ; VI cao nghĩa là ổn định hơn.",
        },
        {
          question: "Dầu hộp số SAE 90 và dầu động cơ SAE 40 có thể so sánh độ đặc trực tiếp qua con số không?",
          options: ["Có, SAE 90 đặc gấp đôi", "Không, hai thang SAE khác nhau", "Có, chúng như nhau", "Chỉ so được khi nóng"],
          answer: 1,
          explanation: "Thang SAE cho dầu hộp số khác thang cho dầu động cơ, nên không so sánh trực tiếp con số.",
        },
        {
          question: "Độ nhớt dầu động cơ giảm mạnh trong vận hành có thể do?",
          options: ["Dầu bị oxy hóa", "Nhiên liệu lọt vào dầu", "Dầu bị lẫn bụi", "Nhiệt độ môi trường thấp"],
          answer: 1,
          explanation: "Nhiên liệu lẫn vào dầu làm loãng dầu; oxy hóa thường làm dầu đặc lên.",
        },
      ],
    },
    {
      slug: "dau-goc-va-phu-gia",
      title: "Dầu gốc và phụ gia",
      minutes: 10,
      body: `Một can dầu nhớt gồm hai phần: dầu gốc (chiếm phần lớn) và gói phụ gia. Dầu gốc quyết định nền tảng tính chất; phụ gia bổ sung hoặc tăng cường những tính chất mà dầu gốc không đủ.

## Các nhóm dầu gốc (theo API)
- Nhóm I: dầu khoáng tinh chế bằng dung môi, còn nhiều lưu huỳnh và hợp chất không bão hòa.
- Nhóm II: dầu khoáng xử lý bằng hydro (hydrocracking), sạch hơn, ổn định oxy hóa tốt hơn nhóm I.
- Nhóm III: xử lý sâu hơn, chỉ số độ nhớt từ 120 trở lên; thường được bán dưới tên "công nghệ tổng hợp".
- Nhóm IV: PAO (polyalphaolefin) — dầu tổng hợp.
- Nhóm V: các loại còn lại như ester, PAG (polyalkylene glycol), dầu naphthenic.

## Dầu tổng hợp thường gặp
### PAO
Ổn định nhiệt và oxy hóa tốt, chỉ số độ nhớt cao, chảy tốt khi lạnh. Hòa trộn được với dầu khoáng — dùng nhiều cho bánh răng, máy nén, ổ đỡ làm việc nặng.

### Ester
Chịu nhiệt tốt, ít tạo cặn, nhiều loại phân hủy sinh học. Thường gặp trong dầu máy nén khí và một số dầu thủy lực thân thiện môi trường.

### PAG
Hệ số ma sát thấp, rất hợp hộp giảm tốc trục vít. Lưu ý quan trọng: PAG không hòa trộn với dầu khoáng và PAO, và có thể không tương thích với một số sơn, gioăng. Khi chuyển đổi phải xả sạch và súc rửa hệ thống.

## Các phụ gia chính
- Chống oxy hóa: làm chậm quá trình dầu biến chất, đặc lại, tạo cặn.
- Chống mài mòn (AW) và cực áp (EP): tạo màng hóa học bảo vệ khi bôi trơn biên.
- Tẩy rửa và phân tán: giữ sạch động cơ, giữ muội than lơ lửng.
- Cải thiện chỉ số độ nhớt: giảm mức loãng ra khi nóng.
- Hạ điểm đông đặc: giúp dầu chảy khi lạnh.
- Chống tạo bọt và tách khí: tránh bọt làm giảm khả năng bôi trơn, truyền lực.
- Khử nhũ (tách nước): giúp nước tách ra khỏi dầu để xả bỏ.
- Chống gỉ, ức chế ăn mòn kim loại màu.

## Điều cần nhớ khi vận hành
- Phụ gia bị tiêu hao dần trong quá trình sử dụng — dầu có thể vẫn trong nhưng đã hết khả năng bảo vệ. Đó là lý do cần thay dầu theo chu kỳ hoặc theo kết quả phân tích dầu.
- Không tự ý thêm phụ gia mua ngoài vào dầu: có thể phá vỡ sự cân bằng của gói phụ gia sẵn có.
- Trộn hai loại dầu có hệ phụ gia khác nhau (ví dụ dầu động cơ vào hệ thủy lực) có thể gây tạo bọt, nhũ hóa hoặc cặn.`,
      quiz: [
        {
          question: "Loại dầu gốc nào KHÔNG được trộn với dầu khoáng khi chuyển đổi?",
          options: ["PAO", "Dầu khoáng nhóm II", "PAG", "Dầu khoáng nhóm III"],
          answer: 2,
          explanation: "PAG không hòa trộn với dầu khoáng và PAO; phải xả sạch, súc rửa khi chuyển đổi.",
        },
        {
          question: "Phụ gia nào giúp nước tách ra khỏi dầu để xả bỏ?",
          options: ["Phụ gia tẩy rửa", "Phụ gia khử nhũ", "Phụ gia cải thiện VI", "Phụ gia hạ điểm đông"],
          answer: 1,
          explanation: "Phụ gia khử nhũ giúp dầu tách nước nhanh; phụ gia tẩy rửa thì ngược lại, giữ chất bẩn lơ lửng.",
        },
        {
          question: "Vì sao dầu vẫn trong, sạch nhưng vẫn cần thay theo chu kỳ?",
          options: [
            "Vì phụ gia bị tiêu hao dần, dầu mất khả năng bảo vệ",
            "Vì dầu bay hơi hết",
            "Vì màu dầu đổi",
            "Vì quy định của nhà nước",
          ],
          answer: 0,
          explanation: "Gói phụ gia bị tiêu hao theo thời gian và nhiệt độ, dù bề ngoài dầu chưa thay đổi nhiều.",
        },
        {
          question: "Dầu gốc nhóm III thường được giới thiệu với tên gọi nào?",
          options: ["Dầu tái sinh", "Công nghệ tổng hợp", "Dầu thực vật", "Dầu naphthenic"],
          answer: 1,
          explanation: "Nhóm III là dầu khoáng xử lý sâu, chỉ số độ nhớt cao, thường bán dưới tên công nghệ tổng hợp.",
        },
      ],
    },
  ],
};
