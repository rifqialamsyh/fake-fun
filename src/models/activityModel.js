export function defaultActivity() {
  return {
    distance: 5.2,
    duration: "28:45",
    pace: "5:32",
    calories: 412,
    elevation: 45,
    heartRate: 156,
    date: new Date().toLocaleDateString(),
    route: "Morning Run",
    location: "Tebet, Jakarta",
  };
}

export function generateRandomActivity() {
  const distances = [3.2, 5.0, 5.2, 8.1, 10.0, 13.1, 16.2, 21.1];
  const locations = [
    "Tebet, Jakarta",
    "Senayan, Jakarta",
    "Kemang, Jakarta",
    "Menteng, Jakarta",
    "Kelapa Gading, Jakarta",
    "PIK, Jakarta",
    "Pondok Indah, Jakarta",
    "Serpong, Tangerang",
    "BSD City, Tangerang",
    "Bogor City Center",
    "Depok Town Square",
    "Bekasi Timur",
  ];

  const routes = [
    "Morning Run",
    "Evening Jog",
    "Weekend Long Run",
    "Speed Training",
    "Recovery Run",
    "Hill Workout",
    "Interval Training",
    "Easy Run",
    "Tempo Run",
    "Fartlek Session",
  ];

  const distance = distances[Math.floor(Math.random() * distances.length)];
  const paceMin = Math.floor(Math.random() * 3) + 4;
  const paceSec = Math.floor(Math.random() * 60);

  return {
    distance,
    pace: `${paceMin}:${String(paceSec).padStart(2, "0")}`,
    calories: Math.round(distance * 65 + Math.random() * 30),
    elevation: Math.floor(Math.random() * 150) + 10,
    heartRate: Math.floor(Math.random() * 40) + 140,
    date: new Date().toLocaleDateString(),
    route: routes[Math.floor(Math.random() * routes.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    duration: "0:00",
  };
}
