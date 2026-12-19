"use client";
import { useQuery } from "@tanstack/react-query";
import { goalsQuery, selectCategories, selectGoalsInCategory, type Goal } from "@/entities/goal";
import { useGoalsFilter } from "@/features/filter-goals";

/** Данные секции целей: запрос (с SSR-данными), выбранная категория и готовый список. */
export function useGoals(initialGoals: Goal[]) {
  const { activeCategory } = useGoalsFilter();
  const query = useQuery({
    ...goalsQuery,
    initialData: initialGoals.length ? initialGoals : undefined,
  });
  const allGoals = query.data ?? [];

  return {
    categories: selectCategories(allGoals),
    goals: selectGoalsInCategory(allGoals, activeCategory),
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: query.refetch,
  };
}
