import { parseDescription } from "@/lib/description";
import { Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Renders description markup (see src/lib/description.ts). Product pages use
 * the defaults; academy lessons pass larger text and a figure renderer.
 */
export function ProductDescription({
  text,
  className,
  figure,
}: {
  text: string;
  className?: string;
  figure?: (name: string) => React.ReactNode;
}) {
  return (
    <div className={cn("mt-3 space-y-3 text-sm leading-relaxed text-slate-600", className)}>
      {parseDescription(text).map((block, i) => {
        switch (block.kind) {
          case "h3":
            return (
              <h3 key={i} className="pt-3 text-base font-bold text-slate-900">
                {block.text}
              </h3>
            );
          case "h4":
            return (
              <h4 key={i} className="pt-1 font-semibold text-slate-800">
                {block.text}
              </h4>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1 pl-5">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "figure":
            return figure ? <div key={i}>{figure(block.name)}</div> : null;
          case "note":
            // Lessons (which pass a figure renderer) get a highlighted box.
            return figure ? (
              <aside
                key={i}
                className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 font-medium text-slate-800"
              >
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                <p>{block.text}</p>
              </aside>
            ) : (
              <p key={i}>{block.text}</p>
            );
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}
