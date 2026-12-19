import { describe, expect, it } from "vitest";
import { revealDelay } from "./reveal";

describe("revealDelay", () => {
  it("возвращает CSS-переменную задержки", () => {
    expect(revealDelay(0.12)).toEqual({ "--d": "0.12s" });
  });
});
