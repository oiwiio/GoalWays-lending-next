import { describe, expect, it } from "vitest";
import { goalsMock } from "./mock";
import { getGoals } from "./getGoals";

describe("getGoals", () => {
  it("без NEXT_PUBLIC_API_URL отдаёт мок-данные", async () => {
    expect(await getGoals()).toEqual(goalsMock);
  });
});
