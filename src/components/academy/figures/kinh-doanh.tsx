import { Bike, Check, ClipboardCheck, Cog, FileCheck, FileText, Gauge, Receipt, Recycle, Search, Thermometer, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { CompareCards, FigureFrame, StepList, SVG_WIDE, TileGrid } from "./Frame";

// Figures for the course "Kiến thức kinh doanh dầu nhờn cho đại lý và cửa hàng".
// Labels and product names are generic examples, not real products.

const SLATE = "#475569";

/* ---------- Bài 1 ---------- */

function NhanDauDongCo() {
  const layers = [
    { value: "SAE 10W-40", title: "Cấp độ nhớt", text: "Dầu đặc hay loãng, khi lạnh và khi nóng.", tone: "border-blue-300 bg-blue-50 text-blue-900" },
    { value: "API SP · JASO MA2", title: "Cấp chất lượng", text: "Dầu đạt các phép thử chống mài mòn, cặn bẩn, oxy hóa ở mức nào.", tone: "border-amber-300 bg-amber-50 text-amber-800" },
    { value: "Phê duyệt: [hãng xe] …", title: "Phê duyệt của hãng", text: "Hãng xe, hãng động cơ đã thử và cho phép dùng.", tone: "border-emerald-300 bg-emerald-50 text-emerald-800" },
  ];
  return (
    <FigureFrame caption="Ba lớp thông tin trên nhãn dầu động cơ (nhãn minh họa). Thiếu một lớp mà xe yêu cầu là sản phẩm sai.">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[13rem_1fr]">
        <div className="rounded-xl border-2 border-slate-300 bg-slate-900 p-4 text-center text-white">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Dầu động cơ xe máy 4 thì</p>
          <p className="mt-1 text-lg font-extrabold">Sản phẩm X</p>
          <div className="mt-3 space-y-1.5 text-sm font-bold">
            <p className="rounded bg-blue-500/30 py-1">SAE 10W-40</p>
            <p className="rounded bg-amber-500/30 py-1">API SP · JASO MA2</p>
            <p className="rounded bg-emerald-500/30 py-1 text-xs">Phê duyệt: [hãng xe] …</p>
          </div>
          <p className="mt-3 text-[11px] text-slate-400">1 lít</p>
        </div>
        <div className="space-y-2">
          {layers.map((l, i) => (
            <div key={l.title} className={cn("rounded-lg border p-3", l.tone)}>
              <p className="text-sm font-bold">
                {i + 1}. {l.title} <span className="font-mono text-xs font-semibold opacity-80">— {l.value}</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-700">{l.text}</p>
            </div>
          ))}
        </div>
      </div>
    </FigureFrame>
  );
}

function AceaNhom() {
  return (
    <CompareCards
      cards={[
        { title: "ACEA A/B", tone: "blue", points: ["Động cơ xăng và diesel xe con"] },
        { title: "ACEA C", tone: "green", points: ["Tương thích lọc muội than (DPF), bộ xúc tác", "Tro sulphat, phốt pho, lưu huỳnh thấp"] },
        { title: "ACEA E", tone: "slate", points: ["Diesel hạng nặng: xe tải, xe khách, máy công trình"] },
      ]}
    />
  );
}

function JasoMaMb() {
  return (
    <CompareCards
      caption="Dầu ô tô có phụ gia giảm ma sát có thể làm ly hợp ướt của xe máy bị trượt."
      cards={[
        {
          title: "JASO MA, MA1, MA2",
          tone: "blue",
          icon: <Bike className="h-4 w-4" />,
          points: ["Xe số, xe côn tay 4 thì", "Ly hợp ngâm trong dầu động cơ (ly hợp ướt)", "Dầu giữ đủ ma sát để ly hợp không trượt"],
        },
        {
          title: "JASO MB",
          tone: "amber",
          icon: <Bike className="h-4 w-4" />,
          points: ["Xe tay ga", "Ly hợp không ngâm trong dầu động cơ", "Dầu có thể ma sát thấp hơn để tiết kiệm nhiên liệu"],
        },
      ]}
    />
  );
}

/* ---------- Bài 2 ---------- */

function Din51825() {
  const parts = [
    { code: "K", text: "Mỡ cho ổ lăn, ổ trượt, bề mặt trượt", tone: "bg-blue-900" },
    { code: "P", text: "Có phụ gia cực áp (EP)", tone: "bg-red-600" },
    { code: "2", text: "Cấp độ đặc NLGI 2", tone: "bg-amber-500" },
    { code: "K", text: "Làm việc tới khoảng 120°C", tone: "bg-emerald-600" },
    { code: "-30", text: "Thấp nhất -30°C", tone: "bg-sky-600" },
  ];
  return (
    <FigureFrame caption="Giải mã ký hiệu mỡ theo DIN 51825 (ví dụ KP2K-30).">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {parts.map((p, i) => (
          <div key={i} className="flex flex-col items-center rounded-lg border border-slate-200 bg-white p-2 text-center">
            <span className={cn("flex h-12 min-w-12 items-center justify-center rounded-lg px-2 text-2xl font-extrabold text-white", p.tone)}>
              {p.code}
            </span>
            <span className="mt-2 text-xs leading-snug text-slate-700">{p.text}</span>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function ThuyLucHlHlpHvlp() {
  const steps = [
    { code: "HL", add: "Chống gỉ, chống oxy hóa" },
    { code: "HLP", add: "+ chống mài mòn" },
    { code: "HVLP", add: "+ chỉ số độ nhớt cao (dải nhiệt độ rộng)" },
  ];
  return (
    <FigureFrame caption="Phân loại dầu thủy lực theo DIN 51524: mỗi bậc có thêm một tính năng so với bậc trước.">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        {steps.map((s, i) => (
          <div
            key={s.code}
            className="flex-1 rounded-lg bg-blue-900 p-3 text-white"
            style={{ opacity: 0.7 + i * 0.15 }}
          >
            <p className="text-xl font-extrabold">{s.code}</p>
            <p className="mt-1 text-xs text-blue-100">{s.add}</p>
            <div className="sm:block" style={{ height: `${i * 14}px` }} />
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/* ---------- Bài 3 ---------- */

function CauHoiTuVan() {
  return (
    <TileGrid
      items={[
        { icon: <Cog className="h-5 w-5" />, tone: "blue", title: "Thiết bị gì?", text: "Loại máy, hãng, model, năm sản xuất." },
        { icon: <FileText className="h-5 w-5" />, tone: "blue", title: "Nhà sản xuất yêu cầu gì?", text: "Cấp độ nhớt, cấp chất lượng, phê duyệt — xin ảnh sổ tay hoặc nhãn trên máy." },
        { icon: <Thermometer className="h-5 w-5" />, tone: "amber", title: "Điều kiện làm việc?", text: "Tải, nhiệt độ, bụi, chạy liên tục hay ngắt quãng, số giờ mỗi năm." },
        { icon: <TriangleAlert className="h-5 w-5" />, tone: "red", title: "Đang dùng dầu gì, có vấn đề gì?", text: "Hao dầu, nóng, ồn, tạo bọt, khó khởi động, phải thay sớm." },
        { icon: <Gauge className="h-5 w-5" />, tone: "slate", title: "Chu kỳ thay và lượng dùng?", text: "Để đề xuất chu kỳ và bao bì phù hợp (can, xô, phuy)." },
      ]}
    />
  );
}

function QuyTrinhChonDau() {
  return (
    <StepList
      steps={[
        { title: "Lấy yêu cầu của nhà sản xuất thiết bị", text: "Không bắt đầu từ sản phẩm đang có sẵn trong kho." },
        { title: "Lọc các sản phẩm đạt yêu cầu", text: "Cùng hoặc cao hơn cấp chất lượng, có phê duyệt bắt buộc." },
        { title: "Khớp cấp độ nhớt", text: "Đúng cấp nhà sản xuất chỉ định cho điều kiện của khách." },
        { title: "Xét điều kiện thực tế, trường hợp đặc biệt", text: "Tải, nhiệt độ, bụi; bộ lọc muội than, bánh vít đồng, thực phẩm, dầu PAG…" },
        { title: "Đề xuất bằng văn bản", text: "Sản phẩm, tiêu chuẩn đáp ứng và lý do." },
      ]}
    />
  );
}

/* ---------- Bài 4 ---------- */

function TieuChiTuongDuong() {
  const items = [
    "Cùng nhóm ứng dụng và tiêu chuẩn chính (ví dụ cùng DIN 51524 HLP, cùng API CK-4)",
    "Cùng cấp độ nhớt",
    "Cùng loại dầu gốc: khoáng, PAO, ester, PAG…",
    "Cùng hệ phụ gia chính: có kẽm hay không kẽm, có EP hay không",
    "Đạt những phê duyệt mà thiết bị bắt buộc",
  ];
  return (
    <FigureFrame caption="Đủ cả năm tiêu chí mới nên coi là tương đương — và vẫn kiểm tra lại bảng thông số kỹ thuật.">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
        <ClipboardCheck className="h-5 w-5 text-blue-900" /> Hai sản phẩm tương đương khi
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

/* ---------- Bài 5 ---------- */

function Callout({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="12" fill="#dc2626" />
      <text x={x} y={y + 5} fontSize="13" textAnchor="middle" fill="#fff" fontWeight="bold">
        {n}
      </text>
    </g>
  );
}

const CAN_SIGNS = [
  "In ấn mờ, nhòe, màu khác hàng chính hãng; lỗi chính tả",
  "Nắp, niêm phong lỏng, có dấu mở lại, màu nắp khác",
  "Không có hoặc khó đọc số lô, ngày sản xuất; nhiều can trùng số lô",
  "Thiếu nhãn phụ tiếng Việt hoặc thiếu thông tin đơn vị chịu trách nhiệm",
  "Can nhẹ hơn bình thường, móp méo, đường hàn khuôn thô",
];

function DauHieuBaoBi() {
  return (
    <FigureFrame scroll caption="Đây chỉ là dấu hiệu nghi ngờ, không đủ để kết luận. Khi nghi ngờ, tạm ngừng bán và xác minh với nhà cung cấp (hình minh họa).">
      <svg viewBox="0 0 600 290" className={SVG_WIDE} role="img" aria-label="Các dấu hiệu nghi ngờ trên can dầu">
        <path d="M70 80 Q70 60 90 60 H190 L230 100 V250 Q230 266 214 266 H86 Q70 266 70 250 Z" fill="#e2e8f0" stroke={SLATE} strokeWidth="3" />
        <path d="M92 60 V36 Q92 26 102 26 H150 Q160 26 160 36 V60 M108 60 V44 H144 V60" fill="none" stroke={SLATE} strokeWidth="3" />
        <rect x="196" y="58" width="34" height="24" rx="3" fill="#f59e0b" stroke={SLATE} strokeWidth="2" transform="rotate(45 213 70)" />
        <rect x="88" y="120" width="124" height="96" rx="6" fill="#1e3a8a" />
        <text x="150" y="160" fontSize="15" textAnchor="middle" fill="#fff" fontWeight="bold">Sản phẩm X</text>
        <text x="150" y="182" fontSize="12" textAnchor="middle" fill="#bfdbfe">SAE 15W-40</text>
        <rect x="100" y="226" width="64" height="12" rx="2" fill="#94a3b8" />
        <line x1="70" y1="256" x2="230" y2="256" stroke="#94a3b8" strokeDasharray="4 3" />
        <Callout n={1} x={212} y={140} />
        <Callout n={2} x={238} y={44} />
        <Callout n={3} x={180} y={232} />
        <Callout n={4} x={56} y={170} />
        <Callout n={5} x={250} y={262} />
        {CAN_SIGNS.map((s, i) => (
          <g key={i}>
            <circle cx="300" cy={46 + i * 50} r="11" fill="#dc2626" />
            <text x="300" y={51 + i * 50} fontSize="12" textAnchor="middle" fill="#fff" fontWeight="bold">
              {i + 1}
            </text>
            <foreignObject x="318" y={32 + i * 50} width="270" height="46">
              <p style={{ fontSize: 12.5, lineHeight: 1.35, color: "#334155", margin: 0 }}>{s}</p>
            </foreignObject>
          </g>
        ))}
      </svg>
    </FigureFrame>
  );
}

/* ---------- Bài 6 ---------- */

function ChungTu() {
  return (
    <TileGrid
      cols={3}
      caption="Bộ chứng từ nên lưu cho mỗi lô hàng và mỗi giao dịch."
      items={[
        { icon: <Receipt className="h-5 w-5" />, tone: "blue", title: "Hóa đơn mua vào", text: "Chứng minh nguồn gốc hợp pháp của hàng." },
        { icon: <FileCheck className="h-5 w-5" />, tone: "blue", title: "Tờ khai, CO (hàng nhập khẩu)", text: "Nhà nhập khẩu lưu; đại lý có thể yêu cầu khi cần." },
        { icon: <ClipboardCheck className="h-5 w-5" />, tone: "green", title: "Phiếu kiểm nghiệm (COA)", text: "Chất lượng thực của từng lô." },
        { icon: <Receipt className="h-5 w-5" />, tone: "amber", title: "Hóa đơn điện tử khi bán", text: "Đúng tên sản phẩm, quy cách, số lượng." },
        { icon: <Search className="h-5 w-5" />, tone: "slate", title: "SDS, TDS", text: "Cung cấp cho khách khi được yêu cầu." },
        { icon: <Recycle className="h-5 w-5" />, tone: "red", title: "Chứng từ chuyển giao dầu thải", text: "Với cửa hàng có dịch vụ thay dầu." },
      ]}
    />
  );
}

export const KINH_DOANH_FIGURES: Record<string, () => React.ReactNode> = {
  "nhan-dau-dong-co": NhanDauDongCo,
  "acea-nhom": AceaNhom,
  "jaso-ma-mb": JasoMaMb,
  "din-51825": Din51825,
  "thuy-luc-hl-hlp-hvlp": ThuyLucHlHlpHvlp,
  "cau-hoi-tu-van": CauHoiTuVan,
  "quy-trinh-chon-dau": QuyTrinhChonDau,
  "tieu-chi-tuong-duong": TieuChiTuongDuong,
  "dau-hieu-bao-bi": DauHieuBaoBi,
  "chung-tu": ChungTu,
};
