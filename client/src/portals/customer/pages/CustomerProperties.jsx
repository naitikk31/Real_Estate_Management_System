// Customer Properties — Property browsing with rich cards
import { useState, useEffect } from 'react';
import { MapPin, IndianRupee, Tag, Search, Filter } from 'lucide-react';
import api from '../../../services/api';

const C = { accent: '#00b4d8', accentBg: 'rgba(0,180,216,0.08)', border: 'rgba(0,180,216,0.15)', text: '#f0faf8', muted: '#7a9ea8', card: 'rgba(10,28,38,0.7)' };

function PropertyCard({ property }) {
  const statusColor = property.status === 'Available' ? '#10b981' : property.status === 'Sold' ? '#ef4444' : '#f59e0b';
  const fmt = (v) => {
    if (!v) return '₹0';
    if (v >= 10000000) return `₹${(v/10000000).toFixed(1)}Cr`;
    if (v >= 100000) return `₹${(v/100000).toFixed(1)}L`;
    return `₹${Number(v).toLocaleString('en-IN')}`;
  };

  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, overflow: 'hidden', transition: 'all 0.3s ease', backdropFilter: 'blur(16px)' }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,180,216,0.15)`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Card Image Placeholder */}
      <div style={{ height: 160, background: `linear-gradient(135deg, rgba(0,119,182,0.2), rgba(0,180,216,0.1))`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ fontSize: 48 }}>🏠</div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: statusColor, color: 'white', borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 600 }}>
          {property.status}
        </div>
        <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: 8, padding: '4px 10px', fontSize: 11, backdropFilter: 'blur(8px)' }}>
          {property.type_name || 'Property'}
        </div>
      </div>

      {/* Card Content */}
      <div style={{ padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <MapPin size={14} color={C.accent} />
          <p style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{property.location}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <p style={{ fontSize: 20, fontWeight: 700, color: C.accent }}>{fmt(property.price)}</p>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 14, paddingTop: 12, display: 'flex', gap: 8 }}>
          <span style={{ background: C.accentBg, color: C.accent, border: `1px solid ${C.border}`, borderRadius: 8, padding: '4px 10px', fontSize: 12 }}>
            ID #{property.property_id}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CustomerProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/properties').then(({ data }) => {
      if (data.success) setProperties(data.data);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = properties.filter(p =>
    p.location?.toLowerCase().includes(search.toLowerCase()) ||
    p.type_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6, fontFamily: 'Cormorant Garamond, serif' }}>Browse Listings</h1>
        <p style={{ color: C.muted }}>Explore available properties and find your perfect home.</p>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 28, maxWidth: 400 }}>
        <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: C.muted }} />
        <input
          value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by location or type..."
          style={{ width: '100%', padding: '12px 16px 12px 42px', background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, color: C.text, fontSize: 14, fontFamily: 'Outfit, sans-serif', outline: 'none' }}
          onFocus={(e) => e.target.style.borderColor = C.accent}
          onBlur={(e) => e.target.style.borderColor = C.border}
        />
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 280, borderRadius: 18, background: 'rgba(0,180,216,0.04)', animation: 'pulse 1.5s infinite' }} />)}
        </div>
      ) : (
        <>
          <p style={{ color: C.muted, fontSize: 13, marginBottom: 16 }}>{filtered.length} properties found</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
            {filtered.map(p => <PropertyCard key={p.property_id} property={p} />)}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ color: C.muted, fontSize: 16 }}>No properties match your search.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
