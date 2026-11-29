"use client";

import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Fragment, useEffect, useState } from "react";
import { Menu, X, Phone, GraduationCap, ChevronDown } from "lucide-react";
import { NAV_ITEMS, SITE, siteNames } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { formatPhoneDisplay } from "@/lib/format";
import { QuoteCartIndicator } from "@/components/site/QuoteCartIndicator";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import type { SiteSettingsData } from "@/lib/settings";

// Client component: only pass the fields it shows. Everything in its props
// ends up in the page HTML — the whole settings object once exposed the
// handbook PDF that visitors are meant to request with their contact details.
export function Header({ settings }: { settings: Pick<SiteSettingsData, "phone" | "logoUrl"> }) {
  const pathname = usePathname();
  const locale = useLocale();
  const brand = siteNames(locale);
  const t = useTranslations("nav");
  const tAcademy = useTranslations("academy");
  const [open, setOpen] = useState(false);
  // href of the desktop dropdown opened by click/tap (hover needs no state).
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const phoneDisplay = formatPhoneDisplay(settings.phone);

  const navItems = NAV_ITEMS.filter((item) => !item.viOnly || locale === "vi");
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // A dropdown opened by click/tap closes on a click or tap anywhere outside it.
  useEffect(() => {
    if (!openSubmenu) return;
    const closeOutside = (e: PointerEvent) => {
      if (!(e.target instanceof Element && e.target.closest("[data-submenu]"))) setOpenSubmenu(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [openSubmenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          {settings.logoUrl ? (
            <span className="relative block h-10 w-10 shrink-0">
              <Image
                src={settings.logoUrl}
                alt={brand.fullName}
                fill
                sizes="40px"
                priority
                className="rounded-md object-contain"
              />
            </span>
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-900 text-lg font-bold text-white">
              PT
            </span>
          )}
          <span className="leading-tight">
            <span className="block text-base font-bold text-blue-900">
              {brand.fullName}
            </span>
            <span className="block text-xs text-slate-500">
              {t("since", { year: String(SITE.foundedYear) })}
            </span>
          </span>
        </Link>

        {/* No overflow clipping here: it would also clip the dropdowns. */}
        <nav className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex xl:gap-1">
          {navItems.map((item) => {
            const children = item.children?.filter((c) => !c.viOnly || locale === "vi") ?? [];
            const active = isActive(item.href) || children.some((c) => isActive(c.href));
            const linkClass = cn(
              "whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition-colors xl:px-3",
              active ? "bg-blue-50 text-blue-900" : "text-slate-600 hover:bg-slate-50 hover:text-blue-900"
            );
            if (children.length === 0) {
              return (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {t(item.id)}
                </Link>
              );
            }
            const expanded = openSubmenu === item.href;
            return (
              // Opens on mouse hover, or by the chevron button for touch and
              // keyboard users; closes on Escape or when focus leaves it.
              <div
                key={item.href}
                data-submenu
                className="group relative"
                onMouseLeave={() => setOpenSubmenu(null)}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  setOpenSubmenu(null);
                  e.currentTarget.querySelector<HTMLButtonElement>("button[aria-expanded]")?.focus();
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenSubmenu(null);
                }}
              >
                <div className="flex items-center">
                  <Link href={item.href} className={cn(linkClass, "pr-1 xl:pr-1")}>
                    {t(item.id)}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-label={t("openSubmenu", { name: t(item.id) })}
                    onClick={() => setOpenSubmenu(expanded ? null : item.href)}
                    className={cn(
                      "rounded-md p-1 transition-colors hover:bg-slate-50",
                      active ? "text-blue-900" : "text-slate-500 hover:text-blue-900"
                    )}
                  >
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform group-hover:rotate-180", expanded && "rotate-180")}
                    />
                  </button>
                </div>
                <div
                  className={cn(
                    "absolute left-0 top-full z-50 pt-1",
                    expanded ? "block" : "hidden group-hover:block"
                  )}
                >
                  <ul className="min-w-56 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg">
                    {children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpenSubmenu(null)}
                          className={cn(
                            "block whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors",
                            isActive(child.href)
                              ? "bg-blue-50 text-blue-900"
                              : "text-slate-700 hover:bg-slate-50 hover:text-blue-900"
                          )}
                        >
                          {t(child.id)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
          <LanguageSwitcher />
          <Link
            href="/hoc-vien"
            aria-label={tAcademy("nav")}
            title={tAcademy("nav")}
            className="flex items-center gap-1.5 rounded-md p-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-900"
          >
            <GraduationCap className="h-5 w-5" />
            <span className="hidden xl:inline">{tAcademy("nav")}</span>
          </Link>
          <QuoteCartIndicator />
          {/* Icon only below xl so the menu fits at 1024px. */}
          <a
            href={`tel:${settings.phone}`}
            aria-label={phoneDisplay}
            title={phoneDisplay}
            className="flex items-center gap-2 whitespace-nowrap rounded-md bg-amber-500 p-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 xl:px-4 xl:py-2"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{phoneDisplay}</span>
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitcher compact />
          <Link
            href="/hoc-vien"
            aria-label={tAcademy("nav")}
            title={tAcademy("nav")}
            className="flex items-center gap-1.5 rounded-md p-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-900"
          >
            <GraduationCap className="h-5 w-5" />
          </Link>
          <QuoteCartIndicator />
          <button
            type="button"
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("openMenu")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-2">
          {navItems.map((item) => (
            <Fragment key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-900"
              >
                {t(item.id)}
              </Link>
              {item.children
                ?.filter((c) => !c.viOnly || locale === "vi")
                .map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="ml-3 block rounded-md border-l-2 border-slate-200 py-2 pl-4 pr-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-900"
                  >
                    {t(child.id)}
                  </Link>
                ))}
            </Fragment>
          ))}
          <a
            href={`tel:${settings.phone}`}
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            {t("callNow", { phone: phoneDisplay })}
          </a>
        </nav>
      )}
    </header>
  );
}
