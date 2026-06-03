import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import api from "./api/axios";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Positions from "./pages/Positions";
import Users from "./pages/Users";
import StatusReport from "./pages/StatusReport";
import Profile from "./pages/Profile";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    api
      .get("/auth/check")
      .then((res) => {
        if (res.data.authenticated) {
          setIsAuthenticated(true);
          setUserName(res.data.userName);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-primary text-xl font-semibold">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Login
        onLogin={(user) => {
          setIsAuthenticated(true);
          setUserName(user.UserName);
        }}
      />
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        userName={userName}
        onLogout={() => {
          api.post("/auth/logout").then(() => {
            setIsAuthenticated(false);
            setUserName("");
          });
        }}
      />
      <main className="flex-1 overflow-y-auto p-6 ml-64">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/users" element={<Users />} />
          <Route path="/status-report" element={<StatusReport />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
