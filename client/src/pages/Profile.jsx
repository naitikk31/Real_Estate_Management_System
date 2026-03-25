import { useState, useEffect } from 'react';
import { User, Mail, Shield, Key, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Profile() {
  const [user, setUser] = useState({ name: '', username: '' });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(storedUser);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Profile settings saved successfully');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Manage your account settings and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Basic Info */}
        <div className="glass-card flex flex-col items-center justify-center p-8 text-center animate-fadeIn" style={{ animationDelay: '0ms' }}>
          <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4" 
               style={{ background: 'var(--accent-gradient)', color: '#fff', fontSize: '2.5rem', fontWeight: 600, boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}>
            {(user.name || 'A').charAt(0).toUpperCase()}
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>{user.name || 'Admin'}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>@{user.username || 'admin'}</p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full" 
               style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)', fontSize: '0.75rem', fontWeight: 500 }}>
            <Shield size={12} /> System Administrator
          </div>
        </div>

        {/* Right Column: Settings Form */}
        <div className="md:col-span-2 glass-card p-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <User size={18} style={{ color: 'var(--accent-primary)' }} /> Account Details
          </h3>
          
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={user.name || ''} 
                  onChange={e => setUser({...user, name: e.target.value})}
                />
              </div>
              <div>
                <label className="form-label">Username</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={user.username || ''} 
                  disabled
                  style={{ opacity: 0.7, cursor: 'not-allowed' }}
                />
              </div>
            </div>

            <div>
              <label className="form-label">Email Address (Optional)</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="admin@realestate.com"
                  style={{ paddingLeft: '2.5rem' }}
                />
              </div>
            </div>

            <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0' }} />

            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Key size={18} style={{ color: 'var(--accent-primary)' }} /> Security
            </h3>

            <div>
              <label className="form-label">New Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Leave blank to keep current password"
              />
            </div>

            <div className="flex justify-end pt-4">
              <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Save size={16} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
