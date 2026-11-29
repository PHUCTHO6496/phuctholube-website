import { Cog, Droplet, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { CompareCards, FigureFrame, SVG_WIDE, TileGrid } from "./Frame";

// Figures for the course "Kiểm soát nhiễm bẩn và phân tích dầu". Schematic, not to scale.

const SLATE = "#475569";
const OIL = "#f59e0b";

/* ---------- Bài 1 ---------- */

function BaCauHoi() {
  return (
    <TileGrid
      cols={3}
      items={[
        { icon: <Droplet className="h-5 w-5" />, tone: "amber", title: "Dầu còn tốt không?", text: "Độ nhớt, oxy hóa, phụ gia còn lại → thay dầu theo tình trạng thực." },
        { icon: <Search className="h-5 w-5" />, tone: "blue", title: "Dầu có bị nhiễm bẩn?", text: "Bụi, nước, nhiên liệu, nước làm mát, lẫn dầu khác → chặn nguồn bẩn." },
        { icon: <Cog className="h-5 w-5" />, tone: "red", title: "Máy có mòn bất thường?", text: "Loại và lượng kim loại → chi tiết nào đang mòn, mòn nhanh đến đâu." },
      ]}
    />
  );
}

const TREND = [12, 14, 13, 15, 24, 38];

function XuHuong() {
  const x = (i: number) => 80 + i * 90;
  const y = (v: number) => 220 - v * 4;
  const points = TREND.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <FigureFrame scroll caption="Ví dụ hàm lượng sắt trong dầu hộp số qua 6 lần lấy mẫu. Một lần đo riêng lẻ khó kết luận; đường xu hướng cho thấy rõ lúc bắt đầu có vấn đề.">
      <svg viewBox="0 0 600 260" className={SVG_WIDE} role="img" aria-label="Biểu đồ xu hướng hàm lượng sắt qua các lần lấy mẫu">
        <rect x="60" y={y(50)} width="520" height={y(40) - y(50)} fill="#fee2e2" />
        <rect x="60" y={y(40)} width="520" height={y(25) - y(40)} fill="#fef3c7" />
        <text x="574" y={y(45) + 4} fontSize="12" textAnchor="end" fill="#b91c1c">Nghiêm trọng</text>
        <text x="574" y={y(32) + 4} fontSize="12" textAnchor="end" fill="#b45309">Cần theo dõi</text>
        <line x1="60" y1="220" x2="580" y2="220" stroke={SLATE} strokeWidth="2" />
        <line x1="60" y1="220" x2="60" y2={y(50)} stroke={SLATE} strokeWidth="2" />
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <text key={v} x="52" y={y(v) + 4} fontSize="12" textAnchor="end" fill="#64748b">
            {v}
          </text>
        ))}
        <text x="22" y="120" fontSize="12" textAnchor="middle" fill="#334155" transform="rotate(-90 22 120)">Sắt (ppm)</text>
        <polyline points={points} fill="none" stroke="#1e3a8a" strokeWidth="3" />
        {TREND.map((v, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(v)} r="5" fill={i >= 4 ? "#dc2626" : "#1e3a8a"} />
            <text x={x(i)} y="240" fontSize="12" textAnchor="middle" fill="#64748b">
              Lần {i + 1}
            </text>
          </g>
        ))}
        <text x={x(4) - 16} y={y(27)} fontSize="13" textAnchor="end" fill="#b91c1c" fontWeight="bold">
          Tăng nhanh → kiểm tra ngay
        </text>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 2 ---------- */

function Mark({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return ok ? (
    <g>
      <circle cx={x} cy={y} r="12" fill="#16a34a" />
      <path d={`M${x - 5} ${y} l4 4 l7 -8`} fill="none" stroke="#fff" strokeWidth="2.5" />
    </g>
  ) : (
    <g>
      <circle cx={x} cy={y} r="12" fill="#dc2626" />
      <path d={`M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10`} stroke="#fff" strokeWidth="2.5" />
    </g>
  );
}

function ViTriLayMau() {
  return (
    <FigureFrame scroll caption="Mạch thủy lực đơn giản: lấy mẫu trên đường dầu hồi, trước bộ lọc (sơ đồ minh họa).">
      <svg viewBox="0 0 600 290" className={SVG_WIDE} role="img" aria-label="Vị trí lấy mẫu dầu trong hệ thủy lực">
        <rect x="40" y="190" width="160" height="72" rx="4" fill="#e2e8f0" stroke={SLATE} strokeWidth="2" />
        <rect x="42" y="206" width="156" height="54" fill={OIL} fillOpacity="0.5" />
        <text x="120" y="282" fontSize="12" textAnchor="middle" fill="#334155">Bể dầu</text>
        <line x1="80" y1="206" x2="80" y2="168" stroke={SLATE} strokeWidth="3" />
        <circle cx="80" cy="150" r="18" fill="#cbd5e1" stroke={SLATE} strokeWidth="2" />
        <text x="80" y="155" fontSize="12" textAnchor="middle" fill="#0f172a" fontWeight="bold">Bơm</text>
        <polyline points="80,132 80,60 260,60" fill="none" stroke="#dc2626" strokeWidth="3" />
        <rect x="260" y="40" width="70" height="40" rx="4" fill="#cbd5e1" stroke={SLATE} strokeWidth="2" />
        <text x="295" y="65" fontSize="12" textAnchor="middle" fill="#0f172a" fontWeight="bold">Van</text>
        <line x1="330" y1="50" x2="420" y2="50" stroke="#dc2626" strokeWidth="3" />
        <line x1="330" y1="70" x2="420" y2="70" stroke="#2563eb" strokeWidth="3" />
        <rect x="420" y="36" width="120" height="48" rx="4" fill="#e2e8f0" stroke={SLATE} strokeWidth="2" />
        <rect x="466" y="38" width="8" height="44" fill={SLATE} />
        <rect x="474" y="56" width="104" height="8" fill="#94a3b8" />
        <text x="480" y="104" fontSize="12" textAnchor="middle" fill="#334155">Xi-lanh</text>
        <polyline points="295,80 295,140 200,140" fill="none" stroke="#2563eb" strokeWidth="3" />
        <rect x="160" y="128" width="40" height="24" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <text x="180" y="122" fontSize="12" textAnchor="middle" fill="#92400e">Lọc hồi</text>
        <polyline points="160,140 140,140 140,206" fill="none" stroke="#2563eb" strokeWidth="3" />
        <Mark x={248} y={140} ok />
        <Mark x={140} y={172} ok={false} />
        <Mark x={168} y={262} ok={false} />
        <line x1="260" y1="150" x2="350" y2="190" stroke="#16a34a" />
        <text x="354" y="186" fontSize="13" fill="#15803d" fontWeight="bold">Đúng: đường hồi, trước lọc</text>
        <text x="354" y="204" fontSize="12" fill="#334155">dầu mang đủ hạt bẩn, mạt kim loại</text>
        <line x1="152" y1="176" x2="350" y2="228" stroke="#dc2626" />
        <text x="354" y="232" fontSize="13" fill="#b91c1c" fontWeight="bold">Sai: sau lọc — hạt đã bị giữ lại</text>
        <line x1="180" y1="266" x2="350" y2="262" stroke="#dc2626" />
        <text x="354" y="266" fontSize="13" fill="#b91c1c" fontWeight="bold">Sai: van xả đáy — nước, cặn lắng</text>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 3 ---------- */

function DoNhotTangGiam() {
  return (
    <CompareCards
      cards={[
        {
          title: "Độ nhớt tăng ↑",
          tone: "red",
          points: ["Dầu bị oxy hóa", "Muội than tích tụ (động cơ)", "Lẫn nước thành nhũ, lẫn nước làm mát", "Châm nhầm dầu đặc hơn"],
        },
        {
          title: "Độ nhớt giảm ↓",
          tone: "blue",
          points: ["Lẫn nhiên liệu hoặc dung môi", "Châm nhầm dầu loãng hơn", "Phụ gia cải thiện chỉ số độ nhớt bị cắt mạch"],
        },
      ]}
    />
  );
}

function Beaker({ x, title, children }: { x: number; title: string; children: React.ReactNode }) {
  return (
    <g>
      <g>{children}</g>
      <path d={`M${x} 40 V190 Q${x} 200 ${x + 10} 200 H${x + 90} Q${x + 100} 200 ${x + 100} 190 V40`} fill="none" stroke={SLATE} strokeWidth="2.5" />
      <text x={x + 50} y="226" fontSize="14" textAnchor="middle" fill="#0f172a" fontWeight="bold">
        {title}
      </text>
    </g>
  );
}

const CLOUD = [[30, 90], [55, 120], [75, 100], [40, 150], [68, 160], [25, 180], [80, 140], [50, 80], [62, 182], [35, 125]];

function Nuoc3Dang() {
  return (
    <FigureFrame scroll caption="Ba dạng nước trong dầu. Nước hòa tan không nhìn thấy; vượt quá lượng dầu hòa tan được thì dầu đục, rồi nước tách thành lớp dưới đáy (sơ đồ minh họa).">
      <svg viewBox="0 0 600 240" className={SVG_WIDE} role="img" aria-label="Ba dạng nước trong dầu: hòa tan, nhũ tương, nước tự do">
        <Beaker x={50} title="Hòa tan">
          <rect x="51" y="70" width="98" height="129" fill={OIL} fillOpacity="0.55" />
        </Beaker>
        <Beaker x={250} title="Nhũ tương (dầu đục)">
          <rect x="251" y="70" width="98" height="129" fill="#fde68a" />
          {CLOUD.map(([cx, cy], i) => (
            <circle key={i} cx={250 + cx} cy={cy} r="6" fill="#ffffff" fillOpacity="0.85" />
          ))}
        </Beaker>
        <Beaker x={450} title="Nước tự do">
          <rect x="451" y="70" width="98" height="84" fill={OIL} fillOpacity="0.55" />
          <rect x="451" y="154" width="98" height="45" fill="#60a5fa" fillOpacity="0.8" />
          <text x="500" y="182" fontSize="12" textAnchor="middle" fill="#ffffff" fontWeight="bold">nước</text>
        </Beaker>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 4 ---------- */

const ELEMENT_GROUPS = [
  {
    title: "Kim loại mài mòn",
    tone: "border-red-200 bg-red-50",
    chip: "bg-red-600",
    items: [["Fe", "bánh răng, ổ lăn, trục"], ["Cr", "xéc-măng, trục mạ crom"], ["Cu", "bạc đồng, bánh vít, ống làm mát"], ["Pb, Sn", "lớp babbitt ổ trượt"], ["Al", "piston, vỏ bơm"]],
  },
  {
    title: "Chất nhiễm bẩn",
    tone: "border-amber-200 bg-amber-50",
    chip: "bg-amber-500",
    items: [["Si", "bụi đất cát"], ["Na, K, B", "nước làm mát có glycol"]],
  },
  {
    title: "Nguyên tố phụ gia",
    tone: "border-blue-200 bg-blue-50",
    chip: "bg-blue-900",
    items: [["Zn, P", "chống mài mòn"], ["Ca, Mg", "tẩy rửa (dầu động cơ)"], ["Mo", "giảm ma sát"]],
  },
];

function NhomNguyenTo() {
  return (
    <FigureFrame caption="Nguồn gốc thường gặp — khác nhau theo thiết bị. Luôn so với dầu mới cùng loại.">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {ELEMENT_GROUPS.map((g) => (
          <div key={g.title} className={cn("rounded-lg border p-3", g.tone)}>
            <p className="text-sm font-bold text-slate-900">{g.title}</p>
            <ul className="mt-2 space-y-1.5">
              {g.items.map(([sym, src]) => (
                <li key={sym} className="flex items-center gap-2 text-xs text-slate-700">
                  <span className={cn("flex h-7 min-w-11 items-center justify-center rounded px-1.5 text-xs font-bold text-white", g.chip)}>
                    {sym}
                  </span>
                  {src}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function ToHopNguyenTo() {
  const combos = [
    { formula: "Si + Al + Fe ↑", meaning: "Bụi lọt vào và đang gây mòn" },
    { formula: "Fe + Cr ↑ (động cơ)", meaning: "Mòn xi-lanh, xéc-măng" },
    { formula: "Na + K + B ↑, có nước", meaning: "Rò nước làm mát vào dầu" },
    { formula: "Pb + Sn ↑", meaning: "Lớp babbitt của ổ trượt đang mòn" },
  ];
  return (
    <FigureFrame>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {combos.map((c) => (
          <div key={c.formula} className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="font-mono text-sm font-bold text-red-700">{c.formula}</p>
            <p className="mt-1 text-xs text-slate-700">→ {c.meaning}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 5 ---------- */

function Iso4406() {
  const rows = [
    { size: "≥ 4 µm", count: "hơn 1.300 đến 2.500", code: "18" },
    { size: "≥ 6 µm", count: "hơn 320 đến 640", code: "16" },
    { size: "≥ 14 µm", count: "hơn 40 đến 80", code: "13" },
  ];
  return (
    <FigureFrame caption="Số hạt đếm trong mỗi mililit dầu được quy đổi thành mã theo bảng ISO 4406.">
      <p className="text-center text-3xl font-extrabold tracking-wide text-blue-900">
        18<span className="text-slate-300">/</span>16<span className="text-slate-300">/</span>13
      </p>
      <div className="mt-3 space-y-2">
        {rows.map((r) => (
          <div key={r.size} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-xs sm:text-sm">
            <span className="font-semibold text-slate-900">{r.size}</span>
            <span className="text-slate-600">{r.count} hạt mỗi mL</span>
            <span className="rounded bg-blue-900 py-0.5 text-center font-bold text-white">{r.code}</span>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function NguonHatBan() {
  return (
    <CompareCards
      cards={[
        { title: "Từ bên ngoài", tone: "amber", points: ["Lỗ thông hơi bể dầu", "Phớt cần piston, phớt trục", "Nắp châm dầu mở, khi sửa chữa"] },
        { title: "Dầu mới, dụng cụ", tone: "slate", points: ["Dầu mới chưa đủ sạch", "Can, phễu để hở", "Dụng cụ dùng chung nhiều loại dầu"] },
        { title: "Sinh ra bên trong", tone: "red", points: ["Mạt mài mòn", "Cặn oxy hóa", "Vụn gioăng, ống mềm — mòn sinh hạt, hạt lại gây mòn"] },
      ]}
    />
  );
}

/* ---------- Bài 6 ---------- */

function MucCanhBao() {
  return (
    <CompareCards
      cards={[
        { title: "Bình thường", tone: "green", points: ["Tiếp tục vận hành", "Giữ chu kỳ lấy mẫu"] },
        {
          title: "Cần theo dõi",
          tone: "amber",
          points: ["Rút ngắn chu kỳ lấy mẫu", "Tìm và chặn nguồn nhiễm bẩn (thông hơi, phớt, cách châm dầu)", "Lọc dầu nếu cần"],
        },
        {
          title: "Nghiêm trọng",
          tone: "red",
          points: ["Lấy mẫu xác nhận nếu nghi mẫu sai", "Thay hoặc lọc dầu", "Kiểm tra máy: rung, nhiệt, nội soi; lên kế hoạch dừng máy"],
        },
      ]}
    />
  );
}

export const PHAN_TICH_FIGURES: Record<string, () => React.ReactNode> = {
  "ba-cau-hoi": BaCauHoi,
  "xu-huong": XuHuong,
  "vi-tri-lay-mau": ViTriLayMau,
  "do-nhot-tang-giam": DoNhotTangGiam,
  "nuoc-3-dang": Nuoc3Dang,
  "nhom-nguyen-to": NhomNguyenTo,
  "to-hop-nguyen-to": ToHopNguyenTo,
  "iso-4406": Iso4406,
  "nguon-hat-ban": NguonHatBan,
  "muc-canh-bao": MucCanhBao,
};
