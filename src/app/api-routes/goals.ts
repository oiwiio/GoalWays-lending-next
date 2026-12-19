import { goalsMock } from "@/entities/goal";
import { mockResponse } from "./mock-response";

export const GET = (req: Request) => mockResponse(req, goalsMock);
