"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";
import { useGoalsFilter } from "@/store/goalsFilter";
import type { Goal } from "@/content/mock";

export function Goals({ initial }: { initial: Goal[] }) {
  const { category, setCategory } = useGoalsFilter();
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["goals"],
    queryFn: () => fetchJson<Goal[]>("/goals"),
    initialData: initial.length ? initial : undefined, // данные с сервера (SSR)
  });

  const categories = ["Все", ...Array.from(new Set((data ?? []).map((g) => g.category)))];
  const list = (data ?? []).filter((g) => category === "Все" || g.category === category);

  return (
    <section className="goals container" id="goals" data-reveal>
      <span className="eyebrow">Примеры целей</span>
      <h2>С чего можно начать</h2>
      <div className="filters" role="group" aria-label="Категории целей">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === category} className={c === category ? "is-on" : undefined} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
        <button className="filters__refresh" onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Обновляем…" : "Обновить"}
        </button>
      </div>

      {isError && (
        <p className="state" role="alert">
          Не удалось загрузить цели. <button onClick={() => refetch()}>Повторить</button>
        </p>
      )}
      {isPending && (
        <ul className="goal-list" aria-busy="true">
          {[0, 1, 2].map((k) => <li key={k} className="goal skeleton" />)}
        </ul>
      )}
      {!isPending && list.length === 0 && !isError && <p className="state">В этой категории пока нет целей.</p>}
      <ul className="goal-list">
        {list.map((g) => (
          <li key={g.id} className="goal">
            <span className="goal__tag">{g.category}</span>
            <h3>{g.title}</h3>
            <p>{g.description}</p>
            <div className="bar" role="img" aria-label={`Выполнено ${g.done} из ${g.total}`}>
              <i style={{ width: `${Math.round((g.done / g.total) * 100)}%` }} />
            </div>
            <small>{g.done} из {g.total} задач</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
