import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { contacts } from "@/content/landing";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("контакты оформлены как mailto", () => {
    render(<Footer />);
    for (const m of contacts)
      expect(screen.getByRole("link", { name: m })).toHaveAttribute("href", `mailto:${m}`);
  });
});
