import { describe, expect, it } from "vitest";
import { goalsMock as goals } from "../api/mock";
import { ALL, selectCategories, selectProgress, selectVisible } from "./selectors";

describe("селекторы целей", () => {
  it("категории: «Все» и уникальные значения", () => {
    expect(selectCategories(goals)).toEqual([ALL, "Здоровье", "Учёба", "Карьера", "Финансы"]);
  });

  it("«Все» возвращает все цели, категория фильтрует", () => {
    expect(selectVisible(goals, ALL)).toHaveLength(goals.length);
    expect(selectVisible(goals, "Здоровье").every((g) => g.category === "Здоровье")).toBe(true);
    expect(selectVisible(goals, "Нет такой")).toEqual([]);
  });

  it("прогресс в процентах и защита от деления на ноль", () => {
    expect(selectProgress({ ...goals[0], done: 6, total: 10 })).toBe(60);
    expect(selectProgress({ ...goals[0], done: 0, total: 0 })).toBe(0);
  });
});
