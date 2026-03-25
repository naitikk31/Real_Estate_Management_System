import { useRef, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function useUndoDelete() {
  const timeouts = useRef({});

  // Cleanup on unmount - we don't clear timeouts so that any pending 
  // deletions will still trigger the api call even if user navigates away
  useEffect(() => {
    return () => {
      // Intentionally leaving timeouts active
    };
  }, []);

  const triggerDelete = useCallback(({ id, itemName, apiCall, onOptimisticRemove, onUndo }) => {
    // 1. Optimistic remove
    onOptimisticRemove(id);

    // 2. Show Undo Toast
    toast((t) => (
      <div className="flex items-center justify-between w-full gap-4">
        <span>{itemName} deleted.</span>
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            clearTimeout(timeouts.current[id]);
            delete timeouts.current[id];
            toast.dismiss(t.id);
            if (onUndo) onUndo();
            toast.success('Action undone', { id: `undo-${id}` });
          }}
          style={{ 
            background: 'var(--bg-hover)', border: '1px solid var(--border-color)', 
            padding: '4px 10px', borderRadius: '8px', fontSize: '12px', 
            fontWeight: 600, cursor: 'pointer', color: 'var(--accent-primary)',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--bg-card-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--bg-hover)'}
        >
          UNDO
        </button>
      </div>
    ), { 
      id: `delete-${id}`, 
      duration: 5000 
    });

    // 3. Actually delete after 5 seconds
    timeouts.current[id] = setTimeout(async () => {
      try {
        await apiCall(id);
      } catch (error) {
        toast.error(`Failed to completely delete ${itemName.toLowerCase()}`);
        if (onUndo) onUndo(); // rollback UI if backend fails
      }
      delete timeouts.current[id];
    }, 5000);

  }, []);

  return triggerDelete;
}
