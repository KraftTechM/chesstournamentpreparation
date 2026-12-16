"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const items = [
  { key: "prepareT60", href: "/prepare" },
  { key: "prepareT24", href: "/prepare/t-24" },
  { key: "prepareOpening", href: "/prepare/opening" },
  { key: "prepareTilt", href: "/prepare/tilt" },
  { key: "preparePostRound", href: "/prepare/post-round" },
];

export default function PrepareSubnav() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav
      aria-label="Prepare modules"
      className="mb-8 flex flex-wrap gap-2 border-b border-[#d7dce2] pb-4"
    >
      {items.map((i) => {
        const active = pathname === i.href;
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`border px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] transition ${
              active
                ? "border-[#0f5ea8] bg-[#0f5ea8] text-white"
                : "border-[#c8cdd3] bg-white text-[#1f1f1f] hover:border-[#0f5ea8] hover:text-[#0f5ea8]"
            }`}
          >
            {t(i.key)}
          </Link>
        );
      })}
    </nav>
  );
}
