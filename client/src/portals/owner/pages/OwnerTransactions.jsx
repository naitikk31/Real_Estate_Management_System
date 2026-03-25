import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#B8A04A', accentBg: 'rgba(184,160,74,0.06)', border: 'rgba(184,160,74,0.15)', text: '#F2EDD5', muted: '#6B7D6E', card: 'rgba(10,18,12,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'transaction_id', label: '#', render: v => `#${v}` },
  { key: 'property_location', label: 'Property', primary: true },
  { key: 'transaction_type', label: 'Type', render: v => <span style={{ background: v === 'Sale' ? 'rgba(16,185,129,0.12)' : 'rgba(184,160,74,0.12)', color: v === 'Sale' ? '#10b981' : T.accent, borderRadius: 6, padding: '3px 8px', fontSize: 12 }}>{v}</span> },
  { key: 'final_price', label: 'Revenue', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'transaction_date', label: 'Date', render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function OwnerTransactions() {
  return <PortalDataPage title="Transactions" subtitle="Revenue from sales and rentals of your properties." endpoint="/transactions" columns={cols} emptyIcon="📊" emptyText="No transactions yet." theme={T} />;
}
