export default function LessonContent({
  lesson,
  completing,
  onComplete,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}) {
  if (!lesson) {
    return (
      <div className="rounded-xl border p-8">
        Select a lesson to start learning.
      </div>
    );
  }

  return (
    <article className="space-y-6 rounded-xl border bg-white p-6">
      <div>
        <h1 className="text-3xl font-bold">{lesson.title}</h1>

        {lesson.description && (
          <p className="mt-3 text-gray-500">{lesson.description}</p>
        )}
      </div>

      {lesson.videoUrl?.startsWith("https://") && (
        <a
          href={lesson.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-gray-900
                     px-5 py-3 text-white"
        >
          Watch Lesson Video
        </a>
      )}

      <div className="whitespace-pre-wrap leading-relaxed text-gray-700">
        {lesson.content || "No lesson content available."}
      </div>

      <button
        onClick={onComplete}
        disabled={lesson.completed || completing}
        className={`rounded-lg px-6 py-3 font-medium text-white
          ${
            lesson.completed
              ? "bg-green-600"
              : "bg-indigo-600 hover:bg-indigo-700"
          } disabled:opacity-70`}
      >
        {lesson.completed
          ? "✓ Completed"
          : completing
            ? "Saving..."
            : "Mark as Completed"}
      </button>

      <div className="flex justify-between border-t pt-5">
        <button
          onClick={onPrevious}
          disabled={!hasPrevious || completing}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Previous Lesson
        </button>

        <button
          onClick={onNext}
          disabled={!hasNext || completing}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Next Lesson
        </button>
      </div>
    </article>
  );
}
