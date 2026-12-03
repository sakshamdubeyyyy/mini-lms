import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getLessons, getLessonById } from "../../api/lesson.api";
import { getCourseProgress, completeLesson } from "../../api/progress.api";
import LessonSidebar from "../../components/lessons/LessonSidebar";
import LessonContent from "../../components/lessons/LessonContent";
import CourseQuizzes from "../../components/quizzes/CourseQuizzes";

export default function CourseLearning() {
  const { courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);
  const [lessonLoading, setLessonLoading] = useState(false);
  const [completing, setCompleting] = useState(false);

  const [error, setError] = useState("");
  const [lessonError, setLessonError] = useState("");

  // Load lessons and course progress.
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setActiveLessonId(null);
    setActiveLesson(null);

    const loadCourse = async () => {
      try {
        const [lessonData, progressData] = await Promise.all([
          getLessons(courseId),
          getCourseProgress(courseId),
        ]);

        if (!active) return;

        setLessons(lessonData);
        setProgress(progressData);

        const firstIncomplete = lessonData.find((lesson) => !lesson.completed);

        setActiveLessonId(firstIncomplete?.id || lessonData[0]?.id || null);
      } catch (error) {
        if (active) {
          setError(error.response?.data?.message || "Unable to load course");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCourse();

    return () => {
      active = false;
    };
  }, [courseId]);

  // Load the selected lesson.
  useEffect(() => {
    if (!activeLessonId) return;

    let active = true;

    setLessonLoading(true);
    setActiveLesson(null);
    setLessonError("");

    getLessonById(courseId, activeLessonId)
      .then((data) => {
        if (active) setActiveLesson(data);
      })
      .catch((error) => {
        if (active) {
          setLessonError(
            error.response?.data?.message || "Unable to load lesson",
          );
        }
      })
      .finally(() => {
        if (active) setLessonLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, activeLessonId]);

  // Mark the selected lesson completed.
  const handleComplete = async () => {
    if (!activeLesson || completing) return;

    const lessonId = activeLesson.id;

    try {
      setCompleting(true);
      setLessonError("");

      const updatedProgress = await completeLesson(courseId, lessonId);

      setProgress(updatedProgress);

      setLessons((previous) =>
        previous.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, completed: true } : lesson,
        ),
      );

      setActiveLesson((previous) =>
        previous?.id === lessonId ? { ...previous, completed: true } : previous,
      );
    } catch (error) {
      setLessonError(
        error.response?.data?.message || "Unable to complete lesson",
      );
    } finally {
      setCompleting(false);
    }
  };

  const activeIndex = lessons.findIndex(
    (lesson) => lesson.id === activeLessonId,
  );

  const handlePrevious = () => {
    if (activeIndex > 0 && !completing) {
      setActiveLessonId(lessons[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex >= 0 && activeIndex < lessons.length - 1 && !completing) {
      setActiveLessonId(lessons[activeIndex + 1].id);
    }
  };

  if (loading) {
    return <p className="p-6">Loading course...</p>;
  }

  if (error) {
    return (
      <div className="space-y-4 p-6">
        <p className="text-red-600">{error}</p>
        <Link to="/student/my-courses" className="text-indigo-600">
          Back to My Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <Link to="/student/my-courses" className="text-sm text-indigo-600">
        Back to My Courses
      </Link>

      {progress?.isCompleted && (
        <div
          className="rounded-xl border border-green-200
                   bg-green-50 p-5 text-green-800"
        >
          Congratulations! You have completed all lessons in this course.
        </div>
      )}

      {/* Course lessons section */}

      {lessons.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          No lessons are available in this course yet.
        </div>
      ) : (
        <div
          className="grid items-start gap-6
                   lg:grid-cols-[300px_minmax(0,1fr)]"
        >
          <LessonSidebar
            lessons={lessons}
            activeLessonId={activeLessonId}
            progress={progress}
            onSelectLesson={(lessonId) => {
              if (!completing) {
                setActiveLessonId(lessonId);
              }
            }}
          />

          <div className="space-y-4">
            {lessonError && <p className="text-red-600">{lessonError}</p>}

            {lessonLoading ? (
              <p className="p-6">Loading lesson...</p>
            ) : (
              <LessonContent
                lesson={activeLesson}
                completing={completing}
                onComplete={handleComplete}
                onPrevious={handlePrevious}
                onNext={handleNext}
                hasPrevious={activeIndex > 0}
                hasNext={activeIndex >= 0 && activeIndex < lessons.length - 1}
              />
            )}
          </div>
        </div>
      )}

      {/* Course quizzes and assessments section */}

      <CourseQuizzes courseId={courseId} />
    </div>
  );
}
