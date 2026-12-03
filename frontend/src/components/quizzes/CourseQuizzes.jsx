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

  if (loading) return <p>Loading quizzes...</p>;

  if (error) {
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  }

  return (
    <section className="mt-10 space-y-5">
      <h2 className="text-2xl font-bold">Quizzes and Assessments</h2>

      {quizzes.length === 0 ? (
        <p className="text-gray-500">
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
