import { useEffect, useState } from "react";

import { Link, useParams, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import CourseForm from "./CourseForm.jsx";

import LoadingSpinner from "../common/LoadingSpinner.jsx";
import { getAdminCourseById, updateCourse } from "../../api/course.api.js";

export default function EditCourse() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    getAdminCourseById(id)
      .then((data) => {
        if (active) setCourse(data);
      })
      .catch((error) => {
        if (active) {
          setError(error.response?.data?.message || "Failed to load course");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleUpdate = async (data) => {
    setSubmitting(true);

    try {
      await updateCourse(id, data);

      toast.success("Course updated successfully");

      navigate("/admin/courses");
    } catch (error) {
      toast.error(
        error.response?.data?.errors?.[0]?.message ||
          error.response?.data?.message ||
          "Failed to update course",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !course) {
    return (
      <div className="p-8">
        <p role="alert">{error || "Course not found"}</p>
        <Link to="/admin/courses">Back to courses</Link>
      </div>
    );
  }

  if (course.status === "ARCHIVED") {
    return (
      <div className="p-8">
        <p>Restore this course before editing.</p>
        <Link to="/admin/courses">Back to courses</Link>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {" "}
      <Link to="/admin/courses" className="text-primary">
        Back to courses
      </Link>
      <h1 className="mt-6 text-3xl font-bold">Edit course</h1>
      <div className="mt-8 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8">
        <CourseForm
          key={course.id}
          initialValues={{
            title: course.title,
            description: course.description || "",
            shortDescription: course.shortDescription || "",
            thumbnail: course.thumbnail || "",
            category: course.category,
            level: course.level,
            duration: course.duration,
          }}
          onSubmit={handleUpdate}
          submitting={submitting}
          submitLabel="Save changes"
        />
      </div>
    </main>
  );
}
