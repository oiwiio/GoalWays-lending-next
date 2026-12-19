"use client";
import { useState } from "react";
import s from "./Phone.module.css";

type Props = { src: string; alt: string; active?: boolean; stacked?: boolean; lazy?: boolean };

/** Скриншот внутри телефона. Если файла нет, скрывается и остаётся заглушка. */
export function PhoneImage({ src, alt, active = true, stacked, lazy }: Props) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  const cls = [s.img, stacked && s.stacked, active && s.active].filter(Boolean).join(" ");
  return (
    <img
      className={cls}
      src={encodeURI(src)}
      alt={alt}
      width={170}
      height={360}
      loading={lazy ? "lazy" : undefined}
      aria-hidden={!active}
      onError={() => setMissing(true)}
    />
  );
}
