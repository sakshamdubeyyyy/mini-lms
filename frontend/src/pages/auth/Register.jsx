import { useState } from "react";
import {
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";

import { registerUser } from "../../api/auth.api";
import { useAuth } from "../../hooks/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fields = [
    {
      name: "name",
      label: "Full name",
      type: "text",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      autoComplete: "email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      autoComplete: "new-password",
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);

    try {
      await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      navigate("/login", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.errors?.[0]?.message ||
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  if (user) {
    return (
      <Navigate
        to={
          user.role === "ADMIN"
            ? "/admin/dashboard"
            : "/student/dashboard"
        }
        replace
      />
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Create an account
      </h1>

      <p className="text-slate-500 mt-2 mb-8">
        Start your learning journey today.
      </p>

      {error && (
        <p role="alert" className="text-red-600 mb-4">
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name}>
              {field.label}
            </label>

            <input
              id={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required
              value={form[field.name]}
              onChange={(e) =>
                setForm({
                  ...form,
                  [field.name]: e.target.value,
                })
              }
              className="w-full border rounded-lg
                p-3 mt-1"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-slate-950 text-white
            rounded-lg p-3 disabled:opacity-50"
        >
          {submitting
            ? "Creating account..."
            : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600">
          Sign in
        </Link>
      </p>
    </div>
  );
}