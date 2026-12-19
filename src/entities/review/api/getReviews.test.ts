import { describe, expect, it } from "vitest";
import { reviewsMock } from "./mock";
import { getReviews } from "./getReviews";

describe("getReviews", () => {
  it("без NEXT_PUBLIC_API_URL отдаёт мок-данные", async () => {
    expect(await getReviews()).toEqual(reviewsMock);
  });
});
