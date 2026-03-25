// ===========================
// Sidebar Component
// Collapsible navigation with icons and active state
// ===========================

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, Building2, Home,
  ArrowLeftRight, CreditCard, CalendarDays, LogOut,
  ChevronLeft, ChevronRight, Menu
} from 'lucide-react';

// Navigation items configuration
const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/properties', icon: Building2, label: 'Properties' },
  { path: '/customers', icon: Users, label: 'Customers' },
  { path: '/agents', icon: UserCheck, label: 'Agents' },
  { path: '/owners', icon: Home, label: 'Owners' },
  { path: '/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { path: '/payments', icon: CreditCard, label: 'Payments' },
  { path: '/visits', icon: CalendarDays, label: 'Visits' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg lg:hidden"
        style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
      >
        <Menu size={20} />
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 flex flex-col transition-all duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{
          width: collapsed ? '80px' : '260px',
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-color)'
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <div
            className="flex items-center justify-center rounded-xl flex-shrink-0"
            style={{
              width: 40, height: 40,
              background: 'var(--accent-gradient)',
            }}
          >
            <Building2 size={22} color="white" />
          </div>
          {!collapsed && (
            <div className="animate-fadeIn">
              <h1 className="text-base font-bold gradient-text">RealEstate</h1>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Management System</p>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                   ${isActive ? 'text-white' : ''}`
                }
                style={({ isActive }) => ({
                  background: isActive ? 'var(--accent-gradient)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-secondary)',
                })}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} className="flex-shrink-0" style={{
                      opacity: isActive ? 1 : 0.7,
                    }} />
                    {!collapsed && (
                      <span className="font-medium text-sm">{item.label}</span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Bottom section */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid var(--border-color)' }}>
          {/* Collapse toggle - desktop only */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 mb-2"
            style={{ color: 'var(--text-muted)', background: 'transparent' }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            {!collapsed && <span className="text-sm">Collapse</span>}
          </button>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200"
            style={{ color: 'var(--danger)', background: 'transparent' }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(239,68,68,0.1)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <LogOut size={20} />
            {!collapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
