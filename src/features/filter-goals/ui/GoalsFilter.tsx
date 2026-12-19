"use client";
import { useGoalsFilter } from "../model/store";
import s from "./GoalsFilter.module.css";

type Action = { label: string; onClick: () => void; disabled?: boolean };

/** Фильтр целей по категориям. Дополнительное действие (например, «Обновить») идёт последней кнопкой. */
export function GoalsFilter({ categories, action }: { categories: string[]; action?: Action }) {
  const { category, setCategory } = useGoalsFilter();
  return (
    <div className={s.filters} role="group" aria-label="Категории целей">
      {categories.map((c) => (
        <button
          key={c}
          aria-pressed={c === category}
          className={`${s.filter} ${c === category ? s.filterOn : ""}`}
          onClick={() => setCategory(c)}
        >
          {c}
        </button>
      ))}
      {action && (
        <button
          className={`${s.filter} ${s.refresh}`}
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
