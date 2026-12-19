import { goalsMock } from "@/entities/goal";
import { respondWithMock } from "./respondWithMock";

export const GET = (req: Request) => respondWithMock(req, goalsMock);
