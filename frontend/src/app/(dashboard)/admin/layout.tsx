'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV = [
  { section: 'Visao geral', items: [
    { href: '/admin', label: 'Overview', icon: 'ti-layout-dashboard' },
    { href: '/admin/financeiro', label: 'Financeiro', icon: 'ti-chart-bar' },
  ]},
  { section: 'Plataforma', items: [
    { href: '/admin/produtores', label: 'Produtores', icon: 'ti-users' },
    { href: '/admin/dispositivos', label: 'Dispositivos', icon: 'ti-cpu' },
    { href: '/admin/dmrv', label: 'Pipeline dMRV', icon: 'ti-activity' },
    { href: '/admin/marketplace', label: 'Marketplace', icon: 'ti-coin' },
  ]},
  { section: 'Gestao', items: [
    { href: '/admin/relatorios', label: 'Relatorios', icon: 'ti-file-text' },
    { href: '/admin/configuracoes', label: 'Configuracoes', icon: 'ti-settings' },
  ]},
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState({ fullName: 'Admin', email: '' });

  useEffect(() => {
    const u = localStorage.getItem('verdant_user');
    if (u) setUser(JSON.parse(u));
  }, []);

  function logout() {
    localStorage.removeItem('verdant_token');
    localStorage.removeItem('verdant_user');
    document.cookie = 'verdant_token=;path=/;max-age=0';
    document.cookie = 'verdant_role=;path=/;max-age=0';
    router.push('/login');
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: '100vh', background: '#0a1f0e' }}>
      {/* Sidebar */}
      <div style={{ background: '#0a1f0e', borderRight: '0.5px solid rgba(77,179,87,0.12)', display: 'flex', flexDirection: 'column' }}>
        {/* Logo */}
        <div style={{ padding: '16px', borderBottom: '0.5px solid rgba(77,179,87,0.12)', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '26px', height: '26px', background: '#3a8a42', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '13px', height: '13px', background: 'white', borderRadius: '0 7px 0 7px' }} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'white' }}>Verdant</span>
            <span style={{ fontSize: '9px', color: '#5dcaa5', background: 'rgba(29,158,117,0.15)', borderRadius: '100px', padding: '1px 6px' }}>ADMIN</span>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, overflowY: 'auto' as const }}>
          {NAV.map(group => (
            <div key={group.section}>
              <div style={{ fontSize: '9px', color: 'rgba(148,163,184,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' as const, padding: '10px 16px 4px' }}>
                {group.section}
              </div>
              {group.items.map(item => {
                const active = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '7px 16px', fontSize: '12px', textDecoration: 'none',
                    color: active ? '#6ed17a' : 'rgba(148,163,184,0.7)',
                    background: active ? 'rgba(77,179,87,0.1)' : 'transparent',
                    borderLeft: active ? '2px solid #4db357' : '2px solid transparent',
                  }}>
                    <i className={'ti ' + item.icon} style={{ fontSize: '15px' }} aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 16px', borderTop: '0.5px solid rgba(77,179,87,0.1)' }}>
          <div style={{ fontSize: '11px', color: 'white', fontWeight: 500 }}>{user.fullName}</div>
          <div style={{ fontSize: '10px', color: 'rgba(77,179,87,0.6)', marginBottom: '8px' }}>Super Admin</div>
          <button onClick={logout} style={{ fontSize: '11px', color: 'rgba(148,163,184,0.6)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
            Sair
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ background: '#0f1a11', overflowY: 'auto' as const }}>
        {children}
      </div>
    </div>
  );
}
