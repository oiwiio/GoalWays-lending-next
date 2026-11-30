import { faq, goals, reviews, type FaqItem, type Goal, type Review } from "@/content/mock";
import { API_URL, fetchJson } from "./api";

// Серверные загрузчики для SSR: без NEXT_PUBLIC_API_URL берут мок напрямую,
// с ним ходят на реальный бэкенд.
export const getGoals = (): Promise<Goal[]> =>
  API_URL ? fetchJson("/goals") : Promise.resolve(goals);
export const getReviews = (): Promise<Review[]> =>
  API_URL ? fetchJson("/reviews") : Promise.resolve(reviews);
export const getFaq = (): Promise<FaqItem[]> =>
  API_URL ? fetchJson("/faq") : Promise.resolve(faq);
