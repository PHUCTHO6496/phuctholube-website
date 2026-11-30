import Image from "next/image";
import type { ReactNode } from "react";

/** Dark page header: text on the left, a photo on the right (below the text on phones). */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        <div>
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">{eyebrow}</p>
          )}
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h1>
          {intro && <p className="mt-4 text-base leading-relaxed text-slate-300">{intro}</p>}
          {children}
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
