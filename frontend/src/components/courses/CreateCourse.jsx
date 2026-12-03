import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import CourseForm from "./CourseForm.jsx";

import { createCourse } from "../../api/course.api.js";

export default function CreateCourse() {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (data) => {
    setSubmitting(true);

    try {
      await createCourse(data);

      toast.success("Course created successfully");

      navigate("/admin/courses");
    } catch (error) {
      toast.error(
        error.response?.data?.errors?.[0]?.message ||
          error.response?.data?.message ||
          "Failed to create course",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {" "}
      <Link
        to="/admin/courses"
        className="mb-6 flex items-center gap-2 text-muted-foreground"
      >
        <ArrowLeft size={18} />
        Back to courses
      </Link>
      <h1 className="text-3xl font-bold">Create a new course</h1>
      <p className="mt-2 text-muted-foreground">
        Your new course will be saved as a draft.
      </p>
      <div className="mt-8 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8">
        <CourseForm onSubmit={handleCreate} submitting={submitting} />
      </div>
    </main>
  );
}
