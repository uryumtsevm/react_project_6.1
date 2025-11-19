import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTodo, updateTodo, deleteTodo } from "../api/api";
import styles from "../App.module.css";

export default function TaskPage() {
	const { id } = useParams();
	const nav = useNavigate();
	const [todo, setTodo] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		setLoading(true);
		getTodo(id)
			.then((data) => {
				if (!data) {
					nav("/404", { replace: true });
					return;
				}
				setTodo(data);
			})
			.catch((e) => {
				console.error(e);
				nav("/404", { replace: true });
			})
			.finally(() => setLoading(false));
	}, [id]);

	if (loading) return <p>Загрузка...</p>;
	if (!todo) return null;

	const onBack = () => nav(-1);

	const onToggle = () => {
		setSaving(true);
		updateTodo(id, { completed: !todo.completed })
			.then((updated) => setTodo((t) => ({ ...t, ...updated })))
			.catch((e) => console.error(e))
			.finally(() => setSaving(false));
	};

	const onEdit = () => {
		const newTitle = prompt("Редактировать задачу:", todo.title);
		if (!newTitle || !newTitle.trim()) return;
		setSaving(true);
		updateTodo(id, { title: newTitle.trim() })
			.then((updated) => setTodo((t) => ({ ...t, ...updated })))
			.catch((e) => console.error(e))
			.finally(() => setSaving(false));
	};

	const onDelete = () => {
		if (!window.confirm("Удалить задачу?")) return;
		deleteTodo(id)
			.then(() => nav("/"))
			.catch((e) => console.error(e));
	};

	return (
		<div className={styles.container}>
			<button onClick={onBack} className={styles.backBtn}>
				← Назад
			</button>

			<h2 className={styles.taskFullTitle}>{todo.title}</h2>
			<p>Статус: {todo.completed ? "Выполнено" : "Не выполнено"}</p>

			<div className={styles.taskActions}>
				<button onClick={onToggle} disabled={saving}>
					{todo.completed
						? "Отметить как невыполнено"
						: "Отметить как выполнено"}
				</button>
				<button onClick={onEdit} disabled={saving}>
					Редактировать
				</button>
				<button onClick={onDelete} className={styles.danger}>
					Удалить
				</button>
			</div>
		</div>
	);
}
