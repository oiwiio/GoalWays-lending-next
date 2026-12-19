import { fetchOrMock } from "@/shared/api";
import { stepsMock } from "./mock";
import type { Step } from "../model/types";

export const getSteps = () => fetchOrMock<Step[]>("/steps", stepsMock);
