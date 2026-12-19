import { load } from "@/shared/api";
import { reviewsMock } from "./mock";
import type { Review } from "../model/types";

export const getReviews = () => load<Review[]>("/reviews", reviewsMock);
