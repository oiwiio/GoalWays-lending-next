import { load } from "@/shared/api";
import { faqMock } from "./mock";
import type { FaqItem } from "../model/types";

export const getFaq = () => load<FaqItem[]>("/faq", faqMock);
