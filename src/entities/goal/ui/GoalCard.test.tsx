import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { goalsMock } from "../api/mock";
import { GoalCard } from "./GoalCard";

describe("GoalCard", () => {
  it("показывает название, категорию и прогресс", () => {
    render(
      <ul>
        <GoalCard goal={goalsMock[0]} />
      </ul>,
    );
    expect(screen.getByRole("heading", { name: goalsMock[0].title })).toBeInTheDocument();
    expect(screen.getByText(goalsMock[0].category)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Выполнено 6 из 10" })).toBeInTheDocument();
  });
});
