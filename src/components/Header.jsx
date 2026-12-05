import { NavLink } from "react-router-dom";

function Header() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav__link nav__link--active" : "nav__link";

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        <span className="logo__icon">🏛️</span>
        <span className="logo__text">
          Memo<em>Palace</em>
        </span>
      </NavLink>

      <nav className="nav">
        <NavLink to="/" end className={linkClass}>
          My Palaces
        </NavLink>
        <NavLink to="/how" className={linkClass}>
          How It Works
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;