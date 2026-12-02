import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Unauthorized() {
  const { isAdmin } = useAuth();

  return (
    <div className="min-h-screen flex flex-col
      items-center justify-center">

      <h1 className="text-5xl font-bold">403</h1>

      <p className="mt-4">
        You do not have permission to access this page.
      </p>

      <Link
        to={
          isAdmin
            ? "/admin/dashboard"
            : "/student/dashboard"
        }
        className="text-blue-600 mt-4"
      >
        Return to dashboard
      </Link>
    </div>
  );
}