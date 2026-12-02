import { useState, useEffect, useCallback } from "react";

import { getCourses, getAdminCourses } from "../api/course.api.js";

export const useCourses = (filters, isAdmin = false) => {
  const [courses, setCourses] = useState([]);

  const [pagination, setPagination] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [revision, setRevision] = useState(0);

  const queryKey = JSON.stringify(filters);

  const refetch = useCallback(() => {
    setRevision((previous) => previous + 1);
  }, []);

  useEffect(() => {
    let active = true;

    const fetchCourses = async () => {
      setLoading(true);
      setError(null);

      try {
        const fetcher = isAdmin ? getAdminCourses : getCourses;

        const result = await fetcher(JSON.parse(queryKey));

        if (!active) return;

        setCourses(result.courses);
        setPagination(result.pagination);
      } catch (error) {
        if (!active) return;

        setError(error.response?.data?.message || "Failed to fetch courses");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      active = false;
    };
  }, [queryKey, isAdmin, revision]);

  return {
    courses,
    pagination,
    loading,
    error,
    refetch,
  };
};
