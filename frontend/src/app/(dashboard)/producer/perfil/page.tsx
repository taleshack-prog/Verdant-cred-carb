'use client';
import { useState, useEffect } from 'react';
import { TopBar } from '@/components/TopBar';

const PLANS = [
  {
    id: 'SEED', name: 'Plano Semente', price: 'R$ 29,90', period: '/mes',
    takeRate: '15%', devices: '1-5', color: '#6ed17a', border: 'rgba(110,209,122,0.3)',
    bg: 'rgba(110,209,122,0.08)',
    features: ['Monitoramento basico', 'Agregacao em pool', 'Saque via Pix/USDC', 'Suporte por email'],
  },
  {
    id: 'HARVEST', name: 'Plano Safra', price: 'R$ 199,00', period: '/mes',
    takeRate: '10%', devices: '6-50', color: '#4db357', border: 'rgba(77,179,87,0.4)',
    bg: 'rgba(77,179,87,0.1)',
    features: ['dMRV completo', 'Creditos de metano', 'Relatorios ESG', 'Suporte prioritario'],
    recommended: true,
  },
  {
    id: 'ECO', name: 'Plano Ecossistema', price: 'Sob consulta', period: '',
    takeRate: '5%', devices: 'Ilimitado', color: '#5dcaa5', border: 'rgba(93,202,165,0.3)',
    bg: 'rgba(93,202,165,0.08)',
    features: ['White-label', 'Gestao de membros', 'APIs de liquidacao', 'Suporte dedicado'],
  },
];

const g = (v: string) => 'var(--' + v + ')';
const inp: React.CSSProperties = { width: '100%', background: 'var(--green-800)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '8px', padding: '9px 12px', fontSize: '13px', color: 'var(--green-100)', outline: 'none', boxSizing: 'border-box' as const };

export default function PerfilPage() {
  const [user, setUser] = useState({ fullName: 'Produtor', role: 'PRODUCER' as const, email: '' });
  const [currentPlan, setCurrentPlan] = useState('HARVEST');
  const [tab, setTab] = useState<'perfil'|'plano'|'seguranca'>('perfil');
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', company: '', cnpj: '', wallet: '' });
  const [saved, setSaved] = useState(false);
  const [changingPlan, setChangingPlan] = useState('');

  useEffect(() => {
    const u = localStorage.getItem('verdant_user');
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);
      setForm(f => ({ ...f, fullName: parsed.fullName || '', email: parsed.email || '' }));
    }
  }, []);

  function save() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  function changePlan(planId: string) {
    setChangingPlan(planId);
    setTimeout(() => { setCurrentPlan(planId); setChangingPlan(''); }, 1500);
  }

  const plan = PLANS.find(p => p.id === currentPlan)!;

  return (
    <div style={{ minHeight: '100vh', background: g('green-950') }}>
      <TopBar userName={user.fullName} role={user.role} />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px' }}>

        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 500, color: 'white', margin: '0 0 4px' }}>Minha conta</h1>
          <p style={{ fontSize: '13px', color: g('slate-400'), margin: 0 }}>Perfil, plano de assinatura e seguranca</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', background: g('green-900'), borderRadius: '8px', padding: '4px', width: 'fit-content' }}>
          {([['perfil','Perfil'],['plano','Plano'],['seguranca','Seguranca']] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ padding: '6px 18px', fontSize: '12px', fontWeight: 500, borderRadius: '6px', cursor: 'pointer', border: 'none', background: tab === id ? g('green-500') : 'transparent', color: tab === id ? 'white' : g('slate-400') }}>
              {label}
            </button>
          ))}
        </div>

        {/* PERFIL */}
        {tab === 'perfil' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

            {/* Avatar + info */}
            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '64px', height: '64px', background: g('green-600'), borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 500, color: 'white', flexShrink: 0 }}>
                {user.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 500, color: 'white', marginBottom: '4px' }}>{user.fullName}</div>
                <div style={{ fontSize: '12px', color: g('slate-400'), marginBottom: '8px' }}>{user.email}</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ fontSize: '10px', color: '#4db357', background: 'rgba(77,179,87,0.1)', border: '0.5px solid rgba(77,179,87,0.2)', borderRadius: '100px', padding: '2px 10px' }}>PRODUCER</span>
                  <span style={{ fontSize: '10px', color: plan.color, background: plan.bg, border: '0.5px solid ' + plan.border, borderRadius: '100px', padding: '2px 10px' }}>{plan.name}</span>
                  <span style={{ fontSize: '10px', color: '#4ade80', background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '100px', padding: '2px 10px' }}>KYC Aprovado</span>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '20px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '16px' }}>Informacoes pessoais</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {[
                  { label: 'Nome completo', key: 'fullName', type: 'text', ph: 'Seu nome' },
                  { label: 'E-mail', key: 'email', type: 'email', ph: 'seu@email.com' },
                  { label: 'Telefone', key: 'phone', type: 'tel', ph: '(51) 99999-9999' },
                  { label: 'Empresa / Propriedade', key: 'company', type: 'text', ph: 'Fazenda Sao Joao' },
                  { label: 'CNPJ / CPF', key: 'cnpj', type: 'text', ph: '00.000.000/0001-00' },
                  { label: 'Carteira Polygon (VCC)', key: 'wallet', type: 'text', ph: '0x...' },
                ].map(f => (
                  <div key={f.key}>
                    <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '6px' }}>{f.label}</div>
                    <input style={inp} type={f.type} placeholder={f.ph}
                      value={(form as any)[f.key]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={save} style={{ background: saved ? '#1d9e75' : g('green-500'), color: 'white', border: 'none', borderRadius: '8px', padding: '10px 28px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>
                  {saved ? '✓ Salvo!' : 'Salvar alteracoes'}
                </button>
              </div>
            </div>

            {/* Estatisticas */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
              {[
                { label: 'Dispositivos', value: '2', unit: 'conectados' },
                { label: 'Tokens VCC', value: '1.0108', unit: 'emitidos' },
                { label: 'CO2 evitado', value: '1.010', unit: 'tCO2e total' },
                { label: 'Receita gerada', value: 'R$ 99,56', unit: 'acumulado' },
              ].map((s, i) => (
                <div key={i} style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.12)', borderRadius: '8px', padding: '14px' }}>
                  <div style={{ fontSize: '10px', color: g('slate-400'), marginBottom: '5px' }}>{s.label}</div>
                  <div style={{ fontSize: '20px', fontWeight: 500, color: 'white' }}>{s.value}</div>
                  <div style={{ fontSize: '10px', color: '#4db357', marginTop: '2px' }}>{s.unit}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PLANO */}
        {tab === 'plano' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

            {/* Plano atual */}
            <div style={{ background: g('green-900'), border: '0.5px solid ' + plan.border, borderRadius: '10px', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '4px' }}>Plano atual</div>
                  <div style={{ fontSize: '18px', fontWeight: 500, color: 'white' }}>{plan.name}</div>
                </div>
                <div style={{ textAlign: 'right' as const }}>
                  <div style={{ fontSize: '20px', fontWeight: 500, color: plan.color }}>{plan.price}<span style={{ fontSize: '12px', color: g('slate-400') }}>{plan.period}</span></div>
                  <div style={{ fontSize: '11px', color: g('slate-400'), marginTop: '2px' }}>Take Rate: {plan.takeRate}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' as const }}>
                {plan.features.map((f, i) => (
                  <span key={i} style={{ fontSize: '11px', color: plan.color, background: plan.bg, border: '0.5px solid ' + plan.border, borderRadius: '100px', padding: '3px 10px' }}>✓ {f}</span>
                ))}
              </div>
              <div style={{ marginTop: '16px', padding: '10px 14px', background: 'rgba(77,179,87,0.07)', borderRadius: '6px', fontSize: '11px', color: g('slate-400'), display: 'flex', justifyContent: 'space-between' }}>
                <span>Proxima cobranca: <span style={{ color: 'white' }}>28/05/2026</span></span>
                <span>Dispositivos: <span style={{ color: 'white' }}>2 / {plan.devices}</span></span>
              </div>
            </div>

            {/* Comparativo de planos */}
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '4px' }}>Alterar plano</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }}>
              {PLANS.map(p => {
                const isCurrent = p.id === currentPlan;
                const isChanging = changingPlan === p.id;
                return (
                  <div key={p.id} style={{ background: g('green-900'), border: '0.5px solid ' + (isCurrent ? p.border : 'rgba(77,179,87,0.12)'), borderRadius: '10px', padding: '16px', position: 'relative' as const }}>
                    {p.recommended && (
                      <div style={{ position: 'absolute' as const, top: '-10px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', fontWeight: 500, color: '#4db357', background: '#0a1f0e', border: '0.5px solid rgba(77,179,87,0.3)', borderRadius: '100px', padding: '2px 10px', whiteSpace: 'nowrap' as const }}>
                        Recomendado
                      </div>
                    )}
                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'white', marginBottom: '6px' }}>{p.name}</div>
                    <div style={{ fontSize: '18px', fontWeight: 500, color: p.color, marginBottom: '2px' }}>{p.price}<span style={{ fontSize: '11px', color: g('slate-400') }}>{p.period}</span></div>
                    <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '12px' }}>Take Rate: {p.takeRate} · {p.devices} devices</div>
                    {p.features.map((f, i) => (
                      <div key={i} style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ color: p.color }}>✓</span> {f}
                      </div>
                    ))}
                    <button
                      disabled={isCurrent || isChanging}
                      onClick={() => changePlan(p.id)}
                      style={{ marginTop: '14px', width: '100%', background: isCurrent ? 'rgba(77,179,87,0.15)' : p.bg, color: isCurrent ? p.color : p.color, border: '0.5px solid ' + p.border, borderRadius: '6px', padding: '8px', fontSize: '12px', fontWeight: 500, cursor: isCurrent ? 'not-allowed' : 'pointer' }}>
                      {isCurrent ? '✓ Plano atual' : isChanging ? 'Alterando...' : 'Selecionar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SEGURANCA */}
        {tab === 'seguranca' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '20px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '16px' }}>Alterar senha</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
                {[
                  { label: 'Senha atual', ph: '••••••••' },
                  { label: 'Nova senha', ph: 'Minimo 8 caracteres' },
                  { label: 'Confirmar nova senha', ph: 'Repita a nova senha' },
                ].map((f, i) => (
                  <div key={i}>
                    <div style={{ fontSize: '11px', color: g('slate-400'), marginBottom: '6px' }}>{f.label}</div>
                    <input style={inp} type="password" placeholder={f.ph} />
                  </div>
                ))}
                <button onClick={save} style={{ background: saved ? '#1d9e75' : g('green-500'), color: 'white', border: 'none', borderRadius: '8px', padding: '10px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', marginTop: '4px' }}>
                  {saved ? '✓ Senha alterada!' : 'Alterar senha'}
                </button>
              </div>
            </div>

            <div style={{ background: g('green-900'), border: '0.5px solid rgba(77,179,87,0.15)', borderRadius: '10px', padding: '20px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', marginBottom: '12px' }}>Sessoes ativas</div>
              {[
                { device: 'Firefox — Ubuntu 24', ip: '189.x.x.x', time: 'Agora', current: true },
                { device: 'Chrome — Android', ip: '177.x.x.x', time: '2h atras', current: false },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i === 0 ? '0.5px solid rgba(77,179,87,0.08)' : 'none' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: 'white', marginBottom: '2px' }}>{s.device}</div>
                    <div style={{ fontSize: '11px', color: g('slate-400') }}>{s.ip} · {s.time}</div>
                  </div>
                  {s.current
                    ? <span style={{ fontSize: '10px', color: '#4ade80', background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '100px', padding: '2px 8px' }}>Sessao atual</span>
                    : <button style={{ fontSize: '11px', color: '#f87171', background: 'rgba(248,113,113,0.1)', border: '0.5px solid rgba(248,113,113,0.2)', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer' }}>Encerrar</button>
                  }
                </div>
              ))}
            </div>

            <div style={{ background: 'rgba(248,113,113,0.05)', border: '0.5px solid rgba(248,113,113,0.15)', borderRadius: '10px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#f87171', marginBottom: '4px' }}>Zona de perigo</div>
                <div style={{ fontSize: '12px', color: g('slate-400') }}>Excluir conta permanentemente — essa acao nao pode ser desfeita</div>
              </div>
              <button style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '0.5px solid rgba(248,113,113,0.25)', borderRadius: '8px', padding: '8px 16px', fontSize: '12px', cursor: 'pointer' }}>
                Excluir conta
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
