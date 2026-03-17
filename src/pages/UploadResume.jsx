import UploadBox from '../components/UploadBox';
import { FileUp, Shield, Zap } from 'lucide-react';

/**
 * UploadResume — full-page upload experience with feature highlights.
 */
export default function UploadResume() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center animate-fade-in-up">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">
          Upload Resumes
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
          Drop candidate resumes and our AI will automatically extract skills, experience and match scores.
        </p>
      </div>

      {/* Upload box */}
      <div className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
        <UploadBox />
      </div>

      {/* Feature highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        {[
          { icon: Zap, title: 'AI-Powered', desc: 'Skills extracted in seconds', color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
          { icon: Shield, title: 'Secure', desc: 'Enterprise-grade encryption', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
          { icon: FileUp, title: 'Bulk Upload', desc: 'Upload multiple at once', color: 'text-primary-500 bg-primary-50 dark:bg-primary-500/10' },
        ].map(({ icon: Icon, title, desc, color }) => (
          <div key={title} className="glass rounded-xl p-4 flex items-center gap-3 hover-lift">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{title}</p>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
