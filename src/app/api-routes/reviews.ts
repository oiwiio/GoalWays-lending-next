import { reviewsMock } from "@/entities/review";
import { mockResponse } from "./mock-response";

export const GET = (req: Request) => mockResponse(req, reviewsMock);
