const API_URL = "http://4.224.186.213/evaluation-service/notifications";


const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzcGFyZGhhOTY0ODY0c2h1a2xhQGdtYWlsLmNvbSIsImV4cCI6MTc4MTE3MDU3NCwiaWF0IjoxNzgxMTY5Njc0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOWNmOTI3OGEtZTdiNi00N2I5LTgyZjktNmQ3MjUyNjVhMGYyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic3BhcmRoYSBzaHVrbGEiLCJzdWIiOiIwNWUzNjNiNS0yNWI2LTQwMDAtYjI3MC0xYTJmNTBkNWM2NmEifSwiZW1haWwiOiJzcGFyZGhhOTY0ODY0c2h1a2xhQGdtYWlsLmNvbSIsIm5hbWUiOiJzcGFyZGhhIHNodWtsYSIsInJvbGxObyI6IjIzMDA0NjAxMDAxMjAiLCJhY2Nlc3NDb2RlIjoiQkFWRFNoIiwiY2xpZW50SUQiOiIwNWUzNjNiNS0yNWI2LTQwMDAtYjI3MC0xYTJmNTBkNWM2NmEiLCJjbGllbnRTZWNyZXQiOiJldmJLcWRUWG5CZUFIRktDIn0.ZucqtjhLIQf3pSGgTiCe7Q0v-20feXc5ILGlgwqCkaw";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

async function getPriorityNotifications() {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    const notifications = data.notifications || [];

    const sortedNotifications = notifications.sort((a, b) => {
      const weightDiff =
        (weights[b.Type] || 0) - (weights[a.Type] || 0);

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return (
        new Date(b.Timestamp).getTime() -
        new Date(a.Timestamp).getTime()
      );
    });

    console.log("\nTOP 10 PRIORITY NOTIFICATIONS\n");

    sortedNotifications
      .slice(0, 10)
      .forEach((notification, index) => {
        console.log(
          `${index + 1}. ${notification.Type} | ${notification.Message} | ${notification.Timestamp}`
        );
      });
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getPriorityNotifications();