import { Clock, Droplets, Flame, Search } from "lucide-react";
import { BarList, CompareCards, FigureFrame, StepList, SVG_WIDE, TileGrid } from "./Frame";

// Figures for the course "Mỡ bôi trơn và kỹ thuật tra mỡ". Schematic, not to scale.

const SLATE = "#475569";
const OIL = "#f59e0b";

/* ---------- Bài 1 ---------- */

const FIBRES = [
  [60, 40, 230, 120], [70, 160, 240, 60], [90, 30, 150, 200], [180, 30, 120, 200], [50, 110, 250, 150],
  [60, 70, 200, 210], [110, 25, 250, 170], [55, 150, 170, 25], [140, 210, 250, 90], [80, 190, 230, 40],
];
const DROPS = [
  [105, 70], [165, 62], [205, 100], [125, 115], [180, 140], [95, 150], [150, 175], [215, 160], [140, 90], [70, 110],
];

function CauTaoMo() {
  return (
    <FigureFrame
      scroll
      caption="Chất làm đặc tạo mạng sợi giữ dầu như miếng bọt biển; khi ổ làm việc, mỡ nhả dần dầu ra tạo màng bôi trơn (sơ đồ minh họa)."
    >
      <svg viewBox="0 0 600 270" className={SVG_WIDE} role="img" aria-label="Cấu tạo của mỡ bôi trơn">
        <defs>
          <clipPath id="mo-kinh-lup">
            <circle cx="150" cy="125" r="108" />
          </clipPath>
        </defs>
        <g clipPath="url(#mo-kinh-lup)">
          <rect x="40" y="15" width="220" height="220" fill="#fef3c7" />
          {FIBRES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
          ))}
          {DROPS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" fill={OIL} />
          ))}
          <rect x="40" y="208" width="220" height="30" fill="#94a3b8" />
          <rect x="40" y="200" width="220" height="8" fill={OIL} />
        </g>
        <circle cx="150" cy="125" r="108" fill="none" stroke={SLATE} strokeWidth="3" />
        <line x1="150" y1="178" x2="150" y2="196" stroke="#b45309" strokeWidth="2" />
        <polygon points="145,192 155,192 150,200" fill="#b45309" />
        <text x="150" y="258" fontSize="13" textAnchor="middle" fill="#334155">
          Mỡ nhìn qua kính hiển vi
        </text>
        <rect x="330" y="30" width="44" height="200" rx="4" fill="#e2e8f0" />
        <rect x="330" y="30" width="44" height="150" rx="4" fill={OIL} />
        <rect x="330" y="180" width="44" height="34" fill="#64748b" />
        <rect x="330" y="214" width="44" height="16" rx="4" fill="#1e3a8a" />
        <text x="388" y="92" fontSize="14" fill="#92400e" fontWeight="bold">Dầu gốc</text>
        <text x="388" y="111" fontSize="13" fill="#334155">thường trên 70%</text>
        <text x="388" y="129" fontSize="13" fill="#334155">— thứ thực sự bôi trơn</text>
        <text x="388" y="196" fontSize="14" fill="#334155" fontWeight="bold">Chất làm đặc</text>
        <text x="388" y="212" fontSize="13" fill="#334155">khoảng 5 – 20%, giữ dầu tại chỗ</text>
        <text x="388" y="232" fontSize="14" fill="#1e3a8a" fontWeight="bold">Phụ gia</text>
      </svg>
    </FigureFrame>
  );
}

function UuNhuocMo() {
  return (
    <CompareCards
      cards={[
        {
          title: "Ưu điểm của mỡ",
          tone: "green",
          points: [
            "Ở lại tại chỗ, không cần vỏ kín hay hệ tuần hoàn",
            "Tự làm kín, chặn bụi và nước",
            "Ít rò rỉ, bám tốt ở trục đứng, chuyển động dao động",
          ],
        },
        {
          title: "Nhược điểm so với dầu",
          tone: "red",
          points: [
            "Không mang nhiệt ra ngoài — giới hạn tốc độ, nhiệt độ thấp hơn",
            "Không đưa hạt bẩn về bộ lọc",
            "Khó đo lượng chính xác; mỡ cũ phải được đẩy ra",
          ],
        },
      ]}
    />
  );
}

function MoHong() {
  return (
    <TileGrid
      caption="Lấy một ít mỡ từ ổ ra quan sát, miết giữa hai ngón tay (đeo găng)."
      items={[
        { icon: <Flame className="h-5 w-5" />, tone: "red", title: "Sẫm màu, cứng, mùi khét", text: "Quá nhiệt, mỡ bị oxy hóa." },
        { icon: <Clock className="h-5 w-5" />, tone: "amber", title: "Khô, vón cục", text: "Dầu đã tách hết — quá chu kỳ tra hoặc quá nóng." },
        { icon: <Droplets className="h-5 w-5" />, tone: "blue", title: "Trắng đục, nhão, chảy ra", text: "Lẫn nước, bị cắt cơ học hoặc trộn mỡ không tương thích." },
        { icon: <Search className="h-5 w-5" />, tone: "slate", title: "Lợn cợn hạt", text: "Nhiễm bụi bẩn, mạt kim loại." },
      ]}
    />
  );
}

/* ---------- Bài 2 ---------- */

const THICKENERS = [
  { name: "Lithium", group: "Xà phòng đơn", drop: "180 – 200°C", heat: 2, water: 2, note: "Đa dụng phổ biến nhất" },
  { name: "Canxi (ngậm nước)", group: "Xà phòng đơn", drop: "khoảng 100°C", heat: 1, water: 3, note: "Chịu nước tốt, chịu nhiệt kém" },
  { name: "Natri", group: "Xà phòng đơn", drop: "—", heat: 2, water: 0, note: "Tan trong nước, nay ít gặp" },
  { name: "Lithium phức", group: "Xà phòng phức", drop: "trên 250°C", heat: 3, water: 2, note: "Ổ bánh xe, ổ nóng" },
  { name: "Nhôm phức", group: "Xà phòng phức", drop: "trên 250°C", heat: 2, water: 3, note: "Bám dính tốt; nhiều mỡ thực phẩm" },
  { name: "Canxi sulfonate phức", group: "Xà phòng phức", drop: "trên 300°C", heat: 3, water: 3, note: "Chống gỉ, chịu tải rất tốt" },
  { name: "Polyurea", group: "Không xà phòng", drop: "trên 250°C", heat: 3, water: 2, note: "Tuổi thọ dài; ổ động cơ điện" },
  { name: "Bentonite (đất sét)", group: "Không xà phòng", drop: "không chảy", heat: 3, water: 2, note: "Nhiệt độ cao, tốc độ chậm" },
];

function Dots({ n }: { n: number }) {
  if (n === 0) return <span className="font-semibold text-red-600">tan</span>;
  return (
    <span className="inline-flex gap-1" aria-label={`${n}/3`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= n ? "h-2.5 w-2.5 rounded-full bg-blue-900" : "h-2.5 w-2.5 rounded-full bg-slate-200"} />
      ))}
    </span>
  );
}

function ChatLamDac() {
  return (
    <FigureFrame
      scroll
      caption="Đánh giá tương đối, chỉ để so sánh giữa các loại. Nhiệt độ nhỏ giọt không phải nhiệt độ làm việc tối đa — luôn xem dải nhiệt độ khuyến nghị của từng sản phẩm."
    >
      <table className="w-full min-w-[560px] border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-100 text-slate-700">
            <th className="px-3 py-2 font-semibold">Chất làm đặc</th>
            <th className="px-3 py-2 font-semibold">Nhỏ giọt</th>
            <th className="px-3 py-2 font-semibold">Chịu nhiệt</th>
            <th className="px-3 py-2 font-semibold">Chịu nước</th>
            <th className="px-3 py-2 font-semibold">Ghi chú</th>
          </tr>
        </thead>
        <tbody>
          {THICKENERS.map((t, i) => (
            <tr key={t.name} className={i > 0 && THICKENERS[i - 1].group !== t.group ? "border-t-2 border-slate-200" : "border-t border-slate-100"}>
              <td className="px-3 py-2">
                <span className="font-semibold text-slate-900">{t.name}</span>
                <span className="block text-[11px] text-slate-500">{t.group}</span>
              </td>
              <td className="px-3 py-2 text-slate-700">{t.drop}</td>
              <td className="px-3 py-2">
                <Dots n={t.heat} />
              </td>
              <td className="px-3 py-2">
                <Dots n={t.water} />
              </td>
              <td className="px-3 py-2 text-slate-600">{t.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </FigureFrame>
  );
}

/* ---------- Bài 3 ---------- */

function XuyenKim() {
  return (
    <FigureFrame scroll caption="Phép đo độ xuyên kim: lún càng sâu thì mỡ càng mềm, cấp NLGI càng nhỏ (sơ đồ minh họa).">
      <svg viewBox="0 0 560 250" className={SVG_WIDE} role="img" aria-label="Phép đo độ xuyên kim của mỡ">
        <line x1="200" y1="10" x2="200" y2="58" stroke={SLATE} strokeWidth="4" />
        <rect x="186" y="4" width="28" height="12" rx="3" fill={SLATE} />
        <rect x="110" y="112" width="180" height="110" rx="6" fill="#e2e8f0" stroke={SLATE} strokeWidth="2" />
        <rect x="114" y="120" width="172" height="98" fill="#fcd34d" />
        <polygon points="168,58 232,58 200,154" fill="#cbd5e1" stroke={SLATE} strokeWidth="2" />
        <line x1="290" y1="120" x2="350" y2="120" stroke="#94a3b8" strokeDasharray="4 3" />
        <line x1="200" y1="154" x2="350" y2="154" stroke="#94a3b8" strokeDasharray="4 3" />
        <line x1="338" y1="122" x2="338" y2="152" stroke="#b91c1c" strokeWidth="2" />
        <polygon points="333,128 343,128 338,120" fill="#b91c1c" />
        <polygon points="333,146 343,146 338,154" fill="#b91c1c" />
        <text x="356" y="134" fontSize="14" fill="#b91c1c" fontWeight="bold">Độ lún</text>
        <text x="356" y="152" fontSize="13" fill="#334155">đo bằng đơn vị 0,1 mm</text>
        <text x="236" y="40" fontSize="13" fill="#334155">Côn chuẩn rơi tự do 5 giây</text>
        <text x="200" y="242" fontSize="13" textAnchor="middle" fill="#334155">Mẫu mỡ ở 25°C, đã nhào 60 lần</text>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 4 ---------- */

function DoiMo() {
  return (
    <StepList
      caption="Coi việc đổi loại mỡ như dùng một sản phẩm mới — không tra chồng lên mỡ cũ."
      steps={[
        { title: "Xác định mỡ đang dùng", text: "Tên sản phẩm, loại chất làm đặc, dầu gốc." },
        { title: "Tốt nhất: tháo, rửa sạch ổ và vỏ ổ", text: "Rồi tra mỡ mới đúng lượng." },
        { title: "Nếu không tháo được: đẩy mỡ cũ ra", text: "Mở nút xả, bơm mỡ mới đến khi thấy mỡ mới ra; cho máy chạy để mỡ thừa thoát." },
        { title: "Tra lại sau một thời gian ngắn", text: "Rút ngắn chu kỳ tra mỡ trong giai đoạn đầu." },
        { title: "Theo dõi và ghi nhận", text: "Nhiệt độ, tiếng ồn của ổ trong những tuần đầu; thay nhãn ở vú mỡ, cập nhật sổ bôi trơn." },
      ]}
    />
  );
}

/* ---------- Bài 5 ---------- */

function O6312() {
  // Half sections of a 6312 bearing (d 60, D 130, B 31) at 1.4 px/mm, shaft axis at y = 130.
  const axis = 130;
  const top = { outer: 39, ballTop: 53, ballBottom: 74, bore: 88 };
  const left = 230;
  const width = 43;
  const half = (flip: boolean) => {
    const y = (v: number) => (flip ? 2 * axis - v : v);
    const r = (a: number, b: number) => ({ y: Math.min(y(a), y(b)), h: Math.abs(y(b) - y(a)) });
    const outer = r(top.outer, top.ballTop);
    const inner = r(top.ballBottom, top.bore);
    return (
      <g>
        <rect x={left} y={outer.y} width={width} height={outer.h} fill="#94a3b8" stroke={SLATE} />
        <rect x={left} y={inner.y} width={width} height={inner.h} fill="#94a3b8" stroke={SLATE} />
        <circle cx={left + width / 2} cy={y((top.ballTop + top.ballBottom) / 2)} r="10" fill="#334155" />
      </g>
    );
  };
  return (
    <FigureFrame scroll caption="Mặt cắt ổ bi 6312 và cách tính lượng mỡ tra bổ sung từ bên hông ổ.">
      <svg viewBox="0 0 600 270" className={SVG_WIDE} role="img" aria-label="Kích thước ổ bi 6312 và công thức tính lượng mỡ">
        <rect x="150" y={top.bore} width="200" height={2 * (axis - top.bore)} fill="#e2e8f0" />
        <line x1="140" y1={axis} x2="360" y2={axis} stroke="#94a3b8" strokeDasharray="10 4 2 4" />
        {half(false)}
        {half(true)}
        <line x1="205" y1={top.outer} x2="205" y2={2 * axis - top.outer} stroke="#1e3a8a" strokeWidth="1.5" />
        <polygon points={`200,${top.outer + 8} 210,${top.outer + 8} 205,${top.outer}`} fill="#1e3a8a" />
        <polygon points={`200,${2 * axis - top.outer - 8} 210,${2 * axis - top.outer - 8} 205,${2 * axis - top.outer}`} fill="#1e3a8a" />
        <text x="196" y={axis - 6} fontSize="13" textAnchor="end" fill="#1e3a8a" fontWeight="bold">D = 130</text>
        <line x1="300" y1={top.bore} x2="300" y2={2 * axis - top.bore} stroke="#b45309" strokeWidth="1.5" />
        <polygon points={`295,${top.bore + 8} 305,${top.bore + 8} 300,${top.bore}`} fill="#b45309" />
        <polygon points={`295,${2 * axis - top.bore - 8} 305,${2 * axis - top.bore - 8} 300,${2 * axis - top.bore}`} fill="#b45309" />
        <text x="308" y={axis - 6} fontSize="13" fill="#b45309" fontWeight="bold">d = 60</text>
        <line x1={left} y1="240" x2={left + width} y2="240" stroke="#15803d" strokeWidth="1.5" />
        <line x1={left} y1={2 * axis - top.outer} x2={left} y2="246" stroke="#94a3b8" />
        <line x1={left + width} y1={2 * axis - top.outer} x2={left + width} y2="246" stroke="#94a3b8" />
        <text x={left + width / 2} y="260" fontSize="13" textAnchor="middle" fill="#15803d" fontWeight="bold">B = 31</text>
        <rect x="390" y="60" width="200" height="140" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="490" y="88" fontSize="14" textAnchor="middle" fill="#0f172a" fontWeight="bold">Ổ bi 6312 (mm)</text>
        <text x="490" y="118" fontSize="14" textAnchor="middle" fill="#1e3a8a">G = 0,005 × D × B</text>
        <text x="490" y="144" fontSize="14" textAnchor="middle" fill="#334155">= 0,005 × 130 × 31</text>
        <text x="490" y="178" fontSize="20" textAnchor="middle" fill="#b45309" fontWeight="bold">≈ 20 g</text>
      </svg>
    </FigureFrame>
  );
}

function ChuKyNhietDo() {
  return (
    <BarList
      caption="Nguyên tắc kinh nghiệm của các hãng ổ lăn: trên 70°C, mỗi khi nhiệt độ ổ tăng khoảng 15°C thì chu kỳ tra mỡ giảm một nửa."
      rows={[
        { label: "Ổ ở 70°C", value: 100, text: "chu kỳ cơ bản", tone: "green" },
        { label: "Ổ ở 85°C", value: 50, text: "còn 1/2", tone: "amber" },
        { label: "Ổ ở 100°C", value: 25, text: "còn 1/4", tone: "red" },
        { label: "Ổ ở 115°C", value: 12.5, text: "còn 1/8", tone: "red" },
      ]}
    />
  );
}

/* ---------- Bài 6 ---------- */

function ThietBiTraMo() {
  return (
    <CompareCards
      cards={[
        {
          title: "Súng mỡ tay",
          tone: "slate",
          points: ["Phổ biến, rẻ", "Phụ thuộc tay nghề, kỷ luật của người tra", "Nên cân để biết mỗi lần bóp ra bao nhiêu gam"],
        },
        {
          title: "Bộ tra mỡ tự động đơn điểm",
          tone: "blue",
          points: ["Nhả lượng nhỏ đều đặn trong nhiều tháng", "Hợp vị trí khó tiếp cận, nguy hiểm", "Kiểm tra định kỳ còn mỡ và còn hoạt động"],
        },
        {
          title: "Hệ thống bôi trơn tập trung",
          tone: "green",
          points: ["Một bơm cấp mỡ cho nhiều điểm", "Máy công trình, dây chuyền nhiều điểm bôi trơn", "Thường dùng mỡ NLGI 0 – 2 tùy đường ống, nhiệt độ"],
        },
      ]}
    />
  );
}

export const MO_FIGURES: Record<string, () => React.ReactNode> = {
  "cau-tao-mo": CauTaoMo,
  "uu-nhuoc-mo": UuNhuocMo,
  "mo-hong": MoHong,
  "chat-lam-dac": ChatLamDac,
  "xuyen-kim": XuyenKim,
  "doi-mo": DoiMo,
  "o-6312": O6312,
  "chu-ky-nhiet-do": ChuKyNhietDo,
  "thiet-bi-tra-mo": ThietBiTraMo,
};
