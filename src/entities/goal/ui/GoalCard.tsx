import { selectProgress } from "../model/selectors";
import type { Goal } from "../model/types";
import s from "./GoalCard.module.css";

export function GoalCard({ goal: g }: { goal: Goal }) {
  return (
    <li className={s.goal}>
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
  );
}
