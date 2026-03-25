// ===========================
// Confirm Dialog Component
// Delete confirmation modal with warning styling
// ===========================

import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Dialog */}
      <div
        className="relative w-full animate-scaleIn p-6"
        style={{
          maxWidth: 420,
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 16,
        }}
      >
        <div className="flex flex-col items-center text-center">
          {/* Warning Icon */}
          <div
            className="flex items-center justify-center rounded-full mb-4"
            style={{
              width: 56, height: 56,
              background: 'rgba(239, 68, 68, 0.15)',
            }}
          >
            <AlertTriangle size={28} style={{ color: 'var(--danger)' }} />
          </div>

          <h3 className="text-lg font-semibold mb-2">{title || 'Confirm Delete'}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
            {message || 'Are you sure you want to delete this item? This action cannot be undone.'}
          </p>

          {/* Actions */}
          <div className="flex gap-3 mt-6 w-full">
            <button onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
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
