"use client";

import { create } from "zustand";

type RoutineState = {
  stepIndex: number;
  remainingSec: number;
  running: boolean;
  finished: boolean;
  start: (initialSec: number) => void;
  tick: () => void;
  nextStep: (nextSec: number) => void;
  reset: () => void;
  setRunning: (v: boolean) => void;
};

export const useRoutine = create<RoutineState>((set) => ({
  stepIndex: 0,
  remainingSec: 0,
  running: false,
  finished: false,
  start: (initialSec) =>
    set({ stepIndex: 0, remainingSec: initialSec, running: true, finished: false }),
  tick: () =>
    set((s) => {
      if (!s.running || s.remainingSec <= 0) return s;
      return { remainingSec: s.remainingSec - 1 };
    }),
  nextStep: (nextSec) =>
    set((s) => ({
      stepIndex: s.stepIndex + 1,
      remainingSec: nextSec,
      running: true,
    })),
  reset: () =>
    set({ stepIndex: 0, remainingSec: 0, running: false, finished: false }),
  setRunning: (v) => set({ running: v }),
}));
