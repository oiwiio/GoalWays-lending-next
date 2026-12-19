import { benefitCards } from "../config/benefitCards";
import { revealDelay } from "@/shared/lib";
import styles from "./Solution.module.css";

export function Solution() {
  return (
    <section className={`container ${styles.solution}`} id="solution">
      <span className="eyebrow" data-reveal>
        Почему Goal Ways?
      </span>
      <h2 data-reveal style={revealDelay(0.1)}>
        Прокрастинация мешает жить?
        <br />
        Мы знаем решение
      </h2>
      <p className={styles.lead} data-reveal style={revealDelay(0.2)}>
        Откладывать дела легко, а вот начать - сложно. Ручное планирование требует времени и сил, а
        без структуры и правильной постановки целей энтузиазм быстро гаснет. Goal Ways делает иначе:
      </p>
      <ul className={styles.cards}>
        {benefitCards.map((card, index) => (
          <li
            className={styles.card}
            key={card.title}
            data-reveal
            style={revealDelay(index * 0.12)}
          >
            <span className={styles.icon} aria-hidden="true">
              {card.icon}
            </span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
