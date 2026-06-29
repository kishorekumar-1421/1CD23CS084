import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

const typeColors = {
  Placement: "error",
  Result: "success",
  Event: "primary",
};

export function NotificationCard({ notification }) {
  const {
    title,
    message,
    notification_type,
    created_at,
    viewed,
  } = notification;

  return (
    <Card
      elevation={viewed ? 1 : 4}
      sx={{
        borderLeft: viewed
          ? "4px solid #bdbdbd"
          : "4px solid #1976d2",
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={1}
        >
          <Typography variant="h6">
            {title}
          </Typography>

          <Chip
            label={notification_type}
            color={typeColors[notification_type] || "default"}
            size="small"
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          {message}
        </Typography>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="caption" color="text.secondary">
            {new Date(created_at).toLocaleString()}
          </Typography>

          {!viewed && (
            <Chip
              label="New"
              color="warning"
              size="small"
            />
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}