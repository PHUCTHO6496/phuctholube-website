/** Diagrams referenced from lessons as "[[hinh:name]]". Schematic, not to scale. */
export function LessonFigure({ name }: { name: string }) {
  switch (name) {
    case "stribeck":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 520 280" className="h-auto w-full" role="img" aria-label="Đường cong Stribeck">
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
          <figcaption className="mt-2 text-xs text-slate-500">
            Đường cong Stribeck: ma sát cao nhất ở chế độ biên, thấp nhất ở đầu vùng thủy động (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    case "vi":
      return (
        <figure className="my-4 rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 520 280" className="h-auto w-full" role="img" aria-label="Độ nhớt theo nhiệt độ">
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
          <figcaption className="mt-2 text-xs text-slate-500">
            Hai dầu cùng cấp độ nhớt ở 40°C: dầu chỉ số độ nhớt cao đặc lên ít hơn khi lạnh và loãng ra ít hơn khi nóng (sơ đồ minh họa).
          </figcaption>
        </figure>
      );
    default:
      return null;
  }
}
