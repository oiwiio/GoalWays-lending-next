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
    const a = screen.getByRole("link", { name: "Текст" });
    expect(a).toHaveAttribute("href", "#x");
    expect(a).toHaveAttribute("rel", "noopener");
  });
});
