import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Counter from "./pages/Counter";
import TodoApp from "./pages/TodoApp";
import Diary from "./pages/Diary";
import DHome from "./pages/Diary/pages/DHome";
import DDiary from "./pages/Diary/pages/DDiary";
import New from "./pages/Diary/pages/New";
import Edit from "./pages/Diary/pages/Edit";
import { Navigate } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="counter" element={<Counter />} />
          <Route path="todoApp" element={<TodoApp />} />
          <Route path="diary" element={<Diary />}>
            <Route index element={<DHome />} />
            <Route path="New" element={<New />} />
            <Route path="DDiary/:id" element={<DDiary />} />
            <Route path="Edit/:id" element={<Edit />} />
            <Route path="*" element={<Navigate to="/diary" replace />} />
            {/* 다이어리 내부에서만 fallback*/}
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
