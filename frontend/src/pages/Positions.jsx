import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";

export default function Positions() {
  const [positions, setPositions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchPositions = async () => {
    try {
      const res = await api.get("/positions");
      setPositions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  const onSubmit = async (data) => {
    try {
      if (editing) {
        await api.put(`/positions/${editing._id}`, data);
      } else {
        await api.post("/positions", data);
      }
      fetchPositions();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await api.delete(`/positions/${id}`);
      fetchPositions();
    }
  };

  const openEdit = (pos) => {
    setEditing(pos);
    reset({
      PosName: pos.PosName,
      RequiredQualification: pos.RequiredQualification,
    });
    setShowModal(true);
  };

  const openAdd = () => {
    setEditing(null);
    reset({ PosName: "", RequiredQualification: "" });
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
          Position Management
        </h2>
        <button onClick={openAdd} className="btn-primary">
          + Add Position
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">#</th>
              <th className="table-header">Position Name</th>
              <th className="table-header">Required Qualification</th>
              <th className="table-header">Created At</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos, idx) => (
              <tr key={pos._id}>
                <td className="table-cell">{idx + 1}</td>
                <td className="table-cell font-medium">{pos.PosName}</td>
                <td className="table-cell">{pos.RequiredQualification}</td>
                <td className="table-cell">
                  {new Date(pos.createdAt).toLocaleDateString()}
                </td>
                <td className="table-cell text-right">
                  <button
                    onClick={() => openEdit(pos)}
                    className="text-primary hover:text-blue-700 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(pos._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {positions.length === 0 && (
              <tr>
                <td colSpan={5} className="table-cell text-center text-gray-400">
                  No positions found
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
              {editing ? "Edit Position" : "Add Position"}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position Name
                </label>
                <input
                  {...register("PosName", {
                    required: "Position name is required",
                  })}
                  className="input-field"
                  placeholder="e.g., Software Engineer"
                />
                {errors.PosName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.PosName.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Required Qualification
                </label>
                <input
                  {...register("RequiredQualification", {
                    required: "Qualification is required",
                  })}
                  className="input-field"
                  placeholder="e.g., Bachelor's Degree"
                />
                {errors.RequiredQualification && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.RequiredQualification.message}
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
