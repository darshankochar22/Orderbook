import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to="/" className="logo-wrap">
          <span className="logo-icon" />
          <span className="logo-text">Order Book</span>
        </Link>
        <nav className="nav">
          <NavLink to="/spot" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Spot</NavLink>
          <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Futures</NavLink>
          <NavLink to="/lend" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Lend</NavLink>
          <span className="nav-item">More ▾</span>
        </nav>
        <div className="header-search">
          <span className="search-icon">⌕</span>
          <input type="text" placeholder="Search markets" className="search-input" readOnly />
        </div>
        <div className="header-actions">
          <Link to="/login" className="btn-ghost">Log in</Link>
          <Link to="/signup" className="btn-primary">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
