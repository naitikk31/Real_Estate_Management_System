// ===========================
// Stats Card — Premium with gradient glow & hover effects
// ===========================

export default function StatsCard({ title, value, icon: Icon, color, subtitle, index = 0 }) {
  const colors = {
    blue:   { bg: 'rgba(212,175,55,0.1)', glow: 'rgba(212,175,55,0.15)', text: '#d4af37', accent: 'linear-gradient(135deg, #d4af37, #a67c00)' },
    purple: { bg: 'rgba(247,231,206,0.1)', glow: 'rgba(247,231,206,0.15)', text: '#f7e7ce', accent: 'linear-gradient(135deg, #f7e7ce, #d4af37)' },
    gold:   { bg: 'rgba(212,175,55,0.1)', glow: 'rgba(212,175,55,0.15)', text: '#d4af37', accent: 'linear-gradient(135deg, #d4af37, #a67c00)' },
    rose:   { bg: 'rgba(205,127,50,0.1)',  glow: 'rgba(205,127,50,0.15)',  text: '#cd7f32', accent: 'linear-gradient(135deg, #cd7f32, #8c5a24)' },
    emerald:{ bg: 'rgba(46,125,50,0.15)', glow: 'rgba(46,125,50,0.2)', text: '#4caf50', accent: 'linear-gradient(135deg, #2e7d32, #1b5e20)' },
    indigo: { bg: 'rgba(192,192,192,0.1)', glow: 'rgba(192,192,192,0.15)', text: '#c0c0c0', accent: 'linear-gradient(135deg, #e0e0e0, #a0a0a0)' },
    amber:  { bg: 'rgba(212,175,55,0.1)', glow: 'rgba(212,175,55,0.15)', text: '#d4af37', accent: 'linear-gradient(135deg, #d4af37, #a67c00)' },
    violet: { bg: 'rgba(247,231,206,0.1)', glow: 'rgba(247,231,206,0.15)', text: '#f7e7ce', accent: 'linear-gradient(135deg, #f7e7ce, #d4af37)' },
  };

  const c = colors[color] || colors.blue;

  return (
    <div
      className={`stats-card animate-fadeIn stagger-${index + 1}`}
      style={{
        '--card-accent': c.accent,
        '--card-glow': c.glow,
        opacity: 0,
      }}
    >
      <div className="flex items-start justify-between" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {title}
          </p>
          <p style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.1 }}>
            {value}
          </p>
          {subtitle && (
            <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 6 }}>
              {subtitle}
            </p>
          )}
        </div>
        <div
          className="stats-icon-wrap"
          style={{
            background: c.bg,
            border: `1px solid ${c.glow}`,
            boxShadow: `0 0 20px ${c.glow}`,
          }}
        >
          <Icon size={22} style={{ color: c.text }} />
        </div>
      </div>
    </div>
  );
}
