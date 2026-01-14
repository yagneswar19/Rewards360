
import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCustomer } from '../context/CustomerContext.jsx';

export default function Header() {
  const navigate = useNavigate();
  const { role, customer, actions } = useCustomer();
  const [menuOpen, setMenuOpen] = useState(false);

  // Redirect admins to /admin; this header won't render for admins.
  useEffect(() => {
    if (customer && role === 'admin') {
      navigate('/admin', { replace: true });
    }
  }, [customer, role, navigate]);

  const onLogout = () => {
    actions.logout();
    navigate('/login');
  };

  // React Router v6: className accepts a function with { isActive }
  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded transition ${
      isActive ? 'bg-white/20 font-medium' : 'hover:bg-white/10'
    }`;

  // If admin is logged in, do not render this header (AdminHeader handles /admin).
  if (customer && role === 'admin') {
    return null;
  }

  return (
    <header className="bg-gradient-to-r from-brand-600 to-emerald-600 text-white sticky top-0 z-30 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Top bar: brand + hamburger */}
        <div className="flex items-center justify-between">
          {/* Brand + role badge */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20">
              💰
            </div>
            <span className="text-xl font-semibold truncate">Rewards360</span>
            {customer && (
              <span
                className="ml-2 text-xs px-2 py-1 rounded bg-white/20 hidden xs:inline"
                aria-label="Role"
              >
                {(role || 'user').toUpperCase()}
              </span>
            )}
          </div>

          {/* Hamburger for mobile */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {/* Icon changes based on state */}
            <span className="sr-only">Open main menu</span>
            {menuOpen ? (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Desktop nav */}
          <nav
            id="primary-navigation"
            className="hidden lg:flex items-center gap-2"
          >
            {!customer ? (
              <>
                <NavLink to="/register" className={linkClass}>
                  Register
                </NavLink>
                <NavLink to="/login" className={linkClass}>
                  Login
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/profile" className={linkClass}>
                  Profile
                </NavLink>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/offers" className={linkClass}>
                  Offers
                </NavLink>
                <NavLink to="/redemptions" className={linkClass}>
                  Redemptions
                </NavLink>
                <NavLink to="/transactions" className={linkClass}>
                  Transactions
                </NavLink>
                <button
                  type="button"
                  className="ml-2 px-3 py-2 rounded bg-white/20 hover:bg-white/10"
                  onClick={onLogout}
                  aria-label="Logout"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Mobile nav (collapsible) */}
        <div
          className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            menuOpen ? 'max-h-96 mt-3' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col gap-1 bg-white/10 rounded-lg p-2 backdrop-blur-sm">
            {!customer ? (
              <>
                <NavLink to="/register" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Register
                </NavLink>
                <NavLink to="/login" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Login
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/profile" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Profile
                </NavLink>
                <NavLink to="/dashboard" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Dashboard
                </NavLink>
                <NavLink to="/offers" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Offers
                </NavLink>
                <NavLink to="/redemptions" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Redemptions
                </NavLink>
                <NavLink to="/transactions" className={linkClass} onClick={() => setMenuOpen(false)}>
                  Transactions
                </NavLink>
                <button
                  type="button"
                  className="mt-1 px-3 py-2 rounded bg-white/20 hover:bg-white/10 text-left"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  aria-label="Logout"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
