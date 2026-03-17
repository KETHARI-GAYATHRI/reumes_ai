import { Bell, Menu, Moon, Sun, Command, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar — top bar with search shortcut, notifications, avatar, dark-mode toggle & logout.
 */
export default function Navbar({ onMenuToggle }) {
  const { dark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  /** Initials from user name */
  const initials = user?.name
    ? user.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : 'HR';

  return (
    <header className="sticky top-0 z-30 glass border-b border-surface-200 dark:border-dark-border px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left: hamburger (mobile) + search shortcut */}
        <div className="flex items-center gap-3">
          {/* Mobile menu button */}
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-dark-border transition"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          {/* Search shortcut pill */}
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border border-surface-200 dark:border-dark-border text-sm text-gray-400 hover:border-primary-300 hover:text-primary-500 dark:hover:border-primary-600 transition-all duration-200 group">
            <Command className="w-3.5 h-3.5 group-hover:text-primary-500 transition" />
            <span>Quick search…</span>
            <kbd className="ml-3 px-1.5 py-0.5 rounded-md bg-surface-100 dark:bg-dark-border text-[11px] font-mono text-gray-400">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-surface-100 dark:hover:bg-dark-border transition-all duration-200 group"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-5 h-5 text-gray-500 group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl hover:bg-surface-100 dark:hover:bg-dark-border transition" aria-label="Notifications">
            <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-dark-card animate-pulse" />
          </button>

          {/* Avatar + name */}
          <div className="ml-1 flex items-center gap-2 p-1 rounded-xl group">
            <div className="w-9 h-9 rounded-xl bg-primary-gradient flex items-center justify-center text-white text-sm font-semibold shadow-sm group-hover:shadow-glow transition-shadow duration-300">
              {initials}
            </div>
            <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300">
              {user?.name || 'Admin'}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10 transition group"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors duration-200" />
          </button>
        </div>
      </div>
    </header>
  );
}
