import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#00b4d8', accentBg: 'rgba(0,180,216,0.06)', border: 'rgba(0,180,216,0.15)', text: '#f0faf8', muted: '#7a9ea8', card: 'rgba(10,28,38,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'payment_id', label: '#', render: (v) => `#${v}` },
  { key: 'amount', label: 'Amount', primary: true, render: (v) => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'payment_mode', label: 'Mode', primary: true },
  { key: 'payment_date', label: 'Date', render: (v) => new Date(v).toLocaleDateString('en-IN') },
];
export default function MyPayments() {
  return <PortalDataPage title="My Payments" subtitle="All payment records for your deals." endpoint="/payments" columns={cols} emptyIcon="💳" emptyText="No payments yet." theme={T} />;
}
