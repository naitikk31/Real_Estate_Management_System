import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#B8A04A', accentBg: 'rgba(184,160,74,0.06)', border: 'rgba(184,160,74,0.15)', text: '#F2EDD5', muted: '#6B7D6E', card: 'rgba(10,18,12,0.7)' };
const cols = [
  { key: 'visit_id', label: '#', render: v => `#${v}` },
  { key: 'location', label: 'Property', primary: true },
  { key: 'customer_name', label: 'Visitor' },
  { key: 'visit_date', label: 'Date', primary: true, render: v => new Date(v).toLocaleDateString('en-IN') },
];
export default function OwnerVisits() {
  return <PortalDataPage title="Property Visits" subtitle="Visits scheduled for your properties." endpoint="/visits" columns={cols} emptyIcon="📅" emptyText="No visits yet." theme={T} />;
}
