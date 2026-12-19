import { selectProgressPercent } from "../model/selectors";
import type { Goal } from "../model/types";
import styles from "./GoalCard.module.css";

export function GoalCard({ goal }: { goal: Goal }) {
  return (
    <li className={styles.goal}>
      <span className={styles.tag}>{goal.category}</span>
      <h3>{goal.title}</h3>
      <p>{goal.description}</p>
      <div
        className={styles.bar}
        role="img"
        aria-label={`Выполнено ${goal.completedTasks} из ${goal.totalTasks}`}
      >
        <i style={{ width: `${selectProgressPercent(goal)}%` }} />
      </div>
      <small>
        {goal.completedTasks} из {goal.totalTasks} задач
      </small>
    </li>
  );
}
