import { Link } from "react-router";

const navLinks = [
  {
    label: 'Home',
    path: '/'
  },
  {
    label: 'About',
    path: '/about'
  },
  {
    label: 'Blog',
    path: '/blog'
  }
]

export default function AppHeader() {
  return (
    <header>
      {/* logo */}
      <Link to="/">Bool Blog</Link>

      {/* Menu navigazione */}
      <ul>
        {navLinks.map((item) => (


        <li>
          <Link to={item.path}>{item.label}</Link>
        </li>
        ))}        

      </ul>
    </header>
  );
}
