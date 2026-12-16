"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

type MoveLite = { san: string; from: string; to: string };

type ParsedGame = {
  headers: {
    white: string;
    black: string;
    event: string;
    date: string;
    result: string;
  };
  moves: MoveLite[];
  positions: string[];
};

function normalizePgn(pgn: string) {
  return pgn.replace(/\r\n/g, "\n").trim();
}

function firstGameOnly(pgn: string) {
  const parts = pgn.split(/\n\s*\n(?=\[Event\s)/);
  return parts[0].trim();
}

function parseGame(raw: string): ParsedGame {
  const pgn = firstGameOnly(normalizePgn(raw));
  const chess = new Chess();
  chess.loadPgn(pgn);

  const h = chess.header() as unknown as Record<string, string>;
  const pick = (k: string) =>
    h[k] ?? h[k.toLowerCase()] ?? h[k.toUpperCase()] ?? "";

  const history = chess.history({ verbose: true });
  const replay = new Chess();
  const positions: string[] = [replay.fen()];
  const moves: MoveLite[] = history.map((m) => {
    replay.move(m.san);
    positions.push(replay.fen());
    return { san: m.san, from: m.from, to: m.to };
  });

  return {
    headers: {
      white: pick("White") || "White",
      black: pick("Black") || "Black",
      event: pick("Event"),
      date: pick("Date"),
      result: pick("Result"),
    },
    moves,
    positions,
  };
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const speeds = [2, 3, 5, 8];
const sleepChoices = ["off", 10, 20, 30, 45] as const;

export default function QuietReplay({ pgn }: { pgn: string }) {
  const t = useTranslations("relax.board");

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedSec, setSpeedSec] = useState(3);
  const [sleepSecLeft, setSleepSecLeft] = useState(0);
  const [sleepChoice, setSleepChoice] =
    useState<(typeof sleepChoices)[number]>("off");
  const [sleepDone, setSleepDone] = useState(false);

  const parsed = useMemo(() => {
    if (!pgn.trim()) return { kind: "empty" as const };
    try {
      return { kind: "ok" as const, game: parseGame(pgn) };
    } catch {
      return { kind: "error" as const };
    }
  }, [pgn]);

  const game = parsed.kind === "ok" ? parsed.game : null;
  const total = game ? game.moves.length : 0;

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
    setSleepDone(false);
  }, [pgn]);

  useEffect(() => {
    if (index > total) setIndex(total);
  }, [index, total]);

  useEffect(() => {
    if (!playing || !game) return;
    if (index >= total) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(
      () => setIndex((i) => Math.min(i + 1, total)),
      speedSec * 1000
    );
    return () => clearTimeout(id);
  }, [playing, index, speedSec, game, total]);

  useEffect(() => {
    if (sleepSecLeft <= 0) return;
    const id = setTimeout(() => {
      if (sleepSecLeft <= 1) {
        setSleepSecLeft(0);
        setPlaying(false);
        setSleepDone(true);
      } else {
        setSleepSecLeft((s) => s - 1);
      }
    }, 1000);
    return () => clearTimeout(id);
  }, [sleepSecLeft]);

  function chooseSleep(v: (typeof sleepChoices)[number]) {
    setSleepChoice(v);
    setSleepDone(false);
    if (v === "off") setSleepSecLeft(0);
    else setSleepSecLeft(v * 60);
  }

  function togglePlay() {
    setSleepDone(false);
    if (!game) return;
    if (playing) {
      setPlaying(false);
      return;
    }
    if (index >= total) setIndex(0);
    setPlaying(true);
  }

  return (
    <div className="border border-[#d7dce2] border-t-4 border-t-[#0f5ea8] bg-white p-6">
      {parsed.kind === "empty" ? (
        <p className="text-[15px] leading-relaxed text-[#4b5563]">
          {t("empty")}
        </p>
      ) : parsed.kind === "error" ? (
        <div className="border-l-4 border-[#c8102e] bg-[#fdf3f4] p-4 text-[15px] text-[#374151]">
          {t("parseError")}
        </div>
      ) : game ? (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[17px] font-bold text-[#111111]">
                {game.headers.white} — {game.headers.black}
              </p>
              <p className="mt-1 text-sm text-[#4b5563]">
                {[
                  game.headers.event,
                  game.headers.date,
                  game.headers.result,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <p className="font-mono text-sm text-[#4b5563]">
              {t("moveLabel", {
                current: Math.min(index, total),
                total,
              })}
            </p>
          </div>

          <div className="mx-auto mt-5 w-full max-w-[420px]">
            <Chessboard
              options={{
                position:
                  game.positions[Math.min(index, game.positions.length - 1)],
                allowDragging: false,
                animationDurationInMs: 700,
                boardOrientation: "white",
                darkSquareStyle: { backgroundColor: "#4b5563" },
                lightSquareStyle: { backgroundColor: "#c3c8cf" },
              }}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setPlaying(false);
                  setIndex(0);
                }}
                disabled={index === 0}
                className="border border-[#c8cdd3] px-3 py-1.5 text-sm font-semibold text-[#111111] transition hover:border-[#0f5ea8] disabled:opacity-40"
              >
                {t("start")}
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setIndex((i) => Math.max(0, i - 1));
                }}
                disabled={index === 0}
                className="border border-[#c8cdd3] px-3 py-1.5 text-sm font-semibold text-[#111111] transition hover:border-[#0f5ea8] disabled:opacity-40"
              >
                {t("prev")}
              </button>
              <button
                onClick={togglePlay}
                disabled={total === 0}
                className="bg-[#c8102e] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-[#a30d25] disabled:opacity-40"
              >
                {playing ? t("pause") : t("play")}
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setIndex((i) => Math.min(total, i + 1));
                }}
                disabled={index >= total}
                className="border border-[#c8cdd3] px-3 py-1.5 text-sm font-semibold text-[#111111] transition hover:border-[#0f5ea8] disabled:opacity-40"
              >
                {t("next")}
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setIndex(total);
                }}
                disabled={index >= total}
                className="border border-[#c8cdd3] px-3 py-1.5 text-sm font-semibold text-[#111111] transition hover:border-[#0f5ea8] disabled:opacity-40"
              >
                {t("end")}
              </button>
            </div>

            <label className="flex items-center gap-2 text-sm text-[#4b5563]">
              <span className="font-semibold text-[#111111]">
                {t("speedLabel")}
              </span>
              <select
                value={speedSec}
                onChange={(e) => setSpeedSec(Number(e.target.value))}
                className="border border-[#c8cdd3] bg-white px-2 py-1.5 text-sm text-[#111111] outline-none focus:border-[#0f5ea8]"
              >
                {speeds.map((s) => (
                  <option key={s} value={s}>
                    {t("speedSeconds", { n: s })}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6 border-t border-[#e5e7eb] pt-5">
            <p className="text-sm font-semibold text-[#111111]">
              {t("sleepLabel")}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {sleepChoices.map((v) => (
                <button
                  key={String(v)}
                  onClick={() => chooseSleep(v)}
                  className={`border px-3 py-1.5 text-sm font-semibold transition ${
                    sleepChoice === v
                      ? "border-[#c8102e] bg-[#c8102e] text-white"
                      : "border-[#c8cdd3] bg-white text-[#111111] hover:border-[#0f5ea8]"
                  }`}
                >
                  {v === "off"
                    ? t("sleepOff")
                    : t("sleepMinutes", { n: v })}
                </button>
              ))}
            </div>
            {sleepSecLeft > 0 ? (
              <p className="mt-3 font-mono text-sm text-[#4b5563]">
                {t("sleepRemaining", { time: fmt(sleepSecLeft) })}
              </p>
            ) : sleepDone ? (
              <p className="mt-3 text-sm text-[#4b5563]">{t("sleepDone")}</p>
            ) : null}
          </div>

          <p className="mt-5 text-[13px] leading-relaxed text-[#6b7280]">
            {t("hint")}
          </p>
        </>
      ) : null}
    </div>
  );
}
