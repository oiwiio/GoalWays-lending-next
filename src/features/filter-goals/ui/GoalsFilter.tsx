"use client";
import { useGoalsFilter } from "../model/useGoalsFilter";
import styles from "./GoalsFilter.module.css";

type ExtraAction = { label: string; onClick: () => void; disabled?: boolean };

/** Фильтр целей по категориям. Дополнительное действие (например, «Обновить») идёт последней кнопкой. */
export function GoalsFilter({
  categories,
  extraAction,
}: {
  categories: string[];
  extraAction?: ExtraAction;
}) {
  const { activeCategory, setActiveCategory } = useGoalsFilter();
  return (
    <div className={styles.filters} role="group" aria-label="Категории целей">
      {categories.map((category) => (
        <button
          key={category}
          aria-pressed={category === activeCategory}
          className={`${styles.filter} ${category === activeCategory ? styles.filterOn : ""}`}
          onClick={() => setActiveCategory(category)}
        >
          {category}
        </button>
      ))}
      {extraAction && (
        <button
          className={`${styles.filter} ${styles.refresh}`}
          onClick={extraAction.onClick}
          disabled={extraAction.disabled}
        >
          {extraAction.label}
        </button>
      )}
    </div>
  );
}
