"use client";
import { useCallback, useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

export const stepTabId = (k: number) => `t${k + 1}`;

/** Логика блока шагов: выбранный шаг, автопереключение, управление с клавиатуры. */
export function useSteps(count: number, intervalMs = 5000) {
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false); // пользователь выбрал шаг сам
  const [paused, setPaused] = useState(false); // курсор или фокус внутри блока
  const [rootRef, inView] = useInView<HTMLDivElement>();

  useEffect(() => {
    if (manual || paused || !inView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((v) => (v + 1) % count), intervalMs);
    return () => clearInterval(t);
  }, [manual, paused, inView, count, intervalMs]);

  const select = useCallback((n: number) => {
    setManual(true);
    setIndex(n);
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent, n: number) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const next = (n + d + count) % count;
      select(next);
      document.getElementById(stepTabId(next))?.focus();
    },
    [count, select],
  );

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  return { index, manual, rootRef, select, onKeyDown, pause, resume };
}
