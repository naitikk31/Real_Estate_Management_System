// ===========================
// Confirm Dialog — Premium warning modal
// ===========================

import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(6,11,24,0.7)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      />

      <div
        className="relative w-full animate-scaleIn p-6"
        style={{
          maxWidth: 420,
          background: 'var(--bg-card)',
          border: '1px solid rgba(239,68,68,0.1)',
          borderRadius: 20,
          boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        }}
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="flex items-center justify-center rounded-2xl mb-4"
            style={{
              width: 56, height: 56,
              background: 'rgba(239, 68, 68, 0.1)',
              boxShadow: '0 0 24px rgba(239,68,68,0.1)',
            }}
          >
            <AlertTriangle size={26} style={{ color: 'var(--danger)' }} />
          </div>

          <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, fontFamily: 'Poppins, sans-serif' }}>
            {title || 'Confirm Delete'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
            {message || 'Are you sure you want to delete this item? This action cannot be undone.'}
          </p>

          <div className="flex gap-3 mt-6 w-full">
            <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button
              onClick={() => { onConfirm(); onClose(); }}
              className="btn-danger flex-1 justify-center"
              style={{ padding: '10px 20px' }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
