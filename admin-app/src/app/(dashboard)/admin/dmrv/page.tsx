'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const PIPELINE = [
  { device: 'INV-WEG-001', producer: 'Tales Hack', steps: [
    { name: 'Ingesta', status: 'ok', detail: 'Webhook recebido' },
    { name: 'Claude', status: 'ok', detail: 'Conf. 0.99' },
    { name: 'NASA', status: 'ok', detail: 'Var. 2.1%' },
    { name: 'CO2e', status: 'ok', detail: '0.0368 t' },
    { name: 'Mint', status: 'ok', detail: 'TX confirmada' },
  ]},
  { device: 'BIO-SENSOR-001', producer: 'Granja Modelo', steps: [
    { name: 'Ingesta', status: 'ok', detail: 'Modbus poll' },
    { name: 'Claude', status: 'ok', detail: 'Conf. 0.94' },
    { name: 'NASA', status: 'ok', detail: 'Sensor fisico' },
    { name: 'CO2e', status: 'ok', detail: '0.8500 t' },
    { name: 'Mint', status: 'ok', detail: 'TX confirmada' },
  ]},
  { device: 'INV-SUNGROW-003', producer: 'Solar RS', steps: [
    { name: 'Ingesta', status: 'ok', detail: 'API poll' },
    { name: 'Claude', status: 'warn', detail: 'Conf. 0.71' },
    { name: 'NASA', status: 'pending', detail: 'Aguardando' },
    { name: 'CO2e', status: 'pending', detail: '-' },
    { name: 'Mint', status: 'pending', detail: '-' },
  ]},
];

const ST: Record<string, {color:string;bg:string;border:string}> = {
  ok:      { color: '#4ade80', bg: 'rgba(74,222,128,0.1)',  border: 'rgba(74,222,128,0.25)' },
  warn:    { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
  pending: { color: 'rgba(148,163,184,0.4)', bg: 'rgba(148,163,184,0.06)', border: 'rgba(148,163,184,0.15)' },
  err:     { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)' },
};

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function PipelineDMRV() {
  return (
    <div>
      <AdminTopbar title="Pipeline dMRV" subtitle="Status em tempo real de cada etapa de certificacao" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '10px' }}>
          {[
            { label: 'Ingesta', ok: 47, total: 47 },
            { label: 'Normalizacao Claude', ok: 45, total: 47 },
            { label: 'Validacao NASA', ok: 44, total: 47 },
            { label: 'Calculo CO2e', ok: 44, total: 47 },
            { label: 'Mint Polygon', ok: 44, total: 47 },
          ].map((s, i) => (
            <div key={i} style={{ ...card, padding: '12px' }}>
              <div style={{ fontSize: '9px', color: 'rgba(148,163,184,0.6)', marginBottom: '6px', textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>{s.label}</div>
              <div style={{ fontSize: '20px', fontWeight: 500, color: '#4ade80' }}>{s.ok}</div>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>de {s.total} dispositivos</div>
              <div style={{ marginTop: '8px', height: '3px', background: 'rgba(77,179,87,0.12)', borderRadius: '2px' }}>
                <div style={{ height: '100%', width: (s.ok/s.total*100) + '%', background: '#4db357', borderRadius: '2px' }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {PIPELINE.map((p, pi) => (
            <div key={pi} style={card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#9de4a6' }}>{p.device}</span>
                  <span style={{ fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{p.producer}</span>
                </div>
              </div>
              <div style={{ padding: '12px 14px', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '8px' }}>
                {p.steps.map((step, si) => {
                  const s = ST[step.status];
                  return (
                    <div key={si} style={{ background: s.bg, border: '0.5px solid ' + s.border, borderRadius: '6px', padding: '8px 10px' }}>
                      <div style={{ fontSize: '9px', color: s.color, fontWeight: 500, marginBottom: '3px', textTransform: 'uppercase' as const }}>{step.name}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)' }}>{step.detail}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
