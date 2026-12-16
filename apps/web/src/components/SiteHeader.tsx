"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const utilityLeft = [
  { key: "brand", href: "/" },
  { key: "library", href: "/methods" },
  { key: "coach", href: "/coaching" },
  { key: "academies", href: "/coaching" },
] as const;

const primaryNav = [
  { key: "prepare", href: "/prepare" },
  { key: "reset", href: "/reset" },
  { key: "relax", href: "/relax" },
  { key: "journal", href: "/journal" },
  { key: "methods", href: "/methods" },
  { key: "coaching", href: "/coaching" },
] as const;

function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1">
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          className={`px-1.5 py-0.5 text-[12px] font-bold uppercase tracking-wide ${
            locale === l
              ? "text-[#0f5ea8]"
              : "text-[#4b5563] hover:text-[#0f5ea8]"
          }`}
        >
          {l === "en" ? "EN" : "UA"}
        </Link>
      ))}
    </div>
  );
}

export default function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <header className="w-full bg-white">
      <div className="bg-[#e8f0f7] text-[13px] text-[#1f2937]">
        <div className="mr-container flex h-10 items-center justify-between gap-4">
          <nav className="hidden items-center gap-5 md:flex">
            {utilityLeft.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="whitespace-nowrap hover:text-[#0f5ea8]"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex h-full items-center gap-4">
            <Link href="/coaching" className="hidden hover:text-[#0f5ea8] sm:inline">
              {t("about")}
            </Link>
            <Link href="/coaching" className="hidden hover:text-[#0f5ea8] sm:inline">
              {t("help")}
            </Link>
            <Link
              href="/prepare"
              className="flex h-full items-center bg-[#c8102e] px-5 text-[13px] font-semibold text-white transition hover:bg-[#a30d25]"
            >
              {t("cta")}
            </Link>
            <LocaleSwitcher />
            <a href="#" className="hidden hover:text-[#0f5ea8] sm:inline">
              {t("login")}
            </a>
          </div>
        </div>
      </div>

      <div className="mr-container flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0f5ea8] text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
              <path d="M6 3h3v3h2V3h2v3h2V3h3v6l-2 2v6h3v4H6v-4h3v-6L6 9V3z" />
            </svg>
          </span>
          <span className="text-[21px] font-bold uppercase leading-none tracking-[0.06em] text-[#111111] sm:text-[23px]">
            MatchReady
          </span>
        </Link>

        <div className="hidden w-full max-w-[270px] items-center rounded-md border border-[#c8cdd3] bg-[#f0f2f5] px-3 sm:flex">
          <input
            type="search"
            placeholder={t("search")}
            aria-label={t("search")}
            className="h-11 w-full bg-transparent text-[13px] tracking-[0.04em] text-[#1f2937] outline-none placeholder:text-[#4b5563]"
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5 shrink-0 text-[#1f2937]"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
        </div>
      </div>

      <nav className="border-b border-[#2b2b2b]">
        <div className="mr-container flex gap-8 overflow-x-auto lg:gap-12">
          {primaryNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`-mb-px whitespace-nowrap border-b-2 py-3.5 text-[15px] uppercase tracking-[0.04em] transition ${
                  active
                    ? "border-[#c8102e] font-semibold text-[#111111]"
                    : "border-transparent text-[#1f1f1f] hover:text-[#0f5ea8]"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
