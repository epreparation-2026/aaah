import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchDepartments = async () => {
    try {
      const res = await api.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const onSubmit = async (data) => {
    try {
      if (editing) {
        await api.put(`/departments/${editing._id}`, data);
      } else {
        await api.post("/departments", data);
      }
      fetchDepartments();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await api.delete(`/departments/${id}`);
      fetchDepartments();
    }
  };

  const openEdit = (dept) => {
    setEditing(dept);
    reset({ DepartName: dept.DepartName });
    setShowModal(true);
  };

  const openAdd = () => {
    setEditing(null);
    reset({ DepartName: "" });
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
        <h2 className="text-2xl font-bold text-gray-900">
          Department Management
        </h2>
        <button onClick={openAdd} className="btn-primary">
          + Add Department
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">#</th>
              <th className="table-header">Department Name</th>
              <th className="table-header">Created At</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept, idx) => (
              <tr key={dept._id}>
                <td className="table-cell">{idx + 1}</td>
                <td className="table-cell font-medium">{dept.DepartName}</td>
                <td className="table-cell">
                  {new Date(dept.createdAt).toLocaleDateString()}
                </td>
                <td className="table-cell text-right">
                  <button
                    onClick={() => openEdit(dept)}
                    className="text-primary hover:text-blue-700 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(dept._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && (
              <tr>
                <td colSpan={4} className="table-cell text-center text-gray-400">
                  No departments found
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
              {editing ? "Edit Department" : "Add Department"}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department Name
                </label>
                <input
                  {...register("DepartName", {
                    required: "Department name is required",
                  })}
                  className="input-field"
                  placeholder="e.g., Human Resources"
                />
                {errors.DepartName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.DepartName.message}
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
