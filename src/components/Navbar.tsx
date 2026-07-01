import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Sparkles, ChevronDown } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setSolutionsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const solutions = [
    { name: 'CRM Solution', path: '/crm', desc: 'Manage relationships & pipelines.' },
    { name: 'Billing Management', path: '/billing', desc: 'Invoicing, GST & recurring payments.' },
    { name: 'AI Chatbot', path: '/chatbot', desc: 'Automated 24/7 client support.' },
  ];

  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) return null; // Use custom dashboard navigation inside dashboard

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-lg border-b border-card-border py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-secondary to-accent blur-md opacity-45 group-hover:opacity-75 transition-opacity" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-text-main via-secondary to-accent bg-clip-text text-transparent">
              Aether
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {/* Solutions Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setSolutionsOpen(true)}
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium hover:text-secondary transition-colors duration-200"
              >
                <span>Solutions</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsOpen ? 'rotate-180' : ''}`} />
              </button>
              {solutionsOpen && (
                <div
                  onMouseLeave={() => setSolutionsOpen(false)}
                  className="absolute left-0 mt-2 w-64 rounded-xl glass shadow-xl border border-card-border p-2 animate-in fade-in slide-in-from-top-3 duration-200"
                >
                  {solutions.map((sol) => (
                    <Link
                      key={sol.name}
                      to={sol.path}
                      className="block p-3 rounded-lg hover:bg-secondary/10 transition-colors"
                    >
                      <div className="font-semibold text-sm text-text-main">{sol.name}</div>
                      <div className="text-xs text-text-muted mt-0.5">{sol.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:text-secondary ${
                  location.pathname === link.path ? 'text-secondary font-semibold' : 'text-text-main'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Dark/Light Mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors text-text-main"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium hover:text-secondary transition-colors"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="relative group overflow-hidden px-5 py-2 rounded-xl bg-secondary text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors text-text-main"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-secondary/10 text-text-main"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-card-border mt-3 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <div className="font-semibold text-xs text-text-muted uppercase tracking-wider px-3 py-2">
              Solutions
            </div>
            {solutions.map((sol) => (
              <Link
                key={sol.name}
                to={sol.path}
                className="block px-3 py-2 rounded-lg text-base font-medium text-text-main hover:bg-secondary/15 transition-colors"
              >
                {sol.name}
              </Link>
            ))}
            <div className="border-t border-card-border my-2" />
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 rounded-lg text-base font-medium text-text-main hover:bg-secondary/15 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-card-border my-2" />
            <div className="grid grid-cols-2 gap-2 pt-2 px-3">
              <Link
                to="/login"
                className="w-full text-center py-2.5 rounded-xl border border-card-border text-sm font-medium hover:bg-secondary/10 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="w-full text-center py-2.5 rounded-xl bg-secondary text-white text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
