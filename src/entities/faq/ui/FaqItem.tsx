import type { FaqEntry } from "../model/types";
import styles from "./FaqItem.module.css";

export function FaqItem({ item }: { item: FaqEntry }) {
  return (
    <details className={styles.item}>
      <summary>{item.question}</summary>
      <p>{item.answer}</p>
    </details>
  );
}
