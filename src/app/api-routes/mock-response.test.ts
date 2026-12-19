// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { mockResponse } from "./mock-response";

const req = (q: string) => new Request(`http://t/x${q}`);

describe("mockResponse", () => {
  it("отдаёт данные с кодом 200", async () => {
    const r = await mockResponse(req("?delay=0"), { ok: true });
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true });
  });

  it("fail=1 возвращает 500", async () => {
    const r = await mockResponse(req("?fail=1&delay=0"), {});
    expect(r.status).toBe(500);
  });

  it("ограничивает задержку пятью секундами", async () => {
    vi.useFakeTimers();
    const p = mockResponse(req("?delay=999999"), 1);
    await vi.advanceTimersByTimeAsync(5000);
    expect((await p).status).toBe(200);
    vi.useRealTimers();
  });
});
