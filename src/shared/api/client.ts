// Единая точка работы с API. Адрес бэкенда задаётся переменной NEXT_PUBLIC_API_URL,
// по умолчанию запросы идут на мок-эндпоинты Next (/api/...).
export const API_URL = process.env.NEXT_PUBLIC_API_URL;
const BASE = API_URL ?? "/api";

export async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}
