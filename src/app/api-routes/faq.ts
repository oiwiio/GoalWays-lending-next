import { faqMock } from "@/entities/faq";
import { mockResponse } from "./mock-response";

export const GET = (req: Request) => mockResponse(req, faqMock);
