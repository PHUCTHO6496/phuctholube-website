import Image from "next/image";
import type { LucideIcon } from "lucide-react";

/** Wide picture with the page title on it (category and industry pages). */
export function CoverBanner({
  title,
  description,
  image,
  icon: Icon,
}: {
  title: string;
  description?: string | null;
  image: string | null;
  icon: LucideIcon;
}) {
  return (
    <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900">
      {image ? (
        <>
          {/* Decorative: the title on top says what the picture shows. */}
          <Image src={image} alt="" fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/10" aria-hidden />
        </>
      ) : (
        <Icon className="absolute -right-6 -bottom-8 h-56 w-56 text-white/10" aria-hidden />
      )}
      <div className="relative flex min-h-56 max-w-2xl flex-col justify-end p-6 sm:min-h-72 sm:p-10">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">{description}</p>}
      </div>
    </div>
  );
}
