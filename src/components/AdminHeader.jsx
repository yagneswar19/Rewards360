
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCustomer } from '../context/CustomerContext.jsx';

export default function AdminHeader() {
  const navigate = useNavigate();
  const { actions } = useCustomer();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    actions.logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? 'bg-white/40 backdrop-blur-md shadow-inner font-semibold'
        : 'hover:bg-white/20 hover:scale-105'
    }`;

  return (
    <header className="w-full bg-gradient-to-r from-brand-600 to-emerald-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/30 backdrop-blur-md shadow-sm">
            💰
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none">Rewards360</span>
            <span className="text-[10px] uppercase tracking-widest opacity-80">Admin Portal</span>
          </div>
        </div>

        {/* Hamburger for Mobile */}
        <button
          className="lg:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Navigation */}
        <nav
          className={`flex-col lg:flex lg:flex-row items-center gap-2 absolute lg:static top-16 left-0 w-full lg:w-auto bg-gradient-to-r from-brand-600 to-emerald-600 lg:bg-transparent transition-all duration-300 ${
            menuOpen ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <NavLink to="promotions" className={linkClass}>Promotions</NavLink>
          <NavLink to="campaign-builder" className={linkClass}>New Campaign</NavLink>
          <NavLink to="analytics" className={linkClass}>Analytics</NavLink>
          <NavLink to="offers" className={linkClass}>Offers</NavLink>

          <div className="mt-2 lg:mt-0 lg:ml-4 lg:pl-4 lg:border-l border-white/20">
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 border border-white/10 transition-all text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
