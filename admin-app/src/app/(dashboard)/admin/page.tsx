'use client';
import { useState, useEffect } from 'react';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1';
const g = (v: string) => 'var(--' + v + ')';
const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function AdminOverview() {
  const [summary, setSummary] = useState<any>(null);
  const [producers, setProducers] = useState<any[]>([]);
  const [devices, setDevices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    try {
      const token = localStorage.getItem('verdant_token');
      const headers = { Authorization: `Bearer ${token}` };

      const [s, p, d] = await Promise.all([
        fetch(API + '/admin/summary', { headers }).then(r => r.json()),
        fetch(API + '/admin/producers', { headers }).then(r => r.json()),
        fetch(API + '/admin/devices', { headers }).then(r => r.json()),
      ]);

      setSummary(s);
      setProducers(Array.isArray(p) ? p : []);
      setDevices(Array.isArray(d) ? d : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', color: g('slate-400'), fontSize: '13px' }}>
      Carregando dados reais...
    </div>
  );

  const metrics = [
    { label: 'Produtores',      value: summary?.totalUsers ?? 0,                   unit: 'cadastrados',    color: '#60a5fa' },
    { label: 'Dispositivos',    value: summary?.totalDevices ?? 0,                  unit: 'conectados',     color: '#4ade80' },
    { label: 'VCC emitidos',    value: (summary?.totalVCC ?? 0).toFixed(4),        unit: 'tokens',         color: '#4db357' },
    { label: 'CO2 evitado',     value: (summary?.totalCo2Kg ?? 0).toFixed(2),      unit: 'kg CO2e',        color: '#facc15' },
  ];

  return (
    <div>
      <AdminTopbar title="Overview da plataforma" subtitle="Verdant Technologies — dados reais" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {metrics.map((m, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: g('slate-400'), marginBottom: '5px' }}>{m.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 500, color: 'white' }}>{m.value}</div>
              <div style={{ fontSize: '10px', color: m.color, marginTop: '3px' }}>{m.unit}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div style={card}>
            <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Produtores cadastrados</span>
              <span style={{ fontSize: '11px', color: g('slate-400') }}>{producers.length} total</span>
            </div>
            {producers.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: g('slate-400') }}>Nenhum produtor cadastrado</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
                  {['Nome','Email','Role','KYC'].map(h => (
                    <th key={h} style={{ padding: '6px 14px', fontSize: '9px', color: g('slate-400'), textAlign: 'left', fontWeight: 500, textTransform: 'uppercase' as const }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {producers.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)' }}>
                      <td style={{ padding: '8px 14px', fontSize: '11px', color: 'white', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '8px 14px', fontSize: '10px', color: g('slate-400') }}>{p.email}</td>
                      <td style={{ padding: '8px 14px' }}>
                        <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.role === 'ADMIN' ? '#5dcaa5' : '#60a5fa', background: p.role === 'ADMIN' ? 'rgba(93,202,165,0.1)' : 'rgba(96,165,250,0.1)', border: '0.5px solid ' + (p.role === 'ADMIN' ? 'rgba(93,202,165,0.2)' : 'rgba(96,165,250,0.2)') }}>{p.role}</span>
                      </td>
                      <td style={{ padding: '8px 14px' }}>
                        <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.kycVerified ? '#4ade80' : '#f59e0b', background: p.kycVerified ? 'rgba(74,222,128,0.1)' : 'rgba(245,158,11,0.1)', border: '0.5px solid ' + (p.kycVerified ? 'rgba(74,222,128,0.2)' : 'rgba(245,158,11,0.2)') }}>
                          {p.kycVerified ? 'Aprovado' : 'Pendente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={card}>
            <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Dispositivos da rede</span>
              <span style={{ fontSize: '11px', color: g('slate-400') }}>{devices.length} total</span>
            </div>
            {devices.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: g('slate-400') }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>📡</div>
                Nenhum dispositivo conectado ainda
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {devices.map((d, i) => (
                  <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: i < devices.length - 1 ? '0.5px solid rgba(77,179,87,0.06)' : 'none', fontSize: '11px' }}>
                    <div>
                      <div style={{ color: 'white', fontFamily: 'monospace', marginBottom: '2px' }}>{d.deviceId}</div>
                      <div style={{ color: g('slate-400'), fontSize: '10px' }}>{d.brand} {d.model} · {d.location}</div>
                    </div>
                    <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: d.status === 'ONLINE' ? '#4ade80' : '#f87171', background: d.status === 'ONLINE' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: '0.5px solid ' + (d.status === 'ONLINE' ? 'rgba(74,222,128,0.2)' : 'rgba(248,113,113,0.2)') }}>
                      {d.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {summary && (
          <div style={{ ...card, padding: '14px 16px' }}>
            <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '10px' }}>Telemetria acumulada</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
              {[
                { label: 'Registros de telemetria', value: summary.totalTelemetry },
                { label: 'Potencia total (kW)', value: summary.totalPowerKw.toFixed(2) },
                { label: 'Energia total (kWh)', value: summary.totalEnergyKwh.toFixed(2) },
                { label: 'Online agora', value: summary.onlineDevices },
              ].map((s, i) => (
                <div key={i} style={{ background: '#1a3d1f', borderRadius: '6px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '10px', color: g('slate-400'), marginBottom: '4px' }}>{s.label}</div>
                  <div style={{ fontSize: '18px', fontWeight: 500, color: '#4ade80' }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
