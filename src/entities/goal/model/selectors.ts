import type { Goal } from "./types";

export const ALL_CATEGORIES = "Все";

/** Список категорий для фильтра: «Все» и уникальные категории из целей. */
export const selectCategories = (goals: Goal[]) => [
  ALL_CATEGORIES,
  ...Array.from(new Set(goals.map((goal) => goal.category))),
];

/** Цели выбранной категории (для «Все» возвращает все). */
export const selectGoalsInCategory = (goals: Goal[], category: string) =>
  category === ALL_CATEGORIES ? goals : goals.filter((goal) => goal.category === category);

/** Прогресс цели в процентах. */
export const selectProgressPercent = (goal: Goal) =>
  goal.totalTasks ? Math.round((goal.completedTasks / goal.totalTasks) * 100) : 0;
