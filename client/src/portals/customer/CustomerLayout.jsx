// ===========================
// Customer Portal Layout — Top Navbar, Ocean Teal Theme
// ===========================

import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { Building2, CalendarDays, CreditCard, ArrowLeftRight, User, LogOut, Bell, ChevronDown } from 'lucide-react';

const NAV = [
  { to: '/customer', label: 'Home', end: true },
  { to: '/customer/properties', label: 'Browse Properties' },
  { to: '/customer/transactions', label: 'My Purchases' },
  { to: '/customer/visits', label: 'My Visits' },
  { to: '/customer/payments', label: 'My Payments' },
];

export default function CustomerLayout({ children }) {
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#071015', fontFamily: "'Outfit', sans-serif", color: '#f0faf8' }}>
      {/* Top Navbar */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10, 22, 30, 0.95)',
        borderBottom: '1px solid rgba(0, 180, 216, 0.15)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 66, display: 'flex', alignItems: 'center', gap: 32 }}>
          {/* Logo */}
          <Link to="/customer" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ background: 'linear-gradient(135deg, #00b4d8, #0077b6)', borderRadius: 10, padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,180,216,0.3)' }}>
              <Building2 size={20} color="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 17 }}>
              <span style={{ color: '#00b4d8' }}>Estate</span>
              <span style={{ color: '#f0faf8' }}>Find</span>
            </span>
          </Link>

          {/* Nav Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, overflowX: 'auto' }}>
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                style={({ isActive }) => ({
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#00b4d8' : 'rgba(240,250,248,0.6)',
                  background: isActive ? 'rgba(0,180,216,0.08)' : 'transparent',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Avatar */}
          <div ref={dropRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setDropOpen(!dropOpen)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,180,216,0.08)', border: '1px solid rgba(0,180,216,0.2)', borderRadius: 10, padding: '7px 12px', cursor: 'pointer', color: '#f0faf8' }}
            >
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #00b4d8, #0077b6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>
                {(user.name || 'C').charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{(user.name || 'Customer').split(' ')[0]}</span>
              <ChevronDown size={14} />
            </button>
            {dropOpen && (
              <div style={{ position: 'absolute', right: 0, top: '110%', background: 'rgba(10,22,30,0.98)', border: '1px solid rgba(0,180,216,0.2)', borderRadius: 12, padding: 8, minWidth: 180, boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
                <Link to="/customer/profile" onClick={() => setDropOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: 'rgba(240,250,248,0.8)', textDecoration: 'none', fontSize: 14 }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,180,216,0.08)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <User size={15} /> My Profile
                </Link>
                <button onClick={handleLogout}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', width: '100%', fontSize: 14, textAlign: 'left' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
        {children}
      </main>
    </div>
  );
}
