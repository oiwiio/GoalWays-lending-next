"use client";
import { GoalCard, type Goal } from "@/entities/goal";
import { GoalsFilter } from "@/features/filter-goals";
import { useGoals } from "../model/useGoals";
import styles from "./Goals.module.css";

export function Goals({ initialGoals }: { initialGoals: Goal[] }) {
  const { categories, goals, isPending, isError, isFetching, refetch } = useGoals(initialGoals);

  return (
    <section className={`container ${styles.section}`} id="goals" data-reveal>
      <span className="eyebrow">Примеры целей</span>
      <h2>С чего можно начать</h2>
      <GoalsFilter
        categories={categories}
        extraAction={{
          label: isFetching ? "Обновляем…" : "Обновить",
          onClick: () => refetch(),
          disabled: isFetching,
        }}
      />

      {isError && (
        <p className={styles.state} role="alert">
          Не удалось загрузить цели. <button onClick={() => refetch()}>Повторить</button>
        </p>
      )}
      {isPending && (
        <ul className={styles.list} aria-busy="true">
          {[0, 1, 2].map((skeletonIndex) => (
            <li key={skeletonIndex} className={styles.skeleton} />
          ))}
        </ul>
      )}
      {!isPending && !isError && goals.length === 0 && (
        <p className={styles.state}>В этой категории пока нет целей.</p>
      )}
      <ul className={styles.list}>
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </ul>
    </section>
  );
}
