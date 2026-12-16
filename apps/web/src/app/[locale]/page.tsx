import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

type Mode = {
  id: string;
  href: string;
  kicker: string;
  title: string;
  detail: string;
  cta: string;
};

type WisdomCard = { quote: string; author: string };

const accentById: Record<string, string> = {
  prepare: "border-t-[#0f5ea8]",
  reset: "border-t-[#c8102e]",
  relax: "border-t-[#6b7280]",
};

export default function Home() {
  const t = useTranslations("home");
  const modes = t.raw("modes") as Mode[];
  const featuredSteps = t.raw("featured.steps") as string[];
  const wisdomCards = t.raw("wisdom.cards") as WisdomCard[];

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs items={[{ label: t("breadcrumb") }]} />
      </div>

      <section className="mr-container pt-8">
        <p className="mr-kicker text-[#c8102e]">{t("kicker")}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-[#111111] sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#374151]">
          {t("lead")}
        </p>
      </section>

      <section className="mr-container mt-12 grid gap-6 md:grid-cols-3">
        {modes.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={`group flex flex-col border border-[#d7dce2] border-t-4 bg-white p-6 transition hover:border-[#9aa3ad] ${accentById[m.id] ?? ""}`}
          >
            <p className="mr-kicker text-[#4b5563]">{m.kicker}</p>
            <h2 className="mt-2 text-2xl font-bold text-[#111111] group-hover:text-[#0f5ea8]">
              {m.title}
            </h2>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#4b5563]">
              {m.detail}
            </p>
            <span className="mt-5 text-sm font-semibold text-[#0f5ea8]">
              {m.cta} →
            </span>
          </Link>
        ))}
      </section>

      <section className="mr-container mt-14">
        <div className="border border-[#d7dce2] bg-[#f7fafc]">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mr-kicker text-[#0f5ea8]">{t("featured.kicker")}</p>
              <h2 className="mt-2 text-3xl font-bold text-[#111111]">
                {t("featured.title")}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4b5563]">
                {t("featured.detail")}
              </p>
              <Link
                href="/prepare"
                className="mt-6 inline-flex items-center bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
              >
                {t("featured.cta")}
              </Link>
            </div>
            <ol className="space-y-3 text-[15px] text-[#374151]">
              {featuredSteps.map((line, i) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-[#c8cdd3] bg-white text-xs font-semibold text-[#0f5ea8]">
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mr-container mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mr-kicker text-[#0f5ea8]">{t("wisdom.kicker")}</p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111]">
              {t("wisdom.title")}
            </h2>
          </div>
          <Link
            href="/methods"
            className="text-sm font-semibold text-[#0f5ea8] hover:underline"
          >
            {t("wisdom.cta")} →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {wisdomCards.map((c) => (
            <blockquote
              key={c.quote}
              className="border border-[#d7dce2] border-l-4 border-l-[#0f5ea8] bg-white p-6"
            >
              <p className="text-[17px] font-semibold leading-snug text-[#111111]">
                “{c.quote}”
              </p>
              <footer className="mt-3 text-sm font-semibold text-[#c8102e]">
                — {c.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
}
