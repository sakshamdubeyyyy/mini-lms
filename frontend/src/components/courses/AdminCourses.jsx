import { useEffect, useState, useCallback } from "react";

import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import { useCourses } from "../../hooks/useCourses.js";
import { useDebounce } from "../../hooks/useDebounce.js";

import CourseTable from "./CourseTable.jsx";
import CourseStats from "./CourseStats.jsx";
import CourseFilters from "./CourseFilters.jsx";

import Pagination from "../common/Pagination.jsx";
import LoadingSpinner from "../common/LoadingSpinner.jsx";
import EmptyState from "../common/EmptyState.jsx";

import {
  getCategories,
  getCourseStats,
  publishCourse,
  unpublishCourse,
  archiveCourse,
  restoreCourse,
} from "../../api/course.api.js";

const actions = {
  publish: publishCourse,
  unpublish: unpublishCourse,
  archive: archiveCourse,
  restore: restoreCourse,
};

export default function AdminCourses() {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    level: "",
    status: "",
    sortBy: "createdAt",
    sortOrder: "desc",
    page: 1,
  });

  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [busyId, setBusyId] = useState(null);

  const debouncedSearch = useDebounce(filters.search);

  const { courses, pagination, loading, error, refetch } = useCourses(
    {
      ...filters,
      search: debouncedSearch || undefined,
      category: filters.category || undefined,
      level: filters.level || undefined,
      status: filters.status || undefined,
      limit: 10,
    },
    true,
  );

  const loadMetadata = useCallback(async () => {
    try {
      const [statsData, categoriesData] = await Promise.all([
        getCourseStats(),
        getCategories(),
      ]);

      setStats(statsData);
      setCategories(categoriesData);
    } catch {
      toast.error("Failed to load course statistics");
    }
  }, []);

  useEffect(() => {
    loadMetadata();
  }, [loadMetadata]);

  useEffect(() => {
    if (
      !loading &&
      pagination &&
      filters.page > Math.max(1, pagination.totalPages)
    ) {
      setFilters((previous) => ({
        ...previous,
        page: Math.max(1, pagination.totalPages),
      }));
    }
  }, [loading, pagination, filters.page]);

  const handleAction = async (action, course) => {
    if (busyId) return;

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${course.title}"?`,
    );

    if (!confirmed) return;

    setBusyId(course.id);

    try {
      await actions[action](course.id);

      toast.success("Course status updated successfully");

      refetch();
      await loadMetadata();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update course status",
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="space-y-8 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Course management</h1>

          <p className="mt-2 text-slate-500">
            Create, manage and publish your courses.
          </p>
        </div>

        <Link
          to="/admin/courses/create"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          <Plus size={20} />
          Create course
        </Link>
      </header>

      <CourseStats stats={stats} />

      <CourseFilters
        filters={filters}
        onChange={setFilters}
        categories={categories}
        isAdmin
      />

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div role="alert" className="text-red-600">
          <p>{error}</p>

          <button onClick={refetch} className="mt-2 underline">
            Try again
          </button>
        </div>
      ) : courses.length === 0 ? (
        <EmptyState />
      ) : (
        <CourseTable
          courses={courses}
          onAction={handleAction}
          busyId={busyId}
        />
      )}

      {!loading && !error && (
        <Pagination
          pagination={pagination}
          onPageChange={(page) =>
            setFilters((previous) => ({
              ...previous,
              page,
            }))
          }
        />
      )}
    </main>
  );
}
