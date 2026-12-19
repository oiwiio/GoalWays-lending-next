import type { FaqItem } from "../model/types";
import s from "./FaqItemView.module.css";

export function FaqItemView({ item }: { item: FaqItem }) {
  return (
    <details className={s.item}>
      <summary>{item.q}</summary>
      <p>{item.a}</p>
    </details>
  );
}
