import type { CSSProperties } from "react";

/** Задержка появления блока с атрибутом data-reveal (читается в globals.css через --d). */
export const revealDelay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
