'use client';
import { useState } from 'react';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const PRODUCERS = [
  { id: 'USR-001', name: 'Tales Hack', email: 'talhack@yahoo.com', plan: 'Safra', status: 'Ativo', kyc: 'Aprovado', devices: 2, vcc: '0.037', revenue: 'R$ 199,00', since: '28/04/2026' },
  { id: 'USR-002', name: 'Granja Modelo', email: 'granja@modelo.com', plan: 'Safra', status: 'Ativo', kyc: 'Aprovado', devices: 3, vcc: '0.850', revenue: 'R$ 199,00', since: '26/04/2026' },
  { id: 'USR-003', name: 'Fazenda Verde', email: 'contato@fazendaverde.com', plan: 'Semente', status: 'Ativo', kyc: 'Aprovado', devices: 1, vcc: '0.124', revenue: 'R$ 29,90', since: '25/04/2026' },
  { id: 'USR-004', name: 'Solar RS', email: 'solar@rs.com', plan: 'Semente', status: 'KYC pendente', kyc: 'Pendente', devices: 0, vcc: '0.000', revenue: 'R$ 29,90', since: '27/04/2026' },
  { id: 'USR-005', name: 'Coop. Sul', email: 'admin@coopsul.com', plan: 'Ecossistema', status: 'Ativo', kyc: 'Aprovado', devices: 12, vcc: '12.400', revenue: 'Sob consulta', since: '20/04/2026' },
];

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function Produtores() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof PRODUCERS[0] | null>(null);

  const filtered = PRODUCERS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <AdminTopbar title="Produtores" subtitle={PRODUCERS.length + ' produtores cadastrados'} />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {[
            { label: 'Total', value: '47', color: 'white' },
            { label: 'Ativos', value: '44', color: '#4ade80' },
            { label: 'KYC pendente', value: '3', color: '#f59e0b' },
            { label: 'Novos este mes', value: '6', color: '#60a5fa' },
          ].map((s, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)', marginBottom: '5px' }}>{s.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 500, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 300px' : '1fr', gap: '14px' }}>
          <div style={card}>
            <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar produtor..."
                style={{ flex: 1, background: '#1a3d1f', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', color: 'white', outline: 'none' }} />
              <span style={{ fontSize: '11px', color: 'rgba(148,163,184,0.5)' }}>{filtered.length} resultado(s)</span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
                {['Produtor','Plano','Status','KYC','Devices','VCC','Desde'].map(h => (
                  <th key={h} style={{ padding: '6px 14px', fontSize: '9px', color: 'rgba(148,163,184,0.5)', textAlign: 'left', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' as const }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.id} onClick={() => setSelected(selected?.id === p.id ? null : p)}
                    style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)', cursor: 'pointer', background: selected?.id === p.id ? 'rgba(77,179,87,0.06)' : 'transparent' }}>
                    <td style={{ padding: '8px 14px' }}>
                      <div style={{ fontSize: '11px', color: 'rgba(226,232,240,0.9)', fontWeight: 500 }}>{p.name}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>{p.email}</div>
                    </td>
                    <td style={{ padding: '8px 14px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: '#60a5fa', background: 'rgba(96,165,250,0.1)', border: '0.5px solid rgba(96,165,250,0.2)' }}>{p.plan}</span>
                    </td>
                    <td style={{ padding: '8px 14px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.status === 'Ativo' ? '#4ade80' : '#f59e0b', background: p.status === 'Ativo' ? 'rgba(74,222,128,0.1)' : 'rgba(245,158,11,0.1)', border: '0.5px solid ' + (p.status === 'Ativo' ? 'rgba(74,222,128,0.2)' : 'rgba(245,158,11,0.2)') }}>{p.status}</span>
                    </td>
                    <td style={{ padding: '8px 14px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.kyc === 'Aprovado' ? '#4ade80' : '#f59e0b', background: p.kyc === 'Aprovado' ? 'rgba(74,222,128,0.1)' : 'rgba(245,158,11,0.1)', border: '0.5px solid ' + (p.kyc === 'Aprovado' ? 'rgba(74,222,128,0.2)' : 'rgba(245,158,11,0.2)') }}>{p.kyc}</span>
                    </td>
                    <td style={{ padding: '8px 14px', fontSize: '11px', color: 'rgba(148,163,184,0.7)', textAlign: 'center' as const }}>{p.devices}</td>
                    <td style={{ padding: '8px 14px', fontSize: '11px', color: '#4db357', fontFamily: 'monospace' }}>{p.vcc}</td>
                    <td style={{ padding: '8px 14px', fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>{p.since}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selected && (
            <div style={{ ...card, height: 'fit-content' as const, padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'white' }}>{selected.name}</span>
                <button onClick={() => setSelected(null)} style={{ background: 'transparent', border: 'none', color: 'rgba(148,163,184,0.5)', cursor: 'pointer', fontSize: '16px' }}>×</button>
              </div>
              {[
                ['ID', selected.id], ['Email', selected.email], ['Plano', selected.plan],
                ['Status', selected.status], ['KYC', selected.kyc],
                ['Dispositivos', selected.devices.toString()],
                ['VCC total', selected.vcc], ['Receita', selected.revenue], ['Desde', selected.since],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.07)' }}>
                  <span style={{ color: 'rgba(148,163,184,0.6)' }}>{label}</span>
                  <span style={{ color: 'white', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '6px', marginTop: '14px' }}>
                <button style={{ flex: 1, background: 'rgba(77,179,87,0.15)', color: '#4ade80', border: '0.5px solid rgba(77,179,87,0.25)', borderRadius: '6px', padding: '7px', fontSize: '11px', cursor: 'pointer' }}>Aprovar KYC</button>
                <button style={{ flex: 1, background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '0.5px solid rgba(248,113,113,0.2)', borderRadius: '6px', padding: '7px', fontSize: '11px', cursor: 'pointer' }}>Suspender</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
