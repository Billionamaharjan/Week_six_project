import { useCallback, useEffect, useState } from "react";
import { fetchWeather } from "../services/weatherApi";

// Loads weather whenever the selected city changes (and once on mount).
// Dependencies are the city's id and a manual retry counter, both
// primitives, so the effect never re-fires on unrelated renders.
export function useWeather(city) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, status: "loading", error: null }));

    fetchWeather(city, controller.signal)
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return; // user switched city; ignore
        setState({ status: "error", data: null, error: err.message || "Could not load weather." });
      });

    // Cancels the in-flight request so a slow response can't overwrite a newer one.
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city.id, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
