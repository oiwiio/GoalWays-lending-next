"use client";
import type { Goal } from "@/content/mock";
import { useGoals } from "@/hooks/useGoals";
import { selectProgress } from "@/store/goalsSelectors";
import s from "./Goals.module.css";

export function Goals({ initial }: { initial: Goal[] }) {
  const { categories, category, setCategory, goals, isPending, isError, isFetching, refetch } =
    useGoals(initial);

  return (
    <section className={`container ${s.section}`} id="goals" data-reveal>
      <span className="eyebrow">Примеры целей</span>
      <h2>С чего можно начать</h2>
      <div className={s.filters} role="group" aria-label="Категории целей">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            className={`${s.filter} ${c === category ? s.filterOn : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
        <button
          className={`${s.filter} ${s.refresh}`}
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Обновляем…" : "Обновить"}
        </button>
      </div>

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
          <li key={g.id} className={s.goal}>
            <span className={s.tag}>{g.category}</span>
            <h3>{g.title}</h3>
            <p>{g.description}</p>
            <div className={s.bar} role="img" aria-label={`Выполнено ${g.done} из ${g.total}`}>
              <i style={{ width: `${selectProgress(g)}%` }} />
            </div>
            <small>
              {g.done} из {g.total} задач
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}
