
const NAV_ITEMS = [
  { id: 'dashboard',  label: '대시보드',    icon: '▦' },
  { id: 'proposals',  label: '제안 관리',   icon: '◈' },
  { id: 'analytics',  label: '분석·보고서', icon: '◻' },
  { id: 'customers',  label: '고객 CRM',    icon: '◎' },
  { id: 'products',   label: '상품 DB',     icon: '◉' },
  { id: '__divider__', type: 'divider' },
  { id: 'builder',    label: '제안서 작성', icon: '✦' },
  { id: 'extras',     label: '추가 제안',   icon: '✧' },
  { id: 'email',      label: '제안서 발송', icon: '✉' },
  { id: 'quotation',  label: '견적서 발송', icon: '◑' },
];


function Sidebar({ current, onChange }) {
  return (
    <aside style={{
      width: 220, minHeight: '100vh', background: '#111111',
      display: 'flex', flexDirection: 'column', flexShrink: 0,
      borderRight: '1px solid rgba(255,255,255,0.06)'
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.18em', color: '#C9A96E', fontWeight: 600, marginBottom: 4 }}>THE WESTIN JOSUN SEOUL</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.04em' }}>Sales & CRM</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {NAV_ITEMS.map((item) => {
          const active = current === item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              width: '100%', padding: '10px 12px', marginBottom: 2,
              background: active ? 'rgba(201,169,110,0.12)' : 'transparent',
              border: 'none', borderRadius: 8,
              color: active ? '#C9A96E' : 'rgba(255,255,255,0.85)',
              fontSize: 13, fontFamily: 'inherit', cursor: 'pointer',
              textAlign: 'left', transition: 'all 0.15s',
              borderLeft: active ? '2px solid #C9A96E' : '2px solid transparent'
            }}>
              <span style={{ fontSize: 14, opacity: active ? 1 : 0.6 }}>{item.icon}</span>
              {item.label}
            </button>);

        })}
      </nav>

      {/* Settings gear */}
      <div style={{ padding: '8px 12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button onClick={() => onChange('admin')} style={{
          display: 'flex', alignItems: 'center', gap: 10, width: '100%',
          padding: '9px 12px', background: current === 'admin' ? 'rgba(201,169,110,0.12)' : 'transparent',
          border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
          color: current === 'admin' ? '#C9A96E' : 'rgba(255,255,255,0.45)',
          borderLeft: current === 'admin' ? '2px solid #C9A96E' : '2px solid transparent',
          fontSize: 13, transition: 'all 0.15s'
        }}>
          <span style={{ fontSize: 15 }}>⚙</span>
          시스템 관리
        </button>
      </div>

      {/* User */}
      <div style={{
        padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', gap: 10
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg, #C9A96E, #8B6914)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, color: '#fff', fontWeight: 700, flexShrink: 0
        }}>김</div>
        <div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>김조선</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>Sales Manager</div>
        </div>
      </div>
    </aside>);

}

Object.assign(window, { Sidebar });