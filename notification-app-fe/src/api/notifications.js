const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJraXNob3Jla3VtYXIuMjNjc2VAY2FtYmlkZ2UuZWR1LmluIiwiZXhwIjoxNzgyNzEzMDQ1LCJpYXQiOjE3ODI3MTIxNDUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyNzFjM2Q2ZS1kZWNiLTQxNTUtYjdhNC1lYmE4MTA4NWIwNDEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJraXNob3JlIGt1bWFyIG0iLCJzdWIiOiIxNTU1Yjg4ZC05MGE0LTQ5OTItOWExZi0wZDUxNThiOWQyMDQifSwiZW1haWwiOiJraXNob3Jla3VtYXIuMjNjc2VAY2FtYmlkZ2UuZWR1LmluIiwibmFtZSI6Imtpc2hvcmUga3VtYXIgbSIsInJvbGxObyI6IjFjMjNjczA4NCIsImFjY2Vzc0NvZGUiOiJBcG5wVG0iLCJjbGllbnRJRCI6IjE1NTViODhkLTkwYTQtNDk5Mi05YTFmLTBkNTE1OGI5ZDIwNCIsImNsaWVudFNlY3JldCI6Ik1wYXZIWVd2QXVzWHB2VlEifQ.sc2zYiodJFO3S4njZu6OYCNp2tdObu-YnJ4WQeFqnhQ"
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