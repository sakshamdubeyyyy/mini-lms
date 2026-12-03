import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      setError("Logout failed. Please try again.");
    }
  };

  return (
    <div className="space-y-6 p-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <div>
        <p>Welcome, {user.name}</p>
        <p>Role: {user.role}</p>
      </div>

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Link
          to="/admin/courses"
          className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
        >
          Manage Courses
        </Link>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-slate-950 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
