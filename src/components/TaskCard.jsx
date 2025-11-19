import { Link } from "react-router-dom";
import styles from "../App.module.css";

export default function TaskCard({ todo }) {
	return (
		<div className={styles.taskCard}>
			<Link to={`/task/${todo.id}`} className={styles.taskTitle}>
				{todo.title}
			</Link>
			<div className={styles.smallMeta}>
				{todo.completed ? "Выполнено" : "Не выполнено"}
			</div>
		</div>
	);
}
