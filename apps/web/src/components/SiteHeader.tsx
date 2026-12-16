"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type NavItem = {
  key: string;
  href: string;
  children?: { key: string; href: string }[];
};

const utilityLeft = [
  { key: "brand", href: "/" },
  { key: "library", href: "/methods" },
  { key: "coach", href: "/coaching" },
  { key: "academies", href: "/coaching" },
] as const;

const primaryNav: NavItem[] = [
  {
    key: "prepare",
    href: "/prepare",
    children: [
      { key: "prepareT60", href: "/prepare" },
      { key: "prepareT24", href: "/prepare/t-24" },
      { key: "prepareOpening", href: "/prepare/opening" },
      { key: "prepareTilt", href: "/prepare/tilt" },
      { key: "preparePostRound", href: "/prepare/post-round" },
    ],
  },
  { key: "reset", href: "/reset" },
  { key: "relax", href: "/relax" },
  { key: "journal", href: "/journal" },
  { key: "methods", href: "/methods" },
  { key: "coaching", href: "/coaching" },
];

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
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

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

      <nav ref={navRef} className="border-b border-[#2b2b2b]">
        <div className="mr-container flex flex-wrap items-center gap-x-8 lg:gap-x-12">
          {primaryNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (!item.children) {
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
            }

            const isOpen = openMenu === item.key;
            return (
              <div key={item.key} className="relative -mb-px">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : item.key)}
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 py-3.5 text-[15px] uppercase tracking-[0.04em] transition ${
                    active
                      ? "border-[#c8102e] font-semibold text-[#111111]"
                      : "border-transparent text-[#1f1f1f] hover:text-[#0f5ea8]"
                  }`}
                >
                  {t(item.key)}
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`h-3.5 w-3.5 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
                  </svg>
                </button>

                {isOpen ? (
                  <div
                    role="menu"
                    className="absolute left-0 top-full z-50 mt-px min-w-[300px] border border-[#d7dce2] bg-white py-2 shadow-lg"
                  >
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <Link
                          key={child.key}
                          href={child.href}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`block px-4 py-2.5 text-[14px] leading-snug transition ${
                            childActive
                              ? "bg-[#f7fafc] font-semibold text-[#0f5ea8]"
                              : "text-[#1f1f1f] hover:bg-[#f7fafc] hover:text-[#0f5ea8]"
                          }`}
                        >
                          {t(child.key)}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
