// Open-Meteo returns WMO weather codes. Map each to a label and a "sky" group
// that drives the background colour of the main panel.
const GROUPS = [
  { codes: [0], label: "Clear sky", sky: "clear" },
  { codes: [1], label: "Mostly clear", sky: "clear" },
  { codes: [2], label: "Partly cloudy", sky: "cloud" },
  { codes: [3], label: "Overcast", sky: "cloud" },
  { codes: [45, 48], label: "Fog", sky: "fog" },
  { codes: [51, 53, 55], label: "Drizzle", sky: "rain" },
  { codes: [56, 57], label: "Freezing drizzle", sky: "rain" },
  { codes: [61, 63, 65], label: "Rain", sky: "rain" },
  { codes: [66, 67], label: "Freezing rain", sky: "rain" },
  { codes: [71, 73, 75, 77], label: "Snow", sky: "snow" },
  { codes: [80, 81, 82], label: "Rain showers", sky: "rain" },
  { codes: [85, 86], label: "Snow showers", sky: "snow" },
  { codes: [95], label: "Thunderstorm", sky: "storm" },
  { codes: [96, 99], label: "Thunderstorm with hail", sky: "storm" },
];

export function describeWeather(code) {
  const hit = GROUPS.find((g) => g.codes.includes(code));
  return hit ?? { label: "Unknown conditions", sky: "cloud" };
}
