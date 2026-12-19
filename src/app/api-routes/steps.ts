import { stepsMock } from "@/entities/step";
import { respondWithMock } from "./respondWithMock";

export const GET = (req: Request) => respondWithMock(req, stepsMock);
