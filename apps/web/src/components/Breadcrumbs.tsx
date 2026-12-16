import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const t = useTranslations("breadcrumbs");

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-sm text-[#4b5563]"
    >
      <Link href="/" className="hover:text-[#0f5ea8]">
        {t("home")}
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-2">
          <span className="text-[#9ca3af]">›</span>
          {item.href ? (
            <Link href={item.href} className="hover:text-[#0f5ea8]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1f2937]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
