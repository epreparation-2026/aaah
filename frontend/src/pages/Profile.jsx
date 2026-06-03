import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Loading profile...</p>
      </div>
    );
  }

  const emp = profile.EmployeeID;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-1">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white text-3xl font-bold mb-4">
              {emp?.EmpFirstName?.charAt(0)}
              {emp?.EmpLastName?.charAt(0)}
            </div>
            <h3 className="text-lg font-semibold">
              {emp?.EmpFirstName} {emp?.EmpLastName}
            </h3>
            <p className="text-sm text-gray-500">@{profile.UserName}</p>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Account Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Username
              </label>
              <p className="text-gray-900 font-medium">{profile.UserName}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Full Name
              </label>
              <p className="text-gray-900 font-medium">
                {emp?.EmpFirstName} {emp?.EmpLastName}
              </p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Email
              </label>
              <p className="text-gray-900 font-medium">{emp?.EmpEmail}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Telephone
              </label>
              <p className="text-gray-900 font-medium">{emp?.EmpTelephone}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Gender
              </label>
              <p className="text-gray-900 font-medium">{emp?.EmpGender}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Address
              </label>
              <p className="text-gray-900 font-medium">
                {emp?.EmpAddress || "N/A"}
              </p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Date of Birth
              </label>
              <p className="text-gray-900 font-medium">
                {emp?.EmpDateOfBirth
                  ? new Date(emp.EmpDateOfBirth).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Hire Date
              </label>
              <p className="text-gray-900 font-medium">
                {emp?.EmpHireDate
                  ? new Date(emp.EmpHireDate).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Status
              </label>
              <p className="text-gray-900 font-medium">{emp?.EmpStatus}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Member Since
              </label>
              <p className="text-gray-900 font-medium">
                {new Date(profile.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
