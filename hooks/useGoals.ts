"use client";
import { useQuery } from "@tanstack/react-query";
import type { Goal } from "@/content/mock";
import { goalsQuery } from "@/lib/queries";
import { useGoalsFilter } from "@/store/goalsFilter";
import { selectCategories, selectVisible } from "@/store/goalsSelectors";

/** Всё, что нужно секции целей: данные, фильтр и состояния загрузки. */
export function useGoals(initial: Goal[]) {
  const { category, setCategory } = useGoalsFilter();
  const q = useQuery({ ...goalsQuery, initialData: initial.length ? initial : undefined });
  const all = q.data ?? [];

  return {
    categories: selectCategories(all),
    category,
    setCategory,
    goals: selectVisible(all, category),
    isPending: q.isPending,
    isError: q.isError,
    isFetching: q.isFetching,
    refetch: q.refetch,
  };
}
