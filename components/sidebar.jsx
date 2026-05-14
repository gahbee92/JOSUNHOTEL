const NAV_ITEMS = [
  { id: 'dashboard', label: 'HOME', icon: '▦' },
  { id: 'analytics', label: '영업 현황', icon: '◻' },
  { id: 'proposals', label: '제안 관리', icon: '◈' },
  { id: 'customers', label: '고객 관리', icon: '◎' },
  { id: 'products', label: '상품 관리', icon: '◉' },
  { id: 'extras', label: '기타 항목', icon: '✧' },
  { id: '__divider__', type: 'divider' },
  { id: 'builder', label: '제안서 작성', icon: '✦' },
  { id: 'email', label: '제안서 발송', icon: '✉' },
  { id: 'quotation', label: '견적서 발송', icon: '◑' },
];

function Sidebar({ current, onChange }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const width = collapsed ? 64 : 220;

  const toggleBtnStyle = {
    width: 22, height: 22, borderRadius: '50%',
    background: 'rgba(255,255,255,0.08)', border: 'none',
    color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
    fontSize: 12, fontFamily: 'inherit', lineHeight: 1,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  return (
    <aside style={{ width, minHeight: '100vh', background: '#111111', display: 'flex', flexDirection: 'column', flexShrink: 0, borderRight: '1px solid rgba(255,255,255,0.06)', transition: 'width 0.2s ease' }}>
      {/* Logo + collapse toggle */}
      <div style={{
        padding: collapsed ? '14px 0' : '28px 24px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        position: 'relative',
        display: collapsed ? 'flex' : 'block',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: collapsed ? 50 : 'auto',
      }}>
        {!collapsed && (
          <>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: '#C9A96E', fontWeight: 600, marginBottom: 4 }}>THE WESTIN JOSUN SEOUL</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.04em' }}>Sales & CRM</div>
          </>
        )}
        <button
          onClick={() => setCollapsed(c => !c)}
          title={collapsed ? '메뉴 펼치기' : '메뉴 접기'}
          style={{
            ...toggleBtnStyle,
            position: collapsed ? 'static' : 'absolute',
            right: collapsed ? 'auto' : 10,
            top: collapsed ? 'auto' : 12,
          }}
        >{collapsed ? '»' : '«'}</button>
      </div>
      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {NAV_ITEMS.map((item) => {
          if (item.type === 'divider') {
            return <div key="divider" style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '8px 0' }} />;
          }
          const active = current === item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} title={collapsed ? item.label : ''} style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 12, justifyContent: collapsed ? 'center' : 'flex-start', width: '100%', padding: collapsed ? '10px 0' : '10px 12px', marginBottom: 2, background: active ? 'rgba(201,169,110,0.12)' : 'transparent', border: 'none', borderRadius: 8, color: active ? '#C9A96E' : 'rgba(255,255,255,0.85)', fontSize: 13, fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s', borderLeft: active ? '2px solid #C9A96E' : '2px solid transparent' }}>
              <span style={{ fontSize: 14, opacity: active ? 1 : 0.6 }}>{item.icon}</span>
              {!collapsed && item.label}
            </button>
          );
        })}
      </nav>
      {/* Settings gear */}
      <div style={{ padding: '8px 12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button onClick={() => onChange('admin')} title={collapsed ? '시스템 관리' : ''} style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10, justifyContent: collapsed ? 'center' : 'flex-start', width: '100%', padding: collapsed ? '9px 0' : '9px 12px', background: current === 'admin' ? 'rgba(201,169,110,0.12)' : 'transparent', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', color: current === 'admin' ? '#C9A96E' : 'rgba(255,255,255,0.45)', borderLeft: current === 'admin' ? '2px solid #C9A96E' : '2px solid transparent', fontSize: 13, transition: 'all 0.15s' }}>
          <span style={{ fontSize: 15 }}>⚙</span> {!collapsed && '시스템 관리'}
        </button>
      </div>
      {/* User - 클릭 시 개인정보 수정 페이지로 이동, 우측에 로그아웃 버튼 */}
      <div
        style={{ padding: collapsed ? '14px 0' : '16px 20px', justifyContent: collapsed ? 'center' : 'flex-start', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10, transition: 'background 0.15s', background: current === 'profile' ? 'rgba(201,169,110,0.10)' : 'transparent' }}
        onMouseEnter={e => { if (current !== 'profile') e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
        onMouseLeave={e => { if (current !== 'profile') e.currentTarget.style.background = 'transparent'; }}
      >
        <div onClick={() => onChange('profile')} title="개인정보 수정" style={{ display:'flex', alignItems:'center', gap: collapsed ? 0 : 10, flex:1, cursor:'pointer', minWidth:0 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #C9A96E, #8B6914)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#fff', fontWeight: 700, flexShrink: 0, border: current === 'profile' ? '2px solid #C9A96E' : '2px solid transparent', boxSizing: 'border-box' }}>김</div>
          {!collapsed && (
            <div style={{ minWidth:0, overflow:'hidden' }}>
              <div style={{ fontSize: 12, color: current === 'profile' ? '#C9A96E' : 'rgba(255,255,255,0.8)', fontWeight: 600 }}>김조선</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>Sales Manager</div>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={(e)=>{ e.stopPropagation(); window.location.href = 'login.html'; }}
            title="로그아웃"
            style={{
              flexShrink:0, width:28, height:28, borderRadius:6,
              background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)',
              color:'rgba(255,255,255,0.55)', cursor:'pointer', fontSize:13, lineHeight:1,
              display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'inherit',
              transition:'all 0.15s'
            }}
            onMouseEnter={e=>{ e.currentTarget.style.background='#C0392B'; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor='#C0392B'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.color='rgba(255,255,255,0.55)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.08)'; }}
          >⏻</button>
        )}
      </div>
    </aside>
  );
}

Object.assign(window, { Sidebar });
