import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#F59E0B', accentBg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)', text: '#f5f0e8', muted: '#7a8da0', card: 'rgba(15,25,35,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'transaction_id', label: '#', render: v => `#${v}` },
  { key: 'property_location', label: 'Property', primary: true },
  { key: 'transaction_type', label: 'Type', render: v => <span style={{ background: v === 'Sale' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)', color: v === 'Sale' ? '#10b981' : T.accent, borderRadius: 6, padding: '3px 8px', fontSize: 12 }}>{v}</span> },
  { key: 'final_price', label: 'Value', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'transaction_date', label: 'Date', render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function AgentTransactions() {
  return <PortalDataPage title="My Deals" subtitle="All transactions you have been part of." endpoint="/transactions" columns={cols} emptyIcon="🤝" emptyText="No deals closed yet." theme={T} />;
}
