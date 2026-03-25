// ===========================
// Empty State — Premium with floating animation
// ===========================

import { Inbox } from 'lucide-react';

export default function EmptyState({ message, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div
        className="flex items-center justify-center rounded-2xl mb-5 animate-float"
        style={{
          width: 72, height: 72,
          background: 'rgba(59,130,246,0.08)',
          border: '1px solid rgba(59,130,246,0.1)',
        }}
      >
        <Icon size={30} style={{ color: 'var(--text-muted)' }} />
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 15, fontWeight: 500 }}>
        {message || 'No data found'}
      </p>
    </div>
  );
}
