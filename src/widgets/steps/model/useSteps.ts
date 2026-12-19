"use client";
import { useCallback, useEffect, useState } from "react";
import { useInView } from "@/shared/lib";

export const stepTabId = (stepIndex: number) => `t${stepIndex + 1}`;

/** Логика блока шагов: активный шаг, автопереключение, управление с клавиатуры. */
export function useSteps(stepCount: number, autoplayIntervalMs = 5000) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPickedStep, setUserPickedStep] = useState(false); // после ручного выбора автопереключение выключено
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false); // курсор или фокус внутри блока
  const [rootRef, isInView] = useInView<HTMLDivElement>();

  useEffect(() => {
    if (userPickedStep || isAutoplayPaused || !isInView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setActiveIndex((current) => (current + 1) % stepCount),
      autoplayIntervalMs,
    );
    return () => clearInterval(timer);
  }, [userPickedStep, isAutoplayPaused, isInView, stepCount, autoplayIntervalMs]);

  const selectStep = useCallback((stepIndex: number) => {
    setUserPickedStep(true);
    setActiveIndex(stepIndex);
  }, []);

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent, tabIndex: number) => {
      const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!direction) return;
      const nextIndex = (tabIndex + direction + stepCount) % stepCount;
      selectStep(nextIndex);
      document.getElementById(stepTabId(nextIndex))?.focus();
    },
    [stepCount, selectStep],
  );

  const pauseAutoplay = useCallback(() => setIsAutoplayPaused(true), []);
  const resumeAutoplay = useCallback(() => setIsAutoplayPaused(false), []);

  return {
    activeIndex,
    userPickedStep,
    rootRef,
    selectStep,
    handleTabKeyDown,
    pauseAutoplay,
    resumeAutoplay,
  };
}
