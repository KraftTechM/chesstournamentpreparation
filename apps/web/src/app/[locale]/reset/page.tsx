import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

type Phase = { time: string; title: string; items: string[] };

export default function ResetPage() {
  const t = useTranslations("reset");
  const phases = t.raw("phases") as Phase[];

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs items={[{ label: t("breadcrumb") }]} />
      </div>

      <section className="mr-container pt-8">
        <p className="mr-kicker text-[#c8102e]">{t("kicker")}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#111111]">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#4b5563]">
          {t("lead")}
        </p>
      </section>

      <section className="mr-container mt-10 grid gap-6 md:grid-cols-3">
        {phases.map((p) => (
          <article
            key={p.time}
            className="border border-[#d7dce2] border-t-4 border-t-[#c8102e] bg-white p-6"
          >
            <p className="mr-kicker text-[#0f5ea8]">{p.time}</p>
            <h2 className="mt-2 text-2xl font-bold text-[#111111]">{p.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#4b5563]">
              {p.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#c8102e]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mr-container mt-8">
        <div className="border-l-4 border-[#c8102e] bg-[#fdf3f4] p-6">
          <p className="mr-kicker text-[#c8102e]">{t("tiltKicker")}</p>
          <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#374151]">
            {t("tiltText")}
          </p>
          <Link
            href="/journal"
            className="mt-4 inline-flex bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
          >
            {t("cta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
