import { Link } from "react-router";

export default function AppHeader() {
  return (
    <header>
      {/* logo */}
      <Link to="/">Bool Blog</Link>

      {/* Menu navigazione */}
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/blog">Blog</Link>
        </li>
      </ul>
    </header>
  );
}
