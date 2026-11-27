import { NextResponse } from "next/server";

// Имитация бэкенда: ?delay=мс (по умолчанию 300) и ?fail=1 (ответ 500).
export async function mockResponse<T>(req: Request, data: T) {
  const q = new URL(req.url).searchParams;
  const ms = Math.min(Number(q.get("delay") ?? 300) || 0, 5000);
  await new Promise((r) => setTimeout(r, ms));
  if (q.get("fail")) return NextResponse.json({ error: "Mock error" }, { status: 500 });
  return NextResponse.json(data);
}
