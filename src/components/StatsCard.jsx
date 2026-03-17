import { FileText, Brain, Sparkles, TrendingUp } from 'lucide-react';

/** Icon component map — maps string names to Lucide icons */
const iconMap = { FileText, Brain, Sparkles };

/**
 * StatsCard — single dashboard metric with gradient icon, value & trend.
 */
export default function StatsCard({ label, value, change, trend, icon, color, delay = 0 }) {
  const Icon = iconMap[icon] || Sparkles;

  return (
    <div
      className="glass rounded-2xl p-6 hover-lift animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        {/* Gradient icon bubble */}
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Trend badge */}
        {change && (
          <span className={`
            inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold
            ${trend === 'up'
              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
              : 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
            }
          `}>
            <TrendingUp className={`w-3 h-3 ${trend === 'down' ? 'rotate-180' : ''}`} />
            {change}
          </span>
        )}
      </div>

      {/* Value & label */}
      <div className="mt-4">
        <p className="text-3xl font-bold font-display text-gray-900 dark:text-white tracking-tight">
          {value}
        </p>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
  );
}
