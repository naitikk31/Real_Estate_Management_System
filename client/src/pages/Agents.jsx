// ===========================
// Agents Management Page — Premium Design
// ===========================

import { useState, useEffect } from 'react';
import { UserCheck, Plus, Search, Edit, Trash2, Percent } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useUndoDelete from '../hooks/useUndoDelete';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ agent_id: '', name: '', phone: '', email: '', commission_rate: '' });

  const triggerDelete = useUndoDelete();

  useEffect(() => { fetchAgents(); }, []);

  const fetchAgents = async () => {
    try {
      const { data } = await api.get('/agents');
      if (data.success) setAgents(data.data);
    } catch (error) { toast.error('Failed to fetch agents'); }
    finally { setLoading(false); }
  };

  const filtered = agents.filter(a =>
    a.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.email?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => { setEditing(null); setForm({ agent_id: '', name: '', phone: '', email: '', commission_rate: '' }); setModalOpen(true); };
  const openEdit = (agent) => { setEditing(agent.agent_id); setForm({ ...agent }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/agents/${editing}`, form); toast.success('Agent updated'); }
      else { await api.post('/agents', form); toast.success('Agent created'); }
      setModalOpen(false); fetchAgents();
    } catch (error) { toast.error(error.response?.data?.message || 'Operation failed'); }
  };

  const handleDelete = (id) => {
    setDeleteDialog({ open: false, id: null });
    triggerDelete({
      id,
      itemName: 'Agent',
      apiCall: async (id) => await api.delete(`/agents/${id}`),
      onOptimisticRemove: (id) => setAgents(prev => prev.filter(c => c.agent_id !== id)),
      onUndo: () => fetchAgents()
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Agents</h1>
          <p className="page-subtitle">Manage your real estate agents</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Add Agent</button>
      </div>

      <div className="mb-6 relative max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
        <input type="text" className="form-input" style={{ paddingLeft: 42 }}
          placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="No agents found" icon={UserCheck} />
      ) : (
        <div className="glass-card overflow-hidden animate-fadeIn">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Commission Rate</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.agent_id}>
                    <td style={{ color: 'var(--text-muted)' }}>#{a.agent_id}</td>
                    <td style={{ fontWeight: 500 }}>{a.name}</td>
                    <td>{a.phone}</td>
                    <td style={{ color: 'var(--accent-primary)' }}>{a.email}</td>
                    <td>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg"
                        style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24', fontSize: 13, fontWeight: 600, border: '1px solid rgba(245,158,11,0.15)' }}>
                        <Percent size={13} /> {a.commission_rate}%
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(a)} className="btn-secondary btn-sm"><Edit size={14} /></button>
                        <button onClick={() => setDeleteDialog({ open: true, id: a.agent_id })} className="btn-danger btn-sm"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Agent' : 'Add Agent'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing && (
            <div>
              <label className="form-label">Agent ID</label>
              <input type="number" className="form-input" placeholder="e.g. 4"
                value={form.agent_id} onChange={(e) => setForm({ ...form, agent_id: e.target.value })} required />
            </div>
          )}
          <div>
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="Agent name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Phone</label>
              <input type="text" className="form-input" placeholder="Phone number"
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="Email"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="form-label">Commission Rate (%)</label>
            <input type="number" step="0.01" className="form-input" placeholder="e.g. 3.50"
              value={form.commission_rate} onChange={(e) => setForm({ ...form, commission_rate: e.target.value })} required />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">{editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, id: null })}
        onConfirm={() => handleDelete(deleteDialog.id)} title="Delete Agent"
        message="Are you sure? Properties assigned to this agent may be affected." />
    </div>
  );
}
