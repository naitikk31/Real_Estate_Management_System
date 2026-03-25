// Customer Home — Property discovery portal home
import { useState, useEffect } from 'react';
import { Building2, ArrowLeftRight, CreditCard, CalendarDays, Search, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

const C = { accent: '#00b4d8', accentBg: 'rgba(0,180,216,0.08)', border: 'rgba(0,180,216,0.15)', text: '#f0faf8', muted: '#7a9ea8', card: 'rgba(10,28,38,0.7)' };

function StatCard({ icon: Icon, label, value, sub, delay = 0 }) {
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, backdropFilter: 'blur(16px)', animation: `fadeIn 0.5s ease ${delay}ms both` }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: 12, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>{label}</p>
          <p style={{ fontSize: 30, fontWeight: 700, color: C.text }}>{value}</p>
          {sub && <p style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{sub}</p>}
        </div>
        <div style={{ background: C.accentBg, borderRadius: 12, padding: 12, border: `1px solid ${C.border}` }}>
          <Icon size={22} color={C.accent} />
        </div>
      </div>
    </div>
  );
}

export default function CustomerHome() {
  const [stats, setStats] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => { if (data.success) setStats(data.data); });
  }, []);

  const fmt = (v) => {
    if (!v) return '₹0';
    if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`;
    if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`;
    return `₹${Number(v).toLocaleString('en-IN')}`;
  };

  return (
    <div>
      {/* Hero */}
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, fontFamily: 'Cormorant Garamond, serif', color: C.text }}>
          Welcome back, <span style={{ color: C.accent }}>{user.name?.split(' ')[0] || 'there'}!</span>
        </h1>
        <p style={{ color: C.muted, fontSize: 16 }}>Find your perfect property or track your ongoing deals.</p>
      </div>

      {/* Search Banner */}
      <div style={{ background: `linear-gradient(135deg, rgba(0,119,182,0.15), rgba(0,180,216,0.08))`, border: `1px solid ${C.border}`, borderRadius: 20, padding: '28px 32px', marginBottom: 36, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Search Properties</h2>
          <p style={{ color: C.muted, fontSize: 14 }}>{stats?.totalProperties || 0} available listings waiting for you</p>
        </div>
        <Link to="/customer/properties" style={{ background: `linear-gradient(135deg, #00b4d8, #0077b6)`, color: 'white', borderRadius: 12, padding: '12px 24px', fontWeight: 600, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,180,216,0.3)', transition: 'all 0.3s ease' }}>
          <Search size={16} /> Browse Listings
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 36 }}>
        <StatCard icon={Building2} label="Available Properties" value={stats?.totalProperties ?? '—'} sub="Browse listings" delay={0} />
        <StatCard icon={ArrowLeftRight} label="My Transactions" value={stats?.totalTransactions ?? '—'} sub="Purchases & rentals" delay={100} />
        <StatCard icon={TrendingDown} label="Total Spent" value={fmt(stats?.totalTransactionValue)} sub="Across all deals" delay={200} />
        <StatCard icon={CalendarDays} label="My Visits" value="—" sub="Scheduled viewings" delay={300} />
      </div>

      {/* Quick Links */}
      <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: C.text }}>Quick Actions</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {[
          { icon: Building2, label: 'Browse Properties', sub: 'Find your dream home', href: '/customer/properties' },
          { icon: ArrowLeftRight, label: 'My Purchases', sub: 'View deal history', href: '/customer/transactions' },
          { icon: CalendarDays, label: 'My Visits', sub: 'Scheduled viewings', href: '/customer/visits' },
          { icon: CreditCard, label: 'My Payments', sub: 'Payment records', href: '/customer/payments' },
        ].map((item) => (
          <Link key={item.href} to={item.href} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.25s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.background = C.accentBg; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.card; }}
          >
            <div style={{ background: C.accentBg, borderRadius: 10, padding: 10, border: `1px solid ${C.border}` }}>
              <item.icon size={18} color={C.accent} />
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 2 }}>{item.label}</p>
              <p style={{ fontSize: 12, color: C.muted }}>{item.sub}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
