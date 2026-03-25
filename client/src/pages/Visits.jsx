import { useState, useEffect } from 'react';
import { CalendarDays, Plus, Search, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useUndoDelete from '../hooks/useUndoDelete';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Visits() {
  const [visits, setVisits] = useState([]);
  const [properties, setProperties] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const initForm = { visit_id:'', property_id:'', customer_id:'', visit_date:'' };
  const [form, setForm] = useState(initForm);
  const triggerDelete = useUndoDelete();

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    try {
      const [a,b,c] = await Promise.all([api.get('/visits'),api.get('/properties'),api.get('/customers')]);
      setVisits(a.data.data||[]); setProperties(b.data.data||[]); setCustomers(c.data.data||[]);
    } catch(e){ toast.error('Failed to fetch data'); } finally { setLoading(false); }
  };
  const filtered = visits.filter(v => v.customer_name?.toLowerCase().includes(search.toLowerCase()) || v.property_location?.toLowerCase().includes(search.toLowerCase()));
  const openCreate = () => { setEditing(null); setForm(initForm); setModalOpen(true); };
  const openEdit = v => { setEditing(v.visit_id); setForm({...v,visit_date:v.visit_date?.split('T')[0]||''}); setModalOpen(true); };
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if(editing){ await api.put(`/visits/${editing}`,form); toast.success('Updated'); }
      else{ await api.post('/visits',form); toast.success('Scheduled'); }
      setModalOpen(false); fetchAll();
    } catch(err){ toast.error(err.response?.data?.message||'Failed'); }
  };
  const handleDelete = (id) => {
    setDeleteDialog({ open: false, id: null });
    triggerDelete({
      id,
      itemName: 'Visit',
      apiCall: async (id) => await api.delete(`/visits/${id}`),
      onOptimisticRemove: (id) => setVisits(prev => prev.filter(v => v.visit_id !== id)),
      onUndo: () => fetchAll()
    });
  };

  if(loading) return <LoadingSpinner/>;
  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Property Visits</h1><p className="page-subtitle">Schedule and manage property visits</p></div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18}/> Schedule Visit</button>
      </div>
      <div className="mb-6 relative max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{color:'var(--text-muted)'}}/> 
        <input type="text" className="form-input" style={{paddingLeft:42}} placeholder="Search visits..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {filtered.length===0 ? <EmptyState message="No visits scheduled" icon={CalendarDays}/> : (
        <div className="glass-card overflow-hidden animate-fadeIn"><div className="overflow-x-auto">
          <table className="data-table"><thead><tr><th>ID</th><th>Customer</th><th>Phone</th><th>Property</th><th>Status</th><th>Visit Date</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(v=>(
            <tr key={v.visit_id}>
              <td style={{color:'var(--text-muted)'}}>#{v.visit_id}</td>
              <td style={{fontWeight:500}}>{v.customer_name}</td>
              <td>{v.customer_phone}</td>
              <td style={{color:'var(--text-secondary)'}}>{v.property_location}</td>
              <td>{v.property_status&&<span className={`badge ${v.property_status==='Available'?'badge-available':v.property_status==='Sold'?'badge-sold':'badge-rented'}`}>{v.property_status}</span>}</td>
              <td>
                <div className="flex items-center gap-2">
                  <CalendarDays size={14} style={{color:'var(--accent-primary)'}}/>
                  <span>{new Date(v.visit_date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</span>
                </div>
              </td>
              <td><div className="flex gap-2"><button onClick={()=>openEdit(v)} className="btn-secondary btn-sm"><Edit size={14}/></button><button onClick={()=>setDeleteDialog({open:true,id:v.visit_id})} className="btn-danger btn-sm"><Trash2 size={14}/></button></div></td>
            </tr>))}</tbody></table>
        </div></div>
      )}
      <Modal isOpen={modalOpen} onClose={()=>setModalOpen(false)} title={editing?'Edit Visit':'Schedule Visit'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing&&<div><label className="form-label">Visit ID</label><input type="number" className="form-input" value={form.visit_id} onChange={e=>setForm({...form,visit_id:e.target.value})} required/></div>}
          <div><label className="form-label">Property</label><select className="form-select" value={form.property_id} onChange={e=>setForm({...form,property_id:e.target.value})} required><option value="">Select Property</option>{properties.map(p=><option key={p.property_id} value={p.property_id}>{p.location} ({p.status})</option>)}</select></div>
          <div><label className="form-label">Customer</label><select className="form-select" value={form.customer_id} onChange={e=>setForm({...form,customer_id:e.target.value})} required><option value="">Select Customer</option>{customers.map(c=><option key={c.customer_id} value={c.customer_id}>{c.name}</option>)}</select></div>
          <div><label className="form-label">Visit Date</label><input type="date" className="form-input" value={form.visit_date} onChange={e=>setForm({...form,visit_date:e.target.value})} required/></div>
          <div className="flex gap-3 pt-2"><button type="button" onClick={()=>setModalOpen(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1 justify-center">{editing?'Update':'Schedule'}</button></div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteDialog.open} onClose={()=>setDeleteDialog({open:false,id:null})} onConfirm={()=>handleDelete(deleteDialog.id)}/>
    </div>
  );
}
