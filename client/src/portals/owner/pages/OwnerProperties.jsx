import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#B8A04A', accentBg: 'rgba(184,160,74,0.06)', border: 'rgba(184,160,74,0.15)', text: '#F2EDD5', muted: '#6B7D6E', card: 'rgba(10,18,12,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'property_id', label: '#', render: v => `#${v}` },
  { key: 'location', label: 'Location', primary: true },
  { key: 'type_name', label: 'Type' },
  { key: 'price', label: 'Listed Price', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'status', label: 'Status', render: v => <span style={{ background: v === 'Available' ? 'rgba(16,185,129,0.12)' : v === 'Sold' ? 'rgba(239,68,68,0.12)' : 'rgba(184,160,74,0.12)', color: v === 'Available' ? '#10b981' : v === 'Sold' ? '#ef4444' : T.accent, borderRadius: 6, padding: '3px 8px', fontSize: 12 }}>{v}</span> },
];
export default function OwnerProperties() {
  return <PortalDataPage title="My Properties" subtitle="All properties that you currently own." endpoint="/properties" columns={cols} emptyIcon="🏡" emptyText="No properties found under your ownership." theme={T} />;
}
