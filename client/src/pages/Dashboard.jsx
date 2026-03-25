// ===========================
// Dashboard Page — Premium with donut chart & animations
// ===========================

import { useState, useEffect } from 'react';
import {
  Building2, Users, UserCheck, ArrowLeftRight,
  IndianRupee, CreditCard, TrendingUp, CalendarDays
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import { DashboardSkeleton } from '../components/LoadingSpinner';

// Donut chart colors — premium palette
const DONUT_COLORS = ['#d4af37', '#f7e7ce', '#a67c00', '#cd7f32'];

// Custom donut center label
function DonutCenterLabel({ viewBox, total }) {
  const { cx, cy } = viewBox;
  return (
    <g>
      <text x={cx} y={cy - 6} textAnchor="middle" className="donut-center-label">{total}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" className="donut-center-sub">Total</text>
    </g>
  );
}

// Custom tooltip for charts
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(10,15,30,0.95)',
      border: '1px solid rgba(212,175,55,0.2)',
      borderRadius: 12,
      padding: '10px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    }}>
      {label && <p style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: 'var(--text-primary)', fontSize: 14, fontWeight: 600 }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      if (data.success) setStats(data.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
    return `₹${val}`;
  };

  if (loading) return <DashboardSkeleton />;

  const totalProperties = (stats?.propertyStatusBreakdown || []).reduce((s, e) => s + e.count, 0);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your real estate business</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatsCard
          title="Total Properties" value={stats?.totalProperties || 0}
          icon={Building2} color="blue" index={0}
        />
        <StatsCard
          title="Total Customers" value={stats?.totalCustomers || 0}
          icon={Users} color="emerald" index={1}
        />
        <StatsCard
          title="Total Agents" value={stats?.totalAgents || 0}
          icon={UserCheck} color="gold" index={2}
        />
        <StatsCard
          title="Total Transactions" value={stats?.totalTransactions || 0}
          icon={ArrowLeftRight} color="rose" index={3}
        />
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <StatsCard
          title="Transaction Value" value={formatCurrency(stats?.totalTransactionValue || 0)}
          icon={TrendingUp} color="violet" index={4}
          subtitle="From all completed deals"
        />
        <StatsCard
          title="Revenue Collected" value={formatCurrency(stats?.totalRevenue || 0)}
          icon={CreditCard} color="indigo" index={5}
          subtitle="From payments received"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <div className="glass-card p-6 animate-fadeIn stagger-5" style={{ opacity: 0 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 24, color: 'var(--text-primary)' }}>
            Properties by Type
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stats?.propertyTypeBreakdown || []}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity={1} />
                  <stop offset="100%" stopColor="#f7e7ce" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,0.05)" />
              <XAxis dataKey="type_name" tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'Outfit' }} axisLine={{ stroke: 'rgba(212,175,55,0.1)' }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'Outfit' }} allowDecimals={false} axisLine={{ stroke: 'rgba(212,175,55,0.1)' }} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="count" fill="url(#barGrad)" radius={[8, 8, 0, 0]} animationDuration={1400} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart */}
        <div className="glass-card p-6 animate-fadeIn stagger-6" style={{ opacity: 0 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 24, color: 'var(--text-primary)' }}>
            Property Status
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={stats?.propertyStatusBreakdown || []}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                cornerRadius={4}
                animationDuration={1200}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#4a5e80', strokeWidth: 1 }}
              >
                {(stats?.propertyStatusBreakdown || []).map((entry, i) => (
                  <Cell
                    key={i}
                    fill={DONUT_COLORS[i % DONUT_COLORS.length]}
                    stroke="transparent"
                  />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, fontFamily: 'Outfit' }}
                formatter={(value) => <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="glass-card overflow-hidden animate-fadeIn" style={{ animationDelay: '500ms', opacity: 0 }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--glass-border)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600 }}>Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Property</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {(stats?.recentTransactions || []).map((txn) => (
                <tr key={txn.transaction_id}>
                  <td style={{ color: 'var(--text-muted)' }}>#{txn.transaction_id}</td>
                  <td style={{ fontWeight: 500 }}>{txn.customer_name}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{txn.property_location}</td>
                  <td>
                    <span className={`badge ${txn.transaction_type === 'Sale' ? 'badge-sold' : 'badge-rented'}`}>
                      {txn.transaction_type}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                    {formatCurrency(txn.final_price)}
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {new Date(txn.transaction_date).toLocaleDateString('en-IN')}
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
