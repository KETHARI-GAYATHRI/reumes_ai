import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ResultCard from '../components/ResultCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { candidates, suggestedQueries } from '../data/mockData';
import { Sparkles } from 'lucide-react';

/**
 * AISearch — the hero search experience.
 * Shows suggested queries, skeleton loading state, and result cards.
 */
export default function AISearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  /** Extract keywords from query for skill highlighting */
  const highlightSkills = query
    .split(/[\s,]+/)
    .filter((w) => w.length > 2)
    .map((w) => w.replace(/[^a-zA-Z./#+-]/g, ''));

  /** Simulate an AI search */
  const handleSearch = (searchQuery) => {
    if (!searchQuery?.trim()) return;
    setQuery(searchQuery);
    setLoading(true);
    setHasSearched(true);
    setResults([]);

    // Simulate API delay
    setTimeout(() => {
      // Simple mock: filter candidates whose skills or role loosely match any word
      const words = searchQuery.toLowerCase().split(/[\s,]+/).filter(Boolean);
      const filtered = candidates
        .map((c) => {
          const skillMatch = c.skills.filter((s) =>
            words.some((w) => s.toLowerCase().includes(w))
          ).length;
          const roleMatch = words.some((w) => c.role.toLowerCase().includes(w)) ? 2 : 0;
          return { ...c, relevance: skillMatch + roleMatch };
        })
        .sort((a, b) => b.relevance - a.relevance || b.matchScore - a.matchScore);

      setResults(filtered);
      setLoading(false);
    }, 1400);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero header */}
      <div className="text-center pt-4 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-medium mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          AI-Powered Search
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-gray-900 dark:text-white leading-tight">
          Find the perfect candidate
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
          Describe the role, skills, or experience you're looking for — our AI does the rest.
        </p>
      </div>

      {/* Search bar */}
      <div className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
        />
      </div>

      {/* Suggested queries */}
      {!hasSearched && (
        <div className="flex flex-wrap justify-center gap-2 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          {suggestedQueries.map((sq) => (
            <button
              key={sq}
              onClick={() => { setQuery(sq); handleSearch(sq); }}
              className="px-4 py-2 rounded-xl border border-surface-200 dark:border-dark-border
                         text-sm text-gray-500 dark:text-gray-400
                         hover:border-primary-300 dark:hover:border-primary-600
                         hover:text-primary-600 dark:hover:text-primary-400
                         hover:bg-primary-50/50 dark:hover:bg-primary-500/5
                         transition-all duration-200"
            >
              {sq}
            </button>
          ))}
        </div>
      )}

      {/* Loading state */}
      {loading && <SkeletonLoader count={3} />}

      {/* Results */}
      {!loading && results.length > 0 && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Found <span className="font-semibold text-gray-700 dark:text-gray-200">{results.length}</span> candidates
          </p>
          {results.map((candidate, i) => (
            <ResultCard
              key={candidate.id}
              candidate={candidate}
              highlightSkills={highlightSkills}
              delay={i * 100}
            />
          ))}
        </div>
      )}

      {/* No results */}
      {!loading && hasSearched && results.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <p className="text-gray-400 dark:text-gray-500">No candidates matched your query. Try different keywords.</p>
        </div>
      )}
    </div>
  );
}
