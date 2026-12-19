import { fetchOrMock } from "@/shared/api";
import { reviewsMock } from "./mock";
import type { Review } from "../model/types";

export const getReviews = () => fetchOrMock<Review[]>("/reviews", reviewsMock);
