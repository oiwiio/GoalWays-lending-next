import { FaqItem, type FaqEntry } from "@/entities/faq";
import styles from "./Faq.module.css";

export function Faq({ items }: { items: FaqEntry[] }) {
  return (
    <section className={`container ${styles.section}`} id="faq" data-reveal>
      <span className="eyebrow">Частые вопросы</span>
      <h2>Остались вопросы?</h2>
      <div className={styles.list}>
        {items.map((entry) => (
          <FaqItem key={entry.id} item={entry} />
        ))}
      </div>
    </section>
  );
}
