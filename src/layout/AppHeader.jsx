import { Link } from "react-router";

const navLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Blog",
    path: "/blog",
  },
];

export default function AppHeader() {
  return (
    <header className="bg-info px-4 py-2 mb-4 d-flex justify-content-between">
      {/* logo */}
      <Link to="/">Bool Blog</Link>

      {/* Menu navigazione */}
      <ul>
        {navLinks.map((item) => (
          <li key={item.label}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
