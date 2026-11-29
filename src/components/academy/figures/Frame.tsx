import { cn } from "@/lib/utils";

/**
 * Card around a lesson figure. Wide SVG diagrams pass `scroll`: they keep a
 * minimum width (SVG_WIDE) and scroll sideways on phones so labels stay readable.
 */
export function FigureFrame({
  caption,
  children,
  scroll = false,
  className,
}: {
  caption?: React.ReactNode;
  children: React.ReactNode;
  scroll?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("my-4 rounded-lg border border-slate-200 bg-white p-4", className)}>
      {scroll ? <div className="overflow-x-auto">{children}</div> : children}
      {caption && <figcaption className="mt-3 text-xs text-slate-500">{caption}</figcaption>}
    </figure>
  );
}

export const SVG_WIDE = "h-auto w-full min-w-[480px]";

/** Small labelled tile used in icon grids. */
export function FigureTile({
  icon,
  title,
  children,
  tone = "blue",
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  tone?: "blue" | "amber" | "green" | "red" | "slate";
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-900",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-emerald-50 text-emerald-700",
    red: "bg-red-50 text-red-700",
    slate: "bg-slate-100 text-slate-700",
  } as const;
  return (
    <div className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3">
      {icon && (
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", tones[tone])}>{icon}</span>
      )}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        {children && <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{children}</p>}
      </div>
    </div>
  );
}

type Tone = "blue" | "amber" | "green" | "red" | "slate";

/** Grid of icon tiles. */
export function TileGrid({
  items,
  cols = 2,
  caption,
}: {
  items: { icon?: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; tone?: Tone }[];
  cols?: 2 | 3;
  caption?: React.ReactNode;
}) {
  return (
    <FigureFrame caption={caption}>
      <div className={cn("grid grid-cols-1 gap-2.5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
        {items.map((it, i) => (
          <FigureTile key={i} icon={it.icon} title={it.title} tone={it.tone}>
            {it.text}
          </FigureTile>
        ))}
      </div>
    </FigureFrame>
  );
}

/** Numbered steps joined by a vertical line. */
export function StepList({
  steps,
  caption,
}: {
  steps: { title: React.ReactNode; text?: React.ReactNode }[];
  caption?: React.ReactNode;
}) {
  return (
    <FigureFrame caption={caption}>
      <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-0.5 before:bg-blue-100">
        {steps.map((s, i) => (
          <li key={i} className="relative flex gap-3">
            <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div className="pt-1">
              <p className="text-sm font-semibold text-slate-900">{s.title}</p>
              {s.text && <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{s.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const CARD_TONES: Record<Tone, { head: string; border: string }> = {
  blue: { head: "bg-blue-900 text-white", border: "border-blue-200" },
  amber: { head: "bg-amber-500 text-white", border: "border-amber-200" },
  green: { head: "bg-emerald-600 text-white", border: "border-emerald-200" },
  red: { head: "bg-red-600 text-white", border: "border-red-200" },
  slate: { head: "bg-slate-600 text-white", border: "border-slate-200" },
};

/** Side-by-side cards with a coloured header and short points (do/don't, levels, groups). */
export function CompareCards({
  cards,
  caption,
}: {
  cards: { title: React.ReactNode; tone: Tone; icon?: React.ReactNode; points: React.ReactNode[] }[];
  caption?: React.ReactNode;
}) {
  return (
    <FigureFrame caption={caption}>
      <div className={cn("grid grid-cols-1 gap-3", cards.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {cards.map((c, i) => (
          <div key={i} className={cn("overflow-hidden rounded-lg border bg-white", CARD_TONES[c.tone].border)}>
            <p className={cn("flex items-center gap-2 px-3 py-2 text-sm font-bold", CARD_TONES[c.tone].head)}>
              {c.icon}
              {c.title}
            </p>
            <ul className="space-y-1.5 p-3 text-xs leading-relaxed text-slate-700">
              {c.points.map((p, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

/** Horizontal bars, value in percent of the full width. */
export function BarList({
  rows,
  caption,
}: {
  rows: { label: React.ReactNode; value: number; text?: React.ReactNode; tone?: Tone }[];
  caption?: React.ReactNode;
}) {
  const fill: Record<Tone, string> = {
    blue: "bg-blue-900",
    amber: "bg-amber-500",
    green: "bg-emerald-600",
    red: "bg-red-600",
    slate: "bg-slate-500",
  };
  return (
    <FigureFrame caption={caption}>
      <div className="space-y-2.5">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-xs sm:grid-cols-[10rem_1fr]">
            <span className="font-semibold text-slate-800">{r.label}</span>
            <div className="flex items-center gap-2">
              <div className="h-5 flex-1 overflow-hidden rounded bg-slate-100">
                <div className={cn("h-full rounded", fill[r.tone ?? "blue"])} style={{ width: `${Math.max(r.value, 2)}%` }} />
              </div>
              {r.text && <span className="w-24 shrink-0 text-slate-600 sm:w-32">{r.text}</span>}
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}
