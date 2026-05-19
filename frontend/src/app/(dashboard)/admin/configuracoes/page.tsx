'use client';
import { useState } from 'react';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };
const inp: React.CSSProperties = { width: '100%', background: '#1a3d1f', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', padding: '8px 12px', fontSize: '12px', color: 'white', outline: 'none', boxSizing: 'border-box' };

export default function Configuracoes() {
  const [rates, setRates] = useState({ seed: '15', harvest: '10', eco: '5' });
  const [nasa, setNasa] = useState('5');
  const [conf, setConf] = useState('0.85');
  const [saved, setSaved] = useState(false);

  function save() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  return (
    <div>
      <AdminTopbar title="Configuracoes" subtitle="Parametros globais da plataforma Verdant" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Take Rate por plano</span>
          </div>
          <div style={{ padding: '16px 14px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }}>
            {[
              { label: 'Plano Semente', key: 'seed' as const, sub: 'Residencial / Micro-Agro' },
              { label: 'Plano Safra', key: 'harvest' as const, sub: 'PMEs / Fazendas Medias' },
              { label: 'Plano Ecossistema', key: 'eco' as const, sub: 'Cooperativas' },
            ].map(f => (
              <div key={f.key}>
                <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '4px' }}>{f.label}</div>
                <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.4)', marginBottom: '6px' }}>{f.sub}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input style={{ ...inp, width: '70px' }} type="number" min="1" max="30"
                    value={rates[f.key]} onChange={e => setRates(r => ({...r, [f.key]: e.target.value}))} />
                  <span style={{ fontSize: '12px', color: '#4db357' }}>%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Parametros dMRV</span>
          </div>
          <div style={{ padding: '16px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '4px' }}>Variancia maxima NASA POWER (%)</div>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.4)', marginBottom: '6px' }}>Rejeita certificacao se variancia exceder este valor</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input style={{ ...inp, width: '70px' }} type="number" value={nasa} onChange={e => setNasa(e.target.value)} />
                <span style={{ fontSize: '12px', color: '#4db357' }}>%</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '4px' }}>Confianca minima Claude</div>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.4)', marginBottom: '6px' }}>Abaixo disso, sinaliza para revisao manual</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input style={{ ...inp, width: '70px' }} type="number" step="0.01" min="0" max="1" value={conf} onChange={e => setConf(e.target.value)} />
                <span style={{ fontSize: '12px', color: '#4db357' }}>/ 1.0</span>
              </div>
            </div>
          </div>
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Planos de assinatura</span>
          </div>
          <div style={{ padding: '14px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
            {[
              { name: 'Plano Semente', price: 'R$ 29,90/mes', features: ['1-5 dispositivos', 'Monitoramento basico', 'Agregacao em pool', 'Suporte por email'] },
              { name: 'Plano Safra', price: 'R$ 199,00/mes', features: ['6-50 dispositivos', 'dMRV completo', 'Creditos de metano', 'Relatorios ESG'] },
              { name: 'Plano Ecossistema', price: 'Sob consulta', features: ['Ilimitado', 'White-label', 'APIs de liquidacao', 'Suporte dedicado'] },
            ].map((p, i) => (
              <div key={i} style={{ background: '#1a3d1f', border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '8px', padding: '12px' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '4px' }}>{p.name}</div>
                <div style={{ fontSize: '13px', color: '#4db357', fontWeight: 500, marginBottom: '10px' }}>{p.price}</div>
                {p.features.map((f, fi) => (
                  <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '4px' }}>
                    <span style={{ color: '#4ade80', fontSize: '10px' }}>✓</span> {f}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={save} style={{ background: saved ? '#1d9e75' : '#3a8a42', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 28px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
            {saved ? '✓ Salvo!' : 'Salvar configuracoes'}
          </button>
        </div>

      </div>
    </div>
  );
}
