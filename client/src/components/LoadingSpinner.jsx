// ===========================
// Loading Spinner + Skeleton Components
// ===========================

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div
        className="rounded-full"
        style={{
          width: 44, height: 44,
          border: '3px solid var(--border-color)',
          borderTopColor: 'var(--accent-primary)',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 16, fontWeight: 500 }}>
        Loading...
      </p>
    </div>
  );
}

export function SkeletonCard() {
  return <div className="skeleton skeleton-card" />;
}

export function SkeletonChart() {
  return <div className="skeleton skeleton-chart" />;
}

export function SkeletonRow({ width = '100%' }) {
  return <div className="skeleton skeleton-row" style={{ width }} />;
}

export function DashboardSkeleton() {
  return (
    <div>
      {/* Header skeleton */}
      <div className="flex justify-between items-center mb-7">
        <div>
          <div className="skeleton" style={{ width: 180, height: 28, marginBottom: 8, borderRadius: 8 }} />
          <div className="skeleton" style={{ width: 240, height: 16, borderRadius: 6 }} />
        </div>
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
      </div>

      {/* Revenue skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <SkeletonCard />
        <SkeletonCard />
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonChart />
        <SkeletonChart />
      </div>
    </div>
  );
}
