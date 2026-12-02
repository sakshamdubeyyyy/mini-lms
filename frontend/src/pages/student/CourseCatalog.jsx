import { useEffect, useState } from "react";

import { useCourses } from "../../hooks/useCourses.js";
import { useDebounce } from "../../hooks/useDebounce.js";

import { getCategories } from "../../api/course.api.js";

import CourseCard from "../../components/courses/CourseCard.jsx";
import CourseFilters from "../../components/courses/CourseFilters.jsx";

import Pagination from "../../components/common/Pagination.jsx";
import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

export default function CourseCatalog() {
  const [categories, setCategories] = useState([]);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    level: "",
    sortBy: "createdAt",
    sortOrder: "desc",
    page: 1,
  });

  const debouncedSearch = useDebounce(filters.search);

  const { courses, pagination, loading, error, refetch } = useCourses({
    search: debouncedSearch || undefined,
    category: filters.category || undefined,
    level: filters.level || undefined,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    page: filters.page,
    limit: 12,
  });

  useEffect(() => {
    let active = true;

    getCategories()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch(() => {
        // The course catalog remains usable without categories.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto max-w-7xl space-y-8 p-6">
      <section className="rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-600 p-10 text-white">
        <p className="text-sm font-semibold text-indigo-200">
          EXPLORE YOUR POTENTIAL
        </p>

        <h1 className="mt-4 text-4xl font-bold">Learn something new today.</h1>

        <p className="mt-3 text-indigo-100">
          Discover courses and build skills at your own pace.
        </p>
      </section>

      <CourseFilters
        filters={filters}
        onChange={setFilters}
        categories={categories}
      />

      <h2 className="text-2xl font-bold">Explore courses</h2>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div role="alert">
          <p className="text-red-600">{error}</p>

          <button onClick={refetch} className="mt-2 text-indigo-600">
            Try again
          </button>
        </div>
      ) : courses.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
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
