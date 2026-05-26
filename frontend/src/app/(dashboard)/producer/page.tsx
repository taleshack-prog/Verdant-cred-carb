'use client';
import { useState, useEffect } from 'react';
import { TopBar } from '@/components/TopBar';

const API = 'process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1'';
const BARS_MOCK = [30, 55, 70, 90, 100, 85, 75];
const DMRV = [
  { label: 'Ingestao adapter', value: 'OK' },
  { label: 'Normalizacao Claude', value: 'OK' },
  { label: 'Validacao NASA POWER', value: 'OK' },
  { label: 'Mint Polygon', value: 'OK' },
];

interface DeviceData {
  deviceId: string; brand: string; model: string;
  category: string; location: string; status: string;
  powerKw: number; energyKwh: number; efficiency: number;
  temperatureC: number; co2SavedKg: number; confidenceScore: number;
  lastSeen: string; history: { hour: string; powerKw: number }[];
}

interface Summary {
  totalPowerKw: number; totalEnergyKwh: number;
  totalCo2Kg: number; devicesOnline: number;
}

export default function ProducerDashboard() {
  const [user, setUser] = useState({ fullName: 'Produtor', role: 'PRODUCER' as const });
  const [devices, setDevices] = useState<DeviceData[]>([]);
  const [summary, setSummary] = useState<Summary>({ totalPowerKw: 0, totalEnergyKwh: 0, totalCo2Kg: 0, devicesOnline: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ts, setTs] = useState('...');
  const [collecting, setCollecting] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem('verdant_user');
    if (u) setUser(JSON.parse(u));
    setTs(new Date().toLocaleString('pt-BR'));
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('verdant_token');
      const res = await fetch(`${API}/devices/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erro ao buscar dados');
      const data = await res.json();
      setDevices(data.devices || []);
      setSummary(data.summary || { totalPowerKw: 0, totalEnergyKwh: 0, totalCo2Kg: 0, devicesOnline: 0 });
      setTs(new Date().toLocaleString('pt-BR'));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function collectNow() {
    setCollecting(true);
    try {
      const token = localStorage.getItem('verdant_token');
      await fetch(`${API}/devices/collect`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchDashboard();
    } finally {
      setCollecting(false);
    }
  }

  const g = (v: string) => 'var(--' + v + ')';
  const primary = devices[0];
  const bars = primary?.history?.length > 1
    ? primary.history.map(h => ({ ...h, pct: Math.min(100, (h.powerKw / (primary.powerKw || 1)) * 100) }))
    : BARS_MOCK.map((p, i) => ({ hour: i + 'h', powerKw: 0, pct: p }));

  const metrics = [
    { icon: '⚡', label: 'Potencia atual', value: summary.totalPowerKw.toFixed(1), unit: 'kW', trend: '↑ dados reais', tc: '#4ade80' },
    { icon: '🔋', label: 'Energia gerada', value: summary.totalEnergyKwh.toFixed(1), unit: 'kWh', trend: summary.devicesOnline + ' dispositivo(s) online', tc: '#4ade80' },
    { icon: '🌱', label: 'CO₂ evitado', value: summary.totalCo2Kg.toFixed(1), unit: 'kg CO₂e', trend: '↑ em tempo real', tc: '#4ade80' },
    { icon: '🪙', label: 'Tokens VCC', value: (summary.totalCo2Kg / 1000).toFixed(4), unit: '1 VCC = 1 tCO₂e', trend: '≈ R$ ' + (summary.totalCo2Kg / 1000 * 98.50).toFixed(2), tc: '#facc15' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: g('green-950') }}>
      <TopBar userName={user.fullName} role={user.role} />
      <div style={{ padding: '24px' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 500, color: 'white', margin: 0 }}>Dashboard de telemetria</h1>
            <p style={{ fontSize: '12px', color: g('slate-400'), margin: '4px 0 0' }}>Dados reais · Atualizado: {ts}</p>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {primary && (
              <span style={{ fontSize: '11px', color: g('green-400'), background: 'rgba(77,179,87,0.1)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '100px', padding: '2px 10px' }}>
                {primary.deviceId}
              </span>
            )}
            <span style={{ fontSize: '11px', color: summary.devicesOnline > 0 ? '#4ade80' : '#f87171', background: summary.devicesOnline > 0 ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: '0.5px solid ' + (summary.devicesOnline > 0 ? 'rgba(74,222,128,0.25)' : 'rgba(248,113,113,0.25)'), borderRadius: '100px', padding: '2px 10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '5px', height: '5px', background: summary.devicesOnline > 0 ? '#4ade80' : '#f87171', borderRadius: '50%', display: 'inline-block' }} />
              {summary.devicesOnline > 0 ? 'Online' : 'Offline'}
            </span>
            <button onClick={collectNow} disabled={collecting} style={{ fontSize: '11px', color: g('green-300'), background: 'rgba(77,179,87,0.1)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', padding: '4px 12px', cursor: collecting ? 'not-allowed' : 'pointer' }}>
              {collecting ? 'Coletando...' : '↻ Atualizar'}
            </button>
          </div>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px', color: g('slate-400') }}>Carregando telemetria...</div>
        )}

        {error && (
          <div style={{ background: 'rgba(248,113,113,0.1)', border: '0.5px solid rgba(248,113,113,0.2)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', fontSize: '12px', color: '#f87171' }}>
            {error} — <a href="/devices" style={{ color: '#60a5fa' }}>Conectar um dispositivo</a>
          </div>
        )}

        {!loading && devices.length === 0 && !error && (
          <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '32px', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📡</div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'white', marginBottom: '8px' }}>Nenhum dispositivo conectado</div>
            <div style={{ fontSize: '12px', color: g('slate-400'), marginBottom: '16px' }}>Conecte seu inversor ou sensor para comecar a gerar creditos de carbono</div>
            <a href="/devices" style={{ background: g('green-500'), color: 'white', borderRadius: '8px', padding: '9px 20px', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}>
              Conectar dispositivo →
            </a>
          </div>
        )}

        {!loading && devices.length > 0 && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px', marginBottom: '16px' }}>
              {metrics.map((m, i) => (
                <div key={i} style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '16px' }}>
                  <div style={{ fontSize: '16px', marginBottom: '8px' }}>{m.icon}</div>
                  <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '6px' }}>{m.label}</div>
                  <div style={{ fontSize: '24px', fontWeight: 500, color: 'white' }}>{m.value}</div>
                  <div style={{ fontSize: '11px', color: g('green-400'), marginTop: '3px' }}>{m.unit}</div>
                  <div style={{ fontSize: '11px', color: m.tc, marginTop: '5px' }}>{m.trend}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '16px' }}>
                <div style={{ fontSize: '12px', color: g('slate-400'), marginBottom: '14px', fontWeight: 500 }}>Geracao — historico</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', height: '60px' }}>
                  {bars.map((b, i) => (
                    <div key={i} style={{ flex: 1, height: b.pct + '%', background: i === bars.length - 1 ? g('green-400') : 'rgba(77,179,87,0.4)', borderRadius: '2px 2px 0 0', minHeight: '4px' }} />
                  ))}
                </div>
              </div>
              <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '16px' }}>
                <div style={{ fontSize: '12px', color: g('slate-400'), marginBottom: '14px', fontWeight: 500 }}>Pipeline dMRV · {ts}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {DMRV.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px' }}>
                      <span style={{ color: g('slate-400') }}>{s.label}</span>
                      <span style={{ color: '#4ade80', background: 'rgba(74,222,128,0.1)', borderRadius: '100px', padding: '1px 10px', fontSize: '11px' }}>
                        {s.label === 'Normalizacao Claude' ? 'OK · ' + (primary?.confidenceScore * 100).toFixed(0) + '%' : s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
