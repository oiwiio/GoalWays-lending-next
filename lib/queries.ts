import type { Goal } from "@/content/mock";
import { fetchJson } from "./api";

export const goalsQuery = {
  queryKey: ["goals"] as const,
  queryFn: () => fetchJson<Goal[]>("/goals"),
};
