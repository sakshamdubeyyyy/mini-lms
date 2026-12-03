import { Link } from "react-router-dom";

import { BookOpen, Clock, User, ArrowRight } from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

export default function CourseCard({ course }) {
  const reduced = useReducedMotion();
  const hours = Math.floor(course.duration / 60);
  const minutes = course.duration % 60;

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
    >
      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="flex aspect-video items-center justify-center bg-primary-soft">
          <BookOpen size={56} className="text-primary" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-primary">
            {course.category}
          </span>

          <span className="rounded-full bg-surface-secondary px-2 py-1 text-xs">
            {(course.level || "ALL_LEVELS").replaceAll("_", " ")}
          </span>
        </div>

        <h2 className="mt-3 text-xl font-bold">{course.title}</h2>

        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
          {course.shortDescription || course.description}
        </p>

        <div className="my-5 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            {hours}h {minutes}m
          </div>

          <div className="flex items-center gap-2">
            <BookOpen size={16} />
            {course._count?.lessons ?? 0} lessons
          </div>

          <div className="flex items-center gap-2">
            <User size={16} />
            {course.instructor?.name || "Instructor"}
          </div>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="mt-auto flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
        >
          View course
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.article>
  );
}
