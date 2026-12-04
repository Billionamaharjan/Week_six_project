# Skyledger - Multi-Page Weather App

A responsive React single-page app with client-side routing, live weather from a public REST API,
and preferences saved in `localStorage`.

## Features

- **Routing (React Router v6):** `/` weather dashboard, `/about` build stack, `/contact` accessible form.
  A shared `<Navbar>` uses `<NavLink>` so navigation never reloads the page.
- **Live weather:** the default city loads on mount via `useEffect`; a controlled `<select>` of 7 cities
  fetches new data on every change (temperature, humidity, conditions, plus wind and a 3-day outlook).
- **Persistent settings:** Celsius/Fahrenheit and Light/Dark toggles (and the last chosen city) are stored
  in `localStorage` and restored after refresh or restart.
- **Contact form:** `Name`, `Email` and `Message` (`<textarea>`) each have an explicitly paired `<label htmlFor>`,
  with validation messages linked through `aria-describedby`.

## API choice: Open-Meteo

[Open-Meteo](https://open-meteo.com/) is a free REST API that needs **no API key**, so the project runs
immediately after install. It returns current conditions and a daily forecast as JSON. Weather codes are
mapped to readable labels in `src/data/weatherCodes.js`.

Endpoint used: `GET https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=..&daily=..`

## Setup

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

### Environment variables

None. No API key is required. (If you swap in OpenWeatherMap, add `VITE_OWM_KEY=...` to a `.env` file and
read it with `import.meta.env.VITE_OWM_KEY` in `src/services/weatherApi.js`.)

## Project structure

```
src/
  components/   Navbar, CitySelect, SettingsBar, WeatherCard
  context/      SettingsContext (unit + theme, shared app-wide)
  data/         cities list, weather code lookup
  hooks/        useLocalStorage, useWeather
  pages/        Home, About, Contact, NotFound
  services/     weatherApi (all network code)
```

## Avoiding infinite render loops

- `useWeather` depends only on `city.id` (a string) and a retry counter, never on objects created during render.
- In-flight requests are cancelled with `AbortController` in the effect cleanup, so stale responses are ignored.
- `useLocalStorage` reads storage once (lazy initial state) and writes only when its value changes.
- Temperatures are stored in Celsius and converted at render time, so toggling units needs no refetch.
