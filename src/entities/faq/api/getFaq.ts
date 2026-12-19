import { fetchOrMock } from "@/shared/api";
import { faqMock } from "./mock";
import type { FaqEntry } from "../model/types";

export const getFaq = () => fetchOrMock<FaqEntry[]>("/faq", faqMock);
