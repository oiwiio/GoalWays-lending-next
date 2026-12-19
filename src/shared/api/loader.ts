import { API_URL, fetchJson } from "./client";

/** Серверная загрузка: с NEXT_PUBLIC_API_URL идём на бэкенд, без него отдаём мок. */
export const load = <T>(path: string, mock: T): Promise<T> =>
  API_URL ? fetchJson<T>(path) : Promise.resolve(mock);
