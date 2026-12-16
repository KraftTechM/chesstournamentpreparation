"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuietReplay from "@/components/QuietReplay";

const samplePgn = `[Event "Paris Opera"]
[Site "Paris FRA"]
[Date "1858.??.??"]
[White "Paul Morphy"]
[Black "Duke Karl / Count Isouard"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;

export default function RelaxPage() {
  const t = useTranslations("relax");
  const [fileName, setFileName] = useState<string | null>(null);
  const [pgn, setPgn] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setPgn(await file.text());
  }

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
      </section>

      <section className="mr-container mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6">
          <p className="mr-kicker text-[#4b5563]">{t("importKicker")}</p>
          <h2 className="mt-2 text-2xl font-bold text-[#111111]">
            {t("importTitle")}
          </h2>

          <label className="mt-5 flex cursor-pointer items-center justify-center border border-dashed border-[#9aa3ad] bg-[#f7fafc] px-4 py-6 text-sm text-[#4b5563] transition hover:border-[#0f5ea8]">
            <input
              type="file"
              accept=".pgn,text/plain"
              onChange={onFile}
              className="hidden"
            />
            {t("chooseFile")}
          </label>

          <div className="mt-3 flex items-center justify-between text-sm text-[#4b5563]">
            <span>
              {fileName ? t("loaded", { name: fileName }) : t("noFile")}
            </span>
            <button
              onClick={() => {
                setPgn(samplePgn);
                setFileName("morphy-opera-game.pgn");
              }}
              className="font-semibold text-[#0f5ea8] hover:underline"
            >
              {t("useSample")}
            </button>
          </div>

          <label className="mt-5 block text-sm font-semibold text-[#111111]">
            {t("orPaste")}
          </label>
          <textarea
            value={pgn}
            onChange={(e) => setPgn(e.target.value)}
            rows={7}
            placeholder='[Event "..."]'
            className="mt-2 w-full border border-[#c8cdd3] bg-white p-3 font-mono text-sm text-[#111111] outline-none focus:border-[#0f5ea8]"
          />

          {pgn ? (
            <p className="mt-3 text-sm text-[#4b5563]">
              {t("ready", { count: pgn.length })}
            </p>
          ) : null}
        </div>

        <QuietReplay pgn={pgn} />
      </section>
    </main>
  );
}
