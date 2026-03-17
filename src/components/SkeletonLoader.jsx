/**
 * SkeletonLoader — animated shimmer placeholders matching ResultCard layout.
 * Renders `count` skeleton cards.
 */
export default function SkeletonLoader({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="glass rounded-2xl p-6 animate-pulse"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-start gap-4">
            {/* Avatar skeleton */}
            <div className="w-14 h-14 rounded-2xl shimmer-bg animate-shimmer flex-shrink-0" />

            <div className="flex-1 space-y-3">
              {/* Name */}
              <div className="h-5 w-40 rounded-lg shimmer-bg animate-shimmer" />
              {/* Role */}
              <div className="h-4 w-56 rounded-lg shimmer-bg animate-shimmer" />
              {/* Skills row */}
              <div className="flex gap-2 mt-2">
                {[80, 60, 72, 56].map((w, j) => (
                  <div
                    key={j}
                    className="h-6 rounded-full shimmer-bg animate-shimmer"
                    style={{ width: `${w}px`, animationDelay: `${j * 80}ms` }}
                  />
                ))}
              </div>
              {/* Progress bar */}
              <div className="h-2.5 w-full rounded-full shimmer-bg animate-shimmer mt-3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
