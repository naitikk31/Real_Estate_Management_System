import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#00b4d8', accentBg: 'rgba(0,180,216,0.06)', border: 'rgba(0,180,216,0.15)', text: '#f0faf8', muted: '#7a9ea8', card: 'rgba(10,28,38,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'transaction_id', label: '#', render: (v) => `#${v}` },
  { key: 'property_location', label: 'Property', primary: true },
  { key: 'transaction_type', label: 'Type', render: (v) => <span style={{ background: v === 'Sale' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)', color: v === 'Sale' ? '#10b981' : '#f59e0b', borderRadius: 6, padding: '3px 8px', fontSize: 12 }}>{v}</span> },
  { key: 'final_price', label: 'Amount', primary: true, render: (v) => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'transaction_date', label: 'Date', render: (v) => new Date(v).toLocaleDateString('en-IN') },
];
export default function MyTransactions() {
  return <PortalDataPage title="My Transactions" subtitle="Your property purchases and rental history." endpoint="/transactions" columns={cols} emptyIcon="📋" emptyText="No transactions yet. Browse properties to get started." theme={T} />;
}
