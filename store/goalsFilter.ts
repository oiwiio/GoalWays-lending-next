import { create } from "zustand";

type State = { category: string; setCategory: (c: string) => void };

export const useGoalsFilter = create<State>((set) => ({
  category: "Все",
  setCategory: (category) => set({ category }),
}));
