// ===========================
// Sidebar Component — Premium Glassmorphism
// Collapsible with glow active states, smooth hover
// ===========================

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, Building2, Home,
  ArrowLeftRight, CreditCard, CalendarDays, LogOut,
  ChevronLeft, ChevronRight, Menu, Sparkles
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'agent', 'owner', 'customer'] },
  { path: '/properties', icon: Building2, label: 'Properties', roles: ['admin', 'agent', 'owner', 'customer'] },
  { path: '/customers', icon: Users, label: 'Customers', roles: ['admin'] },
  { path: '/agents', icon: UserCheck, label: 'Agents', roles: ['admin'] },
  { path: '/owners', icon: Home, label: 'Owners', roles: ['admin'] },
  { path: '/transactions', icon: ArrowLeftRight, label: 'Transactions', roles: ['admin', 'agent', 'owner', 'customer'] },
  { path: '/payments', icon: CreditCard, label: 'Payments', roles: ['admin', 'agent', 'owner', 'customer'] },
  { path: '/visits', icon: CalendarDays, label: 'Visits', roles: ['admin', 'agent', 'owner', 'customer'] },
];

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = user.role || 'admin';
  const visibleNavItems = navItems.filter(item => item.roles.includes(role));
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const sidebarWidth = collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)';

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-5 left-4 z-50 p-2.5 rounded-xl lg:hidden"
        style={{
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(12px)',
          color: 'var(--text-primary)'
        }}
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(6,11,24,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 flex flex-col transition-all duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{
          width: sidebarWidth,
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(24px)',
          borderRight: '1px solid var(--glass-border)',
        }}
      >
        {/* Logo Section */}
        <div
          className="flex items-center gap-3 px-5 py-5"
          style={{ borderBottom: '1px solid var(--glass-border)', minHeight: 'var(--topbar-height)' }}
        >
          <div
            className="flex items-center justify-center rounded-xl flex-shrink-0"
            style={{
              width: 42, height: 42,
              background: 'var(--accent-gradient)',
              boxShadow: '0 4px 16px rgba(59,130,246,0.3)',
            }}
          >
            <Building2 size={22} color="white" />
          </div>
          {!collapsed && (
            <div className="animate-fadeIn">
              <h1 className="text-base font-bold gradient-text" style={{ lineHeight: 1.2 }}>RealEstate</h1>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>Pro Dashboard</p>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <ul className="flex flex-col gap-2">
            {visibleNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `sidebar-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <item.icon size={20} className="flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid var(--glass-border)' }}>
          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 mb-2"
            style={{ color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 14, fontFamily: 'Poppins, sans-serif' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59,130,246,0.06)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && <span>Collapse</span>}
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200"
            style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 14, fontFamily: 'Poppins, sans-serif' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={18} />
            {!collapsed && <span style={{ fontWeight: 500 }}>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
