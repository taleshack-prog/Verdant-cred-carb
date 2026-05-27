'use client';
import { useState } from 'react';

const CREDITS = [
  { id: 'VCC-SOLAR-001', type: 'Energia Solar', producer: 'Fazenda Sao Joao — RS', volume: 0.0368, price: 45.00, conf: 99, nasa: true, device: 'WEG SIW300H', date: '27/05/2026' },
  { id: 'VCC-SOLAR-002', type: 'Energia Solar', producer: 'Sitio Verde — RS', volume: 0.1240, price: 45.00, conf: 97, nasa: true, device: 'Fronius Symo', date: '26/05/2026' },
  { id: 'VCC-BIOGAS-001', type: 'Biogas / Metano', producer: 'Granja Modelo — RS', volume: 0.8500, price: 85.00, conf: 94, nasa: false, device: 'Sick FLOWSIC100', date: '26/05/2026' },
];

const g = (v: string) => 'var(--' + v + ')';

type Step = 'list' | 'detail' | 'form' | 'success';

export default function Marketplace() {
  const [step, setStep] = useState<Step>('list');
  const [selected, setSelected] = useState<typeof CREDITS[0] | null>(null);
  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ razao: '', cnpj: '', email: '', responsavel: '', telefone: '', motivo: '' });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  function set(k: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));
  }

  async function submitOrder() {
    setLoading(true);
    const id = 'ORD-' + Date.now().toString().slice(-6);
    try {
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credit: selected, qty, total, form, orderId: id }),
      });
    } catch (e) {
      console.error('Email nao enviado:', e);
    }
    setOrderId(id);
    setStep('success');
    setLoading(false);
  }

  const total = selected ? (selected.volume * qty * selected.price).toFixed(2) : '0';
  const inp: React.CSSProperties = {
    width: '100%', background: 'rgba(255,255,255,0.05)',
    border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '8px',
    padding: '9px 12px', fontSize: '13px', color: 'white',
    outline: 'none', boxSizing: 'border-box' as const,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a1f0e', fontFamily: 'system-ui, sans-serif' }}>

      {/* Header */}
      <div style={{ background: '#112a14', borderBottom: '0.5px solid rgba(77,179,87,0.15)', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', background: '#3a8a42', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '14px', height: '14px', background: 'white', borderRadius: '0 7px 0 7px' }} />
          </div>
          <span style={{ fontSize: '16px', fontWeight: 500, color: 'white' }}>Verdant</span>
          <span style={{ fontSize: '11px', color: '#4db357', background: 'rgba(77,179,87,0.1)', borderRadius: '100px', padding: '2px 8px' }}>Marketplace</span>
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(148,163,184,0.6)' }}>
          Creditos verificados por dMRV · Polygon Blockchain
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 24px' }}>

        {/* LISTA DE CREDITOS */}
        {step === 'list' && (
          <div>
            <div style={{ marginBottom: '28px' }}>
              <h1 style={{ fontSize: '24px', fontWeight: 500, color: 'white', margin: '0 0 8px' }}>
                Creditos de Carbono Verificados
              </h1>
              <p style={{ fontSize: '14px', color: 'rgba(148,163,184,0.7)', margin: 0 }}>
                Cada credito e rastreavel do sensor fisico ate o token na blockchain. 1 VCC = 1 tCO<sub>2</sub>e
              </p>
            </div>

            {/* Explicacao */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '28px' }}>
              {[
                { icon: '📡', title: 'Dado real', desc: 'Coletado diretamente do inversor ou sensor fisico' },
                { icon: '🤖', title: 'Validado por IA', desc: 'Claude AI normaliza e valida contra dados NASA' },
                { icon: '⛓️', title: 'Registrado em blockchain', desc: 'Hash imutavel na Polygon — auditavel por qualquer um' },
              ].map((c, i) => (
                <div key={i} style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '10px', padding: '14px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '20px' }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '3px' }}>{c.title}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cards de creditos */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {CREDITS.map(credit => (
                <div key={credit.id} style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '12px', padding: '20px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'white', fontFamily: 'monospace' }}>{credit.id}</span>
                      <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '100px', color: credit.type.includes('Biogas') ? '#4ade80' : '#facc15', background: credit.type.includes('Biogas') ? 'rgba(74,222,128,0.1)' : 'rgba(250,204,21,0.1)', border: '0.5px solid ' + (credit.type.includes('Biogas') ? 'rgba(74,222,128,0.2)' : 'rgba(250,204,21,0.2)') }}>{credit.type}</span>
                      {credit.nasa && <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '100px', color: '#5dcaa5', background: 'rgba(93,202,165,0.1)', border: '0.5px solid rgba(93,202,165,0.2)' }}>NASA ✓</span>}
                    </div>
                    <div style={{ fontSize: '13px', color: 'rgba(226,232,240,0.8)', marginBottom: '6px' }}>{credit.producer}</div>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: 'rgba(148,163,184,0.6)' }}>
                      <span>Dispositivo: {credit.device}</span>
                      <span>Confianca IA: {credit.conf}%</span>
                      <span>Emitido: {credit.date}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' as const }}>
                    <div style={{ fontSize: '22px', fontWeight: 500, color: 'white', marginBottom: '2px' }}>{credit.volume.toFixed(4)}</div>
                    <div style={{ fontSize: '11px', color: '#4db357', marginBottom: '8px' }}>tCO<sub>2</sub>e disponivel</div>
                    <div style={{ fontSize: '13px', color: '#facc15', marginBottom: '12px' }}>R$ {credit.price.toFixed(2)}/tCO<sub>2</sub>e</div>
                    <button onClick={() => { setSelected(credit); setQty(1); setStep('detail'); }}
                      style={{ background: '#3a8a42', color: 'white', border: 'none', borderRadius: '8px', padding: '9px 20px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
                      Comprar →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(77,179,87,0.06)', border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', fontSize: '12px', color: 'rgba(148,163,184,0.7)', textAlign: 'center' as const }}>
              Duvidas? Entre em contato: <span style={{ color: '#4db357' }}>contato@verdant.com.br</span> · Os creditos sao ativos ambientais digitais conforme Parecer 40 CVM
            </div>
          </div>
        )}

        {/* DETALHE + QUANTIDADE */}
        {step === 'detail' && selected && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <button onClick={() => setStep('list')} style={{ background: 'transparent', border: 'none', color: 'rgba(148,163,184,0.6)', cursor: 'pointer', fontSize: '13px', marginBottom: '20px', padding: 0 }}>
              ← Voltar
            </button>
            <div style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '12px', padding: '24px', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 500, color: 'white', margin: '0 0 16px' }}>{selected.id}</h2>
              {[
                ['Tipo', selected.type],
                ['Produtor', selected.producer],
                ['Dispositivo', selected.device],
                ['Volume disponivel', selected.volume.toFixed(4) + ' tCO2e'],
                ['Preco unitario', 'R$ ' + selected.price.toFixed(2) + '/tCO2e'],
                ['Confianca IA', selected.conf + '%'],
                ['Validacao NASA', selected.nasa ? 'Confirmado' : 'Sensor fisico'],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.07)' }}>
                  <span style={{ color: 'rgba(148,163,184,0.6)' }}>{label}</span>
                  <span style={{ color: 'white', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '12px' }}>Quantidade</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '32px', height: '32px', background: 'rgba(77,179,87,0.1)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', color: 'white', fontSize: '16px', cursor: 'pointer' }}>-</button>
                <span style={{ fontSize: '18px', fontWeight: 500, color: 'white', minWidth: '40px', textAlign: 'center' as const }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ width: '32px', height: '32px', background: 'rgba(77,179,87,0.1)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '6px', color: 'white', fontSize: '16px', cursor: 'pointer' }}>+</button>
                <span style={{ fontSize: '12px', color: 'rgba(148,163,184,0.6)' }}>lotes de {selected.volume.toFixed(4)} tCO2e</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(77,179,87,0.08)', borderRadius: '8px' }}>
                <span style={{ fontSize: '13px', color: 'rgba(148,163,184,0.7)' }}>Total</span>
                <span style={{ fontSize: '18px', fontWeight: 500, color: '#facc15' }}>R$ {total}</span>
              </div>
            </div>

            <button onClick={() => setStep('form')} style={{ width: '100%', background: '#3a8a42', color: 'white', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>
              Continuar para identificacao →
            </button>
          </div>
        )}

        {/* FORMULARIO DE COMPRA */}
        {step === 'form' && selected && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <button onClick={() => setStep('detail')} style={{ background: 'transparent', border: 'none', color: 'rgba(148,163,184,0.6)', cursor: 'pointer', fontSize: '13px', marginBottom: '20px', padding: 0 }}>
              ← Voltar
            </button>
            <h2 style={{ fontSize: '16px', fontWeight: 500, color: 'white', margin: '0 0 20px' }}>Dados da empresa compradora</h2>

            <div style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '12px', padding: '24px', marginBottom: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {[
                  { label: 'Razao Social *', key: 'razao' as const, ph: 'Empresa ABC Ltda' },
                  { label: 'CNPJ *', key: 'cnpj' as const, ph: '00.000.000/0001-00' },
                  { label: 'Email corporativo *', key: 'email' as const, ph: 'compras@empresa.com' },
                  { label: 'Responsavel *', key: 'responsavel' as const, ph: 'Nome do responsavel' },
                  { label: 'Telefone', key: 'telefone' as const, ph: '(51) 99999-9999' },
                ].map(f => (
                  <div key={f.key} style={{ gridColumn: f.key === 'email' || f.key === 'razao' ? 'span 2' : 'span 1' }}>
                    <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '6px' }}>{f.label}</div>
                    <input style={inp} placeholder={f.ph} value={form[f.key]} onChange={set(f.key)} />
                  </div>
                ))}
                <div style={{ gridColumn: 'span 2' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '6px' }}>Motivo da compensacao</div>
                  <textarea style={{ ...inp, height: '70px', resize: 'none' as const }} placeholder="Ex: Compensacao de emissoes Escopo 2 — 2026" value={form.motivo} onChange={set('motivo')} />
                </div>
              </div>
            </div>

            {/* Resumo do pedido */}
            <div style={{ background: 'rgba(77,179,87,0.07)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '10px', padding: '14px 16px', marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '8px' }}>Resumo do pedido</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>{selected.id} × {qty} lote(s)</span>
                <span style={{ color: 'white' }}>{(selected.volume * qty).toFixed(4)} tCO2e</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 500 }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>Total a pagar</span>
                <span style={{ color: '#facc15' }}>R$ {total}</span>
              </div>
            </div>

            <div style={{ padding: '12px 14px', background: 'rgba(96,165,250,0.07)', border: '0.5px solid rgba(96,165,250,0.2)', borderRadius: '8px', fontSize: '11px', color: 'rgba(148,163,184,0.7)', marginBottom: '16px' }}>
              Apos enviar o pedido voce receberá instrucoes de pagamento via Pix no email informado. O certificado PDF sera emitido apos confirmacao do pagamento.
            </div>

            <button onClick={submitOrder} disabled={!form.razao || !form.cnpj || !form.email || !form.responsavel || loading}
              style={{ width: '100%', background: form.razao && form.cnpj && form.email && form.responsavel ? '#3a8a42' : '#1e3d21', color: 'white', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '14px', fontWeight: 500, cursor: form.razao && form.cnpj && form.email && form.responsavel ? 'pointer' : 'not-allowed' }}>
              {loading ? 'Enviando pedido...' : 'Enviar pedido →'}
            </button>
          </div>
        )}

        {/* SUCESSO */}
        {step === 'success' && (
          <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' as const }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌿</div>
            <h2 style={{ fontSize: '20px', fontWeight: 500, color: 'white', margin: '0 0 8px' }}>Pedido recebido!</h2>
            <p style={{ fontSize: '13px', color: 'rgba(148,163,184,0.7)', marginBottom: '24px' }}>
              Seu pedido <span style={{ color: '#4db357', fontFamily: 'monospace' }}>{orderId}</span> foi registrado com sucesso.
            </p>
            <div style={{ background: '#112a14', border: '0.5px solid rgba(74,222,128,0.3)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '12px' }}>Dados para pagamento via Pix</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.1)' }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>Chave Pix</span>
                <span style={{ color: '#4ade80', fontWeight: 500, fontFamily: 'monospace' }}>51982543977</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.1)' }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>Tipo</span>
                <span style={{ color: 'white' }}>Telefone</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 0', borderBottom: '0.5px solid rgba(77,179,87,0.1)' }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>Favorecido</span>
                <span style={{ color: 'white' }}>Tales Hack — Verdant Technologies</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 500, padding: '8px 0 0' }}>
                <span style={{ color: 'rgba(148,163,184,0.7)' }}>Valor</span>
                <span style={{ color: '#facc15' }}>R$ {total}</span>
              </div>
              <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(148,163,184,0.5)' }}>
                Use o numero do pedido <span style={{ color: '#4db357', fontFamily: 'monospace' }}>{orderId}</span> como descricao do Pix
              </div>
            </div>

            <div style={{ background: '#112a14', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '12px', padding: '20px', marginBottom: '20px', textAlign: 'left' as const }}>
              {[
                ['1', 'Realize o pagamento via Pix para a chave acima'],
                ['2', 'Apos confirmacao do pagamento (ate 24h), o certificado PDF sera emitido'],
                ['3', 'O token VCC sera registrado na blockchain Polygon em seu nome'],
                ['4', 'Voce podera rastrear o credito pelo Audit Trail publico'],
              ].map(([n, text]) => (
                <div key={n} style={{ display: 'flex', gap: '12px', marginBottom: '12px', fontSize: '12px' }}>
                  <div style={{ width: '20px', height: '20px', background: '#3a8a42', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'white', flexShrink: 0 }}>{n}</div>
                  <span style={{ color: 'rgba(226,232,240,0.8)' }}>{text}</span>
                </div>
              ))}
            </div>
            <button onClick={() => { setStep('list'); setSelected(null); setForm({ razao: '', cnpj: '', email: '', responsavel: '', telefone: '', motivo: '' }); }}
              style={{ background: '#3a8a42', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '13px', cursor: 'pointer' }}>
              Ver mais creditos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
