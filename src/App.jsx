import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TaskPage from "./pages/TaskPage";
import NotFound from "./pages/NotFound";

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/task/:id" element={<TaskPage />} />
			<Route path="/404" element={<NotFound />} />
			<Route path="*" element={<NotFound />} />
		</Routes>
	);
}
