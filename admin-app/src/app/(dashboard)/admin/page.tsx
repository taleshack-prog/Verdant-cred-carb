'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const g = (v: string) => 'var(--' + v + ')';

const METRICS = [
  { label: 'MRR', value: 'R$ 4.280', unit: 'receita mensal', trend: '↑ 18% vs mes anterior', tc: '#4ade80' },
  { label: 'Produtores ativos', value: '47', unit: 'cadastrados', trend: '↑ 6 novos este mes', tc: '#4ade80' },
  { label: 'Tokens emitidos', value: '1.284', unit: 'VCC total', trend: '↑ 234 esta semana', tc: '#4ade80' },
  { label: 'Take Rate arrecadado', value: 'R$ 12.640', unit: 'acumulado', trend: '↑ R$ 1.840 este mes', tc: '#facc15' },
];

const PRODUCERS = [
  { name: 'Tales Hack', plan: 'Safra', status: 'Ativo', vcc: '0.037' },
  { name: 'Granja Modelo', plan: 'Safra', status: 'Ativo', vcc: '0.850' },
  { name: 'Fazenda Verde', plan: 'Semente', status: 'Ativo', vcc: '0.124' },
  { name: 'Solar RS', plan: 'Semente', status: 'KYC pendente', vcc: '0.000' },
  { name: 'Coop. Sul', plan: 'Ecossistema', status: 'Ativo', vcc: '12.400' },
];

const DMRV = [
  { device: 'INV-WEG-001', step: 'Normalizacao Claude', conf: 99 },
  { device: 'INV-FRONIUS-002', step: 'Validacao NASA', conf: 97 },
  { device: 'BIO-SENSOR-001', step: 'Calculo CO2e', conf: 94 },
  { device: 'INV-SUNGROW-003', step: 'Aguardando dados', conf: 71 },
];

const REVENUE = [
  { label: 'Ecossistema (5%)', value: 'R$ 3.200', pct: 80, color: '#5dcaa5' },
  { label: 'Safra (10%)', value: 'R$ 2.190', pct: 55, color: '#4db357' },
  { label: 'Semente (15%)', value: 'R$ 890', pct: 35, color: '#facc15' },
];

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function AdminOverview() {
  return (
    <div>
      <AdminTopbar title="Overview da plataforma" subtitle="Verdant Technologies — painel de controle" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {METRICS.map((m, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)', marginBottom: '5px' }}>{m.label}</div>
              <div style={{ fontSize: '20px', fontWeight: 500, color: 'white' }}>{m.value}</div>
              <div style={{ fontSize: '10px', color: '#4db357', marginTop: '2px' }}>{m.unit}</div>
              <div style={{ fontSize: '10px', color: m.tc, marginTop: '4px' }}>{m.trend}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

          {/* Produtores */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Produtores recentes</span>
              <a href="/admin/produtores" style={{ fontSize: '10px', color: '#4db357', textDecoration: 'none' }}>ver todos →</a>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
                {['Nome','Plano','Status','VCC'].map(h => (
                  <th key={h} style={{ padding: '6px 14px', fontSize: '9px', color: 'rgba(148,163,184,0.5)', textAlign: 'left', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' as const }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {PRODUCERS.map((p, i) => (
                  <tr key={i} style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)' }}>
                    <td style={{ padding: '7px 14px', fontSize: '11px', color: 'rgba(226,232,240,0.8)' }}>{p.name}</td>
                    <td style={{ padding: '7px 14px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: '#60a5fa', background: 'rgba(96,165,250,0.1)', border: '0.5px solid rgba(96,165,250,0.2)' }}>{p.plan}</span>
                    </td>
                    <td style={{ padding: '7px 14px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: p.status === 'Ativo' ? '#4ade80' : '#f59e0b', background: p.status === 'Ativo' ? 'rgba(74,222,128,0.1)' : 'rgba(245,158,11,0.1)', border: `0.5px solid ${p.status === 'Ativo' ? 'rgba(74,222,128,0.2)' : 'rgba(245,158,11,0.2)'}` }}>{p.status}</span>
                    </td>
                    <td style={{ padding: '7px 14px', fontSize: '11px', color: '#4db357' }}>{p.vcc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* dMRV */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
              <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Pipeline dMRV em tempo real</span>
              <span style={{ fontSize: '9px', color: '#4ade80', background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '100px', padding: '2px 7px' }}>4 ativos</span>
            </div>
            {DMRV.map((d, i) => {
              const cc = d.conf >= 90 ? '#4ade80' : d.conf >= 75 ? '#f59e0b' : '#f87171';
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', borderBottom: i < DMRV.length - 1 ? '0.5px solid rgba(77,179,87,0.06)' : 'none', fontSize: '11px' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(110,209,122,0.8)', minWidth: '130px' }}>{d.device}</span>
                  <span style={{ color: 'rgba(148,163,184,0.6)', flex: 1 }}>{d.step}</span>
                  <div style={{ width: '60px', height: '3px', background: 'rgba(77,179,87,0.12)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: d.conf + '%', background: cc, borderRadius: '2px' }} />
                  </div>
                  <span style={{ fontSize: '10px', color: cc, minWidth: '28px', textAlign: 'right' as const }}>{d.conf}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue */}
        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Receita por plano</span>
            <a href="/admin/financeiro" style={{ fontSize: '10px', color: '#4db357', textDecoration: 'none' }}>detalhes financeiros →</a>
          </div>
          {REVENUE.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 14px', borderBottom: i < REVENUE.length - 1 ? '0.5px solid rgba(77,179,87,0.06)' : 'none' }}>
              <span style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', flex: 1 }}>{r.label}</span>
              <div style={{ flex: 2, height: '4px', background: 'rgba(77,179,87,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: r.pct + '%', background: r.color, borderRadius: '2px' }} />
              </div>
              <span style={{ fontSize: '11px', color: 'white', fontWeight: 500, minWidth: '60px', textAlign: 'right' as const }}>{r.value}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
