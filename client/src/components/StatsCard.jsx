// ===========================
// Stats Card Component
// Dashboard statistic card with icon and gradient accent
// ===========================

export default function StatsCard({ title, value, icon: Icon, color, subtitle }) {
  // Color presets for different stat types
  const colors = {
    indigo: { bg: 'rgba(99, 102, 241, 0.12)', border: 'rgba(99, 102, 241, 0.3)', text: '#818cf8' },
    emerald: { bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.3)', text: '#34d399' },
    amber: { bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.3)', text: '#fbbf24' },
    rose: { bg: 'rgba(244, 63, 94, 0.12)', border: 'rgba(244, 63, 94, 0.3)', text: '#fb7185' },
    blue: { bg: 'rgba(59, 130, 246, 0.12)', border: 'rgba(59, 130, 246, 0.3)', text: '#60a5fa' },
    violet: { bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.3)', text: '#a78bfa' },
  };

  const c = colors[color] || colors.indigo;

  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>
            {title}
          </p>
          <p className="text-2xl font-bold" style={{ letterSpacing: '-0.5px' }}>
            {value}
          </p>
          {subtitle && (
            <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 4 }}>
              {subtitle}
            </p>
          )}
        </div>
        <div
          className="flex items-center justify-center rounded-xl"
          style={{
            width: 44, height: 44,
            background: c.bg,
            border: `1px solid ${c.border}`,
          }}
        >
          <Icon size={22} style={{ color: c.text }} />
        </div>
      </div>
    </div>
  );
}
