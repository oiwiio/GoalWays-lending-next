// @vitest-environment node
import { describe, expect, it } from "vitest";
import { GET as faq } from "./faq";
import { GET as goals } from "./goals";
import { GET as reviews } from "./reviews";
import { GET as steps } from "./steps";

const call = (h: (r: Request) => Promise<Response>) => h(new Request("http://t/api?delay=0"));

describe("мок-эндпоинты", () => {
  it("/api/goals", async () => expect((await (await call(goals)).json()).length).toBe(8));
  it("/api/reviews", async () => expect((await (await call(reviews)).json()).length).toBe(3));
  it("/api/faq", async () => expect((await (await call(faq)).json()).length).toBe(4));
  it("/api/steps", async () => expect((await (await call(steps)).json()).length).toBe(4));
});
