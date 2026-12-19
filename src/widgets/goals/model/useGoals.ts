"use client";
import { useQuery } from "@tanstack/react-query";
import { goalsQuery, selectCategories, selectVisible, type Goal } from "@/entities/goal";
import { useGoalsFilter } from "@/features/filter-goals";

/** Данные секции целей: запрос (с SSR-данными), выбранная категория и готовый список. */
export function useGoals(initial: Goal[]) {
  const { category } = useGoalsFilter();
  const q = useQuery({ ...goalsQuery, initialData: initial.length ? initial : undefined });
  const all = q.data ?? [];

  return {
    categories: selectCategories(all),
    goals: selectVisible(all, category),
    isPending: q.isPending,
    isError: q.isError,
    isFetching: q.isFetching,
    refetch: q.refetch,
  };
}
