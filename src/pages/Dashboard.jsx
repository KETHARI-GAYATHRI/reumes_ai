import StatsCard from '../components/StatsCard';
import { dashboardStats, recentUploads } from '../data/mockData';
import { FileText, Clock, CheckCircle2, Loader2 } from 'lucide-react';

/**
 * Dashboard — summary cards + recent uploads table.
 */
export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-6xl">
      {/* Page header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400 text-sm">
          Overview of your AI-powered resume pipeline
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {dashboardStats.map((stat, i) => (
          <StatsCard key={stat.id} {...stat} delay={i * 120} />
        ))}
      </div>

      {/* Recent uploads table */}
      <div className="glass rounded-2xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <div className="px-6 py-4 border-b border-surface-200 dark:border-dark-border flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Recent Uploads
          </h2>
          <span className="text-xs text-gray-400 dark:text-gray-500">Last 24 hours</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 border-b border-surface-100 dark:border-dark-border">
                <th className="px-6 py-3 font-medium">File</th>
                <th className="px-6 py-3 font-medium">Skills Detected</th>
                <th className="px-6 py-3 font-medium">Uploaded</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-dark-border">
              {recentUploads.map((file) => (
                <tr key={file.id} className="hover:bg-surface-50 dark:hover:bg-dark-border/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary-500" />
                      </div>
                      <span className="font-medium text-gray-700 dark:text-gray-200 truncate max-w-[200px]">
                        {file.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1.5">
                      {file.skills.map((skill) => (
                        <span key={skill} className="px-2 py-0.5 rounded-md bg-surface-100 dark:bg-dark-border text-xs text-gray-600 dark:text-gray-400">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                      <Clock className="w-3.5 h-3.5" /> {file.date}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {file.status === 'Processed' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 text-xs font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Processed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 text-xs font-medium">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
