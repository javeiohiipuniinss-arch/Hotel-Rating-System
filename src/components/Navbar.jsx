import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Menu,
  X,
  User,
  LogOut,
  Heart,
  PenSquare,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHotels } from '../context/HotelContext';
import { useToast } from '../context/ToastContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Hotels' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { favourites } = useHotels();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMobileOpen(false);
    showToast('You have been signed out safely.', 'info');
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-[#0D9488]' : 'text-[#0B1D39]/80 hover:text-[#0B1D39]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DFD3]/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1D39] to-[#0D9488] text-white shadow-md transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display text-2xl font-bold tracking-tight text-[#0B1D39]">
              Smart<span className="text-[#0D9488]">Stay</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Rating Engine
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/write-review"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#0B1D39] transition hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            <PenSquare className="h-3.5 w-3.5" />
            Write Review
          </Link>

          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2.5 rounded-xl bg-[#0B1D39] py-1.5 pl-2 pr-3 text-white shadow-sm transition hover:bg-[#132D54]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D9488] text-xs font-bold">
                  {currentUser.fullName?.slice(0, 2).toUpperCase() || 'SS'}
                </span>
                <span className="max-w-[110px] truncate text-xs font-semibold">
                  {currentUser.fullName}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </button>

              {dropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white p-1.5 shadow-xl">
                    <div className="border-b border-[#F3EFE8] px-3 py-2.5">
                      <p className="text-xs font-bold text-[#0B1D39] truncate">
                        {currentUser.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#0B1D39] transition hover:bg-[#FAF8F5]"
                    >
                      <LayoutDashboard className="h-4 w-4 text-[#0D9488]" />
                      Dashboard
                    </Link>
                    <Link
                      to="/dashboard?tab=saved"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#0B1D39] transition hover:bg-[#FAF8F5]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="h-4 w-4 text-rose-500" />
                        Saved Hotels
                      </span>
                      <span className="rounded-full bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-bold text-[#0B1D39]">
                        {favourites.length}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-[#0B1D39] transition hover:bg-[#FAF8F5]"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-xl bg-[#0B1D39] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#132D54]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E7DFD3] p-2 text-[#0B1D39] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7DFD3] bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-teal-50 text-[#0D9488]'
                      : 'text-[#0B1D39] hover:bg-[#FAF8F5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/write-review"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold text-[#0D9488]"
            >
              <PenSquare className="h-4 w-4" />
              Write a Review
            </Link>
          </nav>

          <div className="mt-4 border-t border-[#F3EFE8] pt-4">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl bg-[#0B1D39] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <User className="h-4 w-4 text-[#14B8A6]" />
                  {currentUser.fullName} — Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[#E7DFD3] py-2.5 text-center text-sm font-semibold text-[#0B1D39]"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#0B1D39] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
