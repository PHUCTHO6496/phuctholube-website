import {
  CalendarClock,
  Cog,
  Droplets,
  Layers,
  Lock,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
  Thermometer,
  UserCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { FigureFrame, FigureTile, SVG_WIDE } from "./Frame";

// Figures for the course "Nền tảng ma sát học và bôi trơn". Schematic, not to scale.

const SLATE = "#475569";
const LIGHT = "#cbd5e1";
const MID = "#94a3b8";
const OIL = "#f59e0b";

/* ---------- Bài 1: bề mặt nhấp nhô ---------- */

// Surface profiles sampled every 20 px; equal values (140) are the contact points.
const UPPER_EDGE = [122, 128, 124, 140, 126, 120, 130, 123, 118, 129, 140, 127, 121, 131, 124, 119, 140, 128, 122, 127];
const LOWER_EDGE = [158, 152, 156, 140, 154, 161, 150, 157, 163, 151, 140, 153, 160, 149, 158, 162, 140, 155, 160, 152];

function NhapNho() {
  const xs = UPPER_EDGE.map((_, i) => 40 + i * 20);
  const off = 20;
  const upper = ["40,40", "420,40", ...xs.map((x, i) => `${x},${UPPER_EDGE[i] + off}`).reverse()].join(" ");
  const lower = ["40,270", ...xs.map((x, i) => `${x},${LOWER_EDGE[i] + off}`), "420,270"].join(" ");
  const contacts = xs.filter((_, i) => UPPER_EDGE[i] === LOWER_EDGE[i]);
  return (
    <FigureFrame
      scroll
      caption="Bề mặt gia công tinh nhìn dưới kính hiển vi: hai chi tiết chỉ chạm nhau ở vài đỉnh nhấp nhô, nên áp suất tại các điểm đó rất lớn (sơ đồ minh họa)."
    >
      <svg viewBox="0 0 600 280" className={SVG_WIDE} role="img" aria-label="Hai bề mặt nhấp nhô chỉ chạm nhau ở vài đỉnh">
        <line x1="230" y1="4" x2="230" y2="30" stroke={SLATE} strokeWidth="2.5" />
        <polygon points="223,26 237,26 230,38" fill={SLATE} />
        <text x="242" y="22" fontSize="13" fill="#334155">Tải trọng</text>
        <polygon points={upper} fill={LIGHT} stroke={SLATE} strokeWidth="1.5" />
        <polygon points={lower} fill={MID} stroke={SLATE} strokeWidth="1.5" />
        {contacts.map((x) => (
          <circle key={x} cx={x} cy={160} r="7" fill="#ef4444" fillOpacity="0.35" stroke="#dc2626" strokeWidth="2.5" />
        ))}
        <text x="440" y="85" fontSize="13" fill="#334155">Chi tiết trên</text>
        <text x="440" y="245" fontSize="13" fill="#334155">Chi tiết dưới</text>
        <circle cx="447" cy="156" r="6" fill="#ef4444" fillOpacity="0.35" stroke="#dc2626" strokeWidth="2.5" />
        <text x="460" y="160" fontSize="13" fill="#b91c1c" fontWeight="bold">Điểm tiếp xúc thực</text>
        <text x="460" y="178" fontSize="12" fill="#64748b">rất nhỏ, áp suất rất lớn</text>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 1: các cơ chế mài mòn ---------- */

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={SLATE} strokeWidth="2" fill={SLATE}>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} />
      <polygon points={`${x2 - 8},${y - 4} ${x2},${y} ${x2 - 8},${y + 4}`} stroke="none" />
    </g>
  );
}

function Drop({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <path
      d={`M${x} ${y - r * 1.3} C ${x + r} ${y}, ${x + r} ${y + r}, ${x} ${y + r} C ${x - r} ${y + r}, ${x - r} ${y}, ${x} ${y - r * 1.3} Z`}
      fill="#3b82f6"
      fillOpacity="0.8"
    />
  );
}

const WEAR = [
  {
    title: "Mài mòn dính",
    text: "Đỉnh kim loại hàn dính rồi bị xé ra.",
    svg: (
      <>
        <path d="M0 0 H160 V32 H95 L80 46 L65 32 H0 Z" fill={LIGHT} stroke={SLATE} />
        <path d="M0 90 V58 H62 L80 46 L98 58 H160 V90 Z" fill={MID} stroke={SLATE} />
        <circle cx="80" cy="46" r="6" fill="#f97316" />
        <polygon points="106,48 115,43 119,50 110,55" fill="#f97316" />
        <Arrow x1={14} x2={56} y={16} />
      </>
    ),
  },
  {
    title: "Mài mòn hạt mài",
    text: "Hạt cứng kẹt giữa hai mặt, cày xước.",
    svg: (
      <>
        <rect x="0" y="0" width="160" height="34" fill={LIGHT} stroke={SLATE} />
        <rect x="0" y="56" width="160" height="34" fill={MID} stroke={SLATE} />
        {[62, 67, 72].map((y) => (
          <line key={y} x1="8" y1={y} x2="66" y2={y} stroke="#334155" strokeWidth="1.5" strokeDasharray="6 3" />
        ))}
        <circle cx="82" cy="45" r="10" fill="#1e293b" />
        <Arrow x1={14} x2={56} y={17} />
      </>
    ),
  },
  {
    title: "Mỏi bề mặt",
    text: "Tải lặp lại gây nứt ngầm rồi bong rỗ.",
    svg: (
      <>
        <path d="M0 90 V52 H118 Q128 64 138 52 H160 V90 Z" fill={MID} stroke={SLATE} />
        <circle cx="58" cy="32" r="20" fill={LIGHT} stroke={SLATE} strokeWidth="1.5" />
        <path d="M44 8 A 22 22 0 0 1 76 10" fill="none" stroke={SLATE} strokeWidth="2" />
        <polygon points="72,4 80,10 70,13" fill={SLATE} />
        <polyline points="86,64 98,70 108,65 116,71" fill="none" stroke="#dc2626" strokeWidth="2" />
      </>
    ),
  },
  {
    title: "Mài mòn ăn mòn",
    text: "Nước, axit tấn công bề mặt kim loại.",
    svg: (
      <>
        <rect x="0" y="54" width="160" height="36" fill={MID} stroke={SLATE} />
        <ellipse cx="40" cy="55" rx="14" ry="4" fill="#b45309" fillOpacity="0.8" />
        <ellipse cx="112" cy="55" rx="18" ry="5" fill="#b45309" fillOpacity="0.8" />
        <Drop x={60} y={30} />
        <Drop x={96} y={20} />
        <Drop x={128} y={34} r={6} />
      </>
    ),
  },
  {
    title: "Ăn mòn ma sát (fretting)",
    text: "Rung rất nhỏ ở mối ghép, bột nâu đỏ.",
    svg: (
      <>
        <rect x="16" y="22" width="128" height="22" fill={LIGHT} stroke={SLATE} />
        <rect x="16" y="46" width="128" height="22" fill={MID} stroke={SLATE} />
        <g stroke={SLATE} strokeWidth="2">
          <line x1="64" y1="11" x2="96" y2="11" />
        </g>
        <polygon points="62,11 70,7 70,15" fill={SLATE} />
        <polygon points="98,11 90,7 90,15" fill={SLATE} />
        {[30, 48, 70, 92, 116, 136].map((x) => (
          <circle key={x} cx={x} cy={45} r="2.2" fill="#9a3412" />
        ))}
        {[148, 152, 147].map((x, i) => (
          <circle key={i} cx={x} cy={50 + i * 6} r="2.2" fill="#9a3412" />
        ))}
      </>
    ),
  },
  {
    title: "Xâm thực",
    text: "Bọt khí vỡ sát bề mặt, rỗ như tổ ong.",
    svg: (
      <>
        <rect x="0" y="62" width="160" height="28" fill={MID} stroke={SLATE} />
        {[30, 60, 92, 124].map((x) => (
          <ellipse key={x} cx={x} cy="63" rx="5" ry="3" fill="#1e293b" />
        ))}
        <circle cx="36" cy="26" r="8" fill="none" stroke="#3b82f6" strokeWidth="2" />
        <circle cx="70" cy="38" r="6" fill="none" stroke="#3b82f6" strokeWidth="2" />
        <circle cx="104" cy="22" r="9" fill="none" stroke="#3b82f6" strokeWidth="2" />
        <path d="M118 48 l6 -6 l2 8 l8 -2 l-6 6 l6 6 l-8 -2 l-2 8 l-6 -6" fill="#60a5fa" />
      </>
    ),
  },
  {
    title: "Xói mòn",
    text: "Dòng chảy mang hạt rắn mài mép van.",
    svg: (
      <>
        <path d="M112 12 H160 V90 H112 V58 Q112 38 132 30 H112 Z" fill={MID} stroke={SLATE} />
        {[26, 44, 62].map((y) => (
          <g key={y}>
            <line x1="6" y1={y} x2="100" y2={y} stroke="#3b82f6" strokeWidth="2" />
            <polygon points={`${100},${y - 4} ${108},${y} ${100},${y + 4}`} fill="#3b82f6" />
          </g>
        ))}
        {[[30, 26], [62, 44], [84, 26], [48, 62], [90, 62]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#1e293b" />
        ))}
      </>
    ),
  },
];

function CoCheMaiMon() {
  return (
    <FigureFrame caption="Bảy cơ chế mài mòn thường gặp — nhận ra hình dạng hư hỏng giúp tìm đúng nguyên nhân (sơ đồ minh họa).">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {WEAR.map((w) => (
          <div key={w.title} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
            <svg viewBox="0 0 160 90" className="h-auto w-full rounded bg-white" aria-hidden>
              {w.svg}
            </svg>
            <p className="mt-2 text-sm font-semibold text-slate-900">{w.title}</p>
            <p className="text-xs leading-relaxed text-slate-600">{w.text}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 2: ba chế độ màng dầu ---------- */

function roughness(x: number, phase: number) {
  return 4 * Math.sin(x * 0.42 + phase) + 2.5 * Math.sin(x * 1.13 + phase * 2);
}

function FilmPanel({ ox, gap, title, lambda, tone }: { ox: number; gap: number; title: string; lambda: string; tone: string }) {
  const mid = 95;
  const xs = Array.from({ length: 61 }, (_, i) => i * 3);
  const contacts: number[] = [];
  const edges = xs.map((x) => {
    let top = mid - gap / 2 + roughness(x, 1);
    let bottom = mid + gap / 2 - roughness(x, 2.3);
    if (top >= bottom) {
      const m = (top + bottom) / 2;
      top = m;
      bottom = m;
      if (contacts.length === 0 || x - contacts[contacts.length - 1] > 9) contacts.push(x);
    }
    return { x: ox + x, top, bottom };
  });
  const upper = [`${ox},40`, `${ox + 180},40`, ...edges.map((e) => `${e.x},${e.top.toFixed(1)}`).reverse()].join(" ");
  const lower = [`${ox},150`, ...edges.map((e) => `${e.x},${e.bottom.toFixed(1)}`), `${ox + 180},150`].join(" ");
  return (
    <g>
      <text x={ox + 90} y="24" fontSize="14" textAnchor="middle" fill={tone} fontWeight="bold">
        {title}
      </text>
      <rect x={ox} y="60" width="180" height="70" fill={OIL} fillOpacity="0.5" />
      <polygon points={upper} fill={LIGHT} stroke={SLATE} />
      <polygon points={lower} fill={MID} stroke={SLATE} />
      {contacts.map((x) => {
        const e = edges[x / 3];
        return <circle key={x} cx={e.x} cy={e.top} r="4" fill="#ef4444" stroke="#b91c1c" />;
      })}
      <text x={ox + 90} y="176" fontSize="13" textAnchor="middle" fill="#334155">
        {lambda}
      </text>
    </g>
  );
}

function CheDoMangDau() {
  return (
    <FigureFrame
      scroll
      caption="Cùng hai bề mặt, màng dầu (màu cam) càng dày thì các đỉnh nhấp nhô (chấm đỏ) càng ít chạm nhau (sơ đồ minh họa)."
    >
      <svg viewBox="0 0 600 190" className={SVG_WIDE} role="img" aria-label="Ba chế độ bôi trơn: biên, hỗn hợp, màng dầu hoàn toàn">
        <FilmPanel ox={10} gap={2} title="Bôi trơn biên" lambda="λ < 1 · mài mòn cao" tone="#b91c1c" />
        <FilmPanel ox={210} gap={7} title="Bôi trơn hỗn hợp" lambda="λ khoảng 1 – 3" tone="#b45309" />
        <FilmPanel ox={410} gap={24} title="Màng dầu hoàn toàn" lambda="λ > 3 · ma sát thấp nhất" tone="#15803d" />
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 3: chức năng của dầu, 6 điều đúng ---------- */

function ChucNangDau() {
  const items = [
    { icon: <Layers className="h-5 w-5" />, title: "Giảm ma sát, mài mòn", text: "Màng dầu hoặc lớp phụ gia ngăn kim loại chạm nhau." },
    { icon: <Thermometer className="h-5 w-5" />, title: "Làm mát", text: "Mang nhiệt từ ổ, bánh răng ra két làm mát." },
    { icon: <Sparkles className="h-5 w-5" />, title: "Làm sạch", text: "Cuốn mạt, cặn về bộ lọc; giữ muội than lơ lửng." },
    { icon: <Lock className="h-5 w-5" />, title: "Làm kín", text: "Điền khe hở xéc-măng, khe bơm thủy lực." },
    { icon: <ShieldCheck className="h-5 w-5" />, title: "Chống gỉ, ăn mòn", text: "Phủ bề mặt, trung hòa axit." },
    { icon: <Cog className="h-5 w-5" />, title: "Truyền công suất", text: "Dầu thủy lực truyền lực; dầu hộp số tự động truyền mô-men." },
    { icon: <Zap className="h-5 w-5" />, title: "Cách điện", text: "Dầu máy biến áp vừa cách điện vừa tản nhiệt." },
  ];
  return (
    <FigureFrame>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((it) => (
          <FigureTile key={it.title} icon={it.icon} title={it.title}>
            {it.text}
          </FigureTile>
        ))}
      </div>
    </FigureFrame>
  );
}

function SauDieuDung() {
  const items = [
    { icon: <Package className="h-5 w-5" />, title: "Đúng sản phẩm", text: "Đúng loại, cấp độ nhớt, tiêu chuẩn nhà sản xuất yêu cầu." },
    { icon: <MapPin className="h-5 w-5" />, title: "Đúng vị trí", text: "Đúng điểm bôi trơn — không nhầm vú mỡ, nhầm bể dầu." },
    { icon: <Droplets className="h-5 w-5" />, title: "Đúng lượng", text: "Thiếu thì mòn; thừa thì nóng, tạo bọt, bung phớt." },
    { icon: <CalendarClock className="h-5 w-5" />, title: "Đúng thời điểm", text: "Theo lịch hoặc theo tình trạng, không để quá hạn." },
    { icon: <Wrench className="h-5 w-5" />, title: "Đúng phương pháp", text: "Dụng cụ sạch, dán nhãn riêng, lọc khi châm." },
    { icon: <UserCheck className="h-5 w-5" />, title: "Đúng người", text: "Người làm được đào tạo, hiểu vì sao phải làm vậy." },
  ];
  return (
    <FigureFrame>
      <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={it.title} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-white">{it.icon}</span>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {i + 1}. {it.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-600">Và luôn giữ dầu:</span>
        {["Sạch", "Mát", "Khô"].map((w) => (
          <span key={w} className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
            {w}
          </span>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 4: đọc cấp SAE ---------- */

function Sae15W40() {
  return (
    <FigureFrame scroll caption="Cách đọc cấp độ nhớt đa cấp của dầu động cơ (ví dụ 15W-40).">
      <svg viewBox="0 0 520 200" className={SVG_WIDE} role="img" aria-label="Cách đọc cấp độ nhớt 15W-40">
        <text x="255" y="74" fontSize="60" textAnchor="end" fill="#1e3a8a" fontWeight="bold">
          15W
        </text>
        <text x="272" y="74" fontSize="60" textAnchor="middle" fill="#94a3b8" fontWeight="bold">
          -
        </text>
        <text x="290" y="74" fontSize="60" fill="#b45309" fontWeight="bold">
          40
        </text>
        <path d="M140 92 V102 H254 V92" fill="none" stroke="#1e3a8a" strokeWidth="2.5" />
        <path d="M290 92 V102 H364 V92" fill="none" stroke="#b45309" strokeWidth="2.5" />
        <line x1="197" y1="102" x2="197" y2="116" stroke="#1e3a8a" strokeWidth="2.5" />
        <line x1="327" y1="102" x2="327" y2="116" stroke="#b45309" strokeWidth="2.5" />
        <text x="150" y="136" fontSize="14" textAnchor="middle" fill="#1e3a8a" fontWeight="bold">
          Khi lạnh (W = winter)
        </text>
        <text x="150" y="156" fontSize="13" textAnchor="middle" fill="#334155">
          Số càng nhỏ: khởi động
        </text>
        <text x="150" y="174" fontSize="13" textAnchor="middle" fill="#334155">
          và bơm dầu càng dễ
        </text>
        <text x="380" y="136" fontSize="14" textAnchor="middle" fill="#b45309" fontWeight="bold">
          Khi nóng (khoảng 100°C)
        </text>
        <text x="380" y="156" fontSize="13" textAnchor="middle" fill="#334155">
          Độ nhớt ở nhiệt độ
        </text>
        <text x="380" y="174" fontSize="13" textAnchor="middle" fill="#334155">
          vận hành của động cơ
        </text>
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 5: thành phần dầu, nhóm dầu gốc ---------- */

function ThanhPhanDau() {
  const rows = [
    { name: "Dầu tuabin", base: 99, label: "phụ gia dưới 1%" },
    { name: "Dầu động cơ diesel", base: 75, label: "phụ gia khoảng 20 – 30%" },
  ];
  return (
    <FigureFrame caption="Ví dụ tỷ lệ dầu gốc và phụ gia — hai loại dầu cùng dầu gốc có thể khác nhau chủ yếu ở gói phụ gia.">
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-slate-900">{r.name}</span>
              <span className="text-slate-500">{r.label}</span>
            </div>
            <div className="mt-1 flex h-7 overflow-hidden rounded-md text-xs font-semibold">
              <div className="flex items-center bg-blue-900 px-2 text-white" style={{ width: `${r.base}%` }}>
                Dầu gốc
              </div>
              <div className="flex flex-1 items-center justify-center bg-amber-400 text-amber-950">
                {r.base < 90 ? "Phụ gia" : ""}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-4 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-blue-900" /> Dầu gốc
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-amber-400" /> Phụ gia
        </span>
      </div>
    </FigureFrame>
  );
}

function NhomDauGoc() {
  const groups = [
    { name: "Nhóm I", kind: "Khoáng, tinh chế bằng dung môi", rows: ["No < 90% hoặc S > 0,03%", "VI 80 – 119"], color: "bg-slate-500" },
    { name: "Nhóm II", kind: "Khoáng, xử lý bằng hydro", rows: ["No ≥ 90%, S ≤ 0,03%", "VI 80 – 119"], color: "bg-slate-600" },
    { name: "Nhóm III", kind: "Khoáng, xử lý hydro sâu", rows: ["No ≥ 90%, S ≤ 0,03%", "VI ≥ 120", "Hay được bán dưới tên \"công nghệ tổng hợp\""], color: "bg-blue-700" },
    { name: "Nhóm IV", kind: "Tổng hợp PAO", rows: ["Bền nhiệt, VI cao", "Chảy tốt khi lạnh"], color: "bg-blue-900" },
    { name: "Nhóm V", kind: "Các loại còn lại", rows: ["Ester, PAG, naphthenic", "dầu gốc thực vật…"], color: "bg-amber-600" },
  ];
  return (
    <FigureFrame caption="Năm nhóm dầu gốc theo API. No: hàm lượng hydrocarbon no; S: lưu huỳnh; VI: chỉ số độ nhớt.">
      <p className="mb-2 text-xs font-semibold text-slate-500">Nhóm I → III (dầu khoáng): tinh chế càng sâu, dầu càng sạch và bền. Nhóm IV, V: dầu tổng hợp và các loại khác.</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {groups.map((g) => (
          <div key={g.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <p className={`${g.color} px-3 py-1.5 text-sm font-bold text-white`}>{g.name}</p>
            <div className="space-y-1 p-3 text-xs text-slate-600">
              <p className="font-semibold text-slate-900">{g.kind}</p>
              {g.rows.map((r) => (
                <p key={r}>{r}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 6: tách nước, đọc TDS ---------- */

function Cylinder({ x, oil, emulsion, water, title, tone }: { x: number; oil: number; emulsion: number; water: number; title: string; tone: string }) {
  const k = 2; // px per ml, 80 ml in total
  const bottom = 210;
  const wH = water * k;
  const eH = emulsion * k;
  const oH = oil * k;
  return (
    <g>
      <text x={x + 30} y="22" fontSize="14" textAnchor="middle" fill={tone} fontWeight="bold">
        {title}
      </text>
      <rect x={x} y={bottom - wH} width="60" height={wH} fill="#60a5fa" fillOpacity="0.75" />
      {eH > 0 && <rect x={x} y={bottom - wH - eH} width="60" height={eH} fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3 2" />}
      <rect x={x} y={bottom - wH - eH - oH} width="60" height={oH} fill={OIL} fillOpacity="0.7" />
      <path d={`M${x} 40 V${bottom} H${x + 60} V40`} fill="none" stroke={SLATE} strokeWidth="2.5" />
      <text x={x + 72} y={bottom - wH - eH - oH / 2 + 5} fontSize="13" fill="#92400e">
        Dầu {oil} ml
      </text>
      <text x={x + 72} y={bottom - wH - eH / 2 + 5} fontSize="13" fill="#475569">
        Nhũ {emulsion} ml
      </text>
      <text x={x + 72} y={bottom - wH / 2 + 5} fontSize="13" fill="#1d4ed8">
        Nước {water} ml
      </text>
    </g>
  );
}

function TachNuoc() {
  return (
    <FigureFrame
      scroll
      caption="Phép thử tách nước: khuấy 40 ml dầu với 40 ml nước rồi để lắng. Kết quả ghi theo thứ tự dầu – nước – nhũ (thời gian)."
    >
      <svg viewBox="0 0 560 250" className={SVG_WIDE} role="img" aria-label="So sánh dầu tách nước tốt và tách nước kém">
        <Cylinder x={60} oil={40} emulsion={0} water={40} title="Tách tốt" tone="#15803d" />
        <Cylinder x={330} oil={38} emulsion={5} water={37} title="Tách kém" tone="#b91c1c" />
        <text x="110" y="238" fontSize="14" textAnchor="middle" fill="#0f172a" fontWeight="bold">
          40-40-0 (15 phút)
        </text>
        <text x="380" y="238" fontSize="14" textAnchor="middle" fill="#0f172a" fontWeight="bold">
          38-37-5 (30 phút)
        </text>
      </svg>
    </FigureFrame>
  );
}

const TDS_ROWS = [
  { name: "Cấp độ nhớt ISO", method: "", value: "46", meaning: "Khớp với yêu cầu của thiết bị", key: true },
  { name: "Độ nhớt động học ở 40°C, mm²/s", method: "ASTM D445", value: "46", meaning: "Mốc so sánh khi phân tích dầu", key: true },
  { name: "Độ nhớt động học ở 100°C, mm²/s", method: "ASTM D445", value: "6,8", meaning: "" },
  { name: "Chỉ số độ nhớt", method: "ASTM D2270", value: "100", meaning: "Độ nhớt ổn định theo nhiệt độ" },
  { name: "Tỷ trọng ở 15°C, kg/L", method: "ASTM D4052", value: "0,87", meaning: "Quy đổi lít ↔ kg" },
  { name: "Điểm chớp cháy cốc hở, °C", method: "ASTM D92", value: "220", meaning: "An toàn cháy nổ — không phải nhiệt độ làm việc" },
  { name: "Điểm đông đặc, °C", method: "ASTM D97", value: "-27", meaning: "Khả năng chảy khi lạnh" },
  { name: "Tách nước", method: "ASTM D1401", value: "40-40-0 (15)", meaning: "Tách nước nhanh, hoàn toàn", key: true },
  { name: "Tạo bọt (chu kỳ I), ml", method: "ASTM D892", value: "20/0", meaning: "Càng nhỏ càng tốt" },
];

function DocTds() {
  return (
    <FigureFrame scroll caption="Số liệu minh họa của một dầu thủy lực ISO VG 46 điển hình, không phải của sản phẩm cụ thể nào.">
      <table className="w-full min-w-[520px] border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-100 text-slate-700">
            <th className="px-3 py-2 font-semibold">Chỉ tiêu</th>
            <th className="px-3 py-2 font-semibold">Phương pháp</th>
            <th className="px-3 py-2 font-semibold">Giá trị điển hình</th>
            <th className="px-3 py-2 font-semibold">Ý nghĩa</th>
          </tr>
        </thead>
        <tbody>
          {TDS_ROWS.map((r) => (
            <tr key={r.name} className={r.key ? "bg-amber-50" : "border-t border-slate-100"}>
              <td className="px-3 py-2 font-medium text-slate-900">{r.name}</td>
              <td className="px-3 py-2 text-slate-500">{r.method || "—"}</td>
              <td className="px-3 py-2 font-semibold text-blue-900">{r.value}</td>
              <td className="px-3 py-2 text-slate-600">{r.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </FigureFrame>
  );
}

export const NEN_TANG_FIGURES: Record<string, () => React.ReactNode> = {
  "nhap-nho": NhapNho,
  "co-che-mai-mon": CoCheMaiMon,
  "che-do-mang-dau": CheDoMangDau,
  "chuc-nang-dau": ChucNangDau,
  "sau-dieu-dung": SauDieuDung,
  "sae-15w40": Sae15W40,
  "thanh-phan-dau": ThanhPhanDau,
  "nhom-dau-goc": NhomDauGoc,
  "tach-nuoc": TachNuoc,
  "doc-tds": DocTds,
};
