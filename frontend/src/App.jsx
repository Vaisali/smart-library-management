import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Requests from "./pages/Requests";
import AdminDashboard from "./pages/AdminDashboard";

const isLoggedIn = () => localStorage.getItem("access");

function App() {
  const auth = isLoggedIn();

  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes (ALL USERS CAN ACCESS) */}
      <Route
        path="/dashboard"
        element={auth ? <Dashboard /> : <Navigate to="/" />}
      />

      <Route
        path="/books"
        element={auth ? <Books /> : <Navigate to="/" />}
      />

      <Route
        path="/requests"
        element={auth ? <Requests /> : <Navigate to="/" />}
      />

      <Route
        path="/admin"
        element={auth ? <AdminDashboard /> : <Navigate to="/" />}
      />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default App;