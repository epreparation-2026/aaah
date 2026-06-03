import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "Dashboard" },
  { path: "/employees", label: "Employees" },
  { path: "/departments", label: "Departments" },
  { path: "/positions", label: "Positions" },
  { path: "/users", label: "Users" },
  { path: "/status-report", label: "Status Report" },
  { path: "/profile", label: "Profile" },
];

export default function Sidebar({ userName, onLogout }) {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border flex flex-col z-10">
      <div className="p-5 border-b border-border">
        <h1 className="text-xl font-bold text-primary">DAB HRMS</h1>
        <p className="text-xs text-gray-500 mt-1">Enterprise LTD</p>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : "text-gray-600"}`
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
            {userName?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {userName}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full text-left text-sm text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}