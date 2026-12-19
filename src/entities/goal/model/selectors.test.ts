import { describe, expect, it } from "vitest";
import { goalsMock as goals } from "../api/mock";
import {
  ALL_CATEGORIES,
  selectCategories,
  selectProgressPercent,
  selectGoalsInCategory,
} from "./selectors";

describe("селекторы целей", () => {
  it("категории: «Все» и уникальные значения", () => {
    expect(selectCategories(goals)).toEqual([
      ALL_CATEGORIES,
      "Здоровье",
      "Учёба",
      "Карьера",
      "Финансы",
    ]);
  });

  it("«Все» возвращает все цели, категория фильтрует", () => {
    expect(selectGoalsInCategory(goals, ALL_CATEGORIES)).toHaveLength(goals.length);
    expect(
      selectGoalsInCategory(goals, "Здоровье").every((goal) => goal.category === "Здоровье"),
    ).toBe(true);
    expect(selectGoalsInCategory(goals, "Нет такой")).toEqual([]);
  });

  it("прогресс в процентах и защита от деления на ноль", () => {
    expect(selectProgressPercent({ ...goals[0], completedTasks: 6, totalTasks: 10 })).toBe(60);
    expect(selectProgressPercent({ ...goals[0], completedTasks: 0, totalTasks: 0 })).toBe(0);
  });
});
