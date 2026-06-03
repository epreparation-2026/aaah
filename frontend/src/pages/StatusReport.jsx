import { useState, useEffect } from "react";
import api from "../api/axios";

export default function StatusReport() {
  const [report, setReport] = useState({ employees: [], grouped: {}, total: 0 });

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await api.get("/employees/status-report");
        setReport(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReport();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Employee Status Report
        </h2>
        <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg font-semibold">
          Total on Leave: {report.total}
        </div>
      </div>

      {Object.keys(report.grouped).length === 0 ? (
        <div className="card p-8 text-center text-gray-400">
          No employees currently on leave.
        </div>
      ) : (
        Object.entries(report.grouped).map(([deptName, emps]) => (
          <div key={deptName} className="card mb-6 overflow-hidden">
            <div className="px-4 py-3 bg-blue-50 border-b border-border">
              <h3 className="font-semibold text-primary">{deptName}</h3>
              <p className="text-xs text-gray-500">
                {emps.length} employee{emps.length > 1 ? "s" : ""} on leave
              </p>
            </div>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">#</th>
                  <th className="table-header">Employee Name</th>
                  <th className="table-header">Department</th>
                  <th className="table-header">Position</th>
                  <th className="table-header">Status</th>
                </tr>
              </thead>
              <tbody>
                {emps.map((emp, idx) => (
                  <tr key={emp._id}>
                    <td className="table-cell">{idx + 1}</td>
                    <td className="table-cell font-medium">
                      {emp.EmpFirstName} {emp.EmpLastName}
                    </td>
                    <td className="table-cell">
                      {emp.DepartmentID?.DepartName || "N/A"}
                    </td>
                    <td className="table-cell">
                      {emp.PositionID?.PosName || "N/A"}
                    </td>
                    <td className="table-cell">
                      <span className="inline-flex px-2 py-1 text-xs rounded-full font-medium bg-yellow-100 text-yellow-800">
                        On Leave
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}
    </div>
  );
}
