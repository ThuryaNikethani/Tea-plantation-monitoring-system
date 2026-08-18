export interface WeatherSnapshot {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  rainfall7d: number;
  rainfallDeltaVsPriorWeek: number;
  weekly: {
    labels: string[];
    tempMax: number[];
    tempMin: number[];
    rainfall: number[];
    humidity: number[];
  };
  forecast: { day: string; weatherCode: number; high: number; low: number }[];
}

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";
const PAST_DAYS = 14;

export function compassDirection(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export function weatherEmoji(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 57) return "🌦️";
  if (code >= 61 && code <= 67) return "🌧️";
  if (code >= 80 && code <= 82) return "🌧️";
  if (code >= 95) return "⛈️";
  return "🌥️";
}

function shortWeekday(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", { weekday: "short" });
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export async function fetchWeatherSnapshot(lat: number, lng: number): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m",
    daily: "temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code",
    hourly: "relative_humidity_2m",
    timezone: "Asia/Colombo",
    past_days: String(PAST_DAYS),
    forecast_days: "5",
  });

  const res = await fetch(`${WEATHER_API_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("Weather request failed");
  const data = await res.json();

  const todayIndex = PAST_DAYS;
  const last7Dates: string[] = data.daily.time.slice(todayIndex - 6, todayIndex + 1);
  const last7TempMax: number[] = data.daily.temperature_2m_max.slice(todayIndex - 6, todayIndex + 1);
  const last7TempMin: number[] = data.daily.temperature_2m_min.slice(todayIndex - 6, todayIndex + 1);
  const last7Rain: number[] = data.daily.precipitation_sum.slice(todayIndex - 6, todayIndex + 1);
  const prior7Rain: number[] = data.daily.precipitation_sum.slice(todayIndex - 13, todayIndex - 6);

  const humidityByDate = new Map<string, number[]>();
  (data.hourly.time as string[]).forEach((iso, i) => {
    const date = iso.slice(0, 10);
    const val = data.hourly.relative_humidity_2m[i];
    if (!humidityByDate.has(date)) humidityByDate.set(date, []);
    humidityByDate.get(date)!.push(val);
  });
  const last7Humidity = last7Dates.map((d) => Math.round(average(humidityByDate.get(d) ?? [])));

  const forecast = Array.from({ length: 5 }, (_, i) => ({
    day: shortWeekday(data.daily.time[todayIndex + i]),
    weatherCode: data.daily.weather_code[todayIndex + i],
    high: Math.round(data.daily.temperature_2m_max[todayIndex + i]),
    low: Math.round(data.daily.temperature_2m_min[todayIndex + i]),
  }));

  const rainfall7dSum = last7Rain.reduce((a, b) => a + b, 0);
  const prior7dSum = prior7Rain.reduce((a, b) => a + b, 0);

  return {
    temperature: Math.round(data.current.temperature_2m * 10) / 10,
    feelsLike: Math.round(data.current.apparent_temperature * 10) / 10,
    humidity: Math.round(data.current.relative_humidity_2m),
    windSpeed: Math.round(data.current.wind_speed_10m * 10) / 10,
    windDirection: data.current.wind_direction_10m,
    rainfall7d: Math.round(rainfall7dSum * 10) / 10,
    rainfallDeltaVsPriorWeek: Math.round((rainfall7dSum - prior7dSum) * 10) / 10,
    weekly: {
      labels: last7Dates.map(shortWeekday),
      tempMax: last7TempMax,
      tempMin: last7TempMin,
      rainfall: last7Rain,
      humidity: last7Humidity,
    },
    forecast,
  };
}
