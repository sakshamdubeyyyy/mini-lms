import { Check, ListVideo } from "lucide-react";
import ProgressBar from "../common/ProgressBar";

export default function LessonSidebar({
  lessons,
  activeLessonId,
  progress,
  onSelectLesson,
  disabled = false,
}) {
  return (
    <aside className="rounded-2xl border border-border bg-surface p-4 shadow-card xl:sticky xl:top-24">
      <h2 className="mb-4 text-lg font-semibold">
        <ListVideo className="mr-2 inline text-primary" size={20} />
        Course Content
      </h2>

      <ProgressBar percentage={progress?.percentage || 0} />

      <p className="mb-6 mt-2 text-sm text-muted-foreground">
        {progress?.completedLessons || 0} of {progress?.totalLessons || 0}{" "}
        lessons completed
      </p>

      <div className="max-h-[50vh] space-y-2 overflow-y-auto">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.id}
            disabled={disabled}
            onClick={() => onSelectLesson(lesson.id)}
            aria-current={activeLessonId === lesson.id ? "true" : undefined}
            className={`flex w-full items-center gap-3
              rounded-xl border border-border p-3 text-left transition
              ${
                activeLessonId === lesson.id
                  ? "border-primary bg-primary-soft"
                  : "border-border hover:bg-surface-hover"
              }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center
                justify-center rounded-full text-sm
                ${
                  lesson.completed
                    ? "bg-success/10 text-success"
                    : "bg-surface-secondary text-muted-foreground"
                }`}
            >
              {lesson.completed ? <Check size={16} /> : index + 1}
            </span>

            <div>
              <p className="text-xs text-muted-foreground">
                Lesson {index + 1}
              </p>

              <p className="text-sm font-medium">{lesson.title}</p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
