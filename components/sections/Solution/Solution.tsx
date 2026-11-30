import { cards } from "@/content/landing";
import { revealDelay } from "@/lib/reveal";
import s from "./Solution.module.css";

export function Solution() {
  return (
    <section className={`container ${s.solution}`} id="solution">
      <span className="eyebrow" data-reveal>
        Почему Goal Ways?
      </span>
      <h2 data-reveal style={revealDelay(0.1)}>
        Прокрастинация мешает жить?
        <br />
        Мы знаем решение
      </h2>
      <p className={s.lead} data-reveal style={revealDelay(0.2)}>
        Откладывать дела легко, а вот начать - сложно. Ручное планирование требует времени и сил, а
        без структуры и правильной постановки целей энтузиазм быстро гаснет. Goal Ways делает иначе:
      </p>
      <ul className={s.cards}>
        {cards.map((c, k) => (
          <li className={s.card} key={c.title} data-reveal style={revealDelay(k * 0.12)}>
            <span className={s.ico} aria-hidden="true">
              {c.icon}
            </span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
