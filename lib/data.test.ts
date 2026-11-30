import { describe, expect, it } from "vitest";
import { faq, goals, reviews } from "@/content/mock";
import { getFaq, getGoals, getReviews } from "./data";

describe("серверные загрузчики без NEXT_PUBLIC_API_URL", () => {
  it("отдают мок-данные", async () => {
    expect(await getGoals()).toEqual(goals);
    expect(await getReviews()).toEqual(reviews);
    expect(await getFaq()).toEqual(faq);
  });
});
