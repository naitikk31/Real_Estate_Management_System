import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#B8A04A', accentBg: 'rgba(184,160,74,0.06)', border: 'rgba(184,160,74,0.15)', text: '#F2EDD5', muted: '#6B7D6E', card: 'rgba(10,18,12,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'payment_id', label: '#', render: v => `#${v}` },
  { key: 'amount', label: 'Amount Received', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'payment_mode', label: 'Mode', primary: true },
  { key: 'payment_date', label: 'Date', render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function OwnerPayments() {
  return <PortalDataPage title="Income" subtitle="Payments received from property sales and rentals." endpoint="/payments" columns={cols} emptyIcon="💰" emptyText="No income recorded yet." theme={T} />;
}
