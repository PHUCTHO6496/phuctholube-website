import type { Course } from "./types";

// Draft written from general lubrication engineering knowledge — to be
// reviewed by Phúc Thọ's engineer before the status becomes "published".
export const nenTangBoiTron: Course = {
  slug: "nen-tang-boi-tron",
  title: "Nền tảng ma sát học và bôi trơn",
  summary:
    "Ma sát và mài mòn xảy ra thế nào, các chế độ bôi trơn, chức năng của dầu mỡ, độ nhớt, dầu gốc và phụ gia, cách đọc bảng thông số kỹ thuật — nền móng để chọn và dùng dầu nhớt đúng.",
  audience: "Kỹ thuật viên bảo trì, kỹ sư cơ khí, nhân viên kho và mua hàng",
  status: "review",
  lessons: [
    {
      slug: "ma-sat-va-mai-mon",
      title: "Ma sát và mài mòn",
      minutes: 14,
      body: `Ma sát là lực cản khi hai bề mặt chuyển động tương đối với nhau. Trong máy móc, ma sát biến năng lượng thành nhiệt và gây mài mòn chi tiết. Bôi trơn không loại bỏ được ma sát, nhưng kiểm soát nó ở mức thấp và ổn định.

## Vì sao bề mặt "nhẵn" vẫn ma sát?
Dưới kính hiển vi, bề mặt kim loại gia công tinh vẫn là những đỉnh nhấp nhô. Khi hai bề mặt ép vào nhau, chúng chỉ chạm nhau ở đỉnh các nhấp nhô này. Diện tích tiếp xúc thực nhỏ hơn rất nhiều so với diện tích nhìn thấy, nên áp suất tại từng điểm tiếp xúc rất lớn.

- Hệ số ma sát μ là tỷ số giữa lực ma sát và tải trọng ép hai bề mặt.
- Ma sát tĩnh (lúc bắt đầu chuyển động) thường lớn hơn ma sát động (khi đã chuyển động).
- Ma sát lăn (ổ bi, ổ đũa) nhỏ hơn nhiều so với ma sát trượt (ổ trượt, sống trượt, bánh răng trục vít).
- Khi không có chất bôi trơn, lực ma sát gần như tỷ lệ thuận với tải trọng và hầu như không phụ thuộc diện tích tiếp xúc nhìn thấy — vì diện tích tiếp xúc thực mới là thứ quyết định.

Hệ số ma sát không phải là thuộc tính của riêng một vật liệu. Nó là thuộc tính của cả hệ: cặp vật liệu, độ nhám bề mặt, chất bôi trơn, tốc độ, tải trọng và nhiệt độ. Cùng một cặp thép, μ có thể khác nhau hàng trăm lần tùy cách bôi trơn. Giá trị tham khảo:
- Thép trên thép không bôi trơn: khoảng 0,5 – 0,8.
- Bôi trơn biên (màng dầu gần như không còn): khoảng 0,1.
- Màng dầu tách hẳn hai bề mặt: khoảng 0,001 – 0,01.

## Các cơ chế mài mòn chính
Mài mòn là sự mất vật liệu khỏi bề mặt khi các chi tiết chuyển động tương đối với nhau. Nhận ra đúng cơ chế qua hình dạng bề mặt hỏng giúp tìm đúng nguyên nhân thay vì chỉ thay chi tiết mới.

### Mài mòn dính
Khi màng bôi trơn bị phá vỡ, các đỉnh nhấp nhô kim loại chạm trực tiếp, nóng lên và "hàn" vi mô vào nhau rồi bị xé ra. Hậu quả nặng là cào xước, bó kẹt (scuffing, seizure) — thường gặp khi thiếu dầu, dầu quá loãng hoặc tải quá cao.
- Dấu hiệu: bề mặt thô, bị xé; kim loại từ chi tiết này bám sang chi tiết kia; vết cháy, đổi màu do nhiệt.
- Phòng tránh: đúng cấp độ nhớt, đủ dầu, dầu có phụ gia chống mài mòn hoặc cực áp phù hợp, chạy rà đúng quy trình, tránh quá tải.

### Mài mòn hạt mài
Hạt cứng như bụi cát, mạt kim loại, gỉ sét lọt vào giữa hai bề mặt và cày xước chúng. Đây là lý do độ sạch của dầu và lọc dầu quan trọng, nhất là với hệ thủy lực có khe hở rất nhỏ.
- Dấu hiệu: các vết xước song song theo hướng chuyển động, đáy vết xước sạch.
- Phòng tránh: lọc dầu khi châm và trong vận hành, lọc thông hơi, giữ kín phớt, bảo quản dầu sạch.

### Mỏi bề mặt
Ứng suất lặp đi lặp lại ở tiếp xúc lăn (ổ lăn, răng bánh răng) làm vật liệu nứt dưới bề mặt rồi bong ra thành vết rỗ (pitting). Dạng rất nhỏ, li ti như vết mờ trên mặt răng gọi là vi rỗ (micropitting).
- Dấu hiệu: vết rỗ có mép sắc; nặng hơn là những mảng kim loại bong ra (spalling).
- Phòng tránh: tránh quá tải và va đập, căn chỉnh đồng tâm đúng, giữ dầu sạch (hạt bẩn bị cán vào bề mặt tạo điểm khởi đầu vết nứt), không để nước lẫn vào dầu.

### Mài mòn ăn mòn
Nước, axit sinh ra khi dầu bị oxy hóa hoặc sản phẩm cháy (với động cơ) tấn công bề mặt kim loại. Lớp sản phẩm ăn mòn bị chuyển động cuốn đi, lộ ra kim loại mới để bị ăn mòn tiếp.
- Dấu hiệu: gỉ, vết rỗ do hóa chất; đôi khi bề mặt bóng bất thường vì bị chính các hạt gỉ đánh bóng.
- Phòng tránh: chặn nước xâm nhập, không để dầu quá nóng, thay dầu trước khi bị oxy hóa nặng, chọn dầu có phụ gia chống gỉ.

### Ăn mòn ma sát (fretting)
Hai bề mặt ép vào nhau và chỉ rung, dịch chuyển qua lại một khoảng rất nhỏ — ví dụ mối ghép then, ổ lăn của máy đứng yên nhưng chịu rung từ máy bên cạnh hoặc khi vận chuyển. Màng dầu bị đẩy ra và không được bổ sung lại.
- Dấu hiệu: bột oxit sắt màu nâu đỏ như bột ca cao; trên rãnh lăn ổ bi là các vết lõm cách đều nhau theo bước con lăn (false brinelling).
- Phòng tránh: giảm rung, cố định chắc mối ghép, cho trục quay định kỳ khi máy dừng lâu, dùng mỡ hoặc dầu bám dính tốt.

### Xâm thực (cavitation)
Khi áp suất trong dòng dầu tụt xuống thấp (đường hút bơm bị nghẹt, dầu quá đặc khi lạnh, mức dầu thấp), bọt hơi hoặc bọt khí hình thành rồi vỡ đột ngột khi sang vùng áp cao. Mỗi lần vỡ tạo một tia chất lỏng cực mạnh đập vào bề mặt kim loại.
- Dấu hiệu: bơm kêu lạo xạo như có sỏi; bề mặt bị rỗ sâu, xốp như tổ ong, thường ở cửa xả của bơm thủy lực.
- Phòng tránh: giữ đường hút thông thoáng, lọc hút không bị bẩn, đủ mức dầu, không để không khí lọt vào đường hút, dùng đúng độ nhớt ở nhiệt độ khởi động.

### Xói mòn (erosion)
Dòng chất lỏng tốc độ cao mang theo hạt rắn liên tục đập vào bề mặt và mài dần vật liệu, thường ở mép van điều khiển, lỗ tiết lưu, vòi phun.
- Dấu hiệu: mép van bị bo tròn, vết mòn theo hướng dòng chảy — hệ thủy lực bị rò trong, mất áp, điều khiển kém chính xác.
- Phòng tránh: giữ dầu sạch là biện pháp chính; khi thiết kế thì giảm vận tốc và góc va đập của dòng chảy.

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
        {
          question: "Bơm thủy lực kêu lạo xạo như có sỏi, cửa xả bị rỗ xốp như tổ ong. Nguyên nhân nên kiểm tra trước tiên là?",
          options: [
            "Dầu có cấp độ nhớt quá thấp",
            "Đường hút bị nghẹt, mức dầu thấp hoặc không khí lọt vào đường hút",
            "Dầu có quá nhiều phụ gia chống mài mòn",
            "Bơm chạy quá chậm",
          ],
          answer: 1,
          explanation:
            "Đó là dấu hiệu xâm thực: áp suất ở đường hút tụt thấp làm bọt hình thành rồi vỡ, phá bề mặt kim loại.",
        },
        {
          question: "Hệ số ma sát của một cặp chi tiết phụ thuộc vào?",
          options: [
            "Chỉ vật liệu của chi tiết",
            "Cả hệ: vật liệu, độ nhám, chất bôi trơn, tốc độ, tải và nhiệt độ",
            "Chỉ diện tích bề mặt nhìn thấy",
            "Chỉ màu của dầu",
          ],
          answer: 1,
          explanation:
            "Hệ số ma sát là thuộc tính của cả hệ thống; cùng một cặp thép có thể có μ khác nhau hàng trăm lần tùy cách bôi trơn.",
        },
      ],
    },
    {
      slug: "che-do-boi-tron",
      title: "Các chế độ bôi trơn và đường cong Stribeck",
      minutes: 12,
      body: `Màng dầu giữa hai bề mặt dày hay mỏng quyết định chi tiết được bảo vệ ra sao. Người ta so độ dày màng dầu với độ nhám bề mặt và chia thành bốn chế độ bôi trơn.

## Tỷ số màng dầu λ
Tỷ số λ (lambda) bằng độ dày màng dầu nhỏ nhất chia cho độ nhám tổng hợp của hai bề mặt. Đây là cách đơn giản để biết các đỉnh nhấp nhô còn chạm nhau hay không:
- λ nhỏ hơn 1: bôi trơn biên — nhấp nhô chạm nhau thường xuyên.
- λ từ 1 đến 3: bôi trơn hỗn hợp — một phần tải đi qua các điểm tiếp xúc.
- λ lớn hơn khoảng 3: màng dầu tách hẳn hai bề mặt.

Từ đó có hai cách bảo vệ chi tiết: làm màng dầu dày hơn (đúng độ nhớt, đủ tốc độ, không quá tải) hoặc làm bề mặt nhẵn hơn (gia công tinh, chạy rà đúng cách). Hạt bẩn có kích thước gần bằng độ dày màng dầu là loại gây hại nhiều nhất, vì chúng lọt vào khe và cày lên cả hai bề mặt.

## Bôi trơn thủy động (màng dầu hoàn toàn)
Khi tốc độ đủ lớn, chuyển động kéo dầu vào khe hở hình nêm và tạo áp suất đủ để nâng hai bề mặt tách hẳn nhau. Không có tiếp xúc kim loại, mài mòn gần như không đáng kể. Ví dụ: ổ trượt của tuabin, máy nén ly tâm khi đã chạy ổn định.

## Bôi trơn đàn hồi thủy động (EHL)
Ở ổ lăn và bánh răng, tiếp xúc chỉ là một điểm hoặc một đường nên áp suất cực lớn. Dưới áp suất đó, độ nhớt của dầu tăng vọt tức thời và bề mặt kim loại biến dạng đàn hồi một chút. Nhờ vậy, một màng dầu rất mỏng — thường dưới một micromet — vẫn tách được hai bề mặt.

## Bôi trơn hỗn hợp
Màng dầu mỏng dần, tải trọng được chia sẻ: một phần do màng dầu, một phần do các đỉnh nhấp nhô chạm nhau. Ma sát và mài mòn bắt đầu tăng. Ví dụ: xéc-măng ở hai điểm chết của hành trình piston (tốc độ gần bằng 0), bánh răng công nghiệp tải nặng, tốc độ thấp.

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
        {
          question: "Tỷ số màng dầu λ = 0,8 cho biết điều gì?",
          options: [
            "Màng dầu tách hẳn hai bề mặt",
            "Màng dầu mỏng hơn độ nhám, các đỉnh nhấp nhô chạm nhau thường xuyên (bôi trơn biên)",
            "Dầu có độ nhớt 0,8 mm²/s",
            "Dầu chỉ còn 80% tuổi thọ",
          ],
          answer: 1,
          explanation: "λ nhỏ hơn 1 nghĩa là màng dầu mỏng hơn độ nhám tổng hợp — chế độ bôi trơn biên.",
        },
      ],
    },
    {
      slug: "chuc-nang-dau-mo",
      title: "Chức năng của dầu và mỡ bôi trơn",
      minutes: 10,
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

Một dầu tốt cho việc này có thể không hợp việc khác: dầu động cơ có nhiều phụ gia tẩy rửa giữ cặn lơ lửng, nhưng đổ vào hệ thủy lực lại dễ gây nhũ hóa với nước và tạo bọt. Vì thế cần dùng đúng loại dầu cho từng thiết bị.

## Sáu điều đúng trong bôi trơn
Dầu tốt chỉ phát huy tác dụng khi được dùng đúng cách. Một sai sót ở bất kỳ khâu nào dưới đây cũng đủ làm hỏng thiết bị:
- Đúng sản phẩm: đúng loại, cấp độ nhớt và tiêu chuẩn mà nhà sản xuất thiết bị yêu cầu.
- Đúng vị trí: đúng điểm bôi trơn — nhầm vú mỡ, nhầm bể dầu giữa hai thiết bị cạnh nhau là lỗi rất hay gặp.
- Đúng lượng: thiếu dầu gây mài mòn; thừa cũng hại — mỡ quá đầy làm ổ lăn nóng, dầu quá mức làm bánh răng khuấy dầu, sinh nhiệt và tạo bọt.
- Đúng thời điểm: châm, thay dầu, tra mỡ theo lịch hoặc theo kết quả theo dõi tình trạng, không để quá hạn.
- Đúng phương pháp: dụng cụ sạch, dán nhãn riêng cho từng loại dầu, lọc khi châm, lau sạch vú mỡ trước khi bơm.
- Đúng người: người làm được đào tạo và hiểu vì sao phải làm như vậy.

Ngoài ra, dầu trong máy cần được giữ sạch, mát và khô: hạt bẩn, nhiệt độ cao và nước là ba tác nhân rút ngắn tuổi thọ của cả dầu lẫn máy.`,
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
        {
          question: "Bơm mỡ đầy kín vỏ ổ lăn tốc độ cao \"cho chắc\" thường dẫn đến?",
          options: [
            "Ổ lăn bền hơn vì không bao giờ thiếu mỡ",
            "Ổ lăn nóng lên do mỡ bị khuấy, mỡ nhanh hỏng và có thể bung phớt",
            "Không ảnh hưởng gì",
            "Giảm tiếng ồn vĩnh viễn",
          ],
          answer: 1,
          explanation: "Đúng lượng là một trong sáu điều đúng: mỡ thừa bị khuấy liên tục, sinh nhiệt và làm mỡ, ổ lăn nhanh hỏng.",
        },
      ],
    },
    {
      slug: "do-nhot",
      title: "Độ nhớt, cấp độ nhớt và chỉ số độ nhớt",
      minutes: 11,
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

Với dầu động cơ, độ nhớt ở 40°C và 100°C chưa nói hết. Tiêu chuẩn SAE còn dùng hai phép đo ở điều kiện khắc nghiệt:
- Độ nhớt khởi động lạnh (CCS): đo ở nhiệt độ âm, từ -35°C đến -10°C tùy cấp W. Dầu quá đặc khi lạnh làm máy khó quay khởi động và dầu chậm tới các ổ trục.
- Độ nhớt ở nhiệt độ cao, tốc độ cắt cao (HTHS): đo ở 150°C với tốc độ cắt rất lớn, mô phỏng màng dầu trong ổ trục chính và xéc-măng khi động cơ chạy nóng, tải nặng. HTHS quá thấp thì màng dầu mỏng, mài mòn tăng.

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
      minutes: 15,
      body: `Một can dầu nhớt gồm hai phần: dầu gốc (chiếm phần lớn) và gói phụ gia. Dầu gốc quyết định nền tảng tính chất; phụ gia bổ sung hoặc tăng cường những tính chất mà dầu gốc không đủ.

## Nguồn gốc dầu gốc
- Dầu khoáng: chưng cất và tinh chế từ dầu mỏ — phổ biến nhất, giá hợp lý.
- Dầu tổng hợp: tổng hợp bằng phản ứng hóa học để có phân tử đồng đều theo ý muốn, như PAO, ester, PAG.
- Dầu gốc sinh học: từ dầu thực vật hoặc ester tổng hợp từ nguyên liệu sinh học, dùng ở nơi cần phân hủy sinh học.

## Các nhóm dầu gốc (theo API)
Viện Dầu khí Hoa Kỳ (API) chia dầu gốc thành năm nhóm dựa trên ba chỉ tiêu: hàm lượng hydrocarbon no (bão hòa — càng cao càng bền oxy hóa), hàm lượng lưu huỳnh (càng thấp càng sạch) và chỉ số độ nhớt.
- Nhóm I: tinh chế bằng dung môi; hydrocarbon no dưới 90% hoặc lưu huỳnh trên 0,03%; VI từ 80 đến dưới 120.
- Nhóm II: xử lý bằng hydro; hydrocarbon no từ 90% trở lên, lưu huỳnh không quá 0,03%; VI từ 80 đến dưới 120. Sạch hơn, bền oxy hóa hơn nhóm I.
- Nhóm III: xử lý bằng hydro ở mức sâu hơn (hydrocracking); cùng ngưỡng như nhóm II nhưng VI từ 120 trở lên. Thường được bán dưới tên "công nghệ tổng hợp".
- Nhóm IV: PAO (polyalphaolefin) — dầu tổng hợp.
- Nhóm V: tất cả các loại còn lại như ester, PAG (polyalkylene glycol), dầu naphthenic, dầu gốc thực vật.

## Vì sao dầu gốc cần phụ gia?
Dầu gốc đơn thuần có hai hạn chế:
- Độ nhớt và chỉ số độ nhớt chưa chắc đã vừa với ứng dụng: quá loãng thì không giữ được màng dầu, quá đặc thì khó chảy tới điểm cần bôi trơn khi lạnh.
- Bị biến chất khi làm việc: nhiệt độ cao làm phân tử bị bẻ gãy (kém bền nhiệt); oxy trong không khí phản ứng với dầu tạo axit, cặn bùn và làm dầu đặc lên (kém bền oxy hóa).

Lượng phụ gia rất khác nhau tùy ứng dụng: dưới 1% ở dầu tuabin, đến khoảng 20 – 30% ở một số dầu động cơ diesel. Hai loại dầu có cùng dầu gốc và cùng độ nhớt — ví dụ dầu tuabin và dầu thủy lực — khác nhau chủ yếu ở gói phụ gia.

## Dầu tổng hợp thường gặp
### PAO
Ổn định nhiệt và oxy hóa tốt, chỉ số độ nhớt cao, chảy tốt khi lạnh. Hòa trộn được với dầu khoáng — dùng nhiều cho bánh răng, máy nén, ổ đỡ làm việc nặng.

### Ester
Chịu nhiệt tốt, ít tạo cặn, nhiều loại phân hủy sinh học. Thường gặp trong dầu máy nén khí và một số dầu thủy lực thân thiện môi trường.

### PAG
Hệ số ma sát thấp, rất hợp hộp giảm tốc trục vít. Lưu ý quan trọng: PAG không hòa trộn với dầu khoáng và PAO, và có thể không tương thích với một số sơn, gioăng. Khi chuyển đổi phải xả sạch và súc rửa hệ thống.

## Các phụ gia chính
Phụ gia làm ba việc: tăng cường tính chất tốt sẵn có của dầu gốc, kìm hãm tính chất xấu, và bổ sung tính chất mà dầu gốc không có.

### Bảo vệ chính dầu
- Chống oxy hóa: cắt đứt chuỗi phản ứng oxy hóa, làm chậm việc dầu đặc lên, tạo axit và cặn. Có trong hầu hết các loại dầu.
- Cải thiện chỉ số độ nhớt: các phân tử polymer co lại khi lạnh và duỗi ra khi nóng, giúp dầu ít loãng đi khi nhiệt độ tăng. Dùng trong dầu động cơ đa cấp, dầu thủy lực HV.
- Hạ điểm đông đặc: ngăn tinh thể sáp kết thành mạng khi lạnh để dầu vẫn chảy được.
- Chống tạo bọt: làm bọt khí trên mặt dầu vỡ nhanh. Dầu thủy lực, dầu tuabin còn cần khả năng tách khí lẫn bên trong dầu.

### Bảo vệ bề mặt kim loại
- Chống mài mòn (AW): phản ứng với bề mặt kim loại tạo lớp màng mỏng, tự hy sinh thay cho kim loại khi bôi trơn biên ở tải vừa phải. Phổ biến trong dầu thủy lực và dầu động cơ (ví dụ hợp chất kẽm ZDDP).
- Cực áp (EP): mạnh hơn AW, thường là hợp chất lưu huỳnh – phốt pho, tạo màng bảo vệ chống hàn dính dưới tải rất nặng, va đập. Dùng trong dầu bánh răng. Lưu ý: một số phụ gia EP gốc lưu huỳnh hoạt tính có thể ăn mòn đồng và hợp kim đồng ở nhiệt độ cao — cần chọn đúng dầu cho hộp số trục vít có bánh vít bằng đồng.
- Chống gỉ và ức chế ăn mòn: tạo màng phủ bề mặt hoặc trung hòa tác nhân ăn mòn.
- Thụ động hóa kim loại màu: phủ bề mặt đồng, đồng thau để chúng không bị ăn mòn và không xúc tác cho dầu bị oxy hóa.
- Điều chỉnh ma sát: bám lên bề mặt để giảm ma sát (dầu động cơ tiết kiệm nhiên liệu) hoặc giữ ma sát ở mức xác định (dầu hộp số tự động, dầu cho phanh – ly hợp ngâm dầu).

### Giữ sạch và kiểm soát nước
- Tẩy rửa: muối kim loại (canxi, magie) làm sạch cặn bám trên chi tiết nóng và trung hòa axit sinh ra khi đốt nhiên liệu — chủ yếu trong dầu động cơ.
- Phân tán: bao bọc muội than, cặn bùn, giữ chúng lơ lửng để thải ra cùng dầu cũ khi thay dầu, không lắng thành bùn.
- Khử nhũ: giúp nước tách khỏi dầu để xả bỏ — quan trọng với dầu tuabin, dầu thủy lực, dầu bánh răng.
- Tạo nhũ: ngược lại, giúp dầu hòa với nước thành nhũ tương bền — dùng trong dầu cắt gọt pha nước.

### Phụ gia khác
- Tăng độ bám dính: giúp dầu sống trượt, dầu xích không bị văng hoặc chảy khỏi bề mặt.
- Chất tạo màu: giúp phân biệt sản phẩm, như màu đỏ của nhiều loại dầu hộp số tự động.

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
        {
          question: "Khi chọn dầu cho hộp số trục vít có bánh vít bằng đồng, cần lưu ý gì về phụ gia?",
          options: [
            "Chọn dầu càng nhiều phụ gia EP lưu huỳnh hoạt tính càng tốt",
            "Một số phụ gia EP gốc lưu huỳnh hoạt tính có thể ăn mòn đồng ở nhiệt độ cao, cần chọn dầu phù hợp",
            "Phụ gia không ảnh hưởng đến kim loại màu",
            "Chỉ cần dầu có màu đỏ",
          ],
          answer: 1,
          explanation:
            "Phụ gia EP lưu huỳnh hoạt tính bảo vệ thép rất tốt nhưng có thể tấn công đồng và hợp kim đồng khi nóng.",
        },
        {
          question: "Phụ gia phân tán trong dầu động cơ có nhiệm vụ gì?",
          options: [
            "Giúp nước tách khỏi dầu",
            "Giữ muội than, cặn bùn lơ lửng để thải ra khi thay dầu",
            "Làm dầu đặc lại khi nóng",
            "Tạo màu cho dầu",
          ],
          answer: 1,
          explanation: "Chất phân tán bao bọc hạt bẩn, không cho chúng kết tụ và lắng thành bùn trong động cơ.",
        },
      ],
    },
    {
      slug: "doc-bang-thong-so-ky-thuat",
      title: "Đọc bảng thông số kỹ thuật (TDS)",
      minutes: 12,
      body: `Mỗi sản phẩm dầu nhớt có một bảng thông số kỹ thuật (TDS) của nhà sản xuất. Đọc đúng bảng này giúp so sánh sản phẩm, kiểm tra hàng nhận về và có số liệu gốc để đối chiếu khi phân tích dầu đã qua sử dụng.

## Ba điều cần biết trước khi đọc
- Số liệu trên TDS là giá trị điển hình, không phải cam kết cho từng lô. Số liệu thực của lô hàng nằm trên phiếu kiểm nghiệm chất lượng (COA) đi kèm lô.
- Chỉ so sánh hai sản phẩm khi cùng phương pháp thử và cùng đơn vị — ví dụ điểm chớp cháy cốc hở và cốc kín của cùng một dầu có thể chênh nhau vài chục độ.
- Tiêu chuẩn và phê duyệt của nhà sản xuất thiết bị quan trọng hơn vài con số đẹp hơn. Một dầu thủy lực đạt đúng tiêu chuẩn mà máy yêu cầu luôn được ưu tiên hơn một dầu có chỉ số cao hơn nhưng không đạt.

## Độ nhớt, chỉ số độ nhớt, tỷ trọng
- Độ nhớt động học ở 40°C và 100°C (mm²/s): cho biết cấp độ nhớt và là mốc so sánh khi phân tích dầu đã dùng.
- Chỉ số độ nhớt (VI): độ nhớt ổn định ra sao khi nhiệt độ thay đổi.
- Tỷ trọng ở 15°C (kg/m³ hoặc kg/L): dùng để quy đổi giữa lít và kg. Ví dụ dầu có tỷ trọng 0,87 kg/L thì một phuy 209 lít nặng khoảng 182 kg dầu.

## Các nhiệt độ quan trọng
- Điểm chớp cháy: nhiệt độ thấp nhất mà hơi dầu bốc lên bắt lửa chớp nhoáng khi có ngọn lửa. Đây là chỉ tiêu an toàn cháy nổ và độ bay hơi, không phải nhiệt độ làm việc tối đa của dầu. Ở dầu đã dùng, điểm chớp cháy tụt mạnh là dấu hiệu dầu bị lẫn nhiên liệu hoặc dung môi.
- Điểm đông đặc: nhiệt độ thấp nhất mà dầu còn chảy được. Nên chọn dầu có điểm đông đặc thấp hơn nhiệt độ thấp nhất lúc khởi động một khoảng an toàn, khoảng 10°C. Ở Việt Nam chỉ tiêu này đáng chú ý chủ yếu với kho lạnh và máy nén lạnh.

## Các phép thử dầu công nghiệp thường gặp
- Tạo bọt: thổi khí qua dầu rồi đo thể tích bọt ngay sau khi thổi và sau khi để yên, ví dụ "50/0" là 50 ml bọt lúc đầu và hết bọt sau thời gian chờ. Càng nhỏ càng tốt.
- Tách nước (khả năng khử nhũ): khuấy dầu với nước rồi đo thời gian tách. Kết quả "40-40-0 (15)" nghĩa là sau 15 phút có 40 ml dầu, 40 ml nước và 0 ml nhũ — tách hoàn toàn. Thời gian càng ngắn càng tốt với dầu tuabin, dầu thủy lực, dầu bánh răng.
- Tách khí: thời gian (phút) để bọt khí lẫn trong dầu thoát ra. Quan trọng với hệ thủy lực và tuabin.
- Ăn mòn tấm đồng: ngâm tấm đồng trong dầu nóng rồi so màu; 1a, 1b là tốt nhất.
- Chống gỉ: kiểm tra trong nước cất (phương pháp A) và nước biển nhân tạo (phương pháp B); kết quả "Đạt" hoặc "Không đạt".
- FZG: chạy cặp bánh răng thử với tải tăng dần theo cấp; con số là cấp tải mà mặt răng bắt đầu hỏng. Dầu bánh răng công nghiệp thường đạt từ cấp 12 trở lên.
- Thử bốn bi: đường kính vết mòn (mm, càng nhỏ càng tốt) và tải hàn dính (kg, càng lớn càng tốt) — đánh giá khả năng chống mài mòn và cực áp.

## Chỉ tiêu riêng của dầu động cơ
- Trị số kiềm tổng (TBN, mg KOH/g): khả năng trung hòa axit sinh ra khi đốt nhiên liệu; giảm dần trong quá trình sử dụng.
- Tro sulphat (%): lượng tro kim loại từ phụ gia; động cơ có bộ lọc muội than (DPF) yêu cầu dầu tro thấp.
- Độ nhớt khởi động lạnh (CCS) và HTHS: xem bài Độ nhớt.

## Áp dụng
- Khi nhận hàng: đối chiếu tên sản phẩm, cấp độ nhớt, số lô trên bao bì với COA; có thể yêu cầu COA khi đặt hàng.
- Khi bắt đầu theo dõi dầu bằng phân tích: lưu số liệu dầu mới (độ nhớt, trị số axit hoặc TBN) làm mốc so sánh.
- Trên trang sản phẩm của website Phúc Thọ, mục thông số kỹ thuật ghi rõ nguồn số liệu từ tài liệu của nhà sản xuất.`,
      quiz: [
        {
          question: "Điểm chớp cháy 230°C trên TDS có nghĩa là?",
          options: [
            "Dầu dùng được ở nhiệt độ làm việc đến 230°C",
            "Hơi dầu bắt lửa chớp nhoáng khi có ngọn lửa ở 230°C — chỉ tiêu an toàn cháy nổ",
            "Dầu tự bốc cháy ở 230°C không cần ngọn lửa",
            "Dầu bắt đầu đông đặc ở 230°C",
          ],
          answer: 1,
          explanation:
            "Điểm chớp cháy là chỉ tiêu an toàn và độ bay hơi; nhiệt độ làm việc cho phép của dầu thấp hơn nhiều.",
        },
        {
          question: "Kết quả thử tách nước \"40-40-0 (15)\" cho biết?",
          options: [
            "Dầu chứa 40% nước",
            "Sau 15 phút dầu và nước tách hoàn toàn, không còn nhũ",
            "Dầu cần 40 phút để tách nước",
            "Dầu không đạt yêu cầu",
          ],
          answer: 1,
          explanation: "40 ml dầu, 40 ml nước, 0 ml nhũ sau 15 phút — dầu tách nước tốt.",
        },
        {
          question: "Dầu có tỷ trọng 0,87 kg/L. Một phuy 209 lít chứa khoảng bao nhiêu kg dầu?",
          options: ["209 kg", "Khoảng 182 kg", "Khoảng 240 kg", "Khoảng 87 kg"],
          answer: 1,
          explanation: "209 lít × 0,87 kg/L ≈ 182 kg.",
        },
        {
          question: "Số liệu nào cho biết chất lượng thực của lô hàng bạn nhận?",
          options: [
            "Giá trị điển hình trên TDS",
            "Phiếu kiểm nghiệm chất lượng (COA) của lô",
            "Màu của dầu",
            "Giá bán",
          ],
          answer: 1,
          explanation: "TDS là giá trị điển hình của sản phẩm; COA ghi kết quả kiểm nghiệm của chính lô hàng.",
        },
      ],
    },
  ],
};
