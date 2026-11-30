import type { FaqItem } from "@/content/mock";
import s from "./Faq.module.css";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section className={`container ${s.section}`} id="faq" data-reveal>
      <span className="eyebrow">Частые вопросы</span>
      <h2>Остались вопросы?</h2>
      <div className={s.list}>
        {items.map((f) => (
          <details key={f.id} className={s.item}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
