// Agent Dashboard Home
import { useState, useEffect } from 'react';
import { Building2, ArrowLeftRight, TrendingUp, CalendarDays, CreditCard, Award, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

const T = { accent: '#F59E0B', accentBg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.15)', text: '#f5f0e8', muted: '#7a8da0', card: 'rgba(15,25,35,0.7)' };

function StatCard({ icon: Icon, label, value, sub, delay = 0 }) {
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, padding: 22, backdropFilter: 'blur(12px)', animation: `fadeIn 0.5s ease ${delay}ms both` }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: 11, color: T.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>{label}</p>
          <p style={{ fontSize: 28, fontWeight: 700, color: T.text }}>{value}</p>
          {sub && <p style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{sub}</p>}
        </div>
        <div style={{ background: T.accentBg, borderRadius: 12, padding: 10, border: `1px solid ${T.border}` }}>
          <Icon size={20} color={T.accent} />
        </div>
      </div>
    </div>
  );
}

export default function AgentHome() {
  const [stats, setStats] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => { if (data.success) setStats(data.data); });
  }, []);

  const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, fontFamily: 'Cormorant Garamond, serif', color: T.text, marginBottom: 4 }}>
          Agent Dashboard
        </h1>
        <p style={{ color: T.muted }}>Welcome back, <span style={{ color: T.accent }}>{user.name}</span>. Here's your performance overview.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 18, marginBottom: 28 }}>
        <StatCard icon={Building2} label="My Listings" value={stats?.totalProperties ?? '—'} sub="Assigned properties" delay={0} />
        <StatCard icon={ArrowLeftRight} label="Deals Closed" value={stats?.totalTransactions ?? '—'} sub="Total transactions" delay={100} />
        <StatCard icon={TrendingUp} label="Deal Value" value={fmt(stats?.totalTransactionValue)} sub="Total portfolio worth" delay={200} />
      </div>

      {/* Recent Deals */}
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 18, marginBottom: 24, backdropFilter: 'blur(12px)' }}>
        <div style={{ padding: '18px 24px', borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ background: T.accentBg, borderRadius: 10, padding: 8 }}><Award size={16} color={T.accent} /></div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: T.text }}>Recent Deals</h3>
        </div>
        {!stats?.recentTransactions?.length ? (
          <div style={{ padding: 40, textAlign: 'center', color: T.muted }}>No deals yet. Get started by assigning properties!</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>
                {['Property', 'Amount', 'Date'].map(h => (
                  <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: `1px solid ${T.border}` }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>{stats.recentTransactions.map((t, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${T.border}` }}
                  onMouseEnter={(e) => e.currentTarget.style.background = T.accentBg}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '13px 20px', fontSize: 14, color: T.text, fontWeight: 500 }}>{t.property_location}</td>
                  <td style={{ padding: '13px 20px', fontSize: 14, color: T.accent, fontWeight: 600 }}>{fmt(t.final_price)}</td>
                  <td style={{ padding: '13px 20px', fontSize: 13, color: T.muted }}>{new Date(t.transaction_date).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
        {[
          { icon: Building2, label: 'My Listings', href: '/agent/properties' },
          { icon: ArrowLeftRight, label: 'My Deals', href: '/agent/transactions' },
          { icon: CalendarDays, label: 'Visit Schedule', href: '/agent/visits' },
          { icon: CreditCard, label: 'Commissions', href: '/agent/payments' },
        ].map(item => (
          <Link key={item.href} to={item.href} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', transition: 'all 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.background = T.accentBg; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.card; }}
          >
            <item.icon size={18} color={T.accent} />
            <span style={{ fontSize: 14, fontWeight: 500, color: T.text }}>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
