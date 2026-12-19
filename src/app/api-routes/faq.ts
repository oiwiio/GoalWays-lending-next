import { faqMock } from "@/entities/faq";
import { respondWithMock } from "./respondWithMock";

export const GET = (req: Request) => respondWithMock(req, faqMock);
