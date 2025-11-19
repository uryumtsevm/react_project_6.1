const BASE = "http://localhost:3005/todos";

export const getTodos = () =>
	fetch(BASE).then((r) => {
		if (!r.ok) throw new Error("Ошибка загрузки todos");
		return r.json();
	});

export const getTodo = (id) =>
	fetch(`${BASE}/${id}`).then((r) => {
		if (r.status === 404) return null;
		if (!r.ok) throw new Error("Ошибка загрузки задачи");
		return r.json();
	});

export const addTodo = (title) =>
	fetch(BASE, {
		method: "POST",
		headers: { "Content-Type": "application/json;charset=utf-8" },
		body: JSON.stringify({ title, completed: false }),
	}).then((r) => r.json());

export const updateTodo = (id, data) =>
	fetch(`${BASE}/${id}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json;charset=utf-8" },
		body: JSON.stringify(data),
	}).then((r) => r.json());

export const deleteTodo = (id) =>
	fetch(`${BASE}/${id}`, { method: "DELETE" }).then((r) => {
		if (!r.ok) throw new Error("Ошибка удаления");
		return true;
	});
