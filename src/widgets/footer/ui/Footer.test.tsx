import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { contactEmails } from "@/shared/config";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("контакты оформлены как mailto", () => {
    render(<Footer />);
    for (const m of contactEmails)
      expect(screen.getByRole("link", { name: m })).toHaveAttribute("href", `mailto:${m}`);
  });
});
