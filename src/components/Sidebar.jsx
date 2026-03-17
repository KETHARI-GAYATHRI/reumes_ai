import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  Search,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';

/**
 * Menu items configuration.
 * Each item maps to a route defined in App.jsx.
 */
const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/upload', label: 'Upload Resume', icon: Upload },
  { path: '/search', label: 'AI Search', icon: Search },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
];

/**
 * Sidebar — collapsible navigation with route-aware highlight.
 * On mobile it renders as an overlay drawer.
 */
export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50
          flex flex-col
          glass border-r border-surface-200 dark:border-dark-border
          transition-all duration-300 ease-in-out
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:relative
        `}
      >
        {/* ── Logo ─────────────────────────────────────── */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-surface-200 dark:border-dark-border">
          <div className="w-10 h-10 rounded-2xl bg-primary-gradient flex items-center justify-center flex-shrink-0 shadow-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <h1 className="text-lg font-display font-bold text-gradient leading-tight">
                ResumeAI
              </h1>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 tracking-wide uppercase">
                Smart Search
              </p>
            </div>
          )}

          {/* Mobile close button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto lg:hidden p-1 rounded-lg hover:bg-surface-100 dark:hover:bg-dark-border transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Navigation ───────────────────────────────── */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl
                  text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-primary-gradient text-white shadow-glow'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-surface-100 dark:hover:bg-dark-border hover:text-gray-900 dark:hover:text-white'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `}
                title={collapsed ? label : undefined}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-primary-500'}`} />
                {!collapsed && <span className="animate-fade-in">{label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* ── Collapse toggle (desktop only) ────────── */}
        <div className="hidden lg:flex border-t border-surface-200 dark:border-dark-border p-3">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl
                       text-xs font-medium text-gray-400 hover:text-gray-700 dark:hover:text-gray-200
                       hover:bg-surface-100 dark:hover:bg-dark-border transition-all duration-200"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            {!collapsed && <span className="animate-fade-in">Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
