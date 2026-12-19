// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { respondWithMock } from "./respondWithMock";

const requestWithQuery = (q: string) => new Request(`http://t/x${q}`);

describe("respondWithMock", () => {
  it("отдаёт данные с кодом 200", async () => {
    const response = await respondWithMock(requestWithQuery("?delay=0"), { ok: true });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
  });

  it("fail=1 возвращает 500", async () => {
    const response = await respondWithMock(requestWithQuery("?fail=1&delay=0"), {});
    expect(response.status).toBe(500);
  });

  it("ограничивает задержку пятью секундами", async () => {
    vi.useFakeTimers();
    const pendingResponse = respondWithMock(requestWithQuery("?delay=999999"), 1);
    await vi.advanceTimersByTimeAsync(5000);
    expect((await pendingResponse).status).toBe(200);
    vi.useRealTimers();
  });
});
