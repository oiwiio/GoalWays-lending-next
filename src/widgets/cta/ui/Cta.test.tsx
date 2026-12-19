import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { downloadLinks } from "@/shared/config";
import { Cta } from "./Cta";

describe("Cta", () => {
  it("ссылки на APK берутся из content", () => {
    render(<Cta />);
    expect(
      screen.getByRole("link", { name: new RegExp(downloadLinks.drive.label) }),
    ).toHaveAttribute("href", downloadLinks.drive.href);
    expect(screen.getByRole("link", { name: downloadLinks.github.label })).toHaveAttribute(
      "href",
      downloadLinks.github.href,
    );
  });
});
