import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ALL } from "@/entities/goal";
import { useGoalsFilter } from "../model/store";
import { GoalsFilter } from "./GoalsFilter";

beforeEach(() => useGoalsFilter.setState({ category: ALL }));

describe("GoalsFilter", () => {
  it("выбор категории попадает в хранилище", () => {
    render(<GoalsFilter categories={[ALL, "Учёба"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Учёба" }));
    expect(useGoalsFilter.getState().category).toBe("Учёба");
    expect(screen.getByRole("button", { name: "Учёба" })).toHaveAttribute("aria-pressed", "true");
  });

  it("дополнительное действие вызывает обработчик", () => {
    const onClick = vi.fn();
    render(<GoalsFilter categories={[ALL]} action={{ label: "Обновить", onClick }} />);
    fireEvent.click(screen.getByRole("button", { name: "Обновить" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
