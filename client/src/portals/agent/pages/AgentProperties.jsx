import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#F59E0B', accentBg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)', text: '#f5f0e8', muted: '#7a8da0', card: 'rgba(15,25,35,0.7)' };
const fmt = (v) => { if (!v) return '₹0'; if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`; if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`; return `₹${Number(v).toLocaleString('en-IN')}`; };
const cols = [
  { key: 'property_id', label: '#', render: v => `#${v}` },
  { key: 'location', label: 'Location', primary: true },
  { key: 'type_name', label: 'Type' },
  { key: 'price', label: 'Price', primary: true, render: v => <span style={{ color: T.accent, fontWeight: 600 }}>{fmt(v)}</span> },
  { key: 'status', label: 'Status', render: v => <span style={{ background: v === 'Available' ? 'rgba(16,185,129,0.15)' : v === 'Sold' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)', color: v === 'Available' ? '#10b981' : v === 'Sold' ? '#ef4444' : '#f59e0b', borderRadius: 6, padding: '3px 8px', fontSize: 12 }}>{v}</span> },
];
export default function AgentProperties() {
  return <PortalDataPage title="My Listings" subtitle="Properties currently assigned to you." endpoint="/properties" columns={cols} emptyIcon="🏠" emptyText="No listings assigned yet." theme={T} />;
}
