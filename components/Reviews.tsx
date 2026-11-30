import type { Review } from "@/content/mock";
import s from "./Reviews.module.css";

export function Reviews({ items }: { items: Review[] }) {
  return (
    <section className={`container ${s.section}`} id="reviews" data-reveal>
      <span className="eyebrow">Отзывы</span>
      <h2>Что говорят пользователи</h2>
      <ul className={s.list}>
        {items.map((r) => (
          <li key={r.id} className={s.review}>
            <p>{r.text}</p>
            <footer>
              <strong>{r.name}</strong>
              <span>{r.role}</span>
            </footer>
          </li>
        ))}
      </ul>
    </section>
  );
}
