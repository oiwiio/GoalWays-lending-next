import { describe, expect, it } from "vitest";
import { faqMock } from "./mock";
import { getFaq } from "./getFaq";

describe("getFaq", () => {
  it("без NEXT_PUBLIC_API_URL отдаёт мок-данные", async () => {
    expect(await getFaq()).toEqual(faqMock);
  });
});
