import { describeWeather } from "../data/weatherCodes";
import { useSettings } from "../context/SettingsContext";

const toDisplay = (celsius, unit) =>
  Math.round(unit === "C" ? celsius : (celsius * 9) / 5 + 32);

const dayName = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" });

export default function WeatherCard({ city, data }) {
  const { unit } = useSettings();
  const { label, sky } = describeWeather(data.code);
  const skyKey = data.isDay ? sky : `${sky}-night`;

  return (
    <article className="sky" data-sky={skyKey} aria-labelledby="city-heading">
      <h2 id="city-heading" className="sky__city">
        {city.name}
        <span>{city.country}</span>
      </h2>

      <p className="sky__temp" aria-label={`${toDisplay(data.temperatureC, unit)} degrees ${unit === "C" ? "Celsius" : "Fahrenheit"}`}>
        {toDisplay(data.temperatureC, unit)}
        <sup>&deg;{unit}</sup>
      </p>
      <p className="sky__condition">{label}</p>

      <dl className="sky__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{data.humidity}%</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>{toDisplay(data.feelsLikeC, unit)}&deg;</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(data.windKmh)} km/h</dd>
        </div>
      </dl>

      <ul className="sky__forecast" aria-label="Next three days">
        {data.forecast.map((d) => (
          <li key={d.date}>
            <span className="sky__day">{dayName(d.date)}</span>
            <span>{describeWeather(d.code).label}</span>
            <span className="sky__range">
              {toDisplay(d.maxC, unit)}&deg; / {toDisplay(d.minC, unit)}&deg;
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
