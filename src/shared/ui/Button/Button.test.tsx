import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("ссылка с href и rel", () => {
    render(
      <Button href="#x" rel="noopener">
        Текст
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Текст" });
    expect(link).toHaveAttribute("href", "#x");
    expect(link).toHaveAttribute("rel", "noopener");
  });
});
