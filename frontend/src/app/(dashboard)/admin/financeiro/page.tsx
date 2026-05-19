'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const MONTHS = ['Nov','Dez','Jan','Fev','Mar','Abr'];
const MRR = [1200, 1800, 2400, 3100, 3600, 4280];
const MAX_MRR = 4280;

const TRANSACTIONS = [
  { date: '28/04', producer: 'Granja Modelo', type: 'Take Rate', plan: 'Safra', amount: 'R$ 83,65', vcc: '0.850' },
  { date: '27/04', producer: 'Tales Hack', type: 'Assinatura', plan: 'Safra', amount: 'R$ 199,00', vcc: '-' },
  { date: '26/04', producer: 'Fazenda Verde', type: 'Take Rate', plan: 'Semente', amount: 'R$ 14,77', vcc: '0.124' },
  { date: '25/04', producer: 'Solar RS', type: 'Assinatura', plan: 'Semente', amount: 'R$ 29,90', vcc: '-' },
  { date: '24/04', producer: 'Coop. Sul', type: 'Take Rate', plan: 'Ecossistema', amount: 'R$ 620,00', vcc: '12.400' },
];

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function Financeiro() {
  return (
    <div>
      <AdminTopbar title="Financeiro" subtitle="MRR, transacoes e projecoes de receita" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {[
            { label: 'MRR atual', value: 'R$ 4.280', trend: '↑ 18%', tc: '#4ade80' },
            { label: 'ARR projetado', value: 'R$ 51.360', trend: 'anualizado', tc: '#60a5fa' },
            { label: 'Take Rate mes', value: 'R$ 1.840', trend: '↑ 22%', tc: '#4ade80' },
            { label: 'Churn rate', value: '2.1%', trend: '↓ saudavel', tc: '#4ade80' },
          ].map((m, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)', marginBottom: '5px' }}>{m.label}</div>
              <div style={{ fontSize: '20px', fontWeight: 500, color: 'white' }}>{m.value}</div>
              <div style={{ fontSize: '10px', color: m.tc, marginTop: '4px' }}>{m.trend}</div>
            </div>
          ))}
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Evolucao MRR — ultimos 6 meses</span>
          </div>
          <div style={{ padding: '16px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '80px' }}>
              {MRR.map((v, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '100%', height: (v / MAX_MRR * 70) + 'px', background: i === MRR.length - 1 ? '#4db357' : 'rgba(77,179,87,0.35)', borderRadius: '3px 3px 0 0' }} />
                  <span style={{ fontSize: '9px', color: 'rgba(148,163,184,0.5)' }}>{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Transacoes recentes</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
              {['Data','Produtor','Tipo','Plano','Valor','VCC'].map(h => (
                <th key={h} style={{ padding: '6px 14px', fontSize: '9px', color: 'rgba(148,163,184,0.5)', textAlign: 'left', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' as const }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {TRANSACTIONS.map((t, i) => (
                <tr key={i} style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)' }}>
                  <td style={{ padding: '8px 14px', fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{t.date}</td>
                  <td style={{ padding: '8px 14px', fontSize: '11px', color: 'rgba(226,232,240,0.8)' }}>{t.producer}</td>
                  <td style={{ padding: '8px 14px' }}>
                    <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: t.type === 'Take Rate' ? '#facc15' : '#60a5fa', background: t.type === 'Take Rate' ? 'rgba(250,204,21,0.1)' : 'rgba(96,165,250,0.1)', border: '0.5px solid ' + (t.type === 'Take Rate' ? 'rgba(250,204,21,0.2)' : 'rgba(96,165,250,0.2)') }}>{t.type}</span>
                  </td>
                  <td style={{ padding: '8px 14px', fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{t.plan}</td>
                  <td style={{ padding: '8px 14px', fontSize: '11px', color: '#4ade80', fontWeight: 500 }}>{t.amount}</td>
                  <td style={{ padding: '8px 14px', fontSize: '11px', color: '#4db357', fontFamily: 'monospace' }}>{t.vcc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
