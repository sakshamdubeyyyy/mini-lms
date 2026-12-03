import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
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

  const submissionLock = useRef(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setAnswers({});
    setCurrentIndex(0);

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

    const confirmed = window.confirm(
      "Are you sure you want to submit your quiz?",
    );

    if (!confirmed) return;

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
    return <p className="p-8">Loading quiz...</p>;
  }

  if (!quiz) {
    return (
      <p role="alert" className="p-8 text-red-600">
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
    <div className="mx-auto max-w-4xl space-y-6 p-8">
      <header>
        <h1 className="text-3xl font-bold">{quiz.title}</h1>

        <p className="mt-2 text-gray-600">{quiz.description}</p>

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
          className="h-3 overflow-hidden rounded-full bg-gray-200"
        >
          <motion.div
            className="h-full rounded-full bg-indigo-600"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <nav aria-label="Quiz questions" className="flex flex-wrap gap-2">
        {quiz.questions.map((item, index) => (
          <button
            key={item.id}
            disabled={submitting}
            aria-label={`Question ${index + 1}`}
            aria-current={index === currentIndex ? "step" : undefined}
            onClick={() => setCurrentIndex(index)}
            className={`h-10 w-10 rounded-lg border ${
              index === currentIndex
                ? "border-indigo-600 bg-indigo-600 text-white"
                : answers[item.id] !== undefined
                  ? "border-green-500 bg-green-100"
                  : "bg-white"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </nav>

      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border bg-white p-6"
      >
        <fieldset disabled={submitting}>
          <legend className="text-xl font-semibold">
            {question.questionText}
          </legend>

          <p className="my-3 text-sm text-gray-500">{question.marks} marks</p>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className={`flex cursor-pointer items-center
                            gap-3 rounded-xl border p-4 ${
                              answers[question.id] === index
                                ? "border-indigo-600 bg-indigo-50"
                                : "border-gray-200"
                            }`}
              >
                <input
                  type="radio"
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

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <button
          disabled={currentIndex === 0 || submitting}
          onClick={() => setCurrentIndex((previous) => previous - 1)}
          className="rounded-lg border px-5 py-3
                     disabled:opacity-40"
        >
          Previous
        </button>

        {currentIndex < quiz.questions.length - 1 ? (
          <button
            disabled={submitting}
            onClick={() => setCurrentIndex((previous) => previous + 1)}
            className="rounded-lg bg-indigo-600
                       px-5 py-3 text-white"
          >
            Next Question
          </button>
        ) : (
          <button
            disabled={!allAnswered || submitting}
            onClick={handleSubmit}
            className="rounded-lg bg-green-600 px-5 py-3
                       text-white disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}
