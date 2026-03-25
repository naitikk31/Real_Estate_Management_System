// ===========================
// Property Owners Page — Premium Design
// ===========================

import { useState, useEffect } from 'react';
import { Home, Plus, Search, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useUndoDelete from '../hooks/useUndoDelete';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Owners() {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ owner_id: '', name: '', phone: '', email: '' });

  const triggerDelete = useUndoDelete();

  useEffect(() => { fetchOwners(); }, []);

  const fetchOwners = async () => {
    try {
      const { data } = await api.get('/owners');
      if (data.success) setOwners(data.data);
    } catch (error) { toast.error('Failed to fetch owners'); }
    finally { setLoading(false); }
  };

  const filtered = owners.filter(o =>
    o.name?.toLowerCase().includes(search.toLowerCase()) ||
    o.email?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => { setEditing(null); setForm({ owner_id: '', name: '', phone: '', email: '' }); setModalOpen(true); };
  const openEdit = (owner) => { setEditing(owner.owner_id); setForm({ ...owner }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/owners/${editing}`, form); toast.success('Owner updated'); }
      else { await api.post('/owners', form); toast.success('Owner created'); }
      setModalOpen(false); fetchOwners();
    } catch (error) { toast.error(error.response?.data?.message || 'Operation failed'); }
  };

  const handleDelete = (id) => {
    setDeleteDialog({ open: false, id: null });
    triggerDelete({
      id,
      itemName: 'Owner',
      apiCall: async (id) => await api.delete(`/owners/${id}`),
      onOptimisticRemove: (id) => setOwners(prev => prev.filter(c => c.owner_id !== id)),
      onUndo: () => fetchOwners()
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Property Owners</h1>
          <p className="page-subtitle">Manage property owner records</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Add Owner</button>
      </div>

      <div className="mb-6 relative max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
        <input type="text" className="form-input" style={{ paddingLeft: 42 }}
          placeholder="Search owners..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="No owners found" icon={Home} />
      ) : (
        <div className="glass-card overflow-hidden animate-fadeIn">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.owner_id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{o.owner_id}</td>
                    <td style={{ fontWeight: 500 }}>{o.name}</td>
                    <td>{o.phone}</td>
                    <td style={{ color: 'var(--accent-primary)' }}>{o.email}</td>
                    <td>
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(o)} className="btn-secondary btn-sm"><Edit size={14} /></button>
                        <button onClick={() => setDeleteDialog({ open: true, id: o.owner_id })} className="btn-danger btn-sm"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Owner' : 'Add Owner'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing && (
            <div>
              <label className="form-label">Owner ID</label>
              <input type="number" className="form-input" placeholder="e.g. 4"
                value={form.owner_id} onChange={(e) => setForm({ ...form, owner_id: e.target.value })} required />
            </div>
          )}
          <div>
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="Owner name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Phone</label>
              <input type="text" className="form-input" placeholder="Phone"
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="Email"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">{editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, id: null })}
        onConfirm={() => handleDelete(deleteDialog.id)} title="Delete Owner"
        message="Are you sure? Properties owned by this person may be affected." />
    </div>
  );
}
