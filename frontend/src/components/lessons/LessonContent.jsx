import { motion, useReducedMotion } from "framer-motion";
import { PlayCircle, ChevronLeft, ChevronRight } from "lucide-react";
export default function LessonContent({
  lesson,
  completing,
  onComplete,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}) {
  const reduced = useReducedMotion();
  if (!lesson) {
    return (
      <div className="rounded-2xl border border-border p-8">
        Select a lesson to start learning.
      </div>
    );
  }

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-w-0 space-y-6 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8"
    >
      <div>
        <h1 className="text-3xl font-bold">{lesson.title}</h1>

        {lesson.description && (
          <p className="mt-3 text-muted-foreground">{lesson.description}</p>
        )}
      </div>

      {lesson.videoUrl?.startsWith("https://") && (
        <a
          href={lesson.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-primary
                     px-5 py-3 text-primary-foreground"
        >
          <PlayCircle size={18} className="mr-2 inline" />
          Watch Lesson Video
        </a>
      )}

      <div className="whitespace-pre-wrap break-words leading-8 text-foreground">
        {lesson.content || "No lesson content available."}
      </div>

      <button
        onClick={onComplete}
        disabled={lesson.completed || completing}
        className={`rounded-xl px-6 py-3 font-medium text-primary-foreground
          ${
            lesson.completed
              ? "bg-success"
              : "bg-primary hover:bg-primary-hover"
          } disabled:opacity-70`}
      >
        {lesson.completed
          ? "✓ Completed"
          : completing
            ? "Saving..."
            : "Mark as Completed"}
      </button>

      <div className="flex justify-between border-t border-border pt-5">
        <button
          onClick={onPrevious}
          disabled={!hasPrevious || completing}
          className="rounded-xl border border-border px-4 py-2 disabled:opacity-40"
        >
          <ChevronLeft size={16} className="inline" /> Previous Lesson
        </button>

        <button
          onClick={onNext}
          disabled={!hasNext || completing}
          className="rounded-xl border border-border px-4 py-2 disabled:opacity-40"
        >
          Next Lesson <ChevronRight size={16} className="inline" />
        </button>
      </div>
    </motion.article>
  );
}
