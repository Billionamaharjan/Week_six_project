import { CITIES, DEFAULT_CITY_ID } from "../data/cities";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useWeather } from "../hooks/useWeather";
import CitySelect from "../components/CitySelect";
import SettingsBar from "../components/SettingsBar";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  // The last chosen city is remembered too, falling back to the default.
  const [cityId, setCityId] = useLocalStorage("skyledger:city", DEFAULT_CITY_ID);
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];

  const { status, data, error, retry } = useWeather(city);

  return (
    <section className="home">
      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <SettingsBar />
      </div>

      <div aria-live="polite" aria-busy={status === "loading"}>
        {status === "loading" && <p className="notice">Loading weather for {city.name}...</p>}

        {status === "error" && (
          <div className="notice notice--error" role="alert">
            <p>{error} Check your connection and try again.</p>
            <button type="button" className="toggle" onClick={retry}>Retry</button>
          </div>
        )}

        {status === "success" && data && <WeatherCard city={city} data={data} />}
      </div>
    </section>
  );
}
