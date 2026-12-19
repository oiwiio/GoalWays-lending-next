import { reviewsMock } from "@/entities/review";
import { respondWithMock } from "./respondWithMock";

export const GET = (req: Request) => respondWithMock(req, reviewsMock);
