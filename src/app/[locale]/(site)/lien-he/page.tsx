import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { localeAlternates } from "@/lib/seo";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE, localizedAddress, siteNames } from "@/lib/constants";
import { getSiteSettings } from "@/lib/settings";
import { formatPhoneDisplay } from "@/lib/format";
import { localizedHours } from "@/lib/localized";
import { ContactForm } from "@/components/site/ContactForm";
import { PHOTOS } from "@/lib/site-images";
import { setLocaleFromParams } from "@/i18n/static-locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await setLocaleFromParams(params);
  const [t, locale] = await Promise.all([getTranslations("contact"), getLocale()]);
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    ...localeAlternates(locale, "/lien-he"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await setLocaleFromParams(params);
  const [settings, t, tFooter, tPhoto, locale] = await Promise.all([
    getSiteSettings(),
    getTranslations("contact"),
    getTranslations("footer"),
    getTranslations("photos"),
    getLocale(),
  ]);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    settings.address
  )}&output=embed`;

  const hours = [
    { days: tFooter("days.monFri"), time: localizedHours(locale, settings.hoursMonFri) },
    { days: tFooter("days.sat"), time: localizedHours(locale, settings.hoursSat) },
    { days: tFooter("days.sun"), time: localizedHours(locale, settings.hoursSun) },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-slate-900">{t("title")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t("intro", { name: siteNames(locale).name })}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{t("sendMessage")}</h2>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>

        <div>
          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl">
            <Image
              src={PHOTOS.team}
              alt={tPhoto("team")}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <h2 className="text-lg font-bold text-slate-900">{t("contactInfo")}</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-amber-500" />
              <span className="text-slate-600">{localizedAddress(settings.address, locale)}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-amber-500" />
              <a href={`tel:${settings.phone}`} className="text-slate-600 hover:text-blue-900">
                {formatPhoneDisplay(settings.phone)}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 shrink-0 text-amber-500" />
              <a
                href={`mailto:${settings.email}`}
                className="text-slate-600 hover:text-blue-900"
              >
                {settings.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div className="space-y-1 text-slate-600">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6">
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </li>
          </ul>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <iframe
              title={t("mapTitle")}
              src={mapSrc}
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
