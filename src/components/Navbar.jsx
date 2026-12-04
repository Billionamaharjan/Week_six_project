import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Weather", end: true },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="navbar__inner">
        <NavLink to="/" className="brand" aria-label="Skyledger home">
          Skyledger
        </NavLink>
        <nav aria-label="Main">
          <ul className="navbar__links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => (isActive ? "active" : undefined)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
