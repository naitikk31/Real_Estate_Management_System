import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#F59E0B', accentBg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)', text: '#f5f0e8', muted: '#7a8da0', card: 'rgba(15,25,35,0.7)' };
const cols = [
  { key: 'visit_id', label: '#', render: v => `#${v}` },
  { key: 'location', label: 'Property', primary: true },
  { key: 'customer_name', label: 'Customer' },
  { key: 'visit_date', label: 'Date', primary: true, render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function AgentVisits() {
  return <PortalDataPage title="Visit Schedule" subtitle="All property visits related to your listings." endpoint="/visits" columns={cols} emptyIcon="📅" emptyText="No visits scheduled yet." theme={T} />;
}
