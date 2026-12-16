import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CoachingPage() {
  const t = useTranslations("coaching");

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs items={[{ label: t("breadcrumb") }]} />
      </div>

      <section className="mr-container pt-8">
        <p className="mr-kicker text-[#0f5ea8]">{t("kicker")}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#111111]">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#4b5563]">
          {t("lead")}
        </p>

        <div className="mt-8 max-w-xl border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6">
          <p className="mr-kicker text-[#4b5563]">{t("nextKicker")}</p>
          <h2 className="mt-2 text-2xl font-bold text-[#111111]">
            {t("nextTitle")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
            {t("nextText")}
          </p>
          <Link
            href="/prepare"
            className="mt-5 inline-flex bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
          >
            {t("cta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
