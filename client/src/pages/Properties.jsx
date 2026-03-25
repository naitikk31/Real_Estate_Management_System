// ===========================
// Properties Page — Premium card layout
// ===========================

import { useState, useEffect } from 'react';
import { Building2, Plus, Search, Edit, Trash2, MapPin, Filter, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useUndoDelete from '../hooks/useUndoDelete';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [owners, setOwners] = useState([]);
  const [types, setTypes] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', type_id: '', min_price: '', max_price: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    property_id: '', owner_id: '', type_id: '', agent_id: '',
    location: '', price: '', status: 'Available'
  });

  const triggerDelete = useUndoDelete();

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [propRes, ownerRes, typeRes, agentRes] = await Promise.all([
        api.get('/properties'), api.get('/owners'), api.get('/property-types'), api.get('/agents')
      ]);
      if (propRes.data.success) setProperties(propRes.data.data);
      if (ownerRes.data.success) setOwners(ownerRes.data.data);
      if (typeRes.data.success) setTypes(typeRes.data.data);
      if (agentRes.data.success) setAgents(agentRes.data.data);
    } catch (error) { toast.error('Failed to fetch data'); }
    finally { setLoading(false); }
  };

  const filtered = properties.filter(p => {
    if (search && !p.location?.toLowerCase().includes(search.toLowerCase()) &&
      !p.owner_name?.toLowerCase().includes(search.toLowerCase())) return false;
    if (filters.status && p.status !== filters.status) return false;
    if (filters.type_id && p.type_id !== parseInt(filters.type_id)) return false;
    if (filters.min_price && p.price < parseFloat(filters.min_price)) return false;
    if (filters.max_price && p.price > parseFloat(filters.max_price)) return false;
    return true;
  });

  const clearFilters = () => { setFilters({ status: '', type_id: '', min_price: '', max_price: '' }); setSearch(''); };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ property_id: '', owner_id: '', type_id: '', agent_id: '', location: '', price: '', status: 'Available' });
    setModalOpen(true);
  };

  const openEdit = (prop) => {
    setEditing(prop.property_id);
    setForm({
      property_id: prop.property_id, owner_id: prop.owner_id, type_id: prop.type_id,
      agent_id: prop.agent_id, location: prop.location, price: prop.price, status: prop.status
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/properties/${editing}`, form); toast.success('Property updated'); }
      else { await api.post('/properties', form); toast.success('Property created'); }
      setModalOpen(false); fetchAll();
    } catch (error) { toast.error(error.response?.data?.message || 'Operation failed'); }
  };

  const handleDelete = (id) => {
    setDeleteDialog({ open: false, id: null });
    triggerDelete({
      id,
      itemName: 'Property',
      apiCall: async (id) => await api.delete(`/properties/${id}`),
      onOptimisticRemove: (id) => setProperties(prev => prev.filter(p => p.property_id !== id)),
      onUndo: () => fetchAll()
    });
  };

  const getStatusBadge = (status) => {
    const cls = status === 'Available' ? 'badge-available' : status === 'Sold' ? 'badge-sold' : 'badge-rented';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Properties</h1>
          <p className="page-subtitle">{filtered.length} properties found</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary">
            <Filter size={16} /> Filters
          </button>
          <button onClick={openCreate} className="btn-primary">
            <Plus size={18} /> Add Property
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="mb-6 space-y-4">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input type="text" className="form-input" style={{ paddingLeft: 42 }}
            placeholder="Search by location or owner..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {showFilters && (
          <div className="glass-card p-5 animate-fadeIn">
            <div className="flex items-center justify-between mb-4">
              <h4 style={{ fontSize: 14, fontWeight: 600 }}>Filter Properties</h4>
              <button onClick={clearFilters} className="btn-secondary btn-sm"><X size={14} /> Clear</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="form-label">Status</label>
                <select className="form-select" value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                  <option value="">All Status</option>
                  <option value="Available">Available</option>
                  <option value="Sold">Sold</option>
                  <option value="Rented">Rented</option>
                </select>
              </div>
              <div>
                <label className="form-label">Property Type</label>
                <select className="form-select" value={filters.type_id}
                  onChange={(e) => setFilters({ ...filters, type_id: e.target.value })}>
                  <option value="">All Types</option>
                  {types.map(t => <option key={t.type_id} value={t.type_id}>{t.type_name}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Min Price (₹)</label>
                <input type="number" className="form-input" placeholder="0"
                  value={filters.min_price} onChange={(e) => setFilters({ ...filters, min_price: e.target.value })} />
              </div>
              <div>
                <label className="form-label">Max Price (₹)</label>
                <input type="number" className="form-input" placeholder="Any"
                  value={filters.max_price} onChange={(e) => setFilters({ ...filters, max_price: e.target.value })} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Property Cards */}
      {filtered.length === 0 ? (
        <EmptyState message="No properties match your filters" icon={Building2} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <div
              key={p.property_id}
              className="glass-card overflow-hidden animate-fadeIn"
              style={{ opacity: 0, animationDelay: `${i * 60}ms` }}
            >
              {/* Card Header */}
              <div className="p-4" style={{
                background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(168,85,247,0.05))',
                borderBottom: '1px solid var(--glass-border)'
              }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={14} style={{ color: 'var(--accent-primary)' }} />
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{p.location}</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {p.type_name} • ID #{p.property_id}
                    </p>
                  </div>
                  {getStatusBadge(p.status)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent-primary)' }}>
                    {formatCurrency(p.price)}
                  </span>
                </div>
                <div className="flex justify-between" style={{ fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Owner</span>
                  <span>{p.owner_name || 'N/A'}</span>
                </div>
                <div className="flex justify-between" style={{ fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Agent</span>
                  <span>{p.agent_name || 'N/A'}</span>
                </div>

                <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid var(--glass-border)' }}>
                  <button onClick={() => openEdit(p)} className="btn-secondary btn-sm flex-1 justify-center">
                    <Edit size={14} /> Edit
                  </button>
                  <button onClick={() => setDeleteDialog({ open: true, id: p.property_id })} className="btn-danger btn-sm flex-1 justify-center">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Property' : 'Add Property'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing && (
            <div>
              <label className="form-label">Property ID</label>
              <input type="number" className="form-input" placeholder="e.g. 7"
                value={form.property_id} onChange={(e) => setForm({ ...form, property_id: e.target.value })} required />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Owner</label>
              <select className="form-select" value={form.owner_id}
                onChange={(e) => setForm({ ...form, owner_id: e.target.value })} required>
                <option value="">Select Owner</option>
                {owners.map(o => <option key={o.owner_id} value={o.owner_id}>{o.name}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Property Type</label>
              <select className="form-select" value={form.type_id}
                onChange={(e) => setForm({ ...form, type_id: e.target.value })} required>
                <option value="">Select Type</option>
                {types.map(t => <option key={t.type_id} value={t.type_id}>{t.type_name}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Agent</label>
              <select className="form-select" value={form.agent_id}
                onChange={(e) => setForm({ ...form, agent_id: e.target.value })} required>
                <option value="">Select Agent</option>
                {agents.map(a => <option key={a.agent_id} value={a.agent_id}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
                <option value="Rented">Rented</option>
              </select>
            </div>
          </div>
          <div>
            <label className="form-label">Location</label>
            <input type="text" className="form-input" placeholder="e.g. Bandra, Mumbai"
              value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          </div>
          <div>
            <label className="form-label">Price (₹)</label>
            <input type="number" className="form-input" placeholder="e.g. 8500000"
              value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">{editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, id: null })}
        onConfirm={() => handleDelete(deleteDialog.id)} title="Delete Property"
        message="Are you sure? Related transactions and visits will be affected." />
    </div>
  );
}
