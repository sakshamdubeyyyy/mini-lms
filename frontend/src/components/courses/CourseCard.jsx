import { Link } from "react-router-dom";

import { BookOpen, Clock, User, ArrowRight } from "lucide-react";

import { motion } from "framer-motion";

export default function CourseCard({ course }) {
  const hours = Math.floor(course.duration / 60);
  const minutes = course.duration % 60;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm"
    >
      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-indigo-50">
          <BookOpen size={56} className="text-indigo-400" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-indigo-600">
            {course.category}
          </span>

          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">
            {course.level.replaceAll("_", " ")}
          </span>
        </div>

        <h2 className="mt-3 text-xl font-bold">{course.title}</h2>

        <p className="mt-2 line-clamp-3 text-sm text-slate-500">
          {course.shortDescription || course.description}
        </p>

        <div className="my-5 space-y-2 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            {hours}h {minutes}m
          </div>

          <div className="flex items-center gap-2">
            <BookOpen size={16} />
            {course._count.lessons} lessons
          </div>

          <div className="flex items-center gap-2">
            <User size={16} />
            {course.instructor.name}
          </div>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="mt-auto flex items-center justify-between rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white"
        >
          View course
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.article>
  );
}
