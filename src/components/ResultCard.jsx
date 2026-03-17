import { useState } from 'react';
import { Eye, Star, MapPin, Briefcase } from 'lucide-react';

/**
 * ResultCard — premium candidate card with match score, skills, and actions.
 * @param {object}   candidate       - Candidate data
 * @param {string[]} highlightSkills - Skills to highlight (matched keywords)
 * @param {number}   delay           - Stagger animation delay (ms)
 */
export default function ResultCard({ candidate, highlightSkills = [], delay = 0 }) {
  const [shortlisted, setShortlisted] = useState(candidate.shortlisted);

  /** Determine the score color */
  const scoreColor =
    candidate.matchScore >= 90
      ? 'text-emerald-500'
      : candidate.matchScore >= 75
        ? 'text-primary-500'
        : 'text-amber-500';

  const barColor =
    candidate.matchScore >= 90
      ? 'from-emerald-400 to-emerald-600'
      : candidate.matchScore >= 75
        ? 'from-primary-400 to-accent-indigo'
        : 'from-amber-400 to-orange-500';

  return (
    <div
      className="glass rounded-2xl p-6 hover-lift animate-fade-in-up group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-2xl bg-primary-gradient flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg group-hover:shadow-glow transition-shadow duration-300">
          {candidate.initials}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Name + Role */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {candidate.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{candidate.role}</p>
            </div>

            {/* Match score */}
            <div className="flex items-center gap-1.5">
              <span className={`text-2xl font-bold font-display ${scoreColor}`}>
                {candidate.matchScore}%
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500">match</span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-400 dark:text-gray-500">
            <span className="inline-flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5" /> {candidate.experience}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {candidate.location}
            </span>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mt-3">
            {candidate.skills.map((skill) => {
              const isHighlighted = highlightSkills.some(
                (hs) => hs.toLowerCase() === skill.toLowerCase()
              );
              return (
                <span
                  key={skill}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors duration-200
                    ${isHighlighted
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300 ring-1 ring-primary-300 dark:ring-primary-500/40'
                      : 'bg-surface-100 text-gray-600 dark:bg-dark-border dark:text-gray-400'
                    }
                  `}
                >
                  {skill}
                </span>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-2 rounded-full bg-surface-100 dark:bg-dark-border overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${barColor} animate-progress`}
                style={{ '--progress-width': `${candidate.matchScore}%`, width: `${candidate.matchScore}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-4">
            <button className="btn-ripple inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-gradient text-white text-sm font-medium shadow-md hover:shadow-glow transition-shadow duration-300">
              <Eye className="w-4 h-4" />
              View Profile
            </button>
            <button
              onClick={() => setShortlisted((s) => !s)}
              className={`btn-ripple inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200
                ${shortlisted
                  ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-500/10 dark:border-amber-500/40 dark:text-amber-400'
                  : 'border-surface-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:border-amber-300 hover:text-amber-600 dark:hover:border-amber-500/40 dark:hover:text-amber-400'
                }
              `}
            >
              <Star className={`w-4 h-4 ${shortlisted ? 'fill-amber-400' : ''}`} />
              {shortlisted ? 'Shortlisted' : 'Shortlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
