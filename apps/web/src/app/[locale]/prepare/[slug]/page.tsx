import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrepareSubnav from "@/components/PrepareSubnav";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const slugToKey: Record<string, string> = {
  "t-24": "t24",
  opening: "opening",
  tilt: "tilt",
  "post-round": "postRound",
};

type ModuleData = {
  breadcrumb: string;
  kicker: string;
  title: string;
  lead: string;
  sections: { title: string; items: string[] }[];
  note?: string;
  ctaLabel: string;
  ctaHref: string;
};

export function generateStaticParams() {
  return Object.keys(slugToKey).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = slugToKey[slug];
  if (!key) return {};
  const t = await getTranslations({ locale, namespace: "prepareModules" });
  const mod = t.raw(key) as ModuleData;
  return {
    title: `${mod.title} — MatchReady`,
    description: mod.lead,
  };
}

export default async function PrepareModulePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const key = slugToKey[slug];
  if (!key) notFound();

  setRequestLocale(locale as Locale);

  const t = await getTranslations({ locale, namespace: "prepareModules" });
  const tPrepare = await getTranslations({ locale, namespace: "prepare" });
  const mod = t.raw(key) as ModuleData;

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs
          items={[
            { label: tPrepare("breadcrumb"), href: "/prepare" },
            { label: mod.breadcrumb },
          ]}
        />
      </div>

      <section className="mr-container pt-6">
        <PrepareSubnav />
        <p className="mr-kicker text-[#0f5ea8]">{mod.kicker}</p>
        <h1 className="mt-2 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[#111111]">
          {mod.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#4b5563]">
          {mod.lead}
        </p>
      </section>

      <section className="mr-container mt-10 grid gap-6 md:grid-cols-2">
        {mod.sections.map((s) => (
          <article
            key={s.title}
            className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6"
          >
            <h2 className="text-xl font-bold text-[#111111]">{s.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#4b5563]">
              {s.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0f5ea8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {mod.note ? (
        <section className="mr-container mt-8">
          <div className="border-l-4 border-[#c8102e] bg-[#fdf3f4] p-6">
            <p className="text-[15px] leading-relaxed text-[#374151]">
              {mod.note}
            </p>
          </div>
        </section>
      ) : null}

      <section className="mr-container mt-8">
        <Link
          href={mod.ctaHref}
          className="inline-flex bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
        >
          {mod.ctaLabel}
        </Link>
      </section>
    </main>
  );
}
