import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const fetchEmployees = async (q) => {
    try {
      const params = q ? { search: q } : {};
      const res = await api.get("/employees", { params });
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDropdowns = async () => {
    try {
      const [deptRes, posRes] = await Promise.all([
        api.get("/departments"),
        api.get("/positions"),
      ]);
      setDepartments(deptRes.data);
      setPositions(posRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchDropdowns();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEmployees(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const onSubmit = async (data) => {
    setFormError("");
    try {
      if (editing) {
        await api.put(`/employees/${editing._id}`, data);
      } else {
        await api.post("/employees", data);
      }
      fetchEmployees();
      closeModal();
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to save employee");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    }
  };

  const openEdit = (emp) => {
    setEditing(emp);
    reset({
      EmpFirstName: emp.EmpFirstName,
      EmpLastName: emp.EmpLastName,
      EmpGender: emp.EmpGender,
      EmpDateOfBirth: emp.EmpDateOfBirth?.split("T")[0],
      EmpEmail: emp.EmpEmail,
      EmpTelephone: emp.EmpTelephone,
      EmpAddress: emp.EmpAddress || "",
      EmpHireDate: emp.EmpHireDate?.split("T")[0],
      EmpStatus: emp.EmpStatus,
      DepartmentID: emp.DepartmentID?._id || emp.DepartmentID,
      PositionID: emp.PositionID?._id || emp.PositionID,
    });
    setShowModal(true);
  };

  const openAdd = () => {
    setEditing(null);
    reset({
      EmpFirstName: "",
      EmpLastName: "",
      EmpGender: "Male",
      EmpDateOfBirth: "",
      EmpEmail: "",
      EmpTelephone: "",
      EmpAddress: "",
      EmpHireDate: "",
      EmpStatus: "On Leave",
      DepartmentID: "",
      PositionID: "",
    });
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
          Employee Management
        </h2>
        <button onClick={openAdd} className="btn-primary">
          + Add Employee
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search employees by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-md"
        />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header">#</th>
                <th className="table-header">Name</th>
                <th className="table-header">Gender</th>
                <th className="table-header">Email</th>
                <th className="table-header">Phone</th>
                <th className="table-header">Department</th>
                <th className="table-header">Position</th>
                <th className="table-header">Status</th>
                <th className="table-header text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr key={emp._id}>
                  <td className="table-cell">{idx + 1}</td>
                  <td className="table-cell font-medium">
                    {emp.EmpFirstName} {emp.EmpLastName}
                  </td>
                  <td className="table-cell">{emp.EmpGender}</td>
                  <td className="table-cell">{emp.EmpEmail}</td>
                  <td className="table-cell">{emp.EmpTelephone}</td>
                  <td className="table-cell">
                    {emp.DepartmentID?.DepartName || "N/A"}
                  </td>
                  <td className="table-cell">
                    {emp.PositionID?.PosName || "N/A"}
                  </td>
                  <td className="table-cell">
                    <span
                      className={`inline-flex px-2 py-1 text-xs rounded-full font-medium ${
                        emp.EmpStatus === "On Leave"
                          ? "bg-yellow-100 text-yellow-800"
                          : emp.EmpStatus === "On Mission"
                          ? "bg-blue-100 text-blue-800"
                          : emp.EmpStatus === "Left"
                          ? "bg-gray-100 text-gray-800"
                          : emp.EmpStatus === "Blacklisted"
                          ? "bg-red-100 text-red-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {emp.EmpStatus}
                    </span>
                  </td>
                  <td className="table-cell text-right">
                    <button
                      onClick={() => openEdit(emp)}
                      className="text-primary hover:text-blue-700 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="table-cell text-center text-gray-400"
                  >
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 overflow-y-auto py-8">
          <div className="card p-6 w-full max-w-2xl mx-4 my-8">
            <h3 className="text-lg font-semibold mb-4">
              {editing ? "Edit Employee" : "Add Employee"}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {formError && (
                <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{formError}</p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    {...register("EmpFirstName", {
                      required: "First name is required",
                    })}
                    className="input-field"
                  />
                  {errors.EmpFirstName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpFirstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    {...register("EmpLastName", {
                      required: "Last name is required",
                    })}
                    className="input-field"
                  />
                  {errors.EmpLastName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpLastName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select
                    {...register("EmpGender", { required: "Gender is required" })}
                    className="input-field"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    {...register("EmpDateOfBirth", {
                      required: "Date of birth is required",
                    })}
                    className="input-field"
                  />
                  {errors.EmpDateOfBirth && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpDateOfBirth.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    {...register("EmpEmail", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email",
                      },
                    })}
                    className="input-field"
                  />
                  {errors.EmpEmail && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpEmail.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telephone
                  </label>
                  <input
                    {...register("EmpTelephone", {
                      required: "Telephone is required",
                    })}
                    className="input-field"
                  />
                  {errors.EmpTelephone && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpTelephone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    {...register("EmpAddress")}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hire Date
                  </label>
                  <input
                    type="date"
                    {...register("EmpHireDate", {
                      required: "Hire date is required",
                    })}
                    className="input-field"
                  />
                  {errors.EmpHireDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.EmpHireDate.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    {...register("EmpStatus", {
                      required: "Status is required",
                    })}
                    className="input-field"
                  >
                    <option value="On Leave">On Leave</option>
                    <option value="Left">Left</option>
                    <option value="Blacklisted">Blacklisted</option>
                    <option value="Deceased">Deceased</option>
                    <option value="On Mission">On Mission</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select
                    {...register("DepartmentID", {
                      required: "Department is required",
                    })}
                    className="input-field"
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                      <option key={d._id} value={d._id}>
                        {d.DepartName}
                      </option>
                    ))}
                  </select>
                  {errors.DepartmentID && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.DepartmentID.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Position
                  </label>
                  <select
                    {...register("PositionID", {
                      required: "Position is required",
                    })}
                    className="input-field"
                  >
                    <option value="">Select Position</option>
                    {positions.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.PosName}
                      </option>
                    ))}
                  </select>
                  {errors.PositionID && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.PositionID.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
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
