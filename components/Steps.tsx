"use client";
import { useEffect, useRef, useState } from "react";
import type { Step } from "@/content/landing";

export function Steps({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [missing, setMissing] = useState<Record<number, boolean>>({});
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (manual || paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 5000);
    return () => clearInterval(t);
  }, [manual, paused, visible, steps.length]);

  const pick = (n: number) => {
    setManual(true);
    setI(n);
  };
  const onKey = (e: React.KeyboardEvent, n: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const m = (n + d + steps.length) % steps.length;
    pick(m);
    document.getElementById(`t${m + 1}`)?.focus();
  };

  return (
    <section className="steps-wrap">
      <div
        ref={root}
        className="steps container"
        aria-labelledby="steps-title"
        data-reveal
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <h2 id="steps-title" className="sr">Шаги до первой цели</h2>
        <div className="steps__body">
          <div className="tabs" role="tablist" aria-label="Шаги">
            {steps.map((_, k) => (
              <button
                key={k}
                id={`t${k + 1}`}
                role="tab"
                aria-selected={k === i}
                aria-controls="panel"
                tabIndex={k === i ? 0 : -1}
                className={k === i ? "is-active" : undefined}
                onClick={() => pick(k)}
                onKeyDown={(e) => onKey(e, k)}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <div key={i} className="panel swap" id="panel" role="tabpanel" aria-live={manual ? "polite" : "off"}>
            <h3>{steps[i].title}</h3>
            <p>{steps[i].text}</p>
          </div>
        </div>
        <div className="phone phone--sm">
          <div className="phone__screen" aria-hidden="true">
            <i className="l w60" /><i className="l w90" />
            <div className="grid3"><i /><i /><i /></div>
            <div className="box" />
          </div>
          {steps.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={k}
              className={`phone__img${k === i ? " is-active" : ""}${missing[k] ? " is-missing" : ""}`}
              src={encodeURI(`/assets/${s.image}`)}
              alt={s.alt}
              width={170}
              height={360}
              loading={k === 0 ? undefined : "lazy"}
              aria-hidden={k !== i}
              onError={() => setMissing((m) => ({ ...m, [k]: true }))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
