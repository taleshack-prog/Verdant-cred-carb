'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const ORDERS = [
  { id: 'ORD-001', buyer: 'Empresa ABC', seller: 'Granja Modelo', qty: '2.000 VCC', price: 'R$ 98,50', total: 'R$ 197,00', fee: 'R$ 19,70', status: 'Executada', date: '28/04/2026' },
  { id: 'ORD-002', buyer: 'ESG Fund BR', seller: 'Tales Hack', qty: '0.500 VCC', price: 'R$ 99,00', total: 'R$ 49,50', fee: 'R$ 4,95', status: 'Executada', date: '27/04/2026' },
  { id: 'ORD-003', buyer: 'Green Corp', seller: 'Fazenda Verde', qty: '5.000 VCC', price: 'R$ 98,00', total: 'R$ 490,00', fee: 'R$ 49,00', status: 'Pendente', date: '28/04/2026' },
  { id: 'ORD-004', buyer: 'Coop. Sul', seller: '-', qty: '10.000 VCC', price: 'R$ 97,50', total: '-', fee: '-', status: 'Ordem aberta', date: '28/04/2026' },
];

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function MarketplaceAdmin() {
  return (
    <div>
      <AdminTopbar title="Marketplace" subtitle="Ordens, volume negociado e take rate arrecadado" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {[
            { label: 'Volume 24h', value: 'R$ 12.847', trend: '↑ 23%', tc: '#4ade80' },
            { label: 'Take Rate 24h', value: 'R$ 1.284', trend: '10% medio', tc: '#facc15' },
            { label: 'Ordens executadas', value: '47', trend: 'hoje', tc: '#60a5fa' },
            { label: 'Preco medio VCC', value: 'R$ 98,50', trend: '↑ 3.2%', tc: '#4ade80' },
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
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Ordens recentes</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
              {['ID','Comprador','Vendedor','Qtd','Preco','Total','Taxa Verdant','Status','Data'].map(h => (
                <th key={h} style={{ padding: '6px 12px', fontSize: '9px', color: 'rgba(148,163,184,0.5)', textAlign: 'left', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' as const }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {ORDERS.map((o, i) => (
                <tr key={o.id} style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)' }}>
                  <td style={{ padding: '8px 12px', fontSize: '10px', fontFamily: 'monospace', color: '#9de4a6' }}>{o.id}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: 'rgba(226,232,240,0.8)' }}>{o.buyer}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{o.seller}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: '#4db357' }}>{o.qty}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: 'white' }}>{o.price}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: 'white', fontWeight: 500 }}>{o.total}</td>
                  <td style={{ padding: '8px 12px', fontSize: '11px', color: '#facc15' }}>{o.fee}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: o.status === 'Executada' ? '#4ade80' : o.status === 'Pendente' ? '#f59e0b' : '#60a5fa', background: o.status === 'Executada' ? 'rgba(74,222,128,0.1)' : o.status === 'Pendente' ? 'rgba(245,158,11,0.1)' : 'rgba(96,165,250,0.1)', border: '0.5px solid ' + (o.status === 'Executada' ? 'rgba(74,222,128,0.2)' : o.status === 'Pendente' ? 'rgba(245,158,11,0.2)' : 'rgba(96,165,250,0.2)') }}>{o.status}</span>
                  </td>
                  <td style={{ padding: '8px 12px', fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
