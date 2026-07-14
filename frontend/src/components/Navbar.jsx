import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, LayoutDashboard, Phone } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/projects', label: 'Projects' },
    { to: '/certifications', label: 'Certifications' },
    { to: '/machinery', label: 'Machinery' },
    { to: '/team', label: 'Team' },
    { to: '/careers', label: 'Careers' },
    { to: '/blog', label: 'News' },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="hidden lg:block bg-[#063a24] text-white/70 text-[11px] py-2 z-50 relative">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="tracking-wider">
            PEC Registered — Category CA (Unlimited Budget) | ISO 9051:2025 Certified
          </span>
          <div className="flex items-center gap-6">
            <a href="tel:03318444336" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={11} />
              <span>03318444336</span>
            </a>
            <a href="mailto:info@albaraka-associates.com" className="hover:text-white transition-colors">
              info@albaraka-associates.com
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/[0.04] border-b border-gray-100'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <Logo className="h-12" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-2 text-[13px] font-semibold tracking-wide transition-all rounded-md link-underline ${
                    isActive
                      ? 'text-accent'
                      : 'text-gray-600 hover:text-[#063a24]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 bg-[#063a24] hover:bg-primary-light text-white rounded-md transition-all"
                >
                  <LayoutDashboard size={13} />
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="text-gray-400 hover:text-accent transition-colors" title="Sign Out">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[13px] font-semibold text-gray-500 hover:text-[#063a24] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="nav-pill"
                >
                  Get a Quote
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-700 hover:text-accent transition-colors rounded-lg hover:bg-gray-50"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-0 bg-white z-30 flex flex-col pt-[72px]">
          {/* Close bar overlay */}
          <div className="absolute top-0 left-0 right-0 h-[72px] bg-white border-b border-gray-100 flex items-center px-6 justify-between">
            <Logo className="h-11" />
            <button onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-accent">
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-1 overflow-y-auto flex-1">
            <div className="mb-4 pb-4 border-b border-gray-100">
              <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-base font-bold text-[#063a24] uppercase tracking-wide">
                Home
              </Link>
            </div>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 text-sm font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'bg-accent/5 text-accent border-l-2 border-accent pl-3'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#063a24]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col gap-3">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary justify-center"
              >
                Get a Quote
              </Link>
              {user ? (
                <button onClick={handleLogout} className="flex items-center justify-center gap-2 py-3 text-sm text-gray-500 hover:text-accent font-semibold">
                  <LogOut size={16} /> Sign Out
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-center py-3 text-sm text-gray-500 hover:text-accent font-semibold">
                  Client Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
