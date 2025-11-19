import { useEffect, useState } from "react";
import Controls from "../components/Controls";
import TaskCard from "../components/TaskCard";
import { getTodos, addTodo } from "../api/api";
import styles from "../App.module.css";

export default function Home() {
	const [todos, setTodos] = useState([]);
	const [search, setSearch] = useState("");
	const [isSorted, setIsSorted] = useState(false);
	const [isAdding, setIsAdding] = useState(false);
	const [loading, setLoading] = useState(true);

	const load = () => {
		setLoading(true);
		getTodos()
			.then((data) => setTodos(Array.isArray(data) ? data : []))
			.catch((err) => console.error(err))
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		load();
	}, []);

	const handleAdd = () => {
		const title = prompt("Введите текст новой задачи:");
		if (!title || !title.trim()) return;
		setIsAdding(true);
		addTodo(title.trim())
			.then(() => load())
			.catch((e) => console.error(e))
			.finally(() => setIsAdding(false));
	};

	const handleSearchChange = (val) => setSearch(val);

	const toggleSort = () => setIsSorted((s) => !s);

	let visible = todos.filter((t) =>
		t.title.toLowerCase().includes((search || "").toLowerCase()),
	);

	if (isSorted) {
		visible = [...visible].sort((a, b) =>
			a.title.localeCompare(b.title, "ru"),
		);
	}

	return (
		<div className={styles.container}>
			<h1>Список дел</h1>

			<Controls
				onAdd={handleAdd}
				onSearchChange={handleSearchChange}
				isSorted={isSorted}
				onToggleSort={toggleSort}
				isAdding={isAdding}
			/>

			{loading ? (
				<p>Загрузка...</p>
			) : visible.length === 0 ? (
				<p>Нет задач</p>
			) : (
				<div className={styles.list}>
					{visible.map((todo) => (
						<TaskCard key={todo.id} todo={todo} />
					))}
				</div>
			)}
		</div>
	);
}
