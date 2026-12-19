import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("показывает заголовок и кнопку скачивания", () => {
    render(<Hero header={<div>шапка</div>} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "умный помощник в достижении целей",
    );
    expect(screen.getByRole("link", { name: "Скачать" })).toHaveAttribute("href", "#start");
  });
});
