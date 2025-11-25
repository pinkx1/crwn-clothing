import { categories } from "./categories.tsx";
import Directory from "./components/directory/directory.tsx";

function App() {
	return <Directory categories={categories} />;
}

export default App;
