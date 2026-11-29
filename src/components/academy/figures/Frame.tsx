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
