import { BAO_QUAN_FIGURES } from "./figures/bao-quan";
import { KINH_DOANH_FIGURES } from "./figures/kinh-doanh";
import { MO_FIGURES } from "./figures/mo";
import { NEN_TANG_FIGURES } from "./figures/nen-tang";
import { PHAN_TICH_FIGURES } from "./figures/phan-tich";
import { THIET_BI_FIGURES } from "./figures/thiet-bi";

// Figures kept in src/components/academy/figures, one file per course.
const COURSE_FIGURES: Record<string, () => React.ReactNode> = {
  ...NEN_TANG_FIGURES,
  ...MO_FIGURES,
  ...BAO_QUAN_FIGURES,
  ...PHAN_TICH_FIGURES,
  ...THIET_BI_FIGURES,
  ...KINH_DOANH_FIGURES,
};

// Worked penetration ranges of the NLGI consistency grades (ASTM D217).
const NLGI_GRADES = [
  { grade: "000", penetration: "445–475" },
  { grade: "00", penetration: "400–430" },
  { grade: "0", penetration: "355–385" },
  { grade: "1", penetration: "310–340" },
  { grade: "2", penetration: "265–295" },
  { grade: "3", penetration: "220–250" },
  { grade: "4", penetration: "175–205" },
  { grade: "5", penetration: "130–160" },
  { grade: "6", penetration: "85–115" },
];

/** Diagrams referenced from lessons as "[[hinh:name]]". Schematic, not to scale. */
export function LessonFigure({ name }: { name: string }) {
  switch (name) {
    case "stribeck":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 520 280" className="h-auto w-full min-w-[480px]" role="img" aria-label="Đường cong Stribeck">
              <rect x="60" y="20" width="140" height="210" fill="#fee2e2" />
              <rect x="200" y="20" width="120" height="210" fill="#fef3c7" />
              <rect x="320" y="20" width="180" height="210" fill="#dcfce7" />
              <line x1="60" y1="230" x2="500" y2="230" stroke="#334155" strokeWidth="2" />
              <line x1="60" y1="230" x2="60" y2="20" stroke="#334155" strokeWidth="2" />
              <path d="M70 45 C 150 50, 200 120, 250 185 S 320 205, 360 190 S 450 140, 495 115" fill="none" stroke="#1e3a8a" strokeWidth="3" />
              <text x="130" y="45" fontSize="13" textAnchor="middle" fill="#991b1b" fontWeight="bold">Biên</text>
              <text x="260" y="45" fontSize="13" textAnchor="middle" fill="#92400e" fontWeight="bold">Hỗn hợp</text>
              <text x="410" y="45" fontSize="13" textAnchor="middle" fill="#166534" fontWeight="bold">Thủy động</text>
              <text x="280" y="262" fontSize="12" textAnchor="middle" fill="#334155">Độ nhớt × tốc độ ÷ tải trọng →</text>
              <text x="22" y="125" fontSize="12" textAnchor="middle" fill="#334155" transform="rotate(-90 22 125)">Hệ số ma sát →</text>
            </svg>
          </div>
          <figcaption className="mt-2 text-xs text-slate-500">
            Đường cong Stribeck: ma sát cao nhất ở chế độ biên, thấp nhất ở đầu vùng thủy động (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    case "vi":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 520 280" className="h-auto w-full min-w-[480px]" role="img" aria-label="Độ nhớt theo nhiệt độ">
              <line x1="60" y1="230" x2="500" y2="230" stroke="#334155" strokeWidth="2" />
              <line x1="60" y1="230" x2="60" y2="20" stroke="#334155" strokeWidth="2" />
              {/* Both curves meet at 40°C (same ISO VG); the low-VI oil is thicker when cold and thinner when hot. */}
              <path d="M70 50 C 120 100, 160 135, 200 150 S 330 205, 495 215" fill="none" stroke="#94a3b8" strokeWidth="3" />
              <path d="M70 105 C 120 125, 160 140, 200 150 S 330 185, 495 195" fill="none" stroke="#1e3a8a" strokeWidth="3" />
              <line x1="200" y1="20" x2="200" y2="230" stroke="#cbd5e1" strokeDasharray="4 4" />
              <text x="200" y="248" fontSize="11" textAnchor="middle" fill="#64748b">40°C</text>
              <text x="330" y="70" fontSize="12" fill="#64748b">VI thấp: đặc nhiều khi lạnh</text>
              <text x="330" y="90" fontSize="12" fill="#1e3a8a">VI cao: ít thay đổi hơn</text>
              <text x="280" y="268" fontSize="12" textAnchor="middle" fill="#334155">Nhiệt độ →</text>
              <text x="22" y="125" fontSize="12" textAnchor="middle" fill="#334155" transform="rotate(-90 22 125)">Độ nhớt →</text>
            </svg>
          </div>
          <figcaption className="mt-2 text-xs text-slate-500">
            Hai dầu cùng cấp độ nhớt ở 40°C: dầu chỉ số độ nhớt cao đặc lên ít hơn khi lạnh và loãng ra ít hơn khi nóng (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    case "nlgi":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 560 250" className="h-auto w-full min-w-[480px]" role="img" aria-label="Thang cấp NLGI của mỡ bôi trơn">
              <text x="36" y="22" fontSize="13" fill="#64748b">← Mềm, gần như lỏng</text>
              <text x="524" y="22" fontSize="13" textAnchor="end" fill="#64748b">Cứng, dạng khối →</text>
              <line x1="30" y1="190" x2="530" y2="190" stroke="#334155" strokeWidth="2" />
              {NLGI_GRADES.map((g, i) => {
                const x = 36 + i * 55;
                const h = 30 + i * 16;
                return (
                  <g key={g.grade}>
                    <rect
                      x={x}
                      y={190 - h}
                      width="44"
                      height={h}
                      rx="4"
                      fill={g.grade === "2" ? "#f59e0b" : "#1e3a8a"}
                      fillOpacity={g.grade === "2" ? 1 : 0.25 + i * 0.08}
                    />
                    <text x={x + 22} y="211" fontSize="15" textAnchor="middle" fill="#0f172a" fontWeight="bold">
                      {g.grade}
                    </text>
                    <text x={x + 22} y="229" fontSize="12" textAnchor="middle" fill="#64748b">
                      {g.penetration}
                    </text>
                  </g>
                );
              })}
              <text x="280" y="247" fontSize="12" textAnchor="middle" fill="#334155">
                Cấp NLGI · độ xuyên kim sau khi nhào (0,1 mm, 25°C)
              </text>
            </svg>
          </div>
          <figcaption className="mt-2 text-xs text-slate-500">
            Độ xuyên kim càng lớn thì mỡ càng mềm. NLGI 2 (tô màu) là cấp phổ biến nhất cho ổ lăn.
          </figcaption>
        </figure>
      );
    case "phuy":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 560 270" className="h-auto w-full min-w-[480px]" role="img" aria-label="Cách đặt phuy dầu ngoài trời">
              <defs>
                <clipPath id="phuy-dau-mat-cat">
                  <circle cx="420" cy="140" r="72" />
                </clipPath>
              </defs>
              {/* Wrong: upright drum, rain pools on the head and is drawn in through the bung. */}
              <text x="135" y="22" fontSize="15" textAnchor="middle" fill="#b91c1c" fontWeight="bold">Sai</text>
              {[70, 95, 120, 145, 170].map((x) => (
                <line key={x} x1={x + 8} y1="36" x2={x} y2="52" stroke="#60a5fa" strokeWidth="2" />
              ))}
              <rect x="70" y="72" width="130" height="150" rx="6" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
              <line x1="70" y1="122" x2="200" y2="122" stroke="#475569" />
              <line x1="70" y1="172" x2="200" y2="172" stroke="#475569" />
              <rect x="150" y="66" width="18" height="8" fill="#334155" />
              <ellipse cx="148" cy="69" rx="38" ry="5" fill="#3b82f6" fillOpacity="0.7" />
              <path d="M160 76 C 165 95, 150 105, 140 118" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 3" />
              <text x="135" y="242" fontSize="13" textAnchor="middle" fill="#334155">Phuy đứng ngoài trời:</text>
              <text x="135" y="260" fontSize="13" textAnchor="middle" fill="#334155">nước đọng trên nắp bị hút vào</text>
              <line x1="280" y1="20" x2="280" y2="255" stroke="#e2e8f0" strokeWidth="2" />
              {/* Right: horizontal drum seen from its end, both bungs at 3 and 9 o'clock under the oil. */}
              <text x="420" y="22" fontSize="15" textAnchor="middle" fill="#15803d" fontWeight="bold">Đúng</text>
              <circle cx="420" cy="140" r="72" fill="#f1f5f9" />
              <rect x="340" y="84" width="160" height="140" fill="#f59e0b" fillOpacity="0.45" clipPath="url(#phuy-dau-mat-cat)" />
              <circle cx="420" cy="140" r="72" fill="none" stroke="#475569" strokeWidth="2" />
              <line x1="375" y1="84" x2="510" y2="84" stroke="#b45309" strokeDasharray="5 3" />
              <circle cx="364" cy="140" r="8" fill="#334155" />
              <circle cx="476" cy="140" r="8" fill="#334155" />
              <text x="512" y="88" fontSize="12" fill="#92400e">mặt dầu</text>
              <path d="M360 214 L380 196 L392 214 Z" fill="#64748b" />
              <path d="M448 214 L460 196 L480 214 Z" fill="#64748b" />
              <line x1="340" y1="214" x2="500" y2="214" stroke="#475569" strokeWidth="2" />
              <text x="420" y="242" fontSize="13" textAnchor="middle" fill="#334155">Phuy nằm ngang trên giá, nhìn từ mặt có nắp:</text>
              <text x="420" y="260" fontSize="13" textAnchor="middle" fill="#334155">hai nắp ở vị trí 3 giờ – 9 giờ, ngập dầu</text>
            </svg>
          </div>
          <figcaption className="mt-2 text-xs text-slate-500">
            Ngày nóng không khí trong phuy nở ra, đêm nguội co lại và hút vào những gì đang phủ trên nắp — nước mưa, bụi. Nắp nằm dưới mặt dầu thì phuy không &quot;thở&quot; qua nắp được (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    case "muc-dau-o-lan": {
      // End view of a ball bearing in an oil-bath housing; the static oil level
      // sits at the centre of the lowest ball.
      const cx = 190;
      const cy = 118;
      const level = cy + 57;
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 580 260" className="h-auto w-full min-w-[480px]" role="img" aria-label="Mức dầu đúng trong gối đỡ ổ lăn bôi trơn bằng bể dầu">
              <rect x="80" y="18" width="220" height="214" rx="10" fill="#f1f5f9" stroke="#475569" strokeWidth="2" />
              <rect x="82" y={level} width="216" height={230 - level} fill="#f59e0b" fillOpacity="0.45" />
              <circle cx={cx} cy={cy} r="80" fill="#94a3b8" fillOpacity="0.55" stroke="#475569" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="69" fill="#f8fafc" fillOpacity="0.6" stroke="#475569" />
              {Array.from({ length: 10 }, (_, i) => {
                const a = Math.PI / 2 + (i * 2 * Math.PI) / 10;
                return <circle key={i} cx={cx + 57 * Math.cos(a)} cy={cy + 57 * Math.sin(a)} r="11" fill="#475569" />;
              })}
              <circle cx={cx} cy={cy} r="45" fill="#94a3b8" stroke="#475569" />
              <circle cx={cx} cy={cy} r="32" fill="#e2e8f0" stroke="#475569" />
              <text x={cx} y={cy + 5} fontSize="12" textAnchor="middle" fill="#334155">trục</text>
              <line x1="82" y1={level} x2="380" y2={level} stroke="#b45309" strokeWidth="2" strokeDasharray="6 4" />
              <rect x="318" y="130" width="22" height="90" rx="6" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
              <rect x="320" y={level} width="18" height={218 - level} fill="#f59e0b" fillOpacity="0.6" />
              <line x1="300" y1="210" x2="318" y2="210" stroke="#475569" strokeWidth="2" />
              <text x="336" y="250" fontSize="12" textAnchor="middle" fill="#334155">kính thăm dầu</text>
              <text x="388" y={level - 6} fontSize="13" fill="#92400e" fontWeight="bold">Mức đúng khi máy dừng:</text>
              <text x="388" y={level + 12} fontSize="13" fill="#92400e">ngang tâm viên bi thấp nhất</text>
              <text x="388" y="60" fontSize="12" fill="#b91c1c">Cao hơn: dầu bị khuấy, nóng</text>
              <text x="388" y="232" fontSize="12" fill="#b91c1c">Thấp hơn: thiếu dầu</text>
            </svg>
          </div>
          <figcaption className="mt-2 text-xs text-slate-500">
            Gối đỡ ổ lăn bôi trơn bằng bể dầu, nhìn dọc trục. Mức dầu đo khi máy dừng; luôn ưu tiên mức do nhà sản xuất thiết bị quy định (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    }
    default: {
      const Figure = COURSE_FIGURES[name];
      return Figure ? <Figure /> : null;
    }
  }
}
