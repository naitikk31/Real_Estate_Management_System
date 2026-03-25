// Shared portal data table component — themed per role
import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function PortalDataPage({ title, subtitle, endpoint, columns, emptyIcon = '📋', emptyText = 'No records found', theme }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(endpoint).then(({ data }) => {
      if (data.success) setRows(data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [endpoint]);

  const accentBg = theme?.accentBg || 'rgba(0,180,216,0.08)';
  const border = theme?.border || 'rgba(0,180,216,0.15)';
  const accent = theme?.accent || '#00b4d8';
  const text = theme?.text || '#f0faf8';
  const muted = theme?.muted || '#7a9ea8';
  const card = theme?.card || 'rgba(10,28,38,0.7)';

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6, fontFamily: 'Cormorant Garamond, serif', color: text }}>{title}</h1>
        {subtitle && <p style={{ color: muted, fontSize: 14 }}>{subtitle}</p>}
      </div>

      <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 18, overflow: 'hidden', backdropFilter: 'blur(16px)' }}>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ height: 52, background: `rgba(255,255,255,0.02)`, margin: 8, borderRadius: 8, animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{emptyIcon}</div>
            <p style={{ color: muted, fontSize: 15 }}>{emptyText}</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {columns.map(col => (
                    <th key={col.key} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: muted, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: `1px solid ${border}` }}>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: `1px solid ${border}`, transition: 'background 0.15s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = accentBg}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    {columns.map(col => (
                      <td key={col.key} style={{ padding: '14px 20px', fontSize: 14,  color: col.primary ? text : muted, fontWeight: col.primary ? 500 : 400 }}>
                        {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
