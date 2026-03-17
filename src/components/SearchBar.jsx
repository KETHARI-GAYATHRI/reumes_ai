import { Search, Mic } from 'lucide-react';

/**
 * SearchBar — large, centered AI search input with icons and glow focus ring.
 */
export default function SearchBar({ value, onChange, onSubmit, placeholder }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* Glow ring on focus */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 via-accent-purple to-accent-cyan rounded-2xl opacity-0 group-focus-within:opacity-30 blur-lg transition-opacity duration-500" />

        <div className="relative glass rounded-2xl flex items-center px-5 py-4 gap-3 transition-shadow duration-300 group-focus-within:shadow-glow">
          {/* Search icon */}
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0 group-focus-within:text-primary-500 transition-colors duration-200" />

          {/* Input */}
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || 'Search candidates (e.g. Python developer with ML experience)'}
            className="flex-1 bg-transparent outline-none text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 text-base"
          />

          {/* Voice icon */}
          <button
            type="button"
            className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-dark-border transition text-gray-400 hover:text-primary-500"
            aria-label="Voice search"
          >
            <Mic className="w-5 h-5" />
          </button>

          {/* Submit */}
          <button
            type="submit"
            className="btn-ripple px-5 py-2.5 rounded-xl bg-primary-gradient text-white text-sm font-medium shadow-md hover:shadow-glow transition-shadow duration-300"
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
