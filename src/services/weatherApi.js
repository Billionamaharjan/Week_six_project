// Open-Meteo: free REST API, no API key required.
// Docs: https://open-meteo.com/en/docs
const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: "4",
    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Weather service replied with status ${response.status}.`);
  }
  const json = await response.json();

  // Reshape the API payload into a flat object the UI can use directly.
  // Temperatures stay in Celsius here; unit conversion happens at display time,
  // so switching units never needs a new network request.
  return {
    temperatureC: json.current.temperature_2m,
    feelsLikeC: json.current.apparent_temperature,
    humidity: json.current.relative_humidity_2m,
    windKmh: json.current.wind_speed_10m,
    code: json.current.weather_code,
    isDay: json.current.is_day === 1,
    observedAt: json.current.time,
    forecast: json.daily.time.slice(1).map((date, i) => ({
      date,
      code: json.daily.weather_code[i + 1],
      maxC: json.daily.temperature_2m_max[i + 1],
      minC: json.daily.temperature_2m_min[i + 1],
    })),
  };
}
