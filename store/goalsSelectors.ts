import type { Goal } from "@/content/mock";

export const ALL = "Все";

/** Список категорий для фильтра: «Все» и уникальные категории из целей. */
export const selectCategories = (goals: Goal[]) => [
  ALL,
  ...Array.from(new Set(goals.map((g) => g.category))),
];

/** Цели выбранной категории. */
export const selectVisible = (goals: Goal[], category: string) =>
  category === ALL ? goals : goals.filter((g) => g.category === category);

/** Прогресс цели в процентах. */
export const selectProgress = (g: Goal) => (g.total ? Math.round((g.done / g.total) * 100) : 0);
