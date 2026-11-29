import { BatteryCharging, CalendarClock, Droplets, Flame, Fuel, Gauge, Play, Snowflake, Wind } from "lucide-react";
import { BarList, FigureFrame, StepList, SVG_WIDE, TileGrid } from "./Frame";

// Figures for the course "Bôi trơn theo thiết bị". Schematic, not to scale.

const SLATE = "#475569";
const OIL = "#f59e0b";

/* ---------- Bài 1: thủy lực ---------- */

// Positions on a log scale from 5 to 2000 mm²/s.
const pos = (v: number) => ((Math.log10(v) - Math.log10(5)) / (Math.log10(2000) - Math.log10(5))) * 100;

function CuaSoDoNhot() {
  const zones = [
    { from: 5, to: 10, color: "bg-red-500", label: "" },
    { from: 10, to: 16, color: "bg-amber-400", label: "" },
    { from: 16, to: 36, color: "bg-emerald-600", label: "Tối ưu" },
    { from: 36, to: 1000, color: "bg-amber-300", label: "Đặc dần — chấp nhận khi khởi động lạnh" },
    { from: 1000, to: 2000, color: "bg-red-500", label: "" },
  ];
  const ticks = [10, 16, 36, 1000];
  return (
    <FigureFrame caption="Ví dụ dải độ nhớt thường gặp trong tài liệu của các hãng bơm piston (thang logarit). Luôn dùng số liệu của chính loại bơm bạn đang dùng.">
      <div className="relative mx-1 mt-2 flex h-9 overflow-hidden rounded-md text-[11px] font-semibold text-white sm:text-xs">
        {zones.map((z) => (
          <div
            key={z.from}
            className={`flex items-center justify-center ${z.color} ${z.color.includes("amber") ? "text-amber-950" : ""}`}
            style={{ width: `${pos(z.to) - pos(z.from)}%` }}
          >
            <span className="truncate px-1">{z.label}</span>
          </div>
        ))}
      </div>
      <div className="relative mx-1 h-10 text-[11px] text-slate-700 sm:text-xs">
        {ticks.map((t) => (
          <span key={t} className="absolute top-1 -translate-x-1/2 text-center" style={{ left: `${pos(t)}%` }}>
            <span className="mx-auto block h-2 w-px bg-slate-500" />
            {t.toLocaleString("vi-VN")}
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-1 gap-1 text-xs text-slate-600 sm:grid-cols-3">
        <p><span className="font-semibold text-red-600">Dưới khoảng 10 mm²/s:</span> quá loãng, bơm mòn nhanh</p>
        <p><span className="font-semibold text-emerald-700">16 – 36 mm²/s:</span> tối ưu ở nhiệt độ làm việc</p>
        <p><span className="font-semibold text-red-600">Trên khoảng 1.000 mm²/s:</span> quá đặc để khởi động</p>
      </div>
    </FigureFrame>
  );
}

function NhietDoTuoiTho() {
  return (
    <BarList
      caption="Nguyên tắc kinh nghiệm: trên khoảng 60°C, mỗi khi nhiệt độ dầu tăng 10°C thì tuổi thọ dầu do oxy hóa giảm khoảng một nửa."
      rows={[
        { label: "Dầu ở 60°C", value: 100, text: "tuổi thọ cơ bản", tone: "green" },
        { label: "Dầu ở 70°C", value: 50, text: "còn khoảng 1/2", tone: "amber" },
        { label: "Dầu ở 80°C", value: 25, text: "còn khoảng 1/4", tone: "red" },
        { label: "Dầu ở 90°C", value: 12.5, text: "còn khoảng 1/8", tone: "red" },
      ]}
    />
  );
}

function LoiThuyLuc() {
  return (
    <TileGrid
      items={[
        { icon: <Flame className="h-5 w-5" />, tone: "red", title: "Dầu quá nóng", text: "Két làm mát bẩn, quạt hỏng; van an toàn đặt sai hoặc kẹt mở; rò rỉ nội bộ ở bơm, xi-lanh mòn; sai cấp độ nhớt." },
        { icon: <Wind className="h-5 w-5" />, tone: "blue", title: "Bọt và lọt khí", text: "Mức dầu thấp; đường hồi xả trên mặt dầu; hở đường hút; dầu lẫn nước hoặc lẫn dầu khác." },
        { icon: <Gauge className="h-5 w-5" />, tone: "amber", title: "Van kẹt, điều khiển kém", text: "Hạt bẩn và cặn vecni (màng dính màu nâu do dầu oxy hóa) bám trên con trượt van." },
        { icon: <Gauge className="h-5 w-5" />, tone: "slate", title: "Bơm mòn nhanh", text: "Dầu bẩn, xâm thực ở đường hút, dầu quá loãng ở nhiệt độ làm việc." },
        { icon: <Droplets className="h-5 w-5" />, tone: "blue", title: "Nước trong dầu", text: "Ngưng tụ qua lỗ thông hơi, rò két làm mát, rửa máy. Dầu đục là dấu hiệu dễ thấy nhất." },
      ]}
    />
  );
}

/* ---------- Bài 2: hộp số ---------- */

function GearboxPanel({ ox, level, title, note, tone }: { ox: number; level: number; title: string; note: string; tone: string }) {
  return (
    <g>
      <text x={ox + 85} y="20" fontSize="14" textAnchor="middle" fill={tone} fontWeight="bold">
        {title}
      </text>
      <rect x={ox + 10} y="34" width="150" height="140" rx="8" fill="#f1f5f9" stroke={SLATE} strokeWidth="2" />
      <rect x={ox + 12} y={level} width="146" height={172 - level} fill={OIL} fillOpacity="0.55" />
      <circle cx={ox + 85} cy="100" r="52" fill="none" stroke={SLATE} strokeWidth="10" strokeDasharray="8 6" />
      <circle cx={ox + 85} cy="100" r="40" fill="#cbd5e1" stroke={SLATE} strokeWidth="2" />
      <circle cx={ox + 85} cy="100" r="8" fill={SLATE} />
      <line x1={ox + 4} y1="140" x2={ox + 16} y2="140" stroke="#15803d" strokeWidth="3" />
      <text x={ox + 85} y="200" fontSize="13" textAnchor="middle" fill="#334155">
        {note}
      </text>
    </g>
  );
}

function MucDauHopSo() {
  return (
    <FigureFrame scroll caption="Bánh răng nhúng vào bể dầu và vung dầu lên các ổ, các răng khác. Vạch xanh ở thành hộp là mức dầu đúng (sơ đồ minh họa).">
      <svg viewBox="0 0 600 215" className={SVG_WIDE} role="img" aria-label="Mức dầu trong hộp số: thiếu, đúng, thừa">
        <GearboxPanel ox={10} level={160} title="Thiếu dầu" note="Răng, ổ thiếu dầu" tone="#b91c1c" />
        <GearboxPanel ox={210} level={140} title="Đúng vạch" note="Răng nhúng vừa đủ" tone="#15803d" />
        <GearboxPanel ox={410} level={70} title="Quá đầy" note="Khuấy dầu, nóng, tạo bọt" tone="#b91c1c" />
      </svg>
    </FigureFrame>
  );
}

const TOOTH = "M20 92 L34 22 Q50 8 66 22 L80 92 Z";

function HuHongRang() {
  const items = [
    {
      title: "Cào xước (scuffing)",
      text: "Vết xước theo chiều cao răng — quá tải, dầu loãng, thiếu phụ gia cực áp.",
      marks: [30, 38, 46, 54, 62, 70].map((x) => <line key={x} x1={x} y1="30" x2={x - 2} y2="84" stroke="#b91c1c" strokeWidth="1.5" />),
    },
    {
      title: "Rỗ (pitting)",
      text: "Hố nhỏ gần giữa mặt răng — mỏi bề mặt, độ nhớt không đủ, nước trong dầu.",
      marks: [[40, 58], [52, 62], [60, 55], [46, 66], [57, 70]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#1e293b" />),
    },
    {
      title: "Vi rỗ (micropitting)",
      text: "Vùng xám mờ như phủ sương — cần dầu chống vi rỗ, đủ độ nhớt.",
      marks: [<rect key="b" x="28" y="50" width="44" height="20" fill="#64748b" fillOpacity="0.55" />],
    },
    {
      title: "Mòn do hạt bẩn",
      text: "Mặt răng mỏng dần, xước mịn — dầu bẩn, thông hơi, phớt hỏng.",
      marks: [<path key="w" d="M34 22 Q50 8 66 22 L74 92 L26 92 Z" fill="#f1f5f9" stroke="#94a3b8" strokeDasharray="3 2" />],
    },
  ];
  return (
    <FigureFrame caption="Một số dạng hư hỏng mặt răng nhìn qua nắp thăm (sơ đồ minh họa).">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
            <svg viewBox="0 0 100 100" className="mx-auto h-24 w-24" aria-hidden>
              <rect x="0" y="92" width="100" height="8" fill="#94a3b8" />
              <path d={TOOTH} fill="#cbd5e1" stroke={SLATE} strokeWidth="2" />
              {it.marks}
            </svg>
            <p className="mt-1 text-sm font-semibold text-slate-900">{it.title}</p>
            <p className="text-xs leading-relaxed text-slate-600">{it.text}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 3: máy nén khí ---------- */

function Box({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#f8fafc" stroke={SLATE} strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -2 : 5)} fontSize="13" textAnchor="middle" fill="#0f172a" fontWeight="bold">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} fontSize="12" textAnchor="middle" fill="#475569">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, color }: { d: string; color: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="4" markerEnd={color === OIL ? "url(#mn-oil)" : "url(#mn-air)"} />;
}

function MayNenTrucVit() {
  return (
    <FigureFrame scroll caption="Máy nén trục vít ngâm dầu: dầu bôi trơn, làm kín, hấp thụ nhiệt nén rồi được tách khỏi khí nén và làm mát để dùng lại (sơ đồ minh họa).">
      <svg viewBox="0 0 600 232" className={SVG_WIDE} role="img" aria-label="Mạch dầu của máy nén trục vít ngâm dầu">
        <defs>
          <marker id="mn-air" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="#2563eb" />
          </marker>
          <marker id="mn-oil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill={OIL} />
          </marker>
        </defs>
        <text x="20" y="66" fontSize="12" fill="#1d4ed8">Không khí vào</text>
        <Flow d="M20 80 H118" color="#2563eb" />
        <Box x={122} y={50} w={140} h={64} title="Cụm nén trục vít" sub="dầu được phun vào" />
        <Flow d="M262 82 H338" color="#2563eb" />
        <Box x={342} y={40} w={130} h={84} title="Bình tách dầu" sub="lõi tách dầu" />
        <Flow d="M472 70 H578" color="#2563eb" />
        <text x="490" y="60" fontSize="12" fill="#1d4ed8">Khí nén ra</text>
        <Flow d="M407 124 V196 H360" color={OIL} />
        <Box x={236} y={176} w={120} h={42} title="Két làm mát dầu" />
        <Flow d="M236 197 H178" color={OIL} />
        <Box x={98} y={176} w={76} h={42} title="Lọc dầu" />
        <Flow d="M136 176 V118" color={OIL} />
        <text x="420" y="160" fontSize="12" fill="#b45309">Dầu nóng</text>
        <text x="146" y="150" fontSize="12" fill="#b45309">Dầu đã làm mát</text>
      </svg>
    </FigureFrame>
  );
}

function NhietDoMayNen() {
  return (
    <FigureFrame caption="Giữ nhiệt độ khí và dầu sau cấp nén trong vùng nhà sản xuất khuyến cáo — cả hai phía đều có hại.">
      <div className="grid grid-cols-1 overflow-hidden rounded-lg text-xs sm:grid-cols-[1fr_1.3fr_1fr]">
        <div className="flex items-center gap-2 bg-sky-100 p-3 text-sky-900">
          <Snowflake className="h-5 w-5 shrink-0" />
          <span><b>Quá mát:</b> hơi nước ngưng tụ trong dầu → nhũ hóa, gỉ (dễ gặp khi chạy non tải, phòng máy ẩm)</span>
        </div>
        <div className="flex items-center justify-center bg-emerald-100 p-3 text-center font-semibold text-emerald-800">
          Vùng nhiệt độ theo khuyến cáo của hãng máy
        </div>
        <div className="flex items-center gap-2 bg-red-100 p-3 text-red-900">
          <Flame className="h-5 w-5 shrink-0" />
          <span><b>Quá nóng:</b> dầu oxy hóa nhanh, tạo vecni, cặn</span>
        </div>
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 4: diesel ---------- */

function DauHieuDiesel() {
  return (
    <TileGrid
      items={[
        { icon: <Fuel className="h-5 w-5" />, tone: "amber", title: "Lẫn nhiên liệu", text: "Độ nhớt, điểm chớp cháy giảm. Do kim phun hỏng, chạy không tải lâu, khởi động nhiều lần không nổ." },
        { icon: <Droplets className="h-5 w-5" />, tone: "blue", title: "Lẫn nước làm mát", text: "Dầu như sữa; natri, kali, bo tăng. Do gioăng nắp máy, két làm mát dầu, ống lót xi-lanh — dừng máy và sửa ngay." },
        { icon: <Wind className="h-5 w-5" />, tone: "slate", title: "Bụi lọt vào (\"hít bụi\")", text: "Silic, sắt, crom, nhôm cùng tăng. Kiểm tra lọc gió, đường ống nạp, kẹp ống." },
        { icon: <Flame className="h-5 w-5" />, tone: "red", title: "Dầu đặc lên vì muội than", text: "Đốt cháy không tốt, hệ tuần hoàn khí thải (EGR), kim phun, chạy quá chu kỳ thay dầu." },
      ]}
    />
  );
}

function MayPhatDuPhong() {
  return (
    <TileGrid
      cols={3}
      items={[
        { icon: <CalendarClock className="h-5 w-5" />, tone: "blue", title: "Thay dầu ít nhất mỗi năm", text: "Dầu vẫn lão hóa, nhiễm ẩm theo thời gian dù máy ít chạy." },
        { icon: <Play className="h-5 w-5" />, tone: "green", title: "Chạy thử đủ lâu, có tải", text: "Để động cơ đạt nhiệt độ làm việc; chạy không tải ngắn làm nhiên liệu, hơi nước tích tụ trong dầu." },
        { icon: <BatteryCharging className="h-5 w-5" />, tone: "amber", title: "Kiểm tra trước khi chạy thử", text: "Mức dầu, nước làm mát, ắc quy." },
      ]}
    />
  );
}

/* ---------- Bài 6: chương trình bôi trơn ---------- */

function ChuongTrinh9Buoc() {
  return (
    <StepList
      steps={[
        { title: "Khảo sát thiết bị", text: "Danh sách máy và điểm bôi trơn: dầu mỡ đang dùng, yêu cầu của nhà sản xuất, lượng, chu kỳ, phương pháp, tình trạng." },
        { title: "Phân loại mức độ quan trọng", text: "Theo hậu quả khi hỏng: dừng dây chuyền, an toàn, chi phí sửa chữa." },
        { title: "Chuẩn hóa sản phẩm", text: "Giảm số loại dầu mỡ, miễn mỗi sản phẩm vẫn đúng yêu cầu của mọi thiết bị dùng nó." },
        { title: "Lịch và tuyến bôi trơn", text: "Gom điểm bôi trơn thành tuyến theo khu vực, chu kỳ; có người phụ trách." },
        { title: "Nhận biết và dụng cụ", text: "Một mã cho mỗi sản phẩm từ kho đến máy; dụng cụ riêng cho từng loại." },
        { title: "Kiểm soát nhiễm bẩn", text: "Lọc thông hơi, lọc khi châm, châm kín, giữ phớt tốt — ưu tiên thiết bị quan trọng." },
        { title: "Theo dõi tình trạng", text: "Phân tích dầu, đo nhiệt độ, rung, siêu âm; chuyển dần sang thay dầu theo tình trạng." },
        { title: "Ghi chép và chỉ số", text: "Tỷ lệ hoàn thành lịch đúng hạn; số lần dừng máy do bôi trơn; lượng dầu châm thêm theo máy; kết quả phân tích dầu." },
        { title: "Đào tạo và cải tiến", text: "Người làm hiểu vì sao phải làm; mỗi lần hỏng liên quan bôi trơn, tìm nguyên nhân gốc và sửa quy trình." },
      ]}
    />
  );
}

export const THIET_BI_FIGURES: Record<string, () => React.ReactNode> = {
  "cua-so-do-nhot": CuaSoDoNhot,
  "nhiet-do-tuoi-tho": NhietDoTuoiTho,
  "loi-thuy-luc": LoiThuyLuc,
  "muc-dau-hop-so": MucDauHopSo,
  "hu-hong-rang": HuHongRang,
  "may-nen-truc-vit": MayNenTrucVit,
  "nhiet-do-may-nen": NhietDoMayNen,
  "dau-hieu-diesel": DauHieuDiesel,
  "may-phat-du-phong": MayPhatDuPhong,
  "chuong-trinh-9-buoc": ChuongTrinh9Buoc,
};
