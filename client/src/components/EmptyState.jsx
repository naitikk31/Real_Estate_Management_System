// ===========================
// Empty State Component
// Shown when tables/lists have no data
// ===========================

import { Inbox } from 'lucide-react';

export default function EmptyState({ message, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div
        className="flex items-center justify-center rounded-2xl mb-4"
        style={{
          width: 64, height: 64,
          background: 'rgba(99, 102, 241, 0.1)',
        }}
      >
        <Icon size={28} style={{ color: 'var(--text-muted)' }} />
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
        {message || 'No data found'}
      </p>
    </div>
  );
}
