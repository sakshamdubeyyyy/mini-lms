import { motion } from "framer-motion";
import { ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";

export default function QuizCard({ quiz }) {
  const latestAttempt = quiz.attempts?.[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <ClipboardList size={22} />
      </div>
      <h3 className="text-xl font-semibold">{quiz.title}</h3>

      <p className="text-muted-foreground">{quiz.description}</p>

      <div className="grid gap-2 rounded-xl bg-surface-secondary p-4 text-sm">
        <p>Questions: {quiz._count.questions}</p>
        <p>Total marks: {quiz.totalMarks}</p>
        <p>Passing marks: {quiz.passingMarks}</p>
      </div>

      {latestAttempt && (
        <div className="rounded-lg bg-surface-secondary p-3">
          Latest score: {latestAttempt.score}/{latestAttempt.totalMarks}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Link
          to={`/student/quizzes/${quiz.id}`}
          className="rounded-xl bg-primary hover:bg-primary-hover transition-colors
                     px-5 py-3 text-primary-foreground"
        >
          {latestAttempt ? "Retake Quiz" : "Start Quiz"}
        </Link>

        {latestAttempt && (
          <Link
            to={`/student/quizzes/${quiz.id}/attempts`}
            className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-5 py-3"
          >
            View Attempts
          </Link>
        )}
      </div>
    </motion.article>
  );
}
