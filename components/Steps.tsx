"use client";
import type { Step } from "@/content/landing";
import { stepTabId, useSteps } from "@/hooks/useSteps";
import { Phone } from "./Phone";
import { PhoneImage } from "./PhoneImage";
import s from "./Steps.module.css";

export function Steps({ steps }: { steps: Step[] }) {
  const { index, manual, rootRef, select, onKeyDown, pause, resume } = useSteps(steps.length);

  return (
    <section className={s.wrap}>
      <div
        ref={rootRef}
        className={`container ${s.steps}`}
        aria-labelledby="steps-title"
        data-reveal
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
      >
        <h2 id="steps-title" className="sr">
          Шаги до первой цели
        </h2>
        <div>
          <div className={s.tabs} role="tablist" aria-label="Шаги">
            {steps.map((_, k) => (
              <button
                key={k}
                id={stepTabId(k)}
                role="tab"
                aria-selected={k === index}
                aria-controls="panel"
                tabIndex={k === index ? 0 : -1}
                className={`${s.tab} ${k === index ? s.tabActive : ""}`}
                onClick={() => select(k)}
                onKeyDown={(e) => onKeyDown(e, k)}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <div
            key={index}
            className={s.panel}
            id="panel"
            role="tabpanel"
            aria-live={manual ? "polite" : "off"}
          >
            <h3>{steps[index].title}</h3>
            <p>{steps[index].text}</p>
          </div>
        </div>
        <div className={s.phoneWrap}>
          <Phone small>
            {steps.map((st, k) => (
              <PhoneImage
                key={k}
                stacked
                active={k === index}
                lazy={k > 0}
                src={`/assets/${st.image}`}
                alt={st.alt}
              />
            ))}
          </Phone>
        </div>
      </div>
    </section>
  );
}
