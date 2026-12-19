import { create } from "zustand";
import { ALL_CATEGORIES } from "@/entities/goal";

type GoalsFilterState = {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
};

export const useGoalsFilter = create<GoalsFilterState>((set) => ({
  activeCategory: ALL_CATEGORIES,
  setActiveCategory: (activeCategory) => set({ activeCategory }),
}));
