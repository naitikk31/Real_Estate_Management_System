// ===========================
// Dashboard Page
// Stats cards + Charts (bar & pie) using Recharts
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
import LoadingSpinner from '../components/LoadingSpinner';

// Pie chart colors
const PIE_COLORS = ['#22c55e', '#ef4444', '#f59e0b', '#6366f1'];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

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

  // Format currency in Indian Rupees
  const formatCurrency = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
    return `₹${val}`;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your real estate business</p>
        </div>
        <div
          className="px-4 py-2 rounded-xl"
          style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)' }}
        >
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Welcome, <strong style={{ color: 'var(--accent-primary)' }}>
              {JSON.parse(localStorage.getItem('user') || '{}').name || 'Admin'}
            </strong>
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatsCard
          title="Total Properties"
          value={stats?.totalProperties || 0}
          icon={Building2}
          color="indigo"
        />
        <StatsCard
          title="Total Customers"
          value={stats?.totalCustomers || 0}
          icon={Users}
          color="emerald"
        />
        <StatsCard
          title="Total Agents"
          value={stats?.totalAgents || 0}
          icon={UserCheck}
          color="amber"
        />
        <StatsCard
          title="Total Transactions"
          value={stats?.totalTransactions || 0}
          icon={ArrowLeftRight}
          color="rose"
        />
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <StatsCard
          title="Total Transaction Value"
          value={formatCurrency(stats?.totalTransactionValue || 0)}
          icon={TrendingUp}
          color="violet"
          subtitle="From all completed deals"
        />
        <StatsCard
          title="Total Revenue Collected"
          value={formatCurrency(stats?.totalRevenue || 0)}
          icon={CreditCard}
          color="blue"
          subtitle="From payments received"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Property Type Distribution - Bar Chart */}
        <div className="glass-card p-6">
          <h3 className="text-base font-semibold mb-5">Properties by Type</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stats?.propertyTypeBreakdown || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.5)" />
              <XAxis dataKey="type_name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: 10,
                  color: '#f1f5f9',
                  fontSize: 13,
                }}
              />
              <Bar dataKey="count" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Property Status - Pie Chart */}
        <div className="glass-card p-6">
          <h3 className="text-base font-semibold mb-5">Property Status</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={stats?.propertyStatusBreakdown || []}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#64748b' }}
              >
                {(stats?.propertyStatusBreakdown || []).map((entry, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: 10,
                  color: '#f1f5f9',
                  fontSize: 13,
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, color: '#94a3b8' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <h3 className="text-base font-semibold">Recent Transactions</h3>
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
                  <td>#{txn.transaction_id}</td>
                  <td style={{ fontWeight: 500 }}>{txn.customer_name}</td>
                  <td>{txn.property_location}</td>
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
