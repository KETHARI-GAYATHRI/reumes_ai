import { analyticsData } from '../data/mockData';
import { BarChart3, TrendingUp, Users, Zap } from 'lucide-react';

/**
 * Analytics — placeholder charts (UI only) showing skill distribution and match trends.
 */
export default function Analytics() {
  const maxSkillCount = Math.max(...analyticsData.topSkills.map((s) => s.count));
  const maxDayCount = Math.max(...analyticsData.matchesByDay.map((d) => d.count));

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">
          Analytics
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400 text-sm">
          Insights into your recruitment pipeline
        </p>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up">
        {[
          { icon: Users, label: 'Total Candidates', value: '2,847', color: 'text-primary-500 bg-primary-50 dark:bg-primary-500/10' },
          { icon: Zap, label: 'Avg Match Score', value: '84%', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
          { icon: TrendingUp, label: 'Shortlisted', value: '312', color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
          { icon: BarChart3, label: 'Skills Tracked', value: '1,293', color: 'text-accent-purple bg-purple-50 dark:bg-purple-500/10' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="glass rounded-2xl p-5 hover-lift">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold font-display text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Skills — horizontal bar chart */}
        <div className="glass rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-5">
            Top Skills
          </h2>
          <div className="space-y-4">
            {analyticsData.topSkills.map((skill, i) => (
              <div key={skill.skill} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{skill.skill}</span>
                  <span className="text-gray-400 text-xs">{skill.count} resumes</span>
                </div>
                <div className="h-2.5 rounded-full bg-surface-100 dark:bg-dark-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-400 to-accent-indigo animate-progress"
                    style={{ '--progress-width': `${(skill.count / maxSkillCount) * 100}%`, animationDelay: `${i * 100}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Matches by Day — vertical bar chart */}
        <div className="glass rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-5">
            AI Matches This Week
          </h2>
          <div className="flex items-end justify-between gap-3 h-48 pt-4">
            {analyticsData.matchesByDay.map((day, i) => {
              const heightPct = (day.count / maxDayCount) * 100;
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  {/* Value */}
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{day.count}</span>
                  {/* Bar */}
                  <div className="w-full rounded-t-lg bg-surface-100 dark:bg-dark-border relative overflow-hidden" style={{ height: '100%' }}>
                    <div
                      className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-primary-600 to-accent-purple animate-progress transition-all duration-700"
                      style={{
                        '--progress-width': `${heightPct}%`,
                        height: `${heightPct}%`,
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>
                  {/* Label */}
                  <span className="text-xs text-gray-400">{day.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
