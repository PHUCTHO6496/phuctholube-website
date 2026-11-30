import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Building2, Factory, Fuel, HardHat, Ship, Truck, type LucideIcon } from "lucide-react";
import { industryImage } from "@/lib/site-images";

const ICONS: Record<string, LucideIcon> = {
  "dau-khi": Fuel,
  "hang-hai": Ship,
  "san-xuat": Factory,
  "van-tai": Truck,
  "xay-dung": HardHat,
};

export function industryIcon(slug: string): LucideIcon {
  return ICONS[slug] ?? Building2;
}

function IndustryIcon({ slug, className }: { slug: string; className: string }) {
  const Icon = ICONS[slug] ?? Building2;
  return <Icon className={className} aria-hidden />;
}

/** Picture for an industry, or a navy panel with its icon when there is none. */
export function IndustryPicture({
  slug,
  image,
  alt,
  sizes,
  priority,
}: {
  slug: string;
  image?: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const src = industryImage(slug, image);
  return src ? (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-900 to-slate-900">
      <IndustryIcon slug={slug} className="h-14 w-14 text-amber-400" />
    </div>
  );
}

export function IndustryCard({
  slug,
  name,
  description,
  image,
  cta,
  compact,
}: {
  slug: string;
  name: string;
  description?: string | null;
  image?: string | null;
  cta?: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href={`/linh-vuc-hoat-dong/${slug}`}
        className="group relative block aspect-[4/3] overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-200"
      >
        <IndustryPicture slug={slug} image={image} alt={name} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-slate-950/85 to-transparent px-3 pb-3 pt-10">
          <IndustryIcon slug={slug} className="h-4 w-4 shrink-0 text-amber-400" />
          <span className="text-sm font-bold text-white">{name}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/linh-vuc-hoat-dong/${slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <IndustryPicture slug={slug} image={image} alt={name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow">
          <IndustryIcon slug={slug} className="h-5 w-5 text-blue-900" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900">{name}</h3>
        {description && <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>}
        {cta && (
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-900">
            {cta}
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </Link>
  );
}
