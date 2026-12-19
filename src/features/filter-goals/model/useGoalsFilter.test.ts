import { beforeEach, describe, expect, it } from "vitest";
import { useGoalsFilter } from "./useGoalsFilter";
import { ALL_CATEGORIES } from "@/entities/goal";

beforeEach(() => useGoalsFilter.setState({ activeCategory: ALL_CATEGORIES }));

describe("goalsFilter", () => {
  it("по умолчанию выбрано «Все»", () =>
    expect(useGoalsFilter.getState().activeCategory).toBe(ALL_CATEGORIES));

  it("setActiveCategory меняет категорию", () => {
    useGoalsFilter.getState().setActiveCategory("Учёба");
    expect(useGoalsFilter.getState().activeCategory).toBe("Учёба");
  });
});
