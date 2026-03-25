// ===========================
// Layout Component — Premium with Top Bar
// Glassmorphic top bar with search, notifications, avatar, theme toggle
// ===========================

import { useState, useRef, useEffect } from 'react';
import { Search, Bell, Sun, Moon, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useTheme } from './ThemeProvider';

export default function Layout({ children }) {
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const initials = (user.name || 'A').charAt(0).toUpperCase();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-[260px] transition-all duration-300 flex flex-col" style={{ minHeight: '100vh' }}>
        {/* Top Bar */}
        <header className="topbar">
          {/* Left: Welcome */}
          <div className="hidden sm:flex items-center gap-3" style={{ marginLeft: '0' }}>
            <div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>Welcome back,</p>
              <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
                {user.name || 'Admin'}
              </p>
            </div>
          </div>

          {/* Center: Search */}
          <div className="relative hidden md:block">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              className="topbar-search"
              placeholder="Search anything..."
            />
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <button className="topbar-icon-btn relative">
              <Bell size={18} />
              <span
                className="absolute"
                style={{
                  top: 8, right: 8,
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: 'var(--danger)',
                  border: '2px solid var(--bg-primary)',
                }}
              />
            </button>

            {/* Avatar Dropdown */}
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="topbar-avatar hover:ring-2 hover:ring-amber-500 transition-all cursor-pointer"
                title="Account settings"
              >
                {initials}
              </button>

              {profileOpen && (
                <div 
                  className="absolute right-0 mt-3 w-56 rounded-xl shadow-2xl overflow-hidden animate-fadeIn"
                  style={{ 
                    background: 'var(--bg-card)', 
                    border: '1px solid var(--glass-border)',
                    backdropFilter: 'blur(16px)',
                    zIndex: 50
                  }}
                >
                  <div className="p-4 border-b" style={{ borderColor: 'var(--glass-border)' }}>
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{user.name || 'Admin'}</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>@{user.username || 'admin'}</p>
                  </div>
                  <div className="py-2">
                    <Link 
                      to="/profile" 
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm transition-colors"
                      style={{ color: 'var(--text-secondary)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                    >
                      <User size={16} /> My Profile
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors text-left"
                      style={{ color: 'var(--danger)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-hover)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <LogOut size={16} /> Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8 pt-6">
          <div className="max-w-7xl mx-auto animate-fadeIn">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
