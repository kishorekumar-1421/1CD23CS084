const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

export async function fetchNotifications({
  page = 1,
  limit = 10,
  notificationType = "All",
} = {}) {
  const params = new URLSearchParams({
    page,
    limit,
  });

  if (notificationType !== "All") {
    params.append("notification_type", notificationType);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }

  return await response.json();
}