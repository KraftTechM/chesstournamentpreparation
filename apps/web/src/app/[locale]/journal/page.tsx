"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Breadcrumbs from "@/components/Breadcrumbs";

const emotionIds = [
  "calm",
  "tilted",
  "tired",
  "sharp",
  "flat",
  "anxious",
  "confident",
] as const;

const STORAGE_KEY = "matchready.journal.v1";

type Entry = {
  emotion: string;
  proud: string;
  different: string;
  leave: string;
  savedAt: string;
};

export default function JournalPage() {
  const t = useTranslations("journal");
  const [emotion, setEmotion] = useState("");
  const [proud, setProud] = useState("");
  const [different, setDifferent] = useState("");
  const [leave, setLeave] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const entry: Entry = JSON.parse(raw);
      setEmotion(entry.emotion || "");
      setProud(entry.proud || "");
      setDifferent(entry.different || "");
      setLeave(entry.leave || "");
    } catch {
      // ignore corrupt storage
    }
  }, []);

  function save() {
    const entry: Entry = {
      emotion,
      proud,
      different,
      leave,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    setStatus(t("saved"));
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

      <section className="mr-container mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="border border-[#d7dce2] bg-white p-6">
          <p className="text-sm font-semibold text-[#111111]">{t("feel")}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {emotionIds.map((id) => (
              <button
                key={id}
                onClick={() => setEmotion(id)}
                className={`border px-4 py-2 text-sm font-semibold transition ${
                  emotion === id
                    ? "border-[#c8102e] bg-[#c8102e] text-white"
                    : "border-[#c8cdd3] bg-white text-[#111111] hover:border-[#0f5ea8]"
                }`}
              >
                {t(`emotions.${id}`)}
              </button>
            ))}
          </div>

          <label className="mt-6 block text-sm font-semibold text-[#111111]">
            {t("proud")}
          </label>
          <textarea
            value={proud}
            onChange={(e) => setProud(e.target.value)}
            rows={2}
            className="mt-2 w-full border border-[#c8cdd3] bg-white p-3 text-[15px] text-[#111111] outline-none focus:border-[#0f5ea8]"
          />

          <label className="mt-5 block text-sm font-semibold text-[#111111]">
            {t("different")}
          </label>
          <textarea
            value={different}
            onChange={(e) => setDifferent(e.target.value)}
            rows={2}
            className="mt-2 w-full border border-[#c8cdd3] bg-white p-3 text-[15px] text-[#111111] outline-none focus:border-[#0f5ea8]"
          />

          <label className="mt-5 block text-sm font-semibold text-[#111111]">
            {t("leave")}
          </label>
          <textarea
            value={leave}
            onChange={(e) => setLeave(e.target.value)}
            rows={2}
            className="mt-2 w-full border border-[#c8cdd3] bg-white p-3 text-[15px] text-[#111111] outline-none focus:border-[#0f5ea8]"
          />

          <button
            onClick={save}
            className="mt-6 bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
          >
            {t("save")}
          </button>
          {status ? <p className="mt-3 text-sm text-[#4b5563]">{status}</p> : null}
        </div>

        <aside className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-[#f7fafc] p-6 lg:self-start">
          <p className="mr-kicker text-[#4b5563]">{t("ruleKicker")}</p>
          <h2 className="mt-2 text-2xl font-bold text-[#111111]">
            {t("ruleTitle")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
            {t("ruleText")}
          </p>
        </aside>
      </section>
    </main>
  );
}
