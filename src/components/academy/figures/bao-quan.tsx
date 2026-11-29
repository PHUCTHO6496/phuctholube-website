import {
  ArrowRight,
  BadgeCheck,
  Ban,
  Check,
  Cylinder,
  Droplet,
  Droplets,
  FileCheck,
  Package,
  Snowflake,
  Sparkles,
  Tag,
  Thermometer,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CompareCards, FigureFrame, StepList, SVG_WIDE, TileGrid } from "./Frame";

// Figures for the course "Bảo quản và quản lý dầu nhớt tại xưởng". Schematic, not to scale.

const SLATE = "#475569";

/* ---------- Bài 1 ---------- */

function RuiRoKho() {
  return (
    <TileGrid
      items={[
        { icon: <Droplets className="h-5 w-5" />, tone: "blue", title: "Nước lọt vào", text: "Phuy để ngoài trời \"thở\" theo nhiệt độ, hút nước mưa đọng trên nắp." },
        { icon: <Wind className="h-5 w-5" />, tone: "slate", title: "Bụi bẩn", text: "Thùng mở nắp, dụng cụ rót bẩn, phễu dùng chung." },
        { icon: <Tag className="h-5 w-5" />, tone: "amber", title: "Nhầm loại dầu", text: "Bao bì giống nhau, nhãn mờ, can không ghi tên." },
        { icon: <Thermometer className="h-5 w-5" />, tone: "red", title: "Biến chất", text: "Nắng chiếu, nhiệt độ cao kéo dài, để quá lâu." },
        { icon: <Package className="h-5 w-5" />, tone: "slate", title: "Bao bì hỏng", text: "Phuy móp, rò rỉ, nắp không kín." },
      ]}
    />
  );
}

function BonNguyenTac() {
  const items = [
    { icon: <Sparkles className="h-6 w-6" />, title: "Sạch", text: "Không bụi bẩn từ kho đến máy", tone: "bg-blue-50 text-blue-900" },
    { icon: <Droplet className="h-6 w-6" />, title: "Khô", text: "Không để nước, hơi ẩm lọt vào", tone: "bg-sky-50 text-sky-800" },
    { icon: <Snowflake className="h-6 w-6" />, title: "Mát", text: "Tránh nắng, nhiệt độ cao", tone: "bg-emerald-50 text-emerald-700" },
    { icon: <Tag className="h-6 w-6" />, title: "Đúng loại", text: "Nhận biết rõ, không thể dùng nhầm", tone: "bg-amber-50 text-amber-700" },
  ];
  return (
    <FigureFrame>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className={cn("rounded-lg p-4 text-center", it.tone)}>
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white">{it.icon}</span>
            <p className="mt-2 text-base font-bold">{it.title}</p>
            <p className="mt-1 text-xs text-slate-600">{it.text}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 2 ---------- */

function Drum({ x, y, w = 46, h = 64 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
      <line x1={x} y1={y + h / 3} x2={x + w} y2={y + h / 3} stroke="#1e3a8a" strokeWidth="2" />
      <line x1={x} y1={y + (2 * h) / 3} x2={x + w} y2={y + (2 * h) / 3} stroke="#1e3a8a" strokeWidth="2" />
    </g>
  );
}

function DoPhuy() {
  return (
    <FigureFrame scroll caption="Một phuy 209 lít đầy dầu nặng khoảng 200 kg — rơi từ thùng xe có thể nứt mối hàn, rò rỉ và gây tai nạn.">
      <svg viewBox="0 0 600 230" className={SVG_WIDE} role="img" aria-label="Dỡ phuy dầu: sai và đúng">
        <text x="150" y="22" fontSize="15" textAnchor="middle" fill="#b91c1c" fontWeight="bold">Sai: thả phuy từ xe xuống</text>
        <rect x="20" y="88" width="120" height="16" fill="#64748b" />
        <circle cx="45" cy="118" r="14" fill="#334155" />
        <circle cx="115" cy="118" r="14" fill="#334155" />
        <g transform="rotate(18 190 130)">
          <Drum x={168} y={100} />
        </g>
        {[0, 1, 2].map((i) => (
          <line key={i} x1={150 + i * 12} y1={86 - i * 4} x2={158 + i * 12} y2={70 - i * 4} stroke="#94a3b8" strokeWidth="2" />
        ))}
        <line x1="10" y1="200" x2="290" y2="200" stroke={SLATE} strokeWidth="2" />
        <path d="M190 196 l-10 -10 M200 194 l0 -14 M210 196 l10 -10" stroke="#ef4444" strokeWidth="2.5" />
        <circle cx="262" cy="48" r="16" fill="#fee2e2" />
        <path d="M254 40 l16 16 M270 40 l-16 16" stroke="#b91c1c" strokeWidth="3" />
        <line x1="300" y1="30" x2="300" y2="210" stroke="#e2e8f0" strokeWidth="2" />
        <text x="450" y="22" fontSize="15" textAnchor="middle" fill="#15803d" fontWeight="bold">Đúng: dùng bàn nâng, xe nâng</text>
        <rect x="350" y="88" width="120" height="16" fill="#64748b" />
        <circle cx="375" cy="118" r="14" fill="#334155" />
        <circle cx="445" cy="118" r="14" fill="#334155" />
        <rect x="478" y="96" width="90" height="10" fill="#94a3b8" stroke={SLATE} />
        <Drum x={500} y={32} />
        <path d="M486 106 L560 194 M560 106 L486 194" stroke={SLATE} strokeWidth="3" />
        <rect x="478" y="194" width="90" height="6" fill={SLATE} />
        <line x1="340" y1="200" x2="590" y2="200" stroke={SLATE} strokeWidth="2" />
        <circle cx="378" cy="48" r="16" fill="#dcfce7" />
        <path d="M370 48 l6 6 l11 -12" fill="none" stroke="#15803d" strokeWidth="3" />
      </svg>
    </FigureFrame>
  );
}

function KiemTraNhanHang() {
  const items = [
    "Phiếu giao hàng, hóa đơn khớp đơn đặt hàng: tên sản phẩm, quy cách, số lượng",
    "Tên sản phẩm và cấp độ nhớt trên từng bao bì — nhiều loại chỉ khác một con số (46 / 68)",
    "Số lô, ngày sản xuất đọc được; ghi lại để truy xuất",
    "Niêm phong nắp còn nguyên",
    "Bao bì không móp nặng, không rò rỉ, không gỉ",
  ];
  return (
    <FigureFrame>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
        <FileCheck className="h-5 w-5 text-blue-900" /> Danh sách kiểm tra khi nhận hàng
      </p>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-emerald-600 text-emerald-700">
              <Check className="h-3.5 w-3.5" />
            </span>
            {it}
          </li>
        ))}
      </ul>
    </FigureFrame>
  );
}

/* ---------- Bài 3 ---------- */

function DrumTop({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.5" />;
}

function Extinguisher({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6} y={y - 12} width="12" height="22" rx="4" fill="#dc2626" />
      <rect x={x - 3} y={y - 17} width="6" height="5" fill="#7f1d1d" />
    </g>
  );
}

function KhoDau() {
  const newDrums = [0, 1, 2, 3, 4].flatMap((c) => [0, 1].map((r) => [70 + c * 34, 68 + r * 30]));
  return (
    <FigureFrame scroll caption="Mặt bằng gợi ý của một kho dầu nhỏ, nhìn từ trên xuống (sơ đồ minh họa).">
      <svg viewBox="0 0 600 310" className={SVG_WIDE} role="img" aria-label="Mặt bằng kho dầu nhỏ">
        <rect x="14" y="14" width="572" height="282" rx="6" fill="#f8fafc" stroke={SLATE} strokeWidth="3" />
        <rect x="560" y="120" width="26" height="70" fill="#f8fafc" />
        <text x="574" y="160" fontSize="12" textAnchor="middle" fill={SLATE} transform="rotate(90 574 160)">Cửa</text>

        <rect x="40" y="36" width="210" height="112" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="2" strokeDasharray="7 4" />
        {newDrums.map(([x, y]) => (
          <DrumTop key={`${x}-${y}`} x={x} y={y} />
        ))}
        <text x="145" y="134" fontSize="13" textAnchor="middle" fill="#0f172a" fontWeight="bold">Dầu mới (trên pallet)</text>

        <rect x="270" y="36" width="150" height="112" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="2" strokeDasharray="7 4" />
        {[0, 1, 2].map((c) => (
          <DrumTop key={c} x={300 + c * 45} y={72} r={13} />
        ))}
        {[0, 1, 2].map((c) => (
          <rect key={c} x={296 + c * 45} y={52} width="8" height="12" fill="#334155" />
        ))}
        <text x="345" y="112" fontSize="13" textAnchor="middle" fill="#0f172a" fontWeight="bold">Đang dùng</text>
        <text x="345" y="130" fontSize="12" textAnchor="middle" fill="#475569">có bơm, dán mã từng loại</text>

        <rect x="440" y="36" width="110" height="112" rx="6" fill="#ffffff" stroke="#94a3b8" />
        {[0, 1, 2].map((r) => (
          <rect key={r} x="452" y={50 + r * 26} width="86" height="16" rx="2" fill="#cbd5e1" />
        ))}
        <text x="495" y="134" fontSize="12" textAnchor="middle" fill="#0f172a" fontWeight="bold">Kệ can, xô, mỡ</text>

        <rect x="40" y="162" width="510" height="42" fill="#e2e8f0" />
        <text x="295" y="188" fontSize="13" textAnchor="middle" fill="#334155">Lối đi xe nâng →</text>

        <rect x="40" y="218" width="170" height="62" rx="6" fill="#fef2f2" stroke="#d97706" strokeWidth="2" strokeDasharray="7 4" />
        <DrumTop x={66} y={249} r={12} />
        <text x="138" y="246" fontSize="13" textAnchor="middle" fill="#b91c1c" fontWeight="bold">Dầu thải</text>
        <text x="138" y="266" fontSize="12" textAnchor="middle" fill="#475569">thùng kín, có nhãn</text>

        <rect x="228" y="218" width="150" height="62" rx="6" fill="#ffffff" stroke="#94a3b8" />
        <text x="303" y="246" fontSize="12" textAnchor="middle" fill="#0f172a" fontWeight="bold">Vật liệu thấm hút</text>
        <text x="303" y="264" fontSize="12" textAnchor="middle" fill="#475569">cát, tấm thấm dầu</text>

        <rect x="396" y="218" width="154" height="62" rx="6" fill="#ffffff" stroke="#94a3b8" />
        <Extinguisher x={414} y={252} />
        <text x="488" y="246" fontSize="12" textAnchor="middle" fill="#0f172a" fontWeight="bold">Bình chữa cháy</text>
        <text x="488" y="264" fontSize="12" textAnchor="middle" fill="#475569">phiếu an toàn (SDS)</text>

      </svg>
      <p className="mt-2 flex items-center gap-2 text-xs text-slate-600">
        <span className="inline-block h-0 w-6 border-t-2 border-dashed border-amber-600" /> Gờ bao, khay hứng chống tràn dầu
      </p>
    </FigureFrame>
  );
}

/* ---------- Bài 4 ---------- */

function Fifo() {
  const lots = [
    { date: "05/09", note: "Lấy trước", tone: "border-emerald-500 bg-emerald-50 text-emerald-800" },
    { date: "12/10", note: "", tone: "border-slate-200 bg-white text-slate-700" },
    { date: "20/11", note: "Mới nhận — xếp sau", tone: "border-slate-200 bg-white text-slate-700" },
  ];
  return (
    <FigureFrame caption="Ghi ngày nhận lên từng bao bì; lô cũ đặt ở chỗ dễ lấy trước.">
      <div className="flex flex-wrap items-stretch gap-2">
        {lots.map((l, i) => (
          <div key={l.date} className="flex items-center gap-2">
            <div className={cn("flex min-w-28 flex-col items-center rounded-lg border-2 px-4 py-3", l.tone)}>
              <Cylinder className="h-7 w-7" />
              <span className="mt-1 text-sm font-bold">Nhận {l.date}</span>
              {l.note && <span className="text-xs">{l.note}</span>}
            </div>
            {i < lots.length - 1 && <ArrowRight className="h-5 w-5 rotate-180 text-slate-400" />}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-500">← Thứ tự cấp phát</p>
    </FigureFrame>
  );
}

function TonKho() {
  return (
    <FigureFrame caption="Mức tồn tối thiểu của mỗi loại dầu — dưới mức này thì đặt hàng.">
      <div className="flex h-12 overflow-hidden rounded-lg text-xs font-semibold sm:text-sm">
        <div className="flex w-3/5 items-center justify-center bg-blue-900 px-2 text-center text-white">
          Lượng dùng trong thời gian chờ giao hàng
        </div>
        <div className="flex flex-1 items-center justify-center bg-amber-400 px-2 text-center text-amber-950">
          Dự phòng
        </div>
      </div>
      <div className="mt-2 flex justify-between text-xs text-slate-600">
        <span>0</span>
        <span className="font-semibold text-slate-900">= Mức tồn tối thiểu</span>
      </div>
      <p className="mt-3 text-xs text-slate-600">
        Dự phòng nên đủ cho một lần thay dầu của thiết bị lớn nhất dùng loại dầu đó.
      </p>
    </FigureFrame>
  );
}

/* ---------- Bài 5 ---------- */

function CodeLabel({ code, shape }: { code: string; shape: "triangle" | "circle" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-900">
      {shape === "triangle" ? (
        <span className="h-0 w-0 border-x-[7px] border-b-[12px] border-x-transparent border-b-blue-600" />
      ) : (
        <span className="h-3 w-3 rounded-full bg-red-600" />
      )}
      {code}
    </span>
  );
}

function MaNhanBiet() {
  const rows = [
    { code: "TL46", name: "Dầu thủy lực ISO VG 46", shape: "triangle" as const },
    { code: "BR220", name: "Dầu bánh răng ISO VG 220", shape: "circle" as const },
  ];
  const stops = ["Phuy, bồn chứa", "Can châm, súng mỡ", "Điểm châm trên máy"];
  return (
    <FigureFrame caption="Người châm dầu chỉ cần so mã trên dụng cụ với mã trên máy — không phải nhớ tên sản phẩm (mã và màu là ví dụ).">
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.code} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-500">{r.name}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {stops.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-2">
                    <span className="text-xs text-slate-600">{s}</span>
                    <CodeLabel code={r.code} shape={r.shape} />
                  </div>
                  {i < stops.length - 1 && <ArrowRight className="h-4 w-4 text-slate-400" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function DungCuCham() {
  return (
    <CompareCards
      cards={[
        {
          title: "Nên dùng",
          tone: "green",
          icon: <BadgeCheck className="h-4 w-4" />,
          points: [
            "Bình châm kín có nắp và vòi, mỗi bình một loại dầu, dán nhãn",
            "Bơm chuyên dụng cho từng loại dầu",
            "Xe lọc, khớp nối nhanh để châm kín cho hệ thủy lực",
          ],
        },
        {
          title: "Không dùng",
          tone: "red",
          icon: <Ban className="h-4 w-4" />,
          points: ["Xô hở", "Phễu dùng chung cho nhiều loại dầu", "Chai nước giải khát, can không nhãn", "Nghiêng phuy để rót"],
        },
      ]}
    />
  );
}

/* ---------- Bài 6 ---------- */

function DauThai() {
  return (
    <StepList
      caption="Dầu nhớt thải thuộc danh mục chất thải nguy hại — thực hiện theo quy định hiện hành."
      steps={[
        { title: "Thu gom riêng", text: "Không trộn với dung môi, nhiên liệu, nước làm mát hoặc rác." },
        { title: "Chứa trong thùng kín, có nhãn", text: "Đặt trong khu vực có gờ bao, khay hứng." },
        { title: "Chuyển giao cho đơn vị có giấy phép", text: "Đơn vị được cấp phép xử lý chất thải nguy hại." },
        { title: "Lưu chứng từ chuyển giao", text: "Làm cơ sở khi cơ quan quản lý kiểm tra." },
      ]}
    />
  );
}

export const BAO_QUAN_FIGURES: Record<string, () => React.ReactNode> = {
  "rui-ro-kho": RuiRoKho,
  "bon-nguyen-tac": BonNguyenTac,
  "do-phuy": DoPhuy,
  "kiem-tra-nhan-hang": KiemTraNhanHang,
  "kho-dau": KhoDau,
  fifo: Fifo,
  "ton-kho": TonKho,
  "ma-nhan-biet": MaNhanBiet,
  "dung-cu-cham": DungCuCham,
  "dau-thai": DauThai,
};
