import type { Goal } from "../model/types";
import { fetchJson } from "@/shared/api";

export const goalsQuery = {
  queryKey: ["goals"] as const,
  queryFn: () => fetchJson<Goal[]>("/goals"),
};
