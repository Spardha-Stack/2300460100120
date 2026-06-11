import { useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Stack,
} from "@mui/material";

const notifications = [
  {
    id: 1,
    type: "Placement",
    message: "Amazon.com Inc. hiring",
    timestamp: "2026-06-11 07:52:45",
  },
  {
    id: 2,
    type: "Placement",
    message: "Alphabet Inc. Class A hiring",
    timestamp: "2026-06-11 00:52:13",
  },
  {
    id: 3,
    type: "Result",
    message: "end-sem",
    timestamp: "2026-06-11 02:52:29",
  },
  {
    id: 4,
    type: "Event",
    message: "Tech Fest",
    timestamp: "2026-06-10 10:00:00",
  },
];

export default function App() {
  const [filter, setFilter] = useState("All");

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Notification Dashboard
      </Typography>

      <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
        <Button variant="contained" onClick={() => setFilter("All")}>
          All
        </Button>

        <Button variant="outlined" onClick={() => setFilter("Placement")}>
          Placement
        </Button>

        <Button variant="outlined" onClick={() => setFilter("Result")}>
          Result
        </Button>

        <Button variant="outlined" onClick={() => setFilter("Event")}>
          Event
        </Button>
      </Stack>

      {filteredNotifications.map((notification) => (
        <Card key={notification.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">
              {notification.message}
            </Typography>

            <Chip
              label={notification.type}
              color="primary"
              sx={{ mt: 1, mb: 1 }}
            />

            <Typography variant="body2">
              {notification.timestamp}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}