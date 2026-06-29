import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications(page = 1, filter = "All", limit = 10) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchNotifications({
          page,
          limit,
          notificationType: filter,
        });

        console.log(data); 

        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page, filter, limit]);

  const totalPages = Math.ceil(total / limit);

  return {
    notifications,
    total,
    totalPages,
    loading,
    error,
  };
}