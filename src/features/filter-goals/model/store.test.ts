import { beforeEach, describe, expect, it } from "vitest";
import { useGoalsFilter } from "./store";
import { ALL } from "@/entities/goal";

beforeEach(() => useGoalsFilter.setState({ category: ALL }));

describe("goalsFilter", () => {
  it("по умолчанию выбрано «Все»", () => expect(useGoalsFilter.getState().category).toBe(ALL));

  it("setCategory меняет категорию", () => {
    useGoalsFilter.getState().setCategory("Учёба");
    expect(useGoalsFilter.getState().category).toBe("Учёба");
  });
});
