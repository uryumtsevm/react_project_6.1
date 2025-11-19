import { useRef } from "react";
import styles from "../App.module.css";

export default function Controls({
	onAdd,
	onSearchChange,
	isSorted,
	onToggleSort,
	isAdding,
}) {
	const inputRef = useRef(null);

	const debounce = (fn, delay = 1000) => {
		let id;
		return (...args) => {
			clearTimeout(id);
			id = setTimeout(() => fn(...args), delay);
		};
	};

	const debounced = useRef(debounce(onSearchChange, 1000)).current;

	return (
		<div className={styles.controls}>
			<input
				className={styles.search}
				placeholder="Поиск..."
				onChange={(e) => debounced(e.target.value)}
				ref={inputRef}
			/>
			<button onClick={onToggleSort} className={styles.smallButton}>
				{isSorted ? "Отключить сортировку" : "Сортировать по алфавиту"}
			</button>
			<button
				onClick={onAdd}
				disabled={isAdding}
				className={styles.primary}
			>
				Добавить задачу
			</button>
		</div>
	);
}
