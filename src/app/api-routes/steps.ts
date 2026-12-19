import { stepsMock } from "@/entities/step";
import { mockResponse } from "./mock-response";

export const GET = (req: Request) => mockResponse(req, stepsMock);
