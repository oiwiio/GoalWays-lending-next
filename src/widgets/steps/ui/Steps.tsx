"use client";
import type { Step } from "@/entities/step";
import { stepTabId, useSteps } from "../model/useSteps";
import { Phone, PhoneImage } from "@/shared/ui/Phone";
import styles from "./Steps.module.css";

export function Steps({ steps }: { steps: Step[] }) {
  const {
    activeIndex,
    userPickedStep,
    rootRef,
    selectStep,
    handleTabKeyDown,
    pauseAutoplay,
    resumeAutoplay,
  } = useSteps(steps.length);

  return (
    <section className={styles.wrap}>
      <div
        ref={rootRef}
        className={`container ${styles.steps}`}
        aria-labelledby="steps-title"
        data-reveal
        onMouseEnter={pauseAutoplay}
        onMouseLeave={resumeAutoplay}
        onFocus={pauseAutoplay}
        onBlur={resumeAutoplay}
      >
        <h2 id="steps-title" className="sr">
          Шаги до первой цели
        </h2>
        <div>
          <div className={styles.tabs} role="tablist" aria-label="Шаги">
            {steps.map((_, stepIndex) => (
              <button
                key={stepIndex}
                id={stepTabId(stepIndex)}
                role="tab"
                aria-selected={stepIndex === activeIndex}
                aria-controls="panel"
                tabIndex={stepIndex === activeIndex ? 0 : -1}
                className={`${styles.tab} ${stepIndex === activeIndex ? styles.tabActive : ""}`}
                onClick={() => selectStep(stepIndex)}
                onKeyDown={(event) => handleTabKeyDown(event, stepIndex)}
              >
                {stepIndex + 1}
              </button>
            ))}
          </div>
          <div
            key={activeIndex}
            className={styles.panel}
            id="panel"
            role="tabpanel"
            aria-live={userPickedStep ? "polite" : "off"}
          >
            <h3>{steps[activeIndex].title}</h3>
            <p>{steps[activeIndex].text}</p>
          </div>
        </div>
        <div className={styles.phoneWrap}>
          <Phone small>
            {steps.map((step, stepIndex) => (
              <PhoneImage
                key={stepIndex}
                stacked
                active={stepIndex === activeIndex}
                lazy={stepIndex > 0}
                src={`/assets/${step.image}`}
                alt={step.alt}
              />
            ))}
          </Phone>
        </div>
      </div>
    </section>
  );
}
