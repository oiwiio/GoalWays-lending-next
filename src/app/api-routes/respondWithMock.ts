import { NextResponse } from "next/server";

const DEFAULT_DELAY_MS = 300;
const MAX_DELAY_MS = 5000;

/** Имитация бэкенда: ?delay=мс (по умолчанию 300) добавляет задержку, ?fail=1 возвращает ошибку 500. */
export async function respondWithMock<T>(request: Request, data: T) {
  const params = new URL(request.url).searchParams;
  const delayMs = Math.min(Number(params.get("delay") ?? DEFAULT_DELAY_MS) || 0, MAX_DELAY_MS);
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  if (params.get("fail")) return NextResponse.json({ error: "Mock error" }, { status: 500 });
  return NextResponse.json(data);
}
