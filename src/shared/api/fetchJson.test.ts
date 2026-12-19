import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchJson } from "./fetchJson";

afterEach(() => vi.unstubAllGlobals());

describe("fetchJson", () => {
  it("возвращает JSON и ходит на /api по умолчанию", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ a: 1 }) }));
    expect(await fetchJson("/x")).toEqual({ a: 1 });
    expect(fetch).toHaveBeenCalledWith("/api/x");
  });

  it("бросает ошибку, если ответ не ok", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(fetchJson("/x")).rejects.toThrow("HTTP 500");
  });
});
