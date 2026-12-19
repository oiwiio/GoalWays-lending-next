import type { Review } from "../model/types";
import s from "./ReviewCard.module.css";

export function ReviewCard({ review: r }: { review: Review }) {
  return (
    <li className={s.review}>
      <p>{r.text}</p>
      <footer>
        <strong>{r.name}</strong>
        <span>{r.role}</span>
      </footer>
    </li>
  );
}
