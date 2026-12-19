import { describe, expect, it } from "vitest";
import { stepsMock } from "./mock";
import { getSteps } from "./getSteps";

describe("getSteps", () => {
  it("без NEXT_PUBLIC_API_URL отдаёт мок-данные", async () => {
    expect(await getSteps()).toEqual(stepsMock);
  });
});
