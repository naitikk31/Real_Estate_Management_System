import { useState, useEffect } from 'react';
import { ArrowLeftRight, Plus, Search, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useUndoDelete from '../hooks/useUndoDelete';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [properties, setProperties] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const initForm = { transaction_id:'', property_id:'', customer_id:'', agent_id:'', transaction_date:'', transaction_type:'Sale', final_price:'' };
  const [form, setForm] = useState(initForm);
  const triggerDelete = useUndoDelete();

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    try {
      const [a,b,c,d] = await Promise.all([api.get('/transactions'),api.get('/properties'),api.get('/customers'),api.get('/agents')]);
      setTransactions(a.data.data||[]); setProperties(b.data.data||[]); setCustomers(c.data.data||[]); setAgents(d.data.data||[]);
    } catch(e){ toast.error('Failed to fetch data'); } finally { setLoading(false); }
  };
  const filtered = transactions.filter(t => t.customer_name?.toLowerCase().includes(search.toLowerCase()) || t.property_location?.toLowerCase().includes(search.toLowerCase()));
  const fmt = v => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(v);
  const openCreate = () => { setEditing(null); setForm(initForm); setModalOpen(true); };
  const openEdit = t => { setEditing(t.transaction_id); setForm({...t, transaction_date:t.transaction_date?.split('T')[0]||''}); setModalOpen(true); };
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if(editing){ await api.put(`/transactions/${editing}`,form); toast.success('Updated'); }
      else{ await api.post('/transactions',form); toast.success('Created'); }
      setModalOpen(false); fetchAll();
    } catch(err){ toast.error(err.response?.data?.message||'Failed'); }
  };
  const handleDelete = (id) => {
    setDeleteDialog({ open: false, id: null });
    triggerDelete({
      id,
      itemName: 'Transaction',
      apiCall: async (id) => await api.delete(`/transactions/${id}`),
      onOptimisticRemove: (id) => setTransactions(prev => prev.filter(t => t.transaction_id !== id)),
      onUndo: () => fetchAll()
    });
  };

  if(loading) return <LoadingSpinner/>;
  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Transactions</h1><p className="page-subtitle">Track all property transactions</p></div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18}/> Add Transaction</button>
      </div>
      <div className="mb-6 relative max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{color:'var(--text-muted)'}}/> 
        <input type="text" className="form-input" style={{paddingLeft:42}} placeholder="Search by customer or property..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {filtered.length===0 ? <EmptyState message="No transactions found" icon={ArrowLeftRight}/> : (
        <div className="glass-card overflow-hidden animate-fadeIn"><div className="overflow-x-auto">
          <table className="data-table"><thead><tr><th>ID</th><th>Customer</th><th>Property</th><th>Agent</th><th>Type</th><th>Price</th><th>Commission</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(t=>(
            <tr key={t.transaction_id}>
              <td style={{color:'var(--text-muted)'}}>#{t.transaction_id}</td>
              <td style={{fontWeight:500}}>{t.customer_name}</td>
              <td style={{color:'var(--text-secondary)'}}>{t.property_location}</td>
              <td>{t.agent_name}</td>
              <td><span className={`badge ${t.transaction_type==='Sale'?'badge-sold':'badge-rented'}`}>{t.transaction_type}</span></td>
              <td style={{fontWeight:600,color:'var(--accent-primary)'}}>{fmt(t.final_price)}</td>
              <td><span style={{background:'rgba(16,185,129,0.1)',color:'#34d399',fontSize:13,fontWeight:600,padding:'4px 10px',borderRadius:8,border:'1px solid rgba(16,185,129,0.15)'}}>{fmt(t.agent_commission||0)}</span></td>
              <td style={{color:'var(--text-secondary)'}}>{new Date(t.transaction_date).toLocaleDateString('en-IN')}</td>
              <td><div className="flex gap-2"><button onClick={()=>openEdit(t)} className="btn-secondary btn-sm"><Edit size={14}/></button><button onClick={()=>setDeleteDialog({open:true,id:t.transaction_id})} className="btn-danger btn-sm"><Trash2 size={14}/></button></div></td>
            </tr>))}</tbody></table>
        </div></div>
      )}
      <Modal isOpen={modalOpen} onClose={()=>setModalOpen(false)} title={editing?'Edit Transaction':'Add Transaction'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing&&<div><label className="form-label">Transaction ID</label><input type="number" className="form-input" value={form.transaction_id} onChange={e=>setForm({...form,transaction_id:e.target.value})} required/></div>}
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Property</label><select className="form-select" value={form.property_id} onChange={e=>setForm({...form,property_id:e.target.value})} required><option value="">Select</option>{properties.map(p=><option key={p.property_id} value={p.property_id}>{p.location}</option>)}</select></div>
            <div><label className="form-label">Customer</label><select className="form-select" value={form.customer_id} onChange={e=>setForm({...form,customer_id:e.target.value})} required><option value="">Select</option>{customers.map(c=><option key={c.customer_id} value={c.customer_id}>{c.name}</option>)}</select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Agent</label><select className="form-select" value={form.agent_id} onChange={e=>setForm({...form,agent_id:e.target.value})} required><option value="">Select</option>{agents.map(a=><option key={a.agent_id} value={a.agent_id}>{a.name} ({a.commission_rate}%)</option>)}</select></div>
            <div><label className="form-label">Type</label><select className="form-select" value={form.transaction_type} onChange={e=>setForm({...form,transaction_type:e.target.value})}><option value="Sale">Sale</option><option value="Rent">Rent</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Date</label><input type="date" className="form-input" value={form.transaction_date} onChange={e=>setForm({...form,transaction_date:e.target.value})} required/></div>
            <div><label className="form-label">Final Price (₹)</label><input type="number" className="form-input" value={form.final_price} onChange={e=>setForm({...form,final_price:e.target.value})} required/></div>
          </div>
          <div className="flex gap-3 pt-2"><button type="button" onClick={()=>setModalOpen(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1 justify-center">{editing?'Update':'Create'}</button></div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteDialog.open} onClose={()=>setDeleteDialog({open:false,id:null})} onConfirm={()=>handleDelete(deleteDialog.id)}/>
    </div>
  );
}
