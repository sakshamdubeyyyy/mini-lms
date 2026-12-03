import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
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
    <div className="p-8">
      <h1 className="text-3xl font-bold">Student Dashboard</h1>

      <p>Welcome, {user.name}</p>
      <p>Role: {user.role}</p>

      {error && <p role="alert">{error}</p>}

      <Link
        to="/courses"
        className="rounded-lg bg-indigo-600 px-5 py-3 text-white"
      >
        Explore courses
      </Link>

      <Link
        to="/student/my-courses"
        className="block rounded-xl border bg-white p-6
             shadow-sm transition hover:shadow-md"
      >
        <h2 className="text-xl font-semibold">My Courses</h2>

        <p className="mt-2 text-gray-500">
          View your enrolled courses and continue learning.
        </p>
      </Link>

      <button
        onClick={handleLogout}
        className="bg-slate-950 text-white
          px-4 py-2 rounded-lg mt-5"
      >
        Logout
      </button>
    </div>
  );
}
