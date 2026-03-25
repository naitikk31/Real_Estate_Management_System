import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#F59E0B', accentBg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)', text: '#f5f0e8', muted: '#7a8da0', card: 'rgba(15,25,35,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'payment_id', label: '#', render: v => `#${v}` },
  { key: 'amount', label: 'Amount', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'payment_mode', label: 'Mode', primary: true },
  { key: 'payment_date', label: 'Date', render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function AgentPayments() {
  return <PortalDataPage title="Commissions & Payments" subtitle="Payment records linked to your deals." endpoint="/payments" columns={cols} emptyIcon="💰" emptyText="No payments yet." theme={T} />;
}
