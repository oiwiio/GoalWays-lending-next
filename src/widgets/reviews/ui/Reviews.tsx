import { ReviewCard, type Review } from "@/entities/review";
import s from "./Reviews.module.css";

export function Reviews({ items }: { items: Review[] }) {
  return (
    <section className={`container ${s.section}`} id="reviews" data-reveal>
      <span className="eyebrow">Отзывы</span>
      <h2>Что говорят пользователи</h2>
      <ul className={s.list}>
        {items.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </ul>
    </section>
  );
}
