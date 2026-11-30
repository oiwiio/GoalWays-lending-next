// @vitest-environment node
import { describe, expect, it } from "vitest";
import { GET as faq } from "./faq/route";
import { GET as goals } from "./goals/route";
import { GET as reviews } from "./reviews/route";
import { GET as steps } from "./steps/route";

const call = (h: (r: Request) => Promise<Response>) => h(new Request("http://t/api?delay=0"));

describe("мок-эндпоинты", () => {
  it("/api/goals", async () => expect((await (await call(goals)).json()).length).toBe(8));
  it("/api/reviews", async () => expect((await (await call(reviews)).json()).length).toBe(3));
  it("/api/faq", async () => expect((await (await call(faq)).json()).length).toBe(4));
  it("/api/steps", async () => expect((await steps().json()).steps.length).toBe(4));
});
