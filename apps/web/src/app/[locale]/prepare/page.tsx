"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrepareSubnav from "@/components/PrepareSubnav";
import { useRoutine } from "@/stores/routine";

type Step = { id: string; label: string; detail: string; durationSec: number };

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function PreparePage() {
  const t = useTranslations("prepare");
  const tCore = useTranslations("routines.tMinus60");
  const tFull = useTranslations("routines.tMinus60Full");
  const [routineId, setRoutineId] = useState<"core" | "full">("core");
  const tr = routineId === "core" ? tCore : tFull;
  const steps = tr.raw("steps") as Step[];

  const {
    stepIndex,
    remainingSec,
    running,
    finished,
    start,
    tick,
    nextStep,
    reset,
    setRunning,
  } = useRoutine();

  useEffect(() => {
    reset();
  }, [routineId, reset]);

  const step = steps[stepIndex];
  const notStarted = !running && remainingSec === 0 && stepIndex === 0 && !finished;
  const displaySec = notStarted ? steps[0].durationSec : remainingSec;
  const stepTotal = step?.durationSec || 1;
  const progress =
    notStarted || finished
      ? 0
      : Math.min(1, Math.max(0, 1 - remainingSec / stepTotal));

  useEffect(() => {
    if (!running) return;
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [running, tick]);

  useEffect(() => {
    if (!running || !step) return;
    if (remainingSec > 0) return;
    if (stepIndex < steps.length - 1) {
      nextStep(steps[stepIndex + 1].durationSec);
    } else {
      setRunning(false);
      useRoutine.setState({ finished: true });
    }
  }, [remainingSec, running, stepIndex, steps, nextStep, setRunning]);

  return (
    <main className="pb-20">
      <div className="mr-container pt-6">
        <Breadcrumbs
          items={[
            { label: t("breadcrumb"), href: "/prepare" },
            { label: tr("name") },
          ]}
        />
      </div>

      <section className="mr-container pt-6">
        <PrepareSubnav />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mr-kicker text-[#0f5ea8]">{t("kicker")}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#111111]">
              {tr("name")}
            </h1>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#4b5563]">
              {t("summary")}
            </p>
          </div>

          <div className="w-full max-w-xs">
            <label
              htmlFor="routine-select"
              className="mr-kicker block text-[#4b5563]"
            >
              {t("routineLabel")}
            </label>
            <select
              id="routine-select"
              value={routineId}
              onChange={(e) => setRoutineId(e.target.value as "core" | "full")}
              className="mt-2 w-full border border-[#c8cdd3] bg-white px-3 py-2.5 text-[15px] text-[#111111] outline-none focus:border-[#0f5ea8]"
            >
              <option value="core">{t("routineCore")}</option>
              <option value="full">{t("routineFull")}</option>
            </select>
          </div>
        </div>
      </section>

      <section className="mr-container mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ol className="space-y-3">
          {steps.map((s, i) => {
            const isCurrent = i === stepIndex && !finished;
            return (
              <li
                key={s.id}
                className={`border border-[#d7dce2] p-5 transition ${
                  isCurrent
                    ? "border-l-4 border-l-[#c8102e] bg-[#f7fafc]"
                    : "bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center border text-sm font-semibold ${
                        isCurrent
                          ? "border-[#c8102e] bg-[#c8102e] text-white"
                          : "border-[#c8cdd3] bg-white text-[#0f5ea8]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[#111111]">
                        {s.label}
                      </h2>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#4b5563]">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-sm tabular-nums text-[#4b5563]">
                    {fmt(s.durationSec)}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6">
            {finished ? (
              <div>
                <p className="mr-kicker text-[#0f5ea8]">
                  {t("completeKicker")}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#111111]">
                  {t("completeTitle")}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
                  {t("completeText")}
                </p>
                <button
                  onClick={() => reset()}
                  className="mt-6 w-full border border-[#2b2b2b] px-4 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#f0f2f5]"
                >
                  {t("again")}
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-4">
                  <p className="mr-kicker text-[#4b5563]">
                    {t("step", { current: stepIndex + 1, total: steps.length })}
                  </p>
                  <span className="font-mono text-sm text-[#4b5563]">
                    {fmt(stepTotal)}
                  </span>
                </div>

                <p className="mt-4 font-mono text-6xl font-semibold leading-none tabular-nums text-[#111111]">
                  {fmt(displaySec)}
                </p>

                <div className="mt-5 h-1.5 w-full bg-[#e5e7eb]">
                  <div
                    className="h-full bg-[#0f5ea8] transition-[width] duration-300"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>

                <div className="mt-5">
                  <h2 className="text-xl font-bold text-[#111111]">
                    {step?.label}
                  </h2>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#4b5563]">
                    {step?.detail}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  {notStarted ? (
                    <button
                      onClick={() => start(steps[0].durationSec)}
                      className="w-full bg-[#c8102e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
                    >
                      {t("start")}
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setRunning(!running)}
                        className="w-full bg-[#c8102e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a30d25]"
                      >
                        {running ? t("pause") : t("resume")}
                      </button>
                      <button
                        onClick={() => reset()}
                        className="w-full border border-[#2b2b2b] px-4 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#f0f2f5]"
                      >
                        {t("restart")}
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
