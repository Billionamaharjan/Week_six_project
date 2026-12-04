const stack = [
  ["React 18", "Component UI and hooks (useState, useEffect, useContext, useMemo)."],
  ["React Router 6", "Client-side routing for /, /about and /contact with no full reloads."],
  ["Vite", "Dev server and production bundler."],
  ["Open-Meteo REST API", "Live temperature, humidity and conditions. Free and keyless."],
  ["Web Storage API", "localStorage keeps your unit, theme and last city across visits."],
  ["Plain CSS", "Custom properties drive the light and dark themes and the sky colours."],
];

export default function About() {
  return (
    <section className="page">
      <h1>About Skyledger</h1>
      <p className="lede">
        Skyledger is a small single-page app that reads current conditions for a handful of cities and
        remembers how you like them displayed.
      </p>

      <h2>What it is built with</h2>
      <dl className="stack">
        {stack.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>

      <h2>How it works</h2>
      <p>
        Choosing a city triggers a request to Open-Meteo. Temperatures arrive in Celsius and are converted
        in the browser, so switching units is instant. Requests are cancelled if you change city before
        they finish, which keeps slow responses from overwriting newer ones.
      </p>
    </section>
  );
}
