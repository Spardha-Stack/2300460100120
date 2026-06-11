const notifications = [
  {
    id: "d146095a",
    type: "Result",
    message: "mid-sem",
    timestamp: "2026-04-22 17:51:30"
  },
  {
    id: "b283218f",
    type: "Placement",
    message: "CSX Corporation hiring",
    timestamp: "2026-04-22 17:51:18"
  },
  {
    id: "81589ada",
    type: "Event",
    message: "farewell",
    timestamp: "2026-04-22 17:51:06"
  },
  {
    id: "8a7412bd",
    type: "Placement",
    message: "Advanced Micro Devices Inc. hiring",
    timestamp: "2026-04-22 17:49:42"
  }
];

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

const topNotifications = notifications.sort((a, b) => {
  const weightDiff = weights[b.type] - weights[a.type];

  if (weightDiff !== 0) {
    return weightDiff;
  }

  return new Date(b.timestamp) - new Date(a.timestamp);
});

console.log("\nTOP PRIORITY NOTIFICATIONS\n");

topNotifications.slice(0, 10).forEach((notification, index) => {
  console.log(
    `${index + 1}. ${notification.type} | ${notification.message} | ${notification.timestamp}`
  );
});