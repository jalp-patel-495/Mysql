import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Database, Menu, Moon, PanelLeft, Search, Sun, X } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    setSearchOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
  } = useLearning();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDocsRoute =
    location.pathname.startsWith('/topic') || location.pathname.startsWith('/guide');

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'SQL Guide', to: '/guide' },
    { label: 'Practice', to: '/practice' },
    { label: 'About', to: '/about' },
  ];

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#2563EB] bg-[#2563EB]/8 dark:text-blue-400 dark:bg-blue-500/15'
        : 'text-[#64748B] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-[#E5E7EB] dark:border-slate-800">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {isDocsRoute && (
            <>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                aria-label="Toggle topics sidebar"
                className="lg:hidden p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-800 text-[#64748B] hover:text-[#111827] dark:text-slate-300 dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-slate-800 cursor-pointer"
              >
                <PanelLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                aria-label={sidebarCollapsed ? 'Show topics sidebar' : 'Hide topics sidebar'}
                title={sidebarCollapsed ? 'Show topics sidebar' : 'Hide topics sidebar'}
                className="hidden lg:inline-flex p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-800 text-[#64748B] hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-blue-400 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <PanelLeft className="w-4 h-4" />
              </button>
            </>
          )}

          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] font-bold tracking-tight text-[#111827] dark:text-white leading-tight">
                MySQL Learning
              </span>
              <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 leading-tight hidden sm:block">
                Documentation &amp; SQL Guide
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const active =
                  item.to === '/guide'
                    ? isActive || location.pathname.startsWith('/topic')
                    : isActive;
                return linkClass({ isActive: active });
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search documentation"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-sm text-[#64748B] dark:text-slate-300 hover:border-[#2563EB]/60 hover:text-[#111827] dark:hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#2563EB]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-[#64748B] dark:text-slate-400 bg-white dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 rounded">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-blue-400 hover:border-[#2563EB]/60 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg border border-[#E5E7EB] dark:border-slate-700 text-[#64748B] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => {
                const active =
                  item.to === '/guide'
                    ? isActive || location.pathname.startsWith('/topic')
                    : isActive;
                return `block ${linkClass({ isActive: active })}`;
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
