import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Clock, Forklift, Route, Truck } from "lucide-react";
import { PHOTOS } from "@/lib/site-images";

// Same order as deliveryHighlights.items in messages; the figures there must
// match section 2–4 of the delivery policy in src/lib/policies*.ts.
const ICONS = [Truck, Route, Clock, Forklift];

/** Picture + four key facts shown above the full delivery policy text. */
export async function DeliveryHighlights() {
  const [t, tPhoto] = await Promise.all([
    getTranslations("deliveryHighlights"),
    getTranslations("photos"),
  ]);
  const items = t.raw("items") as { title: string; text: string }[];

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
      <div className="relative aspect-[21/9]">
        <Image
          src={PHOTOS.deliveryVan}
          alt={tPhoto("deliveryVan")}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="bg-slate-50 p-5">
        <h2 className="text-base font-bold text-slate-900">{t("title")}</h2>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = ICONS[i] ?? Truck;
            return (
              <li key={item.title} className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                  <Icon className="h-5 w-5 text-amber-600" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
