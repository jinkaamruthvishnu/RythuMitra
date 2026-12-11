import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, Search, Sprout, Store, User, X } from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ unreadCount = 0 }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/marketplace?search=${encodeURIComponent(q)}` : '/marketplace');
    setMobileOpen(false);
  };

  const scrollToSection = (id) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dashboardPath = user?.role === 'FARMER' ? '/farmer-dashboard' : '/owner-dashboard';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                location.pathname === '/'
                  ? 'bg-[#1b6b2f] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f]'
              }`}
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f] transition cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('farmers')}
              className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f] transition cursor-pointer"
            >
              Farmers
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('owners')}
              className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f] transition cursor-pointer"
            >
              Owners
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f] transition cursor-pointer"
            >
              Contact
            </button>
            <Link
              to="/marketplace"
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                location.pathname === '/marketplace'
                  ? 'bg-[#1b6b2f] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-emerald-50 hover:text-[#1b6b2f]'
              }`}
            >
              Crops
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-56 xl:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crops..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition"
            />
          </form>

          {/* Auth / User Actions */}
          {user && (
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[#1b5e20] text-sm font-semibold hover:bg-emerald-100 transition"
              >
                {user.role === 'FARMER' ? <Sprout className="w-4 h-4" /> : <Store className="w-4 h-4" />}
                <span>Dashboard</span>
                {unreadCount > 0 && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] font-bold bg-amber-500 text-white rounded-full">
                    <Bell className="w-3 h-3" /> {unreadCount}
                  </span>
                )}
              </Link>
              <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-600 px-2">
                <User className="w-3.5 h-3.5 text-emerald-700" />
                <span className="font-semibold text-slate-800">{user.fullName.split(' ')[0]}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-emerald-50"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-emerald-100 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crops by name..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600"
              />
            </form>
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <Link to="/" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-lg bg-emerald-50 text-[#1b5e20]">
                Home
              </Link>
              <Link to="/marketplace" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-lg bg-slate-50 text-slate-700">
                Browse Crops
              </Link>
              <button type="button" onClick={() => scrollToSection('about')} className="text-left px-3 py-2 rounded-lg bg-slate-50 text-slate-700">
                About
              </button>
              <button type="button" onClick={() => scrollToSection('farmers')} className="text-left px-3 py-2 rounded-lg bg-slate-50 text-slate-700">
                Farmers
              </button>
              <button type="button" onClick={() => scrollToSection('owners')} className="text-left px-3 py-2 rounded-lg bg-slate-50 text-slate-700">
                Owners
              </button>
              <button type="button" onClick={() => scrollToSection('contact')} className="text-left px-3 py-2 rounded-lg bg-slate-50 text-slate-700">
                Contact
              </button>
            </div>
            {user && (
              <div className="flex gap-2 pt-1">
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2 rounded-xl bg-[#1b6b2f] text-white text-sm font-semibold"
                >
                  My Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate('/');
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
