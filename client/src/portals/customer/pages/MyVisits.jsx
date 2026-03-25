import PortalDataPage from '../../shared/PortalDataPage';
const T = { accent: '#00b4d8', accentBg: 'rgba(0,180,216,0.06)', border: 'rgba(0,180,216,0.15)', text: '#f0faf8', muted: '#7a9ea8', card: 'rgba(10,28,38,0.7)' };
const cols = [
  { key: 'visit_id', label: '#', render: (v) => `#${v}` },
  { key: 'location', label: 'Property', primary: true },
  { key: 'visit_date', label: 'Visit Date', primary: true, render: (v) => new Date(v).toLocaleDateString('en-IN') },
];
export default function MyVisits() {
  return <PortalDataPage title="My Visits" subtitle="Your scheduled and past property viewings." endpoint="/visits" columns={cols} emptyIcon="📅" emptyText="No visits scheduled yet." theme={T} />;
}
