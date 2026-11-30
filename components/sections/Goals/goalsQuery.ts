import type { Goal } from "@/content/mock";
import { fetchJson } from "@/lib/api";

export const goalsQuery = {
  queryKey: ["goals"] as const,
  queryFn: () => fetchJson<Goal[]>("/goals"),
};
