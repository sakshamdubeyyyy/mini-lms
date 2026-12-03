import { useEffect, useState } from "react";

export function useDashboard(fetchDashboard) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetchDashboard();

        if (!cancelled) {
          setData(response);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error.response?.data?.message || "Failed to load dashboard.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [fetchDashboard, refreshKey]);

  const refresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return {
    data,
    loading,
    error,
    refresh,
  };
}
