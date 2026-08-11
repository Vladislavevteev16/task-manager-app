import { Routes, Route, Navigate } from "react-router-dom";

import { Layout } from "./components/common/Layout";

import { LoginPage } from "./pages/LoginPage";
import { TasksPage } from "./pages/TasksPage";
import { TaskInfo } from "./components/tasks/TaskInfo";

import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { PublicRoute } from "./components/common/PublicRoute";
import { NotFound } from "./components/common/NotFound";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/tasks" replace />} />
          <Route index path="tasks" element={<TasksPage />} />
          <Route path="/tasks/:id" element={<TaskInfo />} />
        </Route>
      </Route>
      <Route element={<PublicRoute />}>
        <Route path="login" element={<LoginPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
