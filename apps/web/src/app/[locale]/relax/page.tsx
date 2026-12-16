"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Breadcrumbs from "@/components/Breadcrumbs";

const samplePgn = `[Event "Sample slow replay"]
[Site "MatchReady"]
[Date "2025.12.16"]
[White "Quiet White"]
[Black "Quiet Black"]
[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *`;

const timers = ["off", "10", "20", "30", "45"] as const;

export default function RelaxPage() {
  const t = useTranslations("relax");
  const [fileName, setFileName] = useState<string | null>(null);
  const [pgn, setPgn] = useState("");
  const [timer, setTimer] = useState<(typeof timers)[number]>("20");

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

      <section className="mr-container mt-10 grid gap-6 lg:grid-cols-2">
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
            <span>{fileName ? t("loaded", { name: fileName }) : t("noFile")}</span>
            <button
              onClick={() => {
                setPgn(samplePgn);
                setFileName("sample-quiet-replay.pgn");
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

        <div className="border border-[#d7dce2] bg-[#f7fafc] p-6">
          <p className="mr-kicker text-[#4b5563]">{t("windKicker")}</p>
          <h2 className="mt-2 text-2xl font-bold text-[#111111]">
            {t("windTitle")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
            {t("windText")}
          </p>

          <p className="mt-6 text-sm font-semibold text-[#111111]">
            {t("sleepLabel")}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {timers.map((value) => (
              <button
                key={value}
                onClick={() => setTimer(value)}
                className={`border px-4 py-2 text-sm font-semibold transition ${
                  timer === value
                    ? "border-[#c8102e] bg-[#c8102e] text-white"
                    : "border-[#c8cdd3] bg-white text-[#111111] hover:border-[#0f5ea8]"
                }`}
              >
                {value === "off" ? t("off") : t("minutes", { n: Number(value) })}
              </button>
            ))}
          </div>

          <div className="mt-6 border border-[#d7dce2] bg-white p-4 text-sm text-[#4b5563]">
            {timer === "off" ? t("timerOff") : t("timerSet", { n: timer })}
          </div>
        </div>
      </section>
    </main>
  );
}
