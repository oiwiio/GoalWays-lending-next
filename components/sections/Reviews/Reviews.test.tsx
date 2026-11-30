import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { reviews } from "@/content/mock";
import { Reviews } from "./Reviews";

describe("Reviews", () => {
  it("показывает отзывы", () => {
    render(<Reviews items={reviews} />);
    for (const r of reviews) expect(screen.getByText(r.name)).toBeInTheDocument();
  });
});
