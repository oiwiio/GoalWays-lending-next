import { create } from "zustand";
import { ALL } from "@/entities/goal";

type State = { category: string; setCategory: (c: string) => void };

export const useGoalsFilter = create<State>((set) => ({
  category: ALL,
  setCategory: (category) => set({ category }),
}));
