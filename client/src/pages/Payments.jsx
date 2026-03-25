import { useState, useEffect } from 'react';
import { CreditCard, Plus, Search, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [editing, setEditing] = useState(null);
  const initForm = { payment_id:'', transaction_id:'', amount:'', payment_date:'', payment_mode:'Bank Transfer' };
  const [form, setForm] = useState(initForm);

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    try {
      const [a,b] = await Promise.all([api.get('/payments'), api.get('/transactions')]);
      setPayments(a.data.data||[]); setTransactions(b.data.data||[]);
    } catch(e){ toast.error('Failed to fetch data'); } finally { setLoading(false); }
  };
  const filtered = payments.filter(p => p.customer_name?.toLowerCase().includes(search.toLowerCase()) || p.property_location?.toLowerCase().includes(search.toLowerCase()) || p.payment_mode?.toLowerCase().includes(search.toLowerCase()));
  const fmt = v => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(v);
  const openCreate = () => { setEditing(null); setForm(initForm); setModalOpen(true); };
  const openEdit = p => { setEditing(p.payment_id); setForm({...p, payment_date:p.payment_date?.split('T')[0]||''}); setModalOpen(true); };
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if(editing){ await api.put(`/payments/${editing}`,form); toast.success('Updated'); }
      else{ await api.post('/payments',form); toast.success('Created'); }
      setModalOpen(false); fetchAll();
    } catch(err){ toast.error(err.response?.data?.message||'Failed'); }
  };
  const handleDelete = async id => { try{ await api.delete(`/payments/${id}`); toast.success('Deleted'); fetchAll(); }catch(e){ toast.error('Failed'); }};

  const getModeBadge = mode => {
    const colors = { 'Bank Transfer':'rgba(99,102,241,0.15)', 'Cheque':'rgba(245,158,11,0.15)', 'Online':'rgba(34,197,94,0.15)', 'Cash':'rgba(244,63,94,0.15)' };
    const textColors = { 'Bank Transfer':'#818cf8', 'Cheque':'#fbbf24', 'Online':'#4ade80', 'Cash':'#fb7185' };
    return <span style={{background:colors[mode]||colors['Online'],color:textColors[mode]||textColors['Online'],padding:'4px 10px',borderRadius:20,fontSize:12,fontWeight:600}}>{mode}</span>;
  };

  if(loading) return <LoadingSpinner/>;
  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Payments</h1><p className="page-subtitle">Track all payment records</p></div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18}/> Add Payment</button>
      </div>
      <div className="mb-6 relative max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{color:'var(--text-muted)'}}/>
        <input type="text" className="form-input" style={{paddingLeft:40}} placeholder="Search payments..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      {filtered.length===0 ? <EmptyState message="No payments found" icon={CreditCard}/> : (
        <div className="glass-card overflow-hidden"><div className="overflow-x-auto">
          <table className="data-table"><thead><tr><th>ID</th><th>Transaction</th><th>Customer</th><th>Property</th><th>Amount</th><th>Mode</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>{filtered.map(p=>(
            <tr key={p.payment_id}>
              <td>#{p.payment_id}</td>
              <td>TXN #{p.transaction_id}</td>
              <td style={{fontWeight:500}}>{p.customer_name||'N/A'}</td>
              <td>{p.property_location||'N/A'}</td>
              <td style={{fontWeight:600,color:'var(--accent-primary)'}}>{fmt(p.amount)}</td>
              <td>{getModeBadge(p.payment_mode)}</td>
              <td style={{color:'var(--text-secondary)'}}>{new Date(p.payment_date).toLocaleDateString('en-IN')}</td>
              <td><div className="flex gap-2"><button onClick={()=>openEdit(p)} className="btn-secondary btn-sm"><Edit size={14}/></button><button onClick={()=>setDeleteDialog({open:true,id:p.payment_id})} className="btn-danger btn-sm"><Trash2 size={14}/></button></div></td>
            </tr>))}</tbody></table>
        </div></div>
      )}
      <Modal isOpen={modalOpen} onClose={()=>setModalOpen(false)} title={editing?'Edit Payment':'Add Payment'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editing&&<div><label className="form-label">Payment ID</label><input type="number" className="form-input" value={form.payment_id} onChange={e=>setForm({...form,payment_id:e.target.value})} required/></div>}
          <div><label className="form-label">Transaction</label><select className="form-select" value={form.transaction_id} onChange={e=>setForm({...form,transaction_id:e.target.value})} required><option value="">Select</option>{transactions.map(t=><option key={t.transaction_id} value={t.transaction_id}>TXN #{t.transaction_id} - {t.customer_name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Amount (₹)</label><input type="number" className="form-input" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required/></div>
            <div><label className="form-label">Date</label><input type="date" className="form-input" value={form.payment_date} onChange={e=>setForm({...form,payment_date:e.target.value})} required/></div>
          </div>
          <div><label className="form-label">Payment Mode</label><select className="form-select" value={form.payment_mode} onChange={e=>setForm({...form,payment_mode:e.target.value})}><option>Bank Transfer</option><option>Cheque</option><option>Online</option><option>Cash</option><option>UPI</option></select></div>
          <div className="flex gap-3 pt-2"><button type="button" onClick={()=>setModalOpen(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1 justify-center">{editing?'Update':'Create'}</button></div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteDialog.open} onClose={()=>setDeleteDialog({open:false,id:null})} onConfirm={()=>handleDelete(deleteDialog.id)}/>
    </div>
  );
}
