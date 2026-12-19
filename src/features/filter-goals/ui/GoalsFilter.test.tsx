import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ALL_CATEGORIES } from "@/entities/goal";
import { useGoalsFilter } from "../model/useGoalsFilter";
import { GoalsFilter } from "./GoalsFilter";

beforeEach(() => useGoalsFilter.setState({ activeCategory: ALL_CATEGORIES }));

describe("GoalsFilter", () => {
  it("выбор категории попадает в хранилище", () => {
    render(<GoalsFilter categories={[ALL_CATEGORIES, "Учёба"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Учёба" }));
    expect(useGoalsFilter.getState().activeCategory).toBe("Учёба");
    expect(screen.getByRole("button", { name: "Учёба" })).toHaveAttribute("aria-pressed", "true");
  });

  it("дополнительное действие вызывает обработчик", () => {
    const onClick = vi.fn();
    render(
      <GoalsFilter categories={[ALL_CATEGORIES]} extraAction={{ label: "Обновить", onClick }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Обновить" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
