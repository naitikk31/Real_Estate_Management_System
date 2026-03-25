// ===========================
// Loading Spinner Component
// ===========================

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div
        className="rounded-full border-4 border-t-transparent animate-spin"
        style={{
          width: 40, height: 40,
          borderColor: 'var(--border-color)',
          borderTopColor: 'var(--accent-primary)',
        }}
      />
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 16 }}>
        Loading...
      </p>
    </div>
  );
}
