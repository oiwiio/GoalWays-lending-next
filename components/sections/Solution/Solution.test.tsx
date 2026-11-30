import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { cards } from "@/content/landing";
import { Solution } from "./Solution";

describe("Solution", () => {
  it("рисует карточки из content", () => {
    render(<Solution />);
    expect(screen.getAllByRole("listitem")).toHaveLength(cards.length);
  });
});
