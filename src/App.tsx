import { Routes, Route } from "react-router-dom";

import { Layout } from "./components/common/Layout";

import { LoginPage } from "./pages/LoginPage";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}></Route>
      <Route path="login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
