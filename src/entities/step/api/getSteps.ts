import { load } from "@/shared/api";
import { stepsMock } from "./mock";
import type { Step } from "../model/types";

export const getSteps = () => load<Step[]>("/steps", stepsMock);
