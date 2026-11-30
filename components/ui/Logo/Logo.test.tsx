import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("размер lg увеличивает иконку", () => {
    const { container } = render(<Logo size="lg" />);
    expect(container.querySelector("img")).toHaveAttribute("width", "40");
  });
});
