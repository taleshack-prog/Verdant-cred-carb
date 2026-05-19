'use client';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

const DEVICES = [
  { id: 'INV-WEG-001', producer: 'Tales Hack', brand: 'WEG', model: 'SIW300H', type: 'Solar', protocol: 'REST API', status: 'Online', conf: 99, last: '2 min', vcc: '0.037' },
  { id: 'INV-FRONIUS-002', producer: 'Fazenda Verde', brand: 'Fronius', model: 'Symo 10.0', type: 'Solar', protocol: 'Solar.API', status: 'Online', conf: 97, last: '5 min', vcc: '0.124' },
  { id: 'BIO-SENSOR-001', producer: 'Granja Modelo', brand: 'Sick', model: 'FLOWSIC100', type: 'Biogas', protocol: 'Modbus TCP', status: 'Online', conf: 94, last: '1 min', vcc: '0.850' },
  { id: 'INV-SUNGROW-003', producer: 'Solar RS', brand: 'Sungrow', model: 'SG10RT', type: 'Solar', protocol: 'iSolarCloud', status: 'Erro', conf: 71, last: '30 min', vcc: '0.000' },
  { id: 'INV-HW-004', producer: 'Coop. Sul', brand: 'Huawei', model: 'SUN2000', type: 'Solar', protocol: 'FusionSolar', status: 'Online', conf: 96, last: '3 min', vcc: '4.200' },
];

const TYPE_C: Record<string, {color:string;bg:string;border:string}> = {
  Solar:  { color: '#facc15', bg: 'rgba(250,204,21,0.08)',  border: 'rgba(250,204,21,0.2)' },
  Biogas: { color: '#4ade80', bg: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.2)' },
};

const card = { background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', overflow: 'hidden' as const };

export default function Dispositivos() {
  return (
    <div>
      <AdminTopbar title="Dispositivos" subtitle="Todos os inversores e sensores da rede Verdant" />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
          {[
            { label: 'Total conectados', value: '47', color: 'white' },
            { label: 'Online agora', value: '44', color: '#4ade80' },
            { label: 'Com erro', value: '3', color: '#f87171' },
            { label: 'Confianca media', value: '94%', color: '#4db357' },
          ].map((s, i) => (
            <div key={i} style={{ ...card, padding: '14px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.7)', marginBottom: '5px' }}>{s.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 500, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={card}>
          <div style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(77,179,87,0.08)' }}>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'white' }}>Todos os dispositivos</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ background: 'rgba(77,179,87,0.04)' }}>
              {['Device ID','Produtor','Fabricante','Tipo','Protocolo','Status','Confianca IA','Ultima leitura','VCC'].map(h => (
                <th key={h} style={{ padding: '6px 12px', fontSize: '9px', color: 'rgba(148,163,184,0.5)', textAlign: 'left', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' as const }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {DEVICES.map((d, i) => {
                const tc = TYPE_C[d.type];
                const cc = d.conf >= 90 ? '#4ade80' : d.conf >= 75 ? '#f59e0b' : '#f87171';
                return (
                  <tr key={d.id} style={{ borderBottom: '0.5px solid rgba(77,179,87,0.06)' }}>
                    <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: '10px', color: '#9de4a6' }}>{d.id}</td>
                    <td style={{ padding: '8px 12px', fontSize: '11px', color: 'rgba(226,232,240,0.8)' }}>{d.producer}</td>
                    <td style={{ padding: '8px 12px', fontSize: '11px', color: 'rgba(148,163,184,0.7)' }}>{d.brand} {d.model}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', color: tc.color, background: tc.bg, border: '0.5px solid ' + tc.border }}>{d.type}</span>
                    </td>
                    <td style={{ padding: '8px 12px', fontSize: '10px', color: 'rgba(148,163,184,0.6)' }}>{d.protocol}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{ fontSize: '9px', padding: '2px 7px', borderRadius: '100px', display: 'inline-flex', alignItems: 'center', gap: '3px', color: d.status === 'Online' ? '#4ade80' : '#f87171', background: d.status === 'Online' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: '0.5px solid ' + (d.status === 'Online' ? 'rgba(74,222,128,0.2)' : 'rgba(248,113,113,0.2)') }}>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: d.status === 'Online' ? '#4ade80' : '#f87171', display: 'inline-block' }} />{d.status}
                      </span>
                    </td>
                    <td style={{ padding: '8px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ width: '50px', height: '3px', background: 'rgba(77,179,87,0.12)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: d.conf + '%', background: cc }} />
                        </div>
                        <span style={{ fontSize: '10px', color: cc }}>{d.conf}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '8px 12px', fontSize: '10px', color: 'rgba(148,163,184,0.5)' }}>{d.last}</td>
                    <td style={{ padding: '8px 12px', fontSize: '11px', color: '#4db357', fontFamily: 'monospace' }}>{d.vcc}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
