
// ── Admin Page

const USERS = [
  { id:'u1', name:'김조선', email:'jh.kim@westin-josun.com', role:'MANAGER', dept:'영업팀', status:'ACTIVE', lastLogin:'2026-04-24 09:12', created:'2024-03-01' },
  { id:'u2', name:'박준혁', email:'jh.park@westin-josun.com', role:'SALES', dept:'영업팀', status:'ACTIVE', lastLogin:'2026-04-24 08:45', created:'2024-05-15' },
  { id:'u3', name:'이수민', email:'sm.lee@westin-josun.com', role:'SALES', dept:'영업팀', status:'ACTIVE', lastLogin:'2026-04-23 17:30', created:'2024-08-20' },
  { id:'u4', name:'최관리', email:'admin@westin-josun.com', role:'ADMIN', dept:'IT팀', status:'ACTIVE', lastLogin:'2026-04-24 07:00', created:'2023-01-01' },
  { id:'u5', name:'정마케팅', email:'mk@westin-josun.com', role:'VIEWER', dept:'마케팅팀', status:'INACTIVE', lastLogin:'2026-03-10 11:20', created:'2025-01-10' },
];

const ROLE_CFG = {
  ADMIN:   { label:'Admin', bg:'#0D1B34', color:'#C9A96E' },
  MANAGER: { label:'Manager', bg:'#EBF4FF', color:'#1A6DB5' },
  SALES:   { label:'Sales', bg:'#E8F7EE', color:'#1E7F4E' },
  VIEWER:  { label:'Viewer', bg:'#F5F5F5', color:'#666' },
};

const APIS = [
  { name:'OpenAI GPT-4', desc:'AI 제안서 자동 생성', key:'sk-...a7f2', status:'ACTIVE', usage:'1,240 calls / 월', phase:'P3' },
  { name:'DeepL Translate', desc:'다국어 자동 번역', key:'dk-...b3c1', status:'ACTIVE', usage:'320 calls / 월', phase:'P2' },
  { name:'AWS S3', desc:'이미지/PDF 파일 스토리지', key:'AKIA...9XZ2', status:'ACTIVE', usage:'14.2 GB', phase:'P1' },
  { name:'SendGrid', desc:'이메일 발송 서비스', key:'SG-...k8m4', status:'ACTIVE', usage:'487 mails / 월', phase:'P1' },
  { name:'유비스톰 API', desc:'외부 견적서 연계 시스템', key:'UB-...v9n1', status:'CONNECTED', usage:'실시간 연동', phase:'P2' },
  { name:'Google Analytics', desc:'제안서 열람 추적 보조', key:'G-...4T8K', status:'INACTIVE', usage:'—', phase:'P3' },
];

const AUDIT_LOGS = [
  { time:'2026-04-24 09:15', user:'김조선', action:'제안서 WJS-2026-0047 발송', ip:'192.168.1.42', type:'SEND' },
  { time:'2026-04-24 09:10', user:'박준혁', action:'상품 가격 수정: 이그제큐티브 킹 480,000→490,000원', ip:'192.168.1.38', type:'EDIT' },
  { time:'2026-04-24 08:50', user:'최관리', action:'신규 사용자 정마케팅 계정 비활성화', ip:'192.168.1.10', type:'ADMIN' },
  { time:'2026-04-23 17:30', user:'이수민', action:'고객 Kakao Corp 정보 수정', ip:'192.168.1.55', type:'EDIT' },
  { time:'2026-04-23 16:20', user:'김조선', action:'제안서 WJS-2026-0046 계약 상태로 변경', ip:'192.168.1.42', type:'STATUS' },
  { time:'2026-04-23 15:00', user:'최관리', action:'시스템 브랜드 컬러 업데이트', ip:'192.168.1.10', type:'ADMIN' },
  { time:'2026-04-23 14:10', user:'박준혁', action:'새 제안서 WJS-2026-0046 생성', ip:'192.168.1.38', type:'CREATE' },
];

const LOG_COLORS = { SEND:'#1A6DB5', EDIT:'#B8830A', ADMIN:'#C9A96E', STATUS:'#1E7F4E', CREATE:'#6B3DAA' };

const INTEGRATIONS = [
  {
    id:'ubistorm', name:'유비스톰 (Ubistorm)', logo:'UB', desc:'외부 견적서 연계 시스템. 호텔 PMS 데이터 실시간 연동.',
    status:'CONNECTED', lastSync:'2026-04-24 09:00', syncFreq:'5분', fields:['객실 재고','요금 정보','예약 현황']
  },
  {
    id:'opera', name:'Opera PMS', logo:'OP', desc:'호텔 PMS 시스템. 투숙 이력·예약 데이터 연동.',
    status:'CONNECTED', lastSync:'2026-04-24 08:55', syncFreq:'실시간', fields:['투숙 이력','예약 데이터','객실 현황']
  },
  {
    id:'salesforce', name:'Salesforce CRM', logo:'SF', desc:'기업 CRM 연동. 리드·기회·계약 데이터 동기화.',
    status:'PENDING', lastSync:'—', syncFreq:'1시간', fields:['리드 정보','기회 관리','계약 현황']
  },
  {
    id:'slack', name:'Slack 알림', logo:'SL', desc:'제안서 열람·계약 이벤트 Slack 채널 알림.',
    status:'CONNECTED', lastSync:'—', syncFreq:'이벤트 기반', fields:['열람 알림','계약 알림','오류 알림']
  },
];

const INT_STATUS = {
  CONNECTED: { label:'연결됨', color:'#1E7F4E', bg:'#E8F7EE' },
  PENDING:   { label:'설정 필요', color:'#B8830A', bg:'#FEF6E7' },
  ERROR:     { label:'오류', color:'#C0392B', bg:'#FDECEA' },
};

// ── Brand Color Picker
function ColorSwatch({ label, value, onChange }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
      <input type="color" value={value} onChange={e=>onChange(e.target.value)}
        style={{ width:40, height:40, border:'none', borderRadius:8, cursor:'pointer', padding:0, background:'none' }} />
      <div>
        <div style={{ fontSize:12, fontWeight:700, color:'#0D1B34' }}>{label}</div>
        <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', fontFamily:'monospace' }}>{value}</div>
      </div>
    </div>
  );
}

function AdminSection({ title, children }) {
  return (
    <div style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', marginBottom:16, overflow:'hidden' }}>
      <div style={{ padding:'16px 24px', borderBottom:'1px solid #F0EDE8' }}>
        <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34' }}>{title}</div>
      </div>
      <div style={{ padding:'20px 24px' }}>
        {children}
      </div>
    </div>
  );
}

function NotificationToggles() {
  const ITEMS = [
    ['제안서 열람 시 담당자 알림', true],
    ['계약 체결 시 관리자 알림', true],
    ['제안서 유효기간 만료 3일 전 알림', true],
    ['신규 고객 등록 시 알림', false],
    ['API 오류 발생 시 알림', true],
    ['Slack 채널 알림 연동', true],
  ];
  const [states, setStates] = React.useState(Object.fromEntries(ITEMS.map(([l,v]) => [l,v])));
  const toggle = (label) => setStates(s => ({ ...s, [label]: !s[label] }));
  return (
    <AdminSection title="알림 이벤트 설정">
      {ITEMS.map(([label], i) => (
        <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12, paddingBottom:12, borderBottom:'1px solid #F5F3EF' }}>
          <span style={{ fontSize:13, color:'#0D1B34' }}>{label}</span>
          <button onClick={() => toggle(label)} style={{
            width:44, height:24, borderRadius:12, border:'none', cursor:'pointer',
            background: states[label] ? '#0D1B34' : '#E8E3DB', position:'relative', transition:'background 0.2s', flexShrink:0
          }}>
            <div style={{
              position:'absolute', top:3, width:18, height:18, borderRadius:'50%', background:'#fff',
              left: states[label] ? 23 : 3, transition:'left 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.2)'
            }} />
          </button>
        </div>
      ))}
    </AdminSection>
  );
}

const MEMO_VIEW_LABELS = {
  dashboard: '대시보드',
  proposals: '제안서 목록',
  builder: '제안서 빌더',
  products: '상품 DB',
  customers: '고객 관리',
  analytics: '분석',
  email: '이메일 발송',
  extras: '부가 서비스',
  quotation: '견적서 발송',
  admin: '시스템 관리',
  profile: '프로필',
  default: '기타',
};

function MemoAdminPanel() {
  const [enabled, setEnabledState] = React.useState(() => (window.loadStickyEnabled ? window.loadStickyEnabled() : false));
  const [stats, setStats] = React.useState([]);

  const refreshStats = React.useCallback(() => {
    const prefix = 'wjs.stickynotes.v1.';
    const rows = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith(prefix)) continue;
        const view = k.slice(prefix.length);
        let count = 0;
        try {
          const arr = JSON.parse(localStorage.getItem(k) || '[]');
          if (Array.isArray(arr)) count = arr.length;
        } catch (e) {}
        if (count > 0) rows.push({ view, count });
      }
    } catch (e) {}
    rows.sort((a, b) => b.count - a.count);
    setStats(rows);
  }, []);

  React.useEffect(() => { refreshStats(); }, [refreshStats]);

  const toggle = () => {
    const next = !enabled;
    setEnabledState(next);
    if (window.setStickyEnabled) window.setStickyEnabled(next);
  };

  const clearView = (view) => {
    if (!window.confirm(`${MEMO_VIEW_LABELS[view] || view} 페이지의 메모를 모두 삭제하시겠습니까?`)) return;
    try { localStorage.removeItem(`wjs.stickynotes.v1.${view}`); } catch (e) {}
    refreshStats();
  };

  const clearAll = () => {
    if (stats.length === 0) return;
    if (!window.confirm('모든 페이지의 메모를 전부 삭제하시겠습니까?')) return;
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('wjs.stickynotes.v1.')) keys.push(k);
      }
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {}
    refreshStats();
  };

  const totalNotes = stats.reduce((s, r) => s + r.count, 0);

  return (
    <div style={{ maxWidth:680 }}>
      <AdminSection title="메모(포스트잇) 기능">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>화면에 메모 패널 표시</div>
            <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginTop:4, lineHeight:1.6 }}>
              비활성화 시 화면 우하단의 메모 추가 버튼이 숨겨집니다.<br/>
              저장된 메모는 유지되며, 다시 활성화하면 그대로 표시됩니다.
            </div>
          </div>
          <button onClick={toggle} style={{
            width:48, height:26, borderRadius:13, border:'none', cursor:'pointer',
            background: enabled ? '#0D1B34' : '#E8E3DB', position:'relative', transition:'background 0.2s', flexShrink:0,
          }}>
            <div style={{
              position:'absolute', top:3, width:20, height:20, borderRadius:'50%', background:'#fff',
              left: enabled ? 25 : 3, transition:'left 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.2)',
            }} />
          </button>
        </div>
        <div style={{
          marginTop:14, padding:'10px 14px', borderRadius:8,
          background: enabled ? '#E8F7EE' : '#F5F3EF',
          color: enabled ? '#1E7F4E' : 'rgba(0,0,0,0.5)',
          fontSize:12, fontWeight:600,
        }}>
          현재 상태: {enabled ? '활성화됨 — 모든 페이지에서 메모 사용 가능' : '비활성화됨 — 메모 패널이 숨겨져 있습니다'}
        </div>
      </AdminSection>

      <AdminSection title="페이지별 저장된 메모">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)' }}>
            총 <strong style={{ color:'#0D1B34' }}>{totalNotes}</strong>개 · {stats.length}개 페이지
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button onClick={refreshStats} style={{
              fontSize:11, padding:'5px 12px', border:'1px solid #E8E3DB', borderRadius:6,
              background:'#fff', cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.55)',
            }}>새로고침</button>
            {stats.length > 0 && (
              <button onClick={clearAll} style={{
                fontSize:11, padding:'5px 12px', border:'1px solid #FDECEA', borderRadius:6,
                background:'#FDECEA', color:'#C0392B', cursor:'pointer', fontFamily:'inherit', fontWeight:700,
              }}>전체 삭제</button>
            )}
          </div>
        </div>
        {stats.length === 0 ? (
          <div style={{ padding:'24px', textAlign:'center', fontSize:12, color:'rgba(0,0,0,0.4)', background:'#FAFAF8', borderRadius:8 }}>
            저장된 메모가 없습니다.
          </div>
        ) : (
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#FAFAF8' }}>
                {['페이지','메모 수',''].map(h => (
                  <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontSize:11, color:'rgba(0,0,0,0.45)', fontWeight:600, letterSpacing:'0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.map(r => (
                <tr key={r.view} style={{ borderTop:'1px solid #F5F3EF' }}>
                  <td style={{ padding:'10px 12px', fontSize:12, color:'#0D1B34', fontWeight:600 }}>
                    {MEMO_VIEW_LABELS[r.view] || r.view}
                    <span style={{ marginLeft:8, fontSize:10, color:'rgba(0,0,0,0.35)', fontFamily:'monospace' }}>{r.view}</span>
                  </td>
                  <td style={{ padding:'10px 12px', fontSize:12, color:'#0D1B34' }}>{r.count}개</td>
                  <td style={{ padding:'10px 12px', textAlign:'right' }}>
                    <button onClick={() => clearView(r.view)} style={{
                      fontSize:10, padding:'3px 9px', border:'1px solid #E8E3DB', borderRadius:5,
                      background:'#fff', cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.5)',
                    }}>삭제</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </AdminSection>
    </div>
  );
}

function AdminPage() {
  const [activeTab, setActiveTab] = React.useState('users');
  const [primaryColor, setPrimaryColor] = React.useState('#0D1B34');
  const [accentColor, setAccentColor] = React.useState('#C9A96E');
  const [bgColor, setBgColor] = React.useState('#F8F7F4');
  const [editUser, setEditUser] = React.useState(null);
  const [saved, setSaved] = React.useState('');

  const tabs = [
    { id:'users', label:'사용자 관리' },
    { id:'api', label:'API 관리' },
    { id:'integrations', label:'외부 연계' },
    { id:'brand', label:'브랜드·테마' },
    { id:'templates', label:'템플릿 관리' },
    { id:'notifications', label:'알림 설정' },
    { id:'memo', label:'메모 관리' },
    { id:'audit', label:'감사 로그' },
    { id:'system', label:'시스템 설정' },
  ];

  const handleSave = (label) => { setSaved(label); setTimeout(() => setSaved(''), 2000); };

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', background:'#F8F7F4', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ padding:'32px 36px 0', flexShrink:0 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
          <div>
            <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>시스템 관리</div>
            <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>시스템 설정 · 사용자·API·연계 관리</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'#1E7F4E' }} />
            <span style={{ fontSize:12, color:'rgba(0,0,0,0.5)' }}>시스템 정상 운영 중</span>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ display:'flex', gap:0, borderBottom:'1px solid #E8E3DB' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding:'10px 16px', border:'none', background:'transparent',
              fontSize:12, fontWeight: activeTab===t.id ? 700 : 500,
              color: activeTab===t.id ? '#0D1B34' : 'rgba(0,0,0,0.45)',
              cursor:'pointer', fontFamily:'inherit',
              borderBottom: activeTab===t.id ? '2px solid #0D1B34' : '2px solid transparent',
              marginBottom:-1, transition:'all 0.15s', whiteSpace:'nowrap'
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex:1, overflowY:'auto', padding:'24px 36px 32px' }}>

        {/* ── Users ── */}
        {activeTab === 'users' && (
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
              <div style={{ fontSize:13, color:'rgba(0,0,0,0.5)' }}>총 {USERS.length}명 · 활성 {USERS.filter(u=>u.status==='ACTIVE').length}명</div>
              <button style={{ background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:7, padding:'8px 18px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>+ 사용자 초대</button>
            </div>
            <div style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', overflow:'hidden' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'#FAFAF8' }}>
                    {['이름','이메일','역할','부서','상태','마지막 로그인',''].map(h => (
                      <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:11, color:'rgba(0,0,0,0.45)', fontWeight:600, letterSpacing:'0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {USERS.map((u,i) => (
                    <tr key={u.id} style={{ borderTop:'1px solid #F5F3EF' }}>
                      <td style={{ padding:'13px 16px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                          <div style={{ width:30, height:30, borderRadius:'50%', background:'#0D1B34', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:800, color:'#C9A96E', flexShrink:0 }}>
                            {u.name[0]}
                          </div>
                          <span style={{ fontSize:13, fontWeight:600, color:'#0D1B34' }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ padding:'13px 16px', fontSize:12, color:'rgba(0,0,0,0.55)' }}>{u.email}</td>
                      <td style={{ padding:'13px 16px' }}>
                        <span style={{ display:'inline-block', padding:'2px 8px', borderRadius:4, fontSize:11, fontWeight:700, background:ROLE_CFG[u.role].bg, color:ROLE_CFG[u.role].color }}>{ROLE_CFG[u.role].label}</span>
                      </td>
                      <td style={{ padding:'13px 16px', fontSize:12, color:'rgba(0,0,0,0.55)' }}>{u.dept}</td>
                      <td style={{ padding:'13px 16px' }}>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:5, fontSize:11, fontWeight:600, color: u.status==='ACTIVE' ? '#1E7F4E' : '#8A8A8A' }}>
                          <div style={{ width:6, height:6, borderRadius:'50%', background: u.status==='ACTIVE' ? '#1E7F4E' : '#CCC' }} />
                          {u.status==='ACTIVE' ? '활성' : '비활성'}
                        </span>
                      </td>
                      <td style={{ padding:'13px 16px', fontSize:11, color:'rgba(0,0,0,0.4)' }}>{u.lastLogin}</td>
                      <td style={{ padding:'13px 16px' }}>
                        <div style={{ display:'flex', gap:6 }}>
                          <button style={{ fontSize:11, padding:'3px 10px', border:'1px solid #E8E3DB', borderRadius:5, background:'#fff', color:'rgba(0,0,0,0.55)', cursor:'pointer', fontFamily:'inherit' }}>편집</button>
                          {u.status==='ACTIVE' && u.role !== 'ADMIN' && (
                            <button style={{ fontSize:11, padding:'3px 10px', border:'1px solid #FDECEA', borderRadius:5, background:'#FDECEA', color:'#C0392B', cursor:'pointer', fontFamily:'inherit' }}>비활성화</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Role permissions */}
            <div style={{ marginTop:16, background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', padding:'20px 24px' }}>
              <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34', marginBottom:14 }}>역할별 권한 매트릭스</div>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
                <thead>
                  <tr>
                    <th style={{ padding:'8px 12px', textAlign:'left', color:'rgba(0,0,0,0.45)', fontWeight:600, fontSize:11 }}>기능</th>
                    {['Admin','Manager','Sales','Viewer'].map(r => (
                      <th key={r} style={{ padding:'8px 12px', textAlign:'center', color:ROLE_CFG[r.toUpperCase()].color, fontWeight:700, fontSize:11 }}>{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['제안서 생성', true, true, true, false],
                    ['제안서 발송', true, true, true, false],
                    ['상품 DB 수정', true, true, false, false],
                    ['고객 정보 수정', true, true, true, false],
                    ['대시보드 조회', true, true, true, true],
                    ['시스템 설정', true, false, false, false],
                    ['사용자 관리', true, false, false, false],
                    ['API 관리', true, false, false, false],
                  ].map(([feat, ...perms], i) => (
                    <tr key={i} style={{ borderTop:'1px solid #F5F3EF' }}>
                      <td style={{ padding:'8px 12px', color:'#0D1B34' }}>{feat}</td>
                      {perms.map((p, j) => (
                        <td key={j} style={{ padding:'8px 12px', textAlign:'center' }}>
                          <span style={{ color: p ? '#1E7F4E' : '#E8E3DB', fontSize:16 }}>{p ? '●' : '○'}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── API ── */}
        {activeTab === 'api' && (
          <div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {APIS.map((api,i) => (
                <div key={i} style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', padding:'18px 20px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                    <div>
                      <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34', marginBottom:3 }}>{api.name}</div>
                      <div style={{ fontSize:11, color:'rgba(0,0,0,0.45)' }}>{api.desc}</div>
                    </div>
                    <span style={{
                      fontSize:10, padding:'3px 8px', borderRadius:4, fontWeight:700,
                      background: api.status==='ACTIVE'||api.status==='CONNECTED' ? '#E8F7EE' : '#F5F5F5',
                      color: api.status==='ACTIVE'||api.status==='CONNECTED' ? '#1E7F4E' : '#8A8A8A'
                    }}>{api.status}</span>
                  </div>
                  <div style={{ background:'#F8F7F4', borderRadius:7, padding:'8px 12px', marginBottom:10, display:'flex', alignItems:'center', gap:8 }}>
                    <span style={{ fontSize:11, fontFamily:'monospace', color:'rgba(0,0,0,0.45)', flex:1 }}>{api.key}</span>
                    <button style={{ fontSize:10, padding:'2px 8px', border:'1px solid #E8E3DB', borderRadius:4, background:'#fff', cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.5)' }}>재발급</button>
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:11, color:'rgba(0,0,0,0.4)' }}>사용량: <strong style={{ color:'#0D1B34' }}>{api.usage}</strong></span>
                    <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, background:'#EBF4FF', color:'#1A6DB5', fontWeight:700 }}>{api.phase}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Integrations ── */}
        {activeTab === 'integrations' && (
          <div>
            {INTEGRATIONS.map((int,i) => {
              const sc = INT_STATUS[int.status];
              return (
                <div key={i} style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', padding:'20px 24px', marginBottom:12 }}>
                  <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
                    <div style={{ width:44, height:44, borderRadius:10, background:'#0D1B34', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:900, color:'#C9A96E', flexShrink:0 }}>{int.logo}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:6 }}>
                        <div>
                          <div style={{ fontSize:15, fontWeight:700, color:'#0D1B34', marginBottom:3 }}>{int.name}</div>
                          <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)' }}>{int.desc}</div>
                        </div>
                        <span style={{ fontSize:11, padding:'4px 10px', borderRadius:5, fontWeight:700, background:sc.bg, color:sc.color }}>{sc.label}</span>
                      </div>
                      <div style={{ display:'flex', gap:20, marginTop:10, flexWrap:'wrap' }}>
                        {int.lastSync !== '—' && (
                          <span style={{ fontSize:11, color:'rgba(0,0,0,0.45)' }}>최근 동기화: <strong style={{ color:'#0D1B34' }}>{int.lastSync}</strong></span>
                        )}
                        <span style={{ fontSize:11, color:'rgba(0,0,0,0.45)' }}>동기화 주기: <strong style={{ color:'#0D1B34' }}>{int.syncFreq}</strong></span>
                      </div>
                      <div style={{ display:'flex', gap:6, marginTop:10, flexWrap:'wrap' }}>
                        {int.fields.map((f,j) => (
                          <span key={j} style={{ fontSize:10, padding:'2px 8px', borderRadius:4, background:'#F0EDE8', color:'#6B5A3E', fontWeight:600 }}>{f}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                      <button style={{ padding:'7px 14px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.6)' }}>설정</button>
                      {int.status === 'CONNECTED' && (
                        <button style={{ padding:'7px 14px', border:'none', borderRadius:7, background:'#E8F7EE', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit', color:'#1E7F4E' }}>동기화</button>
                      )}
                      {int.status === 'PENDING' && (
                        <button style={{ padding:'7px 14px', border:'none', borderRadius:7, background:'#0D1B34', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit', color:'#C9A96E' }}>연결하기</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Brand ── */}
        {activeTab === 'brand' && (
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <AdminSection title="브랜드 컬러">
              <ColorSwatch label="Primary (사이드바·버튼)" value={primaryColor} onChange={setPrimaryColor} />
              <ColorSwatch label="Accent (골드 강조)" value={accentColor} onChange={setAccentColor} />
              <ColorSwatch label="Background (배경)" value={bgColor} onChange={setBgColor} />
              <div style={{ marginTop:8, padding:'12px 14px', borderRadius:8, background:primaryColor, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:12, fontWeight:700, color:accentColor }}>미리보기</span>
                <span style={{ fontSize:10, color:`${accentColor}88` }}>THE WESTIN JOSUN SEOUL</span>
              </div>
              <button onClick={() => handleSave('브랜드 컬러')} style={{ marginTop:14, width:'100%', padding:'9px', border:'none', borderRadius:7, background: saved==='브랜드 컬러' ? '#1E7F4E' : '#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
                {saved==='브랜드 컬러' ? '✓ 저장됨' : '변경사항 저장'}
              </button>
            </AdminSection>

            <div>
              <AdminSection title="로고 설정">
                <div style={{ border:'2px dashed #E8E3DB', borderRadius:8, padding:'24px', textAlign:'center', marginBottom:14 }}>
                  <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', marginBottom:8 }}>현재 로고</div>
                  <div style={{ fontSize:13, fontWeight:800, letterSpacing:'0.14em', color:'#0D1B34' }}>THE WESTIN JOSUN SEOUL</div>
                </div>
                <button style={{ width:'100%', padding:'9px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.6)' }}>로고 이미지 업로드</button>
              </AdminSection>
              <AdminSection title="폰트 설정">
                {[['본문 폰트','Noto Sans KR'],['헤더 폰트','Noto Sans KR'],['모노 폰트','monospace']].map(([l,v]) => (
                  <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                    <span style={{ fontSize:12, color:'rgba(0,0,0,0.55)' }}>{l}</span>
                    <select defaultValue={v} style={{ padding:'5px 8px', borderRadius:6, border:'1px solid #E8E3DB', fontSize:12, fontFamily:'inherit', color:'#0D1B34', background:'#fff' }}>
                      <option>Noto Sans KR</option><option>Pretendard</option><option>Apple SD Gothic Neo</option>
                    </select>
                  </div>
                ))}
              </AdminSection>
            </div>
          </div>
        )}

        {/* ── Templates ── */}
        {activeTab === 'templates' && (() => {
          const templates = window.QUOTATION_TEMPLATES || [];
          const Thumb = window.TemplateThumbnail;
          const blockLabel = (t) => (window.BLOCK_TYPES && window.BLOCK_TYPES[t]?.label) || t;
          return (
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
                <div style={{ fontSize:13, color:'rgba(0,0,0,0.5)' }}>총 {templates.length}개 템플릿 · 견적서 작성 화면의 [템플릿 선택] 버튼과 연동</div>
                <button style={{ background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:7, padding:'8px 18px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>+ 새 템플릿</button>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
                {templates.map((t, i) => (
                  <div key={t.id} style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', padding:'18px', position:'relative', overflow:'hidden' }}>
                    {i === 0 && <div style={{ position:'absolute', top:0, right:0, background:'#C9A96E', fontSize:9, fontWeight:800, color:'#0D1B34', padding:'3px 8px', borderRadius:'0 12px 0 7px' }}>기본</div>}
                    <div style={{ marginBottom:12 }}>
                      {Thumb ? <Thumb blocks={t.blocks} height={86} /> : (
                        <div style={{ height:86, background:'#F8F7F4', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                          <div style={{ fontSize:9, color:'rgba(0,0,0,0.3)', fontFamily:'monospace' }}>템플릿 미리보기</div>
                        </div>
                      )}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                      <span style={{ width:24, height:24, borderRadius:6, background:`${t.color}1A`, color:t.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, flexShrink:0 }}>{t.icon}</span>
                      <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>{t.name}</div>
                    </div>
                    <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginBottom:10, lineHeight:1.5, minHeight:32 }}>{t.desc}</div>
                    <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginBottom:12 }}>
                      {t.blocks.map((b, bi) => (
                        <span key={bi} style={{ fontSize:10, padding:'2px 7px', borderRadius:4, background:'#F0EDE8', color:'rgba(0,0,0,0.6)', fontWeight:700, letterSpacing:'0.04em' }}>
                          {blockLabel(b.type)}
                        </span>
                      ))}
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px solid #F5F3EF', paddingTop:10 }}>
                      <span style={{ fontSize:11, color:'rgba(0,0,0,0.4)' }}>블록 {t.blocks.length}개</span>
                      <div style={{ display:'flex', gap:6 }}>
                        <button style={{ fontSize:11, padding:'3px 10px', border:'1px solid #E8E3DB', borderRadius:5, background:'#fff', cursor:'pointer', fontFamily:'inherit' }}>편집</button>
                        <button style={{ fontSize:11, padding:'3px 10px', border:'none', borderRadius:5, background:'#EBF4FF', color:'#1A6DB5', cursor:'pointer', fontFamily:'inherit', fontWeight:600 }}>복제</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* ── Notifications ── */}
        {activeTab === 'notifications' && (
          <div style={{ maxWidth:680 }}>
            <AdminSection title="이메일 발송 설정 (SMTP)">
              {[
                ['SMTP 서버', 'smtp.sendgrid.net'],
                ['포트', '587'],
                ['발신 이메일', 'noreply@westin-josun.com'],
                ['발신자 이름', 'The Westin Josun Seoul'],
              ].map(([label,val]) => (
                <div key={label} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
                  <div style={{ width:140, fontSize:12, color:'rgba(0,0,0,0.55)', flexShrink:0 }}>{label}</div>
                  <input defaultValue={val} style={{ flex:1, padding:'7px 12px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:13, fontFamily:'inherit', color:'#0D1B34', outline:'none' }} />
                </div>
              ))}
              <button onClick={() => handleSave('SMTP')} style={{ padding:'8px 18px', border:'none', borderRadius:7, background: saved==='SMTP'?'#1E7F4E':'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit', marginTop:4 }}>
                {saved==='SMTP'?'✓ 저장됨':'설정 저장'}
              </button>
            </AdminSection>
            <NotificationToggles />
          </div>
        )}

        {/* ── Memo ── */}
        {activeTab === 'memo' && <MemoAdminPanel />}

        {/* ── Audit Log ── */}
        {activeTab === 'audit' && (
          <div style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', overflow:'hidden' }}>
            <div style={{ padding:'14px 20px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={{ fontSize:13, color:'rgba(0,0,0,0.5)' }}>최근 활동 로그</div>
              <button style={{ fontSize:11, padding:'5px 12px', border:'1px solid #E8E3DB', borderRadius:6, background:'#fff', cursor:'pointer', fontFamily:'inherit', color:'rgba(0,0,0,0.55)' }}>CSV 내보내기</button>
            </div>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#FAFAF8' }}>
                  {['시간','사용자','활동','IP','유형'].map(h => (
                    <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:11, color:'rgba(0,0,0,0.45)', fontWeight:600, letterSpacing:'0.04em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AUDIT_LOGS.map((log,i) => (
                  <tr key={i} style={{ borderTop:'1px solid #F5F3EF' }}>
                    <td style={{ padding:'11px 16px', fontSize:11, color:'rgba(0,0,0,0.4)', whiteSpace:'nowrap', fontFamily:'monospace' }}>{log.time}</td>
                    <td style={{ padding:'11px 16px', fontSize:12, fontWeight:600, color:'#0D1B34' }}>{log.user}</td>
                    <td style={{ padding:'11px 16px', fontSize:12, color:'rgba(0,0,0,0.65)' }}>{log.action}</td>
                    <td style={{ padding:'11px 16px', fontSize:11, color:'rgba(0,0,0,0.35)', fontFamily:'monospace' }}>{log.ip}</td>
                    <td style={{ padding:'11px 16px' }}>
                      <span style={{ fontSize:10, padding:'2px 7px', borderRadius:4, fontWeight:700, background:LOG_COLORS[log.type]+'18', color:LOG_COLORS[log.type] }}>{log.type}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ── System ── */}
        {activeTab === 'system' && (
          <div style={{ maxWidth:680 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginBottom:16 }}>
              {[
                { label:'서버 상태', value:'정상', color:'#1E7F4E', sub:'응답시간 42ms' },
                { label:'DB 상태', value:'정상', color:'#1E7F4E', sub:'PostgreSQL 15' },
                { label:'저장소 사용량', value:'14.2 GB', color:'#0D1B34', sub:'/ 100 GB' },
              ].map(s => (
                <div key={s.label} style={{ background:'#fff', borderRadius:10, padding:'16px', border:'1px solid rgba(0,0,0,0.07)' }}>
                  <div style={{ fontSize:11, color:'rgba(0,0,0,0.45)', marginBottom:6 }}>{s.label}</div>
                  <div style={{ fontSize:20, fontWeight:800, color:s.color, lineHeight:1 }}>{s.value}</div>
                  <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', marginTop:4 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <AdminSection title="시스템 정보">
              {[
                ['버전', 'v1.2.4 (Phase 1 완료)'],
                ['빌드 날짜', '2026-04-20'],
                ['환경', 'Production (AWS ECS Fargate)'],
                ['Node.js', '20.11.0'],
                ['Next.js', '14.2.0'],
                ['DB', 'PostgreSQL 15.4'],
              ].map(([l,v]) => (
                <div key={l} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #F5F3EF', fontSize:12 }}>
                  <span style={{ color:'rgba(0,0,0,0.5)' }}>{l}</span>
                  <span style={{ color:'#0D1B34', fontWeight:600, fontFamily:'monospace' }}>{v}</span>
                </div>
              ))}
            </AdminSection>

            <AdminSection title="백업 및 유지보수">
              <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                {[
                  { label:'지금 백업', color:'#0D1B34', textColor:'#C9A96E' },
                  { label:'캐시 초기화', color:'#fff', textColor:'rgba(0,0,0,0.6)', border:'1px solid #E8E3DB' },
                  { label:'시스템 로그 다운로드', color:'#fff', textColor:'rgba(0,0,0,0.6)', border:'1px solid #E8E3DB' },
                ].map(b => (
                  <button key={b.label} style={{ padding:'8px 18px', border:b.border||'none', borderRadius:7, background:b.color, color:b.textColor, fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
                    {b.label}
                  </button>
                ))}
              </div>
              <div style={{ marginTop:14, fontSize:11, color:'rgba(0,0,0,0.4)' }}>마지막 자동 백업: 2026-04-24 03:00 · 다음 예약 백업: 2026-04-25 03:00</div>
            </AdminSection>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { AdminPage });
