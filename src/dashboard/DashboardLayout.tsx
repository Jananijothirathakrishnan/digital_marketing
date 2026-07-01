import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Database,
  Receipt,
  MessageSquare,
  Settings,
  Bell,
  Search,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Sun,
  Moon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext.tsx';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: 'CRM Module', path: '/dashboard/crm', icon: <Database className="w-5 h-5" /> },
    { name: 'Billing Module', path: '/dashboard/billing', icon: <Receipt className="w-5 h-5" /> },
    { name: 'AI Chatbot Module', path: '/dashboard/chatbot', icon: <MessageSquare className="w-5 h-5" /> },
    { name: 'Admin Panel', path: '/dashboard/admin', icon: <Settings className="w-5 h-5" /> },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  const currentModule = sidebarLinks.find((link) => link.path === location.pathname)?.name || 'Dashboard';

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      {/* Sidebar: Desktop */}
      <aside className="hidden lg:flex flex-col w-64 glass border-r border-card-border shrink-0 h-screen sticky top-0">
        {/* Brand */}
        <div className="p-6 border-b border-card-border/50 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-text-main via-secondary to-accent bg-clip-text text-transparent">
              Aether
            </span>
          </Link>
          <span className="px-2 py-0.5 rounded bg-secondary/10 border border-secondary/20 text-secondary text-[9px] font-bold uppercase tracking-wider">
            SaaS
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto no-scrollbar">
          {sidebarLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-secondary text-white shadow-lg shadow-blue-500/20'
                    : 'hover:bg-secondary/10 text-text-muted hover:text-text-main'
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-card-border/50 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold hover:bg-secondary/10 text-text-muted transition-colors"
          >
            <span>Marketing Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-500/10 text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col min-h-screen min-w-0">
        {/* Header */}
        <header className="glass border-b border-card-border h-16 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-4">
            {/* Mobile Sidebar Trigger */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-secondary/10 text-text-main"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-base font-bold text-text-main hidden sm:block">
              {currentModule}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search Bar mockup */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Global search..."
                className="w-56 px-3 py-1.5 pl-9 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
              />
              <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Notifications panel */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl hover:bg-secondary/10 relative text-text-main"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="w-2 h-2 rounded-full bg-accent absolute top-1.5 right-1.5" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl glass shadow-xl border border-card-border p-3 space-y-2 animate-in fade-in slide-in-from-top-3 duration-200">
                  <div className="flex justify-between items-center pb-2 border-b border-card-border/50">
                    <span className="text-xs font-bold">Alerts & Notifications</span>
                    <span className="text-[10px] text-secondary hover:underline cursor-pointer">Clear all</span>
                  </div>
                  <div className="space-y-2 max-h-52 overflow-y-auto no-scrollbar">
                    <div className="p-2.5 rounded-lg hover:bg-secondary/15 transition-colors text-xs text-left">
                      <div className="font-bold">Invoice #1024 paid</div>
                      <p className="text-text-muted text-[10px] mt-0.5">Stripe Inc completed payment of $93.22</p>
                    </div>
                    <div className="p-2.5 rounded-lg hover:bg-secondary/15 transition-colors text-xs text-left">
                      <div className="font-bold">Chatbot handover request</div>
                      <p className="text-text-muted text-[10px] mt-0.5">Client requesting help with subscription tier upgrade</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-secondary/10 transition-colors text-text-main"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* User Profile dropdown mockup */}
            <div className="flex items-center space-x-2.5 border-l border-card-border/50 pl-4">
              <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold shadow-md shadow-blue-500/10">
                JD
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-text-main">Jane Doe</div>
                <div className="text-[9px] text-text-muted">Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Pane */}
        <main className="flex-1 p-6 relative">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Overlay backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />

          <div className="relative w-64 max-w-xs bg-background glass h-full flex flex-col p-4 z-10 border-r border-card-border animate-in slide-in-from-left duration-300">
            {/* Brand */}
            <div className="flex justify-between items-center pb-4 border-b border-card-border/50">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="text-lg font-bold text-text-main">Aether</span>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded-lg hover:bg-secondary/10 text-text-main"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu */}
            <nav className="flex-1 py-4 space-y-2">
              {sidebarLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-secondary text-white'
                        : 'hover:bg-secondary/10 text-text-muted'
                    }`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="border-t border-card-border/50 pt-4 space-y-2">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold hover:bg-secondary/10 text-text-muted"
              >
                <span>Marketing Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-500/10 text-red-500 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
