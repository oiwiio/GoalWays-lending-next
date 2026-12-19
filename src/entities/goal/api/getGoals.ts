import { load } from "@/shared/api";
import { goalsMock } from "./mock";
import type { Goal } from "../model/types";

export const getGoals = () => load<Goal[]>("/goals", goalsMock);
