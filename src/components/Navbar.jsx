import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L2 20h20L12 2zm0 4.5l6.5 11.5h-13L12 6.5z" /> {/* pyramid (I'm not even sure anymore)*/}
        </svg>
        EGYPT IN STONE
      </Link>
      <nav className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/collection">Collection</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}