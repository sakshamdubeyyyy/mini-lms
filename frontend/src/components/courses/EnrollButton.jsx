import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

import { enrollInCourse, getEnrollmentStatus } from "../../api/enrollment.api";

export default function EnrollButton({ courseId }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [checking, setChecking] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setIsEnrolled(false);
    setError("");

    if (!user || user.role !== "STUDENT") {
      setChecking(false);
      return;
    }

    setChecking(true);

    getEnrollmentStatus(courseId)
      .then((data) => {
        if (active) {
          setIsEnrolled(data.isEnrolled);
        }
      })
      .catch((error) => {
        if (active) {
          setError(
            error.response?.data?.message || "Unable to check enrollment",
          );
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, user?.id, user?.role]);

  const handleEnroll = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (isEnrolled) {
      navigate(`/student/courses/${courseId}/learn`);
      return;
    }

    try {
      setEnrolling(true);
      setError("");

      await enrollInCourse(courseId);

      setIsEnrolled(true);
    } catch (error) {
      if (error.response?.status === 409) {
        try {
          const status = await getEnrollmentStatus(courseId);

          setIsEnrolled(status.isEnrolled);

          if (status.isEnrolled) return;
        } catch {
          // Display the original error below.
        }
      }

      setError(error.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (user?.role === "ADMIN") {
    return null;
  }

  return (
    <div className="space-y-2">
      <button
        onClick={handleEnroll}
        disabled={checking || enrolling}
        className="w-full rounded-lg bg-primary px-6 py-3
                   font-semibold text-primary-foreground hover:bg-primary-hover
                   disabled:opacity-50"
      >
        {checking
          ? "Loading..."
          : enrolling
            ? "Enrolling..."
            : isEnrolled
              ? "Continue Learning"
              : "Enroll Now"}
      </button>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
