import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  it("навигация ведёт на якоря", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Примеры" })).toHaveAttribute("href", "#goals");
    expect(screen.getByRole("navigation", { name: "Основная навигация" })).toBeInTheDocument();
  });
});
