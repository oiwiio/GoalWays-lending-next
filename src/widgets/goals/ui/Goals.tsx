"use client";
import { GoalCard, type Goal } from "@/entities/goal";
import { GoalsFilter } from "@/features/filter-goals";
import { useGoals } from "../model/useGoals";
import s from "./Goals.module.css";

export function Goals({ initial }: { initial: Goal[] }) {
  const { categories, goals, isPending, isError, isFetching, refetch } = useGoals(initial);

  return (
    <section className={`container ${s.section}`} id="goals" data-reveal>
      <span className="eyebrow">Примеры целей</span>
      <h2>С чего можно начать</h2>
      <GoalsFilter
        categories={categories}
        action={{
          label: isFetching ? "Обновляем…" : "Обновить",
          onClick: () => refetch(),
          disabled: isFetching,
        }}
      />

      {isError && (
        <p className={s.state} role="alert">
          Не удалось загрузить цели. <button onClick={() => refetch()}>Повторить</button>
        </p>
      )}
      {isPending && (
        <ul className={s.list} aria-busy="true">
          {[0, 1, 2].map((k) => (
            <li key={k} className={s.skeleton} />
          ))}
        </ul>
      )}
      {!isPending && !isError && goals.length === 0 && (
        <p className={s.state}>В этой категории пока нет целей.</p>
      )}
      <ul className={s.list}>
        {goals.map((g) => (
          <GoalCard key={g.id} goal={g} />
        ))}
      </ul>
    </section>
  );
}
