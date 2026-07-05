import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/features', label: 'Features' },
    { to: '/download', label: 'Download' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/about', label: 'About' },
  ];

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to={`${BASE}/`} className="navbar-logo">
          <span className="logo-icon">🌐</span>
          A wire to...
        </NavLink>

        <div className="navbar-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={`${BASE}${link.to}`}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <button
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={`${BASE}${link.to}`}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
