import { CITIES } from "../data/cities";

// Fully controlled: the selected value lives in the parent.
export default function CitySelect({ value, onChange }) {
  return (
    <div className="field field--inline">
      <label htmlFor="city-select">City</label>
      <select id="city-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}, {c.country}
          </option>
        ))}
      </select>
    </div>
  );
}
