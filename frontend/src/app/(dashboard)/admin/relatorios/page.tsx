'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const REPORTS = [
  { title: 'Relatorio ESG Mensal', desc: 'Sumario de creditos emitidos, validados e aposentados', date: 'Abril 2026', size: '2.4 MB', type: 'PDF' },
  { title: 'Extrato de Take Rate', desc: 'Comissoes arrecadadas por produtor e plano', date: 'Abril 2026', size: '0.8 MB', type: 'XLSX' },
  { title: 'Auditoria dMRV', desc: 'Log completo de todas as validacoes NASA POWER', date: 'Abril 2026', size: '5.1 MB', type: 'CSV' },
  { title: 'Relatorio de Producao', desc: 'kWh gerados e m3 de biogas por dispositivo', date: 'Abril 2026', size: '1.2 MB', type: 'PDF' },
  { title: 'Conformidade CVM', desc: 'Parecer 40 — registro de transacoes do marketplace', date: 'Q1 2026', size: '0.4 MB', type: 'PDF' },
];

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function Relatorios() {
  return (
    <div>
      <AdminTopbar title="Relatorios" subtitle="Exportar dados da plataforma para auditoria e compliance" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
          {[
            { label: 'Relatorios gerados', value: '24', sub: 'este mes' },
            { label: 'Ultimo export', value: '28/04', sub: '14:32' },
            { label: 'Conformidade CVM', value: '100%', sub: 'Parecer 40' },
          ].map((s, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)', marginBottom: '5px' }}>{s.label}</div>
              <div style={{ fontSize: '22px', fontWeight: 500, color: 'white' }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: '#4db357', marginTop: '2px' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Relatorios disponiveis</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {REPORTS.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderBottom: i < REPORTS.length - 1 ? '0.5px solid rgba(77,179,87,0.06)' : 'none' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', background: '#1a3d1f', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 500, color: r.type === 'PDF' ? '#f87171' : r.type === 'XLSX' ? '#4ade80' : '#60a5fa' }}>
                    {r.type}
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '2px' }}>{r.title}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{r.desc}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>{r.date} · {r.size}</span>
                  <button style={{ background: 'rgba(77,179,87,0.1)', color: '#4db357', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', padding: '5px 12px', fontSize: '11px', cursor: 'pointer' }}>
                    Baixar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
