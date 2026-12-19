import { fetchOrMock } from "@/shared/api";
import { goalsMock } from "./mock";
import type { Goal } from "../model/types";

export const getGoals = () => fetchOrMock<Goal[]>("/goals", goalsMock);
