import type { Review } from "../model/types";
import styles from "./ReviewCard.module.css";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <li className={styles.review}>
      <p>{review.text}</p>
      <footer>
        <strong>{review.name}</strong>
        <span>{review.role}</span>
      </footer>
    </li>
  );
}
