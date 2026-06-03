import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchEmployees();
  }, []);

  const onSubmit = async (data) => {
    try {
      if (editing) {
        const payload = { UserName: data.UserName, EmployeeID: data.EmployeeID };
        if (data.Password) payload.Password = data.Password;
        await api.put(`/users/${editing._id}`, payload);
      } else {
        await api.post("/users", data);
      }
      fetchUsers();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await api.delete(`/users/${id}`);
      fetchUsers();
    }
  };

  const openEdit = (user) => {
    setEditing(user);
    reset({
      UserName: user.UserName,
      Password: "",
      EmployeeID: user.EmployeeID?._id || "",
    });
    setShowModal(true);
  };

  const openAdd = () => {
    setEditing(null);
    reset({ UserName: "", Password: "", EmployeeID: "" });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditing(null);
    reset();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <button onClick={openAdd} className="btn-primary">
          + Add User
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">#</th>
              <th className="table-header">Username</th>
              <th className="table-header">Employee</th>
              <th className="table-header">Created At</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user._id}>
                <td className="table-cell">{idx + 1}</td>
                <td className="table-cell font-medium">{user.UserName}</td>
                <td className="table-cell">
                  {user.EmployeeID
                    ? `${user.EmployeeID.EmpFirstName} ${user.EmployeeID.EmpLastName}`
                    : "N/A"}
                </td>
                <td className="table-cell">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="table-cell text-right">
                  <button
                    onClick={() => openEdit(user)}
                    className="text-primary hover:text-blue-700 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="table-cell text-center text-gray-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="card p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">
              {editing ? "Edit User" : "Add User"}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  {...register("UserName", {
                    required: "Username is required",
                  })}
                  className="input-field"
                  placeholder="Enter username"
                />
                {errors.UserName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.UserName.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password {editing && "(leave blank to keep current)"}
                </label>
                <input
                  type="password"
                  {...register("Password", {
                    required: editing ? false : "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="input-field"
                  placeholder="Enter password"
                />
                {errors.Password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.Password.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee
                </label>
                <select
                  {...register("EmployeeID", {
                    required: "Employee is required",
                  })}
                  className="input-field"
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.EmpFirstName} {emp.EmpLastName} - {emp.EmpEmail}
                    </option>
                  ))}
                </select>
                {errors.EmployeeID && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.EmployeeID.message}
                  </p>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editing ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
