'use client';
import { useState, useEffect } from 'react';
import { TopBar } from '@/components/TopBar';

const CREDITS = [
  {
    id: 'VCC-001', amount: 0.0368,
    chain: [
      { step: 'Sensor',   label: 'Leitura do inversor',      detail: 'INV-WEG-001 · gen_pow: 5000W · tot_en: 120000Wh',              time: '28/04/2026 09:30:00', hash: '0x7f8e9a2b', ok: true, icon: '📡' },
      { step: 'Adapter',  label: 'Normalizacao Claude',       detail: 'power_kw: 5.0 · energy_kwh: 120.0 · confidence: 0.99',          time: '28/04/2026 09:30:01', hash: '0x1a2b3c4d', ok: true, icon: '🤖' },
      { step: 'NASA',     label: 'Validacao NASA POWER',      detail: 'Irradiancia: 6.2 kWh/m2/dia · Variancia: 2.1% < 5%',            time: '28/04/2026 09:30:02', hash: '0x2b3c4d5e', ok: true, icon: '🛰️' },
      { step: 'dMRV',     label: 'Calculo CO2e',              detail: '120.0 kWh x 0.0000817 = 0.0098 tCO2e · Fator MCTI/IPCC',        time: '28/04/2026 09:30:02', hash: '0x3c4d5e6f', ok: true, icon: '🌱' },
      { step: 'Polygon',  label: 'Mint na Polygon',           detail: 'VerdantCredit.mint() · 0.0368 VCC · Gas: 0.0012 MATIC',         time: '28/04/2026 09:41:02', hash: '0x7f8e9a2b3c4d5e6f', ok: true, icon: '⛓️' },
    ],
    device: { id: 'INV-WEG-001', brand: 'WEG', model: 'SIW300H', location: 'Fazenda Sao Joao — Galpao 2', protocol: 'REST API + Webhook' },
    raw: '{"gen_pow":5000,"tot_en":120000,"temp":42,"timestamp":1745832600,"serial":"2312345678"}',
  },
  {
    id: 'VCC-003', amount: 0.8500,
    chain: [
      { step: 'Sensor',   label: 'Leitura sensor de biogas',  detail: 'BIO-SENSOR-001 · vazao: 42.3 m3/h · CH4: 68% · pressao: 1.2 bar', time: '26/04/2026 08:00:00', hash: '0x9c8d7e6f', ok: true, icon: '📡' },
      { step: 'Adapter',  label: 'Normalizacao Claude',       detail: 'ch4_flow_m3h: 42.3 · ch4_pct: 0.68 · confidence: 0.94',           time: '26/04/2026 08:00:01', hash: '0x8d7e6f5a', ok: true, icon: '🤖' },
      { step: 'Sensor',   label: 'Validacao sensor fisico',   detail: 'Sensor calibrado · Certificado INMETRO · Desvio: 0.8%',            time: '26/04/2026 08:00:02', hash: '0x7e6f5a4b', ok: true, icon: '🔬' },
      { step: 'dMRV',     label: 'Calculo CO2e Metano',       detail: '42.3 m3/h x 0.68 x GWP28 = 0.850 tCO2e · IPCC AR6',              time: '26/04/2026 08:00:03', hash: '0x6f5a4b3c', ok: true, icon: '🌱' },
      { step: 'Polygon',  label: 'Mint na Polygon',           detail: 'VerdantCredit.mint() · 0.8500 VCC · Gas: 0.0014 MATIC',           time: '26/04/2026 08:15:33', hash: '0x9c8d7e6f5a4b3c2d', ok: true, icon: '⛓️' },
    ],
    device: { id: 'BIO-SENSOR-001', brand: 'Sick', model: 'FLOWSIC100', location: 'Granja Modelo — Biodigestor 1', protocol: 'Modbus TCP' },
    raw: '{"flow_m3h":42.3,"ch4_pct":68,"pressure_bar":1.2,"temp_c":38,"timestamp":1745654400}',
  },
];

export default function AuditTrail() {
  const [user, setUser] = useState({ fullName: 'Produtor', role: 'PRODUCER' as const });
  const [selected, setSelected] = useState(CREDITS[0]);
  const [search, setSearch] = useState('');
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem('verdant_user');
    if (u) setUser(JSON.parse(u));
  }, []);

  const g = (v: string) => 'var(--' + v + ')';
  const filtered = CREDITS.filter(c =>
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.device.id.toLowerCase().includes(search.toLowerCase()) ||
    c.device.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', background: g('green-950') }}>
      <TopBar userName={user.fullName} role={user.role} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>

        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 500, color: 'white', margin: '0 0 4px' }}>Audit Trail</h1>
          <p style={{ fontSize: '13px', color: g('slate-400'), margin: 0 }}>Rastreie cada credito desde o sensor fisico ate o token na Polygon</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '16px' }}>

          <div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por ID, sensor..."
              style={{ width: '100%', background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '8px', padding: '8px 12px', fontSize: '12px', color: 'white', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' as const }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {filtered.map(c => (
                <div key={c.id} onClick={() => setSelected(c)}
                  style={{ background: g('green-900'), border: '0.5px solid ' + (selected.id === c.id ? 'rgba(77,179,87,0.4)' : 'rgba(77,179,87,0.12)'), borderRadius: '8px', padding: '12px', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: 'white', fontFamily: 'monospace' }}>{c.id}</span>
                    <span style={{ fontSize: '11px', color: '#4ade80' }}>{c.amount.toFixed(4)} VCC</span>
                  </div>
                  <div style={{ fontSize: '11px', color: g('slate-400') }}>{c.device.id}</div>
                  <div style={{ fontSize: '10px', color: g('slate-400'), marginTop: '2px' }}>{c.device.location}</div>
                  <div style={{ marginTop: '6px' }}>
                    <span style={{ fontSize: '9px', color: '#4ade80', background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '100px', padding: '1px 6px' }}>
                      {c.chain.length}/5 etapas ✓
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '16px', fontWeight: 500, color: 'white', fontFamily: 'monospace' }}>{selected.id}</span>
                  <span style={{ fontSize: '13px', color: '#4ade80', marginLeft: '12px' }}>{selected.amount.toFixed(4)} VCC</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ fontSize: '10px', color: '#4ade80', background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '100px', padding: '3px 10px' }}>Verificado ✓</span>
                  <span style={{ fontSize: '10px', color: g('teal-300'), background: 'rgba(29,158,117,0.1)', border: '0.5px solid rgba(29,158,117,0.2)', borderRadius: '100px', padding: '3px 10px' }}>Polygon Mainnet</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }}>
                {[
                  { label: 'Dispositivo', value: selected.device.id },
                  { label: 'Fabricante',  value: selected.device.brand + ' ' + selected.device.model },
                  { label: 'Protocolo',   value: selected.device.protocol },
                  { label: 'Localizacao', value: selected.device.location },
                ].map((r, i) => (
                  <div key={i} style={{ background: g('green-800'), borderRadius: '6px', padding: '8px 10px' }}>
                    <div style={{ fontSize: '10px', color: g('slate-400'), marginBottom: '3px' }}>{r.label}</div>
                    <div style={{ fontSize: '11px', color: 'white', fontWeight: 500 }}>{r.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '16px' }}>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '16px' }}>Cadeia de custodia dMRV</div>
              {selected.chain.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '32px', flexShrink: 0 }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step.ok ? 'rgba(74,222,128,0.15)' : 'rgba(248,113,113,0.15)', border: '0.5px solid ' + (step.ok ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}>
                      {step.icon}
                    </div>
                    {i < selected.chain.length - 1 && <div style={{ width: '0.5px', flex: 1, background: 'rgba(77,179,87,0.2)', minHeight: '20px', margin: '4px 0' }} />}
                  </div>
                  <div style={{ flex: 1, paddingBottom: i < selected.chain.length - 1 ? '16px' : '0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                      <div>
                        <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>{step.label}</span>
                        <span style={{ fontSize: '10px', color: g('slate-400'), marginLeft: '8px' }}>{step.step}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '10px', color: g('slate-400') }}>{step.time}</span>
                        <span style={{ fontSize: '9px', color: step.ok ? '#4ade80' : '#f87171', background: step.ok ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', borderRadius: '100px', padding: '1px 6px' }}>
                          {step.ok ? '✓ OK' : '✗ FALHA'}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '6px' }}>{step.detail}</div>
                    <div style={{ fontSize: '10px', fontFamily: 'monospace', color: g('green-300'), background: g('green-800'), borderRadius: '4px', padding: '4px 8px', display: 'inline-block' }}>{step.hash}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', overflow: 'hidden' }}>
              <button onClick={() => setShowRaw(!showRaw)}
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Dado bruto original do sensor</span>
                <span style={{ fontSize: '11px', color: g('green-400') }}>{showRaw ? '▲ Ocultar' : '▼ Mostrar'}</span>
              </button>
              {showRaw && (
                <div style={{ padding: '0 16px 16px' }}>
                  <pre style={{ fontSize: '11px', fontFamily: 'monospace', color: g('green-200'), background: g('green-800'), borderRadius: '6px', padding: '12px', margin: 0, overflowX: 'auto' as const, whiteSpace: 'pre-wrap' as const, wordBreak: 'break-all' as const }}>
                    {JSON.stringify(JSON.parse(selected.raw), null, 2)}
                  </pre>
                  <div style={{ marginTop: '10px', fontSize: '11px', color: g('slate-400') }}>
                    Hash SHA-256: <span style={{ fontFamily: 'monospace', color: g('green-300') }}>{selected.chain[0].hash}...</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
