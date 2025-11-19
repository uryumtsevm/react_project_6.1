import { Link } from "react-router-dom";
import styles from "../App.module.css";

export default function NotFound() {
	return (
		<div className={styles.container}>
			<h1>404 — Страница не найдена</h1>
			<p>Адрес: /404</p>
			<p>
				<Link to="/">Вернуться на главную</Link>
			</p>
		</div>
	);
}
