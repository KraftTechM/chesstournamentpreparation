import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import TraditionsExplorer from "@/components/TraditionsExplorer";

type Method = { tag: string; title: string; detail: string };
type Wisdom = { quote: string; author: string; note: string };
type Myth = { myth: string; method: string };

export default function MethodsPage() {
  const t = useTranslations("methods");
  const locale = useLocale();
  const methods = t.raw("methods") as Method[];
  const wisdom = t.raw("wisdom") as Wisdom[];
  const myths = t.raw("myths") as Myth[];

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs items={[{ label: t("breadcrumb") }]} />
      </div>

      <section className="mr-container pt-8">
        <p className="mr-kicker text-[#0f5ea8]">{t("kicker")}</p>
        <h1 className="mt-2 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[#111111]">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-[#4b5563]">
          {t("lead")}
        </p>
      </section>

      {/* World-class methods */}
      <section className="mr-container mt-12">
        <p className="mr-kicker text-[#c8102e]">{t("methodsKicker")}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#111111]">
          {t("methodsTitle")}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {methods.map((m) => (
            <article
              key={m.title}
              className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6"
            >
              <p className="mr-kicker text-[#4b5563]">{m.tag}</p>
              <h3 className="mt-2 text-xl font-bold text-[#111111]">
                {m.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
                {m.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Modern practice */}
      <section className="mr-container mt-12">
        <div className="border border-[#d7dce2] bg-[#f7fafc] p-6 sm:p-8">
          <p className="mr-kicker text-[#0f5ea8]">{t("modernKicker")}</p>
          <h2 className="mt-2 text-3xl font-bold text-[#111111]">
            {t("modernTitle")}
          </h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-[#374151]">
            {t("modernText")}
          </p>
        </div>
      </section>

      {/* Cross-cultural traditions */}
      <section className="mr-container mt-12">
        <p className="mr-kicker text-[#c8102e]">{t("traditionsKicker")}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#111111]">
          {t("traditionsTitle")}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#374151]">
          {t("traditionsLead")}
        </p>
        <div className="mt-6">
          <TraditionsExplorer />
        </div>
      </section>

      {/* Grandmaster wisdom */}
      <section className="mr-container mt-12">
        <p className="mr-kicker text-[#c8102e]">{t("wisdomKicker")}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#111111]">
          {t("wisdomTitle")}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {wisdom.map((w) => (
            <blockquote
              key={w.quote}
              className="flex flex-col border border-[#d7dce2] border-l-4 border-l-[#0f5ea8] bg-white p-6"
            >
              <p className="text-[17px] font-semibold leading-snug text-[#111111]">
                “{w.quote}”
              </p>
              <footer className="mt-3 text-sm font-semibold text-[#c8102e]">
                — {w.author}
              </footer>
              <p className="mt-4 border-t border-[#e5e7eb] pt-3 text-[14px] leading-relaxed text-[#4b5563]">
                {w.note}
              </p>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Myths vs methods */}
      <section className="mr-container mt-12">
        <p className="mr-kicker text-[#0f5ea8]">{t("mythsKicker")}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#111111]">
          {t("mythsTitle")}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {myths.map((item) => (
            <div
              key={item.myth}
              className="border border-[#d7dce2] border-t-4 border-t-[#c8102e] bg-white p-6"
            >
              <p className="mr-kicker text-[#c8102e]">
                {locale === "uk" ? "Міф" : "Myth"}
              </p>
              <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[#111111]">
                {item.myth}
              </p>
              <p className="mt-4 border-t border-[#e5e7eb] pt-3 text-[15px] leading-relaxed text-[#374151]">
                {item.method}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mr-container mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#d7dce2] pt-6">
        <p className="max-w-2xl text-[13px] leading-relaxed text-[#6b7280]">
          {t("footnote")}
        </p>
        <Link
          href="/prepare"
          className="inline-flex bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
        >
          {t("cta")}
        </Link>
      </section>
    </main>
  );
}
