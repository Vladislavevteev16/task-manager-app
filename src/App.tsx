import { Routes, Route, Navigate } from "react-router-dom";

import { Layout } from "./components/common/Layout";

import { LoginPage } from "./pages/LoginPage";
import { TasksPage } from "./pages/TasksPage";
import { TaskInfo } from "./components/tasks/TaskInfo";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/tasks" replace />} />
        <Route index path="tasks" element={<TasksPage />} />
        <Route path="/tasks/:id" element={<TaskInfo />} />
      </Route>
      <Route path="login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
