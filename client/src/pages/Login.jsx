// ===========================
// Login Page — Luxurious animated glass card
// ===========================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Lock, User, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', role: 'admin' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success('Welcome back!');
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: '#060b18' }}
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 pointer-events-none" style={{ overflow: 'hidden' }}>
        <div
          className="absolute rounded-full"
          style={{
            width: 500, height: 500, top: '-10%', left: '-5%',
            background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 400, height: 400, bottom: '-5%', right: '-5%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
            animation: 'float 10s ease-in-out infinite reverse',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 250, height: 250, top: '40%', right: '20%',
            background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
            animation: 'float 6s ease-in-out infinite',
          }}
        />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md animate-scaleIn">
        <div
          className="p-8 rounded-2xl relative overflow-hidden"
          style={{
            background: 'rgba(12,20,38,0.85)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(59,130,246,0.12)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.05)',
          }}
        >
          {/* Top gradient line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, #3b82f6, #a855f7, #f59e0b)',
          }} />

          {/* Logo */}
          <div className="flex flex-col items-center mb-8 mt-2">
            <div
              className="flex items-center justify-center rounded-2xl mb-4"
              style={{
                width: 64, height: 64,
                background: 'var(--accent-gradient)',
                boxShadow: '0 8px 32px rgba(59,130,246,0.35)',
              }}
            >
              <Building2 size={32} color="white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
              RealEstate Pro
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4, fontWeight: 500 }}>
              Sign in to your account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Account Role</label>
              <select
                className="form-input"
                style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="admin">Administrator</option>
                <option value="agent">Property Agent</option>
                <option value="owner">Property Owner</option>
                <option value="customer">Customer</option>
              </select>
            </div>

            <div>
              <label className="form-label">{form.role === 'admin' ? 'Username' : 'Email Address'}</label>
              <div className="relative">
                <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type={form.role === 'admin' ? "text" : "email"} className="form-input" style={{ paddingLeft: 42 }}
                  placeholder={form.role === 'admin' ? "Enter username" : "Enter email address"} value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })} required
                />
              </div>
            </div>

            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type={showPassword ? 'text' : 'password'} className="form-input"
                  style={{ paddingLeft: 42, paddingRight: 42 }} placeholder="Enter password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required
                />
                <button
                  type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="btn-primary w-full justify-center"
              style={{ padding: '13px', fontSize: 15 }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo hint */}
          <div
            className="mt-6 p-3 rounded-xl text-center"
            style={{
              background: 'rgba(59,130,246,0.06)',
              border: '1px solid rgba(59,130,246,0.1)',
            }}
          >
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>
              Admin: <strong style={{ color: 'var(--text-secondary)' }}>admin</strong> / <strong style={{ color: 'var(--text-secondary)' }}>admin123</strong>
              <br/>
              Others: Use email and <strong style={{ color: 'var(--text-secondary)' }}>password123</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
