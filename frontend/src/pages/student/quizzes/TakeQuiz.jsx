import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getQuiz, submitQuiz } from "../../../api/quiz.api";

export default function TakeQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);

  const submissionLock = useRef(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setAnswers({});
    setCurrentIndex(0);
    setConfirming(false);
    setQuiz(null);

    getQuiz(quizId)
      .then((data) => {
        if (active) setQuiz(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load quiz");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quizId]);

  const handleSelectAnswer = (questionId, selectedOption) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: selectedOption,
    }));
  };

  const handleSubmit = async () => {
    if (submissionLock.current) return;

    if (Object.keys(answers).length !== quiz.questions.length) {
      setError("Please answer all questions");
      return;
    }

    setConfirming(false);

    try {
      submissionLock.current = true;
      setSubmitting(true);
      setError("");

      const formattedAnswers = Object.entries(answers).map(
        ([questionId, selectedOption]) => ({
          questionId,
          selectedOption,
        }),
      );

      const result = await submitQuiz(quizId, formattedAnswers);

      navigate(`/student/quiz-results/${result.id}`, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Quiz submission failed. Please try again.",
      );
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading quiz..." />;
  }

  if (!quiz) {
    return (
      <p role="alert" className="p-8 text-destructive">
        {error || "Quiz not found"}
      </p>
    );
  }

  if (quiz.questions.length === 0) {
    return <p>This quiz has no questions.</p>;
  }

  const question = quiz.questions[currentIndex];

  const answeredCount = Object.keys(answers).length;

  const progress = (answeredCount / quiz.questions.length) * 100;

  const allAnswered = answeredCount === quiz.questions.length;

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <header className="rounded-2xl border border-border bg-surface p-6 shadow-card">
        <h1 className="text-3xl font-bold tracking-tight">{quiz.title}</h1>

        <p className="mt-2 text-muted-foreground">{quiz.description}</p>

        <p className="mt-2">Total marks: {quiz.totalMarks}</p>
      </header>

      <div>
        <div className="mb-2 flex justify-between text-sm">
          <span>
            Question {currentIndex + 1} of {quiz.questions.length}
          </span>

          <span>
            {answeredCount}/{quiz.questions.length} answered
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Quiz completion"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-3 overflow-hidden rounded-full bg-surface-secondary"
        >
          <motion.div
            className="h-full rounded-full bg-primary"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <nav aria-label="Quiz questions" className="flex flex-wrap gap-2">
        {quiz.questions.map((item, index) => (
          <button
            key={item.id}
            disabled={submitting}
            aria-label={`Question ${index + 1}, ${answers[item.id] !== undefined ? "answered" : "unanswered"}`}
            aria-current={index === currentIndex ? "step" : undefined}
            onClick={() => setCurrentIndex(index)}
            className={`h-10 w-10 rounded-lg border border-border ${
              index === currentIndex
                ? "border-primary bg-primary text-primary-foreground"
                : answers[item.id] !== undefined
                  ? "border-success bg-success-soft"
                  : "bg-surface"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </nav>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={question.id}
          exit={{ opacity: 0, y: -8 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <fieldset disabled={submitting}>
            <legend className="text-xl font-semibold">
              {question.questionText}
            </legend>

            <p className="my-3 text-sm text-muted-foreground">
              {question.marks} marks
            </p>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex cursor-pointer items-center
                            gap-3 rounded-xl border border-border p-4 ${
                              answers[question.id] === index
                                ? "border-primary bg-primary-soft"
                                : "border-border border-border"
                            }`}
                >
                  <input
                    type="radio"
                    className="accent-primary"
                    name={`question-${question.id}`}
                    checked={answers[question.id] === index}
                    onChange={() => handleSelectAnswer(question.id, index)}
                  />

                  <span>
                    {"ABCD"[index]}. {option}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </motion.div>
      </AnimatePresence>

      {confirming && (
        <section
          className="rounded-2xl border border-primary bg-primary-soft p-5"
          aria-label="Confirm submission"
        >
          <h2 className="font-semibold">Ready to submit?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            All {answeredCount} answers will be submitted for grading. You
            cannot edit this attempt afterward.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-xl border border-border bg-surface px-4 py-2"
            >
              Keep reviewing
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting || !allAnswered}
              className="rounded-xl bg-primary px-4 py-2 text-primary-foreground"
            >
              Confirm submission
            </button>
          </div>
        </section>
      )}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <button
          disabled={currentIndex === 0 || submitting}
          onClick={() => setCurrentIndex((previous) => previous - 1)}
          className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-5 py-3
                     disabled:opacity-40"
        >
          Previous
        </button>

        {currentIndex < quiz.questions.length - 1 ? (
          <button
            disabled={submitting}
            onClick={() => setCurrentIndex((previous) => previous + 1)}
            className="rounded-xl bg-primary hover:bg-primary-hover transition-colors
                       px-5 py-3 text-primary-foreground"
          >
            Next Question
          </button>
        ) : (
          <button
            disabled={!allAnswered || submitting}
            onClick={() => setConfirming(true)}
            className="rounded-xl bg-primary px-5 py-3
                       text-primary-foreground disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}
