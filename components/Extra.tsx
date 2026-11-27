import type { FaqItem, Review } from "@/content/mock";

export function Reviews({ items }: { items: Review[] }) {
  return (
    <section className="reviews container" id="reviews" data-reveal>
      <span className="eyebrow">Отзывы</span>
      <h2>Что говорят пользователи</h2>
      <ul className="review-list">
        {items.map((r) => (
          <li key={r.id} className="review">
            <p>{r.text}</p>
            <footer><strong>{r.name}</strong><span>{r.role}</span></footer>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section className="faq container" id="faq" data-reveal>
      <span className="eyebrow">Частые вопросы</span>
      <h2>Остались вопросы?</h2>
      <div className="faq__list">
        {items.map((f) => (
          <details key={f.id}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
