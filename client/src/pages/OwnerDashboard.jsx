// ===========================
// Owner Dashboard — Property owner portal
// ===========================

import { useState, useEffect } from 'react';
import { Building2, ArrowLeftRight, IndianRupee, TrendingUp, Home, CreditCard, CalendarDays } from 'lucide-react';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import { DashboardSkeleton } from '../components/LoadingSpinner';

export default function OwnerDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      if (data.success) setStats(data.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val) => {
    if (!val) return '₹0';
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `₹${Number(val).toLocaleString('en-IN')}`;
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Owner Portal
          </h1>
          <p className="page-subtitle">Welcome, {user.name} — Manage your estate portfolio</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <StatsCard
          title="My Properties" value={stats?.totalProperties || 0}
          icon={Home} color="blue" index={0}
          subtitle="Properties you own"
        />
        <StatsCard
          title="Deals Completed" value={stats?.totalTransactions || 0}
          icon={ArrowLeftRight} color="gold" index={1}
          subtitle="Sales & rentals"
        />
        <StatsCard
          title="Total Revenue" value={formatCurrency(stats?.totalTransactionValue || 0)}
          icon={TrendingUp} color="emerald" index={2}
          subtitle="From all property deals"
        />
      </div>

      {/* Recent Transactions + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="glass-card overflow-hidden animate-fadeIn" style={{ opacity: 0, animationDelay: '200ms' }}>
          <div className="px-6 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid var(--glass-border)' }}>
            <div style={{ background: 'rgba(212,175,55,0.1)', borderRadius: 10, padding: 8 }}>
              <ArrowLeftRight size={18} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600 }}>Recent Deals</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Transactions related to your properties</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            {(stats?.recentTransactions || []).length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Home size={36} style={{ color: 'var(--text-muted)', marginBottom: 12 }} />
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>No deals yet</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 4 }}>Deals related to your properties will appear here</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Revenue</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentTransactions.map((txn) => (
                    <tr key={txn.transaction_id}>
                      <td style={{ fontWeight: 500 }}>{txn.property_location}</td>
                      <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                        {formatCurrency(txn.final_price)}
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                        {new Date(txn.transaction_date).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6 animate-fadeIn" style={{ opacity: 0, animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-6" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: 16 }}>
            <div style={{ background: 'rgba(212,175,55,0.1)', borderRadius: 10, padding: 8 }}>
              <Home size={18} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {[
              { icon: Building2, label: 'My Properties', sub: 'View & manage your listings', href: '/properties' },
              { icon: ArrowLeftRight, label: 'Transactions', sub: 'Sales & rental history', href: '/transactions' },
              { icon: CreditCard, label: 'Payments Received', sub: 'Income from properties', href: '/payments' },
              { icon: CalendarDays, label: 'Property Visits', sub: 'Scheduled viewings', href: '/visits' },
            ].map((item) => (
              <a key={item.href} href={item.href}
                className="flex items-center gap-4 p-3 rounded-xl transition-all duration-300"
                style={{ textDecoration: 'none', border: '1px solid var(--glass-border)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)'; e.currentTarget.style.background = 'rgba(212,175,55,0.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ background: 'rgba(212,175,55,0.08)', borderRadius: 10, padding: 10, flexShrink: 0 }}>
                  <item.icon size={18} style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.sub}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
