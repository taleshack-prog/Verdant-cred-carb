'use client';

interface Props { title: string; subtitle?: string; action?: React.ReactNode; }

export function AdminTopbar({ title, subtitle, action }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: '0.5px solid rgba(77,179,87,0.1)' }}>
      <div>
        <h1 style={{ fontSize: '15px', fontWeight: 500, color: 'white', margin: 0 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '12px', color: 'rgba(148,163,184,0.6)', margin: '2px 0 0' }}>{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
