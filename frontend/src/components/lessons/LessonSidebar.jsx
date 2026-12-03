import ProgressBar from "../common/ProgressBar";

export default function LessonSidebar({
  lessons,
  activeLessonId,
  progress,
  onSelectLesson,
}) {
  return (
    <aside className="rounded-xl border bg-white p-4">
      <h2 className="mb-4 text-lg font-semibold">Course Content</h2>

      <ProgressBar percentage={progress?.percentage || 0} />

      <p className="mb-6 mt-2 text-sm text-gray-500">
        {progress?.completedLessons || 0} of {progress?.totalLessons || 0}{" "}
        lessons completed
      </p>

      <div className="space-y-2">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.id}
            onClick={() => onSelectLesson(lesson.id)}
            aria-current={activeLessonId === lesson.id ? "true" : undefined}
            className={`flex w-full items-center gap-3
              rounded-lg border p-3 text-left transition
              ${
                activeLessonId === lesson.id
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center
                justify-center rounded-full text-sm
                ${
                  lesson.completed
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
            >
              {lesson.completed ? "✓" : index + 1}
            </span>

            <div>
              <p className="text-xs text-gray-500">Lesson {index + 1}</p>

              <p className="text-sm font-medium">{lesson.title}</p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
