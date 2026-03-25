// Agent Portal Layout — Dark Slate & Amber sidebar
import { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, ArrowLeftRight, CreditCard, CalendarDays, LogOut, User, ChevronLeft, ChevronRight, Menu } from 'lucide-react';

const NAV = [
  { to: '/agent', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/agent/properties', icon: Building2, label: 'My Listings' },
  { to: '/agent/transactions', icon: ArrowLeftRight, label: 'My Deals' },
  { to: '/agent/visits', icon: CalendarDays, label: 'Visit Schedule' },
  { to: '/agent/payments', icon: CreditCard, label: 'Commissions' },
];

// Amber theme tokens
const T = {
  bg: '#0F1923',
  sidebar: 'rgba(15,25,35,0.97)',
  accent: '#F59E0B',
  accentBg: 'rgba(245,158,11,0.1)',
  accentBorder: 'rgba(245,158,11,0.2)',
  text: '#f5f0e8',
  muted: '#7a8da0',
  border: 'rgba(245,158,11,0.12)',
};

export default function AgentLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const sidebarW = collapsed ? 72 : 240;

  return (
    <div style={{ minHeight: '100vh', background: T.bg, fontFamily: "'Outfit', sans-serif", color: T.text, display: 'flex' }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
      )}

      {/* Sidebar */}
      <aside style={{
        position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 50,
        width: sidebarW,
        background: T.sidebar,
        borderRight: `1px solid ${T.border}`,
        backdropFilter: 'blur(24px)',
        transition: 'width 0.3s ease',
        display: 'flex', flexDirection: 'column',
        transform: mobileOpen ? 'translateX(0)' : undefined,
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px 16px', borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 12, minHeight: 66 }}>
          <div style={{ background: `linear-gradient(135deg, ${T.accent}, #d97706)`, borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 4px 16px rgba(245,158,11,0.3)` }}>
            <Building2 size={20} color="white" />
          </div>
          {!collapsed && (
            <div>
              <p style={{ fontWeight: 700, fontSize: 15, color: T.accent }}>AgentDesk</p>
              <p style={{ fontSize: 11, color: T.muted }}>CRM Portal</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 12,
                padding: collapsed ? '12px 0' : '11px 14px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 10, textDecoration: 'none',
                color: isActive ? T.accent : T.muted,
                background: isActive ? T.accentBg : 'transparent',
                borderLeft: isActive ? `3px solid ${T.accent}` : '3px solid transparent',
                fontWeight: isActive ? 600 : 400, fontSize: 14,
                transition: 'all 0.2s ease',
              })}
              title={collapsed ? item.label : ''}
            >
              <item.icon size={18} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '12px 8px', borderTop: `1px solid ${T.border}` }}>
          <button onClick={() => setCollapsed(!collapsed)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 10, width: '100%', padding: '10px 14px', borderRadius: 10, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, marginBottom: 4 }}
          >
            {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span>Collapse</span></>}
          </button>
          <button onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 10, width: '100%', padding: '10px 14px', borderRadius: 10, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}
          >
            <LogOut size={16} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Content */}
      <div style={{ flex: 1, marginLeft: sidebarW, transition: 'margin-left 0.3s ease', display: 'flex', flexDirection: 'column' }}>
        {/* Topbar */}
        <header style={{ height: 66, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', borderBottom: `1px solid ${T.border}`, background: 'rgba(15,25,35,0.7)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 30 }}>
          <div>
            <p style={{ fontSize: 12, color: T.muted }}>Welcome back,</p>
            <p style={{ fontSize: 15, fontWeight: 600 }}>{user.name || 'Agent'}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/agent/profile" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', background: T.accentBg, border: `1px solid ${T.accentBorder}`, borderRadius: 10, padding: '7px 12px', color: T.text }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${T.accent}, #d97706)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#0F1923' }}>
                {(user.name || 'A').charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{(user.name || '').split(' ')[0]}</span>
            </Link>
          </div>
        </header>
        <main style={{ flex: 1, padding: 28, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
