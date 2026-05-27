'use client';
import { useState, useEffect } from 'react';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1';
const g = (v: string) => 'var(--' + v + ')';
const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function Produtores() {
  const [producers, setProducers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchProducers(); }, []);

  async function fetchProducers() {
    try {
      const token = localStorage.getItem('verdant_token');
      const res = await fetch(API + '/admin/producers', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setProducers(Array.isArray(data) ? data : []);
    } finally { setLoading(false); }
  }

  async function toggleKyc(id: string, verified: boolean) {
    const token = localStorage.getItem('verdant_token');
    await fetch(API + `/admin/producers/${id}/kyc`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ verified }),
    });
    fetchProducers();
  }

  const filtered = producers.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <AdminTopbar title="Produtores" subtitle={producers.length + ' produtores cadastrados'} />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
          {[
            { label: 'Total', value: producers.length, color: 'white' },
            { label: 'KYC aprovado', value: producers.filter(p => p.kycVerified).length, color: '#4ade80' },
            { label: 'KYC pendente', value: producers.filter(p => !p.kycVerified).length, color: '#f59e0b' },
          ].map((s, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: g('slate-400'), marginBottom: '5px' }}>{s.label}</div>
              <div style={{ fontSize: '28px', fontWeight: 500, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 300px' : '1fr', gap: '14px' }}>
          <div style={card}>
            <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar produtor..."
                style={{ flex: 1, background: '#1a3d1f', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', color: 'white', outline: 'none' }} />
            </div>
            {loading ? (
              <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: g('slate-400') }}>Carregando...</div>
            ) : filtered.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: g('slate-400') }}>Nenhum produtor encontrado</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
                  {['Nome','Email','Role','KYC','Desde'].map(h => (
                    <th key={h} style={{ padding: '6px 14px', fontSize: '9px', color: g('slate-400'), textAlign: 'left', fontWeight: 500, textTransform: 'uppercase' as const }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <tr key={p.id} onClick={() => setSelected(selected?.id === p.id ? null : p)}
                      style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)', cursor: 'pointer', background: selected?.id === p.id ? 'rgba(77,179,87,0.06)' : 'transparent' }}>
                      <td style={{ padding: '8px 14px', fontSize: '11px', color: 'white', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '8px 14px', fontSize: '10px', color: g('slate-400') }}>{p.email}</td>
                      <td style={{ padding: '8px 14px' }}>
                        <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.role === 'ADMIN' ? '#5dcaa5' : '#60a5fa', background: 'rgba(96,165,250,0.1)', border: '0.5px solid rgba(96,165,250,0.2)' }}>{p.role}</span>
                      </td>
                      <td style={{ padding: '8px 14px' }}>
                        <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.kycVerified ? '#4ade80' : '#f59e0b', background: p.kycVerified ? 'rgba(74,222,128,0.1)' : 'rgba(245,158,11,0.1)', border: '0.5px solid ' + (p.kycVerified ? 'rgba(74,222,128,0.2)' : 'rgba(245,158,11,0.2)') }}>
                          {p.kycVerified ? 'Aprovado' : 'Pendente'}
                        </span>
                      </td>
                      <td style={{ padding: '8px 14px', fontSize: '10px', color: g('slate-400') }}>
                        {new Date(p.createdAt).toLocaleDateString('pt-BR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {selected && (
            <div style={{ ...card, height: 'fit-content' as const, padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'white' }}>{selected.name}</span>
                <button onClick={() => setSelected(null)} style={{ background: 'transparent', border: 'none', color: g('slate-400'), cursor: 'pointer', fontSize: '18px' }}>×</button>
              </div>
              {[
                ['Email', selected.email],
                ['Role', selected.role],
                ['KYC', selected.kycVerified ? 'Aprovado' : 'Pendente'],
                ['Ativo', selected.isActive ? 'Sim' : 'Não'],
                ['Cadastro', new Date(selected.createdAt).toLocaleDateString('pt-BR')],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.07)' }}>
                  <span style={{ color: g('slate-400') }}>{label}</span>
                  <span style={{ color: 'white', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '6px', marginTop: '14px' }}>
                <button onClick={() => toggleKyc(selected.id, !selected.kycVerified)}
                  style={{ flex: 1, background: selected.kycVerified ? 'rgba(245,158,11,0.1)' : 'rgba(74,222,128,0.1)', color: selected.kycVerified ? '#f59e0b' : '#4ade80', border: '0.5px solid ' + (selected.kycVerified ? 'rgba(245,158,11,0.25)' : 'rgba(74,222,128,0.25)'), borderRadius: '6px', padding: '8px', fontSize: '11px', cursor: 'pointer' }}>
                  {selected.kycVerified ? 'Revogar KYC' : 'Aprovar KYC'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
