import LoadingSpinner from "../common/LoadingSpinner";
import { ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";

import { getCourseQuizzes } from "../../api/quiz.api";
import QuizCard from "./QuizCard";

export default function CourseQuizzes({ courseId }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    getCourseQuizzes(courseId)
      .then((data) => {
        if (active) setQuizzes(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load quizzes");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId]);

  if (loading) return <LoadingSpinner message="Loading assessments..." />;

  if (error) {
    return (
      <p role="alert" className="text-destructive">
        {error}
      </p>
    );
  }

  return (
    <section className="mt-8 space-y-5 rounded-2xl border border-border border-border bg-surface p-5 shadow-card sm:p-6">
      <h2 className="text-2xl font-bold">
        <ClipboardList size={22} className="mr-2 inline text-primary" />
        Quizzes and Assessments
      </h2>

      {quizzes.length === 0 ? (
        <p className="text-muted-foreground">
          No quizzes are available for this course yet.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </div>
      )}
    </section>
  );
}
