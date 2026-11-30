import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Droplets } from "lucide-react";
import { categoryImage } from "@/lib/site-images";

/** A horizontally scrolling row of picture tiles, one per product category. */
export function CategoryTiles({
  title,
  categories,
}: {
  title: string;
  categories: { slug: string; label: string; image?: string | null }[];
}) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">{title}</h2>
      <ul className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
        {categories.map((c) => {
          const src = categoryImage(c.slug, c.image);
          return (
            <li key={c.slug} className="w-36 shrink-0 snap-start sm:w-40">
              <Link
                href={`/san-pham/danh-muc/${c.slug}`}
                className="group block overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-blue-900 to-slate-900">
                  {src ? (
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <Droplets className="absolute inset-0 m-auto h-10 w-10 text-amber-400" aria-hidden />
                  )}
                </div>
                <p className="px-3 py-2 text-xs font-semibold leading-snug text-slate-800 group-hover:text-blue-900">
                  {c.label}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
