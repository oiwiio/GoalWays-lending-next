import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { links } from "@/content/landing";
import { Cta } from "./Cta";

describe("Cta", () => {
  it("ссылки на APK берутся из content", () => {
    render(<Cta />);
    expect(screen.getByRole("link", { name: new RegExp(links.drive.label) })).toHaveAttribute(
      "href",
      links.drive.href,
    );
    expect(screen.getByRole("link", { name: links.github.label })).toHaveAttribute(
      "href",
      links.github.href,
    );
  });
});
