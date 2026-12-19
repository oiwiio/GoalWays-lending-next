import { ReviewCard, type Review } from "@/entities/review";
import styles from "./Reviews.module.css";

export function Reviews({ items }: { items: Review[] }) {
  return (
    <section className={`container ${styles.section}`} id="reviews" data-reveal>
      <span className="eyebrow">Отзывы</span>
      <h2>Что говорят пользователи</h2>
      <ul className={styles.list}>
        {items.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
    </section>
  );
}
