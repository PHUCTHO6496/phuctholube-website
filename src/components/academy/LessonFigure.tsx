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
    default:
      return null;
  }
}
