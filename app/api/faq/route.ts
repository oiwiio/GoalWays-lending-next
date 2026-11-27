import { faq } from "@/content/mock";
import { mockResponse } from "@/lib/mock-server";

export const GET = (req: Request) => mockResponse(req, faq);
