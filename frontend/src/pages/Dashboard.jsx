import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    positions: 0,
    users: 0,
    onLeave: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [empRes, deptRes, posRes, userRes, reportRes] =
          await Promise.all([
            api.get("/employees"),
            api.get("/departments"),
            api.get("/positions"),
            api.get("/users"),
            api.get("/employees/status-report"),
          ]);
        setStats({
          employees: empRes.data.length,
          departments: deptRes.data.length,
          positions: posRes.data.length,
          users: userRes.data.length,
          onLeave: reportRes.data.total,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      label: "Total Employees",
      value: stats.employees,
      color: "bg-blue-500",
      link: "/employees",
    },
    {
      label: "Departments",
      value: stats.departments,
      color: "bg-green-500",
      link: "/departments",
    },
    {
      label: "Positions",
      value: stats.positions,
      color: "bg-purple-500",
      link: "/positions",
    },
    {
      label: "System Users",
      value: stats.users,
      color: "bg-orange-500",
      link: "/users",
    },
    {
      label: "Employees on Leave",
      value: stats.onLeave,
      color: "bg-red-500",
      link: "/status-report",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {cards.map((card) => (
          <Link to={card.link} key={card.label}>
            <div className="card p-5 hover:shadow-md transition-shadow cursor-pointer">
              <div
                className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center mb-3`}
              >
                <span className="text-white text-lg font-bold">
                  {card.value}
                </span>
              </div>
              <p className="text-sm text-gray-600">{card.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Welcome to DAB Enterprise HRMS
        </h3>
        <p className="text-gray-600">
          Manage your employee records, departments, positions, and user
          accounts efficiently. Use the sidebar to navigate between modules.
        </p>
      </div>
    </div>
  );
}
