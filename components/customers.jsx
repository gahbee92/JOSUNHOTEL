
// ── Customers CRM View

const CUSTOMERS = [
  { id:'c1', company:'Samsung C&T', contact:'이준혁 부사장', email:'jhlee@samsung.com', type:'CORPORATE', country:'KR', proposals:12, revenue:'18.4억', lastContact:'2026-04-22', industry:'건설/무역' },
  { id:'c2', company:'LG Electronics', contact:'박소연 이사', email:'sy.park@lge.com', type:'CORPORATE', country:'KR', proposals:8, revenue:'7.2억', lastContact:'2026-04-21', industry:'전자' },
  { id:'c3', company:'McKinsey & Company Seoul', contact:'David Kim Partner', email:'d.kim@mckinsey.com', type:'CORPORATE', country:'US', proposals:15, revenue:'22.1억', lastContact:'2026-04-20', industry:'컨설팅' },
  { id:'c4', company:'POSCO Holdings', contact:'최재원 부장', email:'jw.choi@posco.com', type:'CORPORATE', country:'KR', proposals:6, revenue:'5.8억', lastContact:'2026-04-19', industry:'철강' },
  { id:'c5', company:'Hyundai Motor Company', contact:'김태형 차장', email:'th.kim@hyundai.com', type:'CORPORATE', country:'KR', proposals:9, revenue:'11.3억', lastContact:'2026-04-18', industry:'자동차' },
  { id:'c6', company:'Goldman Sachs Seoul', contact:'James Park MD', email:'j.park@gs.com', type:'CORPORATE', country:'US', proposals:11, revenue:'19.7억', lastContact:'2026-04-17', industry:'금융' },
  { id:'c7', company:'아모레퍼시픽', contact:'정미래 팀장', email:'mr.jung@amorepacific.com', type:'CORPORATE', country:'KR', proposals:5, revenue:'3.9억', lastContact:'2026-04-15', industry:'뷰티' },
  { id:'c8', company:'SK하이닉스', contact:'이현준 상무', email:'hj.lee@skhynix.com', type:'CORPORATE', country:'KR', proposals:7, revenue:'8.6억', lastContact:'2026-04-10', industry:'반도체' },
];

const COUNTRY_FLAG = { KR:'🇰🇷', US:'🇺🇸', JP:'🇯🇵', CN:'🇨🇳' };

function CustomerCard({ c, active, onClick }) {
  return (
    <div onClick={onClick} style={{
      background:'#fff', borderRadius:10, padding:'16px',
      border: active ? '2px solid #C9A96E' : '1.5px solid rgba(0,0,0,0.07)',
      cursor:'pointer', transition:'all 0.15s',
      boxShadow: active ? '0 4px 16px rgba(201,169,110,0.12)' : '0 1px 3px rgba(0,0,0,0.04)'
    }}>
      <div style={{ marginBottom:8 }}>
        <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34', lineHeight:1.3 }}>{c.company}</div>
      </div>
      <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginBottom:4 }}>
        {COUNTRY_FLAG[c.country]} {c.contact}
      </div>
      <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', marginBottom:10 }}>{c.industry}</div>
      <div style={{ display:'flex', gap:12, fontSize:11 }}>
        <div><span style={{ color:'rgba(0,0,0,0.4)' }}>제안서 </span><strong style={{ color:'#0D1B34' }}>{c.proposals}건</strong></div>
        <div><span style={{ color:'rgba(0,0,0,0.4)' }}>매출 </span><strong style={{ color:'#C9A96E' }}>{c.revenue}</strong></div>
      </div>
    </div>
  );
}

function CustomerDetail({ c, onEdit }) {
  const historyMap = {
    'c1': [
      { date:'2026-04-22', event:'제안서 WJS-2026-0047 발송', type:'SENT', proposal:'WJS-2026-0047', amount:'8,500만원' },
      { date:'2026-04-20', event:'제안서 열람 확인 (2회)', type:'VIEW' },
      { date:'2026-04-15', event:'미팅: 글로벌 포럼 연회 패키지 협의', type:'MEETING', note:'객실 10실 + 그랜드볼룸 1일 협의' },
      { date:'2026-04-08', event:'이메일: 상세 견적 요청 접수', type:'EMAIL' },
      { date:'2026-03-30', event:'제안서 WJS-2026-0043 계약 체결', type:'CONTRACT', proposal:'WJS-2026-0043', amount:'1억 2,000만원' },
      { date:'2026-03-01', event:'제안서 WJS-2026-0035 거절', type:'REJECTED', proposal:'WJS-2026-0035', reason:'예산 삭감으로 규모 축소', competitor:'사내 행사로 변경', amount:'3,200만원', contact:'박민수 대리' },
    ],
    'c3': [
      { date:'2026-04-20', event:'제안서 WJS-2026-0045 발송', type:'SENT', proposal:'WJS-2026-0045', amount:'1,800만원' },
      { date:'2026-04-12', event:'미팅: VIP 방한 스위트 룸 현장 투어', type:'MEETING' },
      { date:'2026-04-05', event:'제안서 WJS-2026-0040 거절', type:'REJECTED', proposal:'WJS-2026-0040', reason:'가격 문제로 롯데호텔로 이동', competitor:'롯데호텔 서울 시그니처', amount:'4,800만원', contact:'David Kim Partner' },
      { date:'2026-02-15', event:'제안서 WJS-2026-0028 계약 체결', type:'CONTRACT', proposal:'WJS-2026-0028', amount:'2,200만원' },
    ],
  };
  const timeline = historyMap[c.id] || [
    { date:'2026-04-22', event:'제안서 발송', type:'SENT' },
    { date:'2026-04-15', event:'미팅 진행', type:'MEETING' },
  ];
  const evtColor = { SENT:'#1A6DB5', VIEW:'#8A8A8A', MEETING:'#1E7F4E', EMAIL:'#B8830A', CONTRACT:'#C9A96E', REJECTED:'#C0392B' };
  const hasDetails = (t) => !!(t.amount || t.note || t.proposal || t.type === 'REJECTED');

  const [openSet, setOpenSet] = React.useState(() => new Set());
  React.useEffect(() => { setOpenSet(new Set()); }, [c.id]);
  const toggleOpen = (i) => setOpenSet(prev => {
    const next = new Set(prev);
    if (next.has(i)) next.delete(i); else next.add(i);
    return next;
  });

  return (
    <div style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', overflow:'hidden' }}>
      {/* Top */}
      <div style={{ background:'#0D1B34', padding:'24px 24px 20px' }}>
        <div style={{ marginBottom:10 }}>
          <div style={{ fontSize:18, fontWeight:800, color:'#fff', letterSpacing:'-0.01em' }}>{c.company}</div>
        </div>
        <div style={{ fontSize:12, color:'rgba(255,255,255,0.5)', marginBottom:4 }}>{COUNTRY_FLAG[c.country]} {c.contact} · {c.email}</div>
        <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)' }}>{c.industry} · 최근 연락: {c.lastContact}</div>
        <div style={{ display:'flex', gap:20, marginTop:16 }}>
          {[['총 제안서', c.proposals+'건'], ['누적 매출', c.revenue], ['전환율', '20.3%']].map(([l,v]) => (
            <div key={l}>
              <div style={{ fontSize:9, color:'rgba(255,255,255,0.4)', letterSpacing:'0.08em', marginBottom:3 }}>{l.toUpperCase()}</div>
              <div style={{ fontSize:18, fontWeight:800, color:'#C9A96E' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline (accordion) */}
      <div style={{ padding:'18px 20px' }}>
        <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:12 }}>영업 활동 이력</div>
        {timeline.map((t, i) => {
          const open = openSet.has(i);
          const expandable = hasDetails(t);
          return (
            <div key={i} style={{ marginBottom:4, borderBottom:'1px solid #F5F3EF' }}>
              <div
                onClick={() => expandable && toggleOpen(i)}
                style={{
                  display:'flex', gap:10, alignItems:'center',
                  padding:'8px 4px',
                  cursor: expandable ? 'pointer' : 'default',
                  background: open ? '#FAFAF8' : 'transparent',
                  borderRadius: 4, transition:'background 0.15s'
                }}
                onMouseEnter={e=>{ if(expandable && !open) e.currentTarget.style.background='#FBFAF7'; }}
                onMouseLeave={e=>{ if(expandable && !open) e.currentTarget.style.background='transparent'; }}
              >
                <div style={{ width:8, height:8, borderRadius:'50%', background:evtColor[t.type]||'#888', flexShrink:0 }} />
                <div style={{ flex:1, fontSize:12, color:'#0D1B34', fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.event}</div>
                <span style={{ fontSize:10, color:'rgba(0,0,0,0.35)', flexShrink:0 }}>{t.date}</span>
                {expandable && (
                  <span style={{ fontSize:9, color:'#C9A96E', flexShrink:0, display:'inline-block', transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition:'transform 0.15s' }}>▶</span>
                )}
              </div>
              {open && expandable && (
                <div style={{ padding:'4px 4px 12px 22px' }}>
                  {(t.amount || t.proposal) && (
                    <div style={{ display:'flex', gap:10, alignItems:'center', marginBottom:6 }}>
                      {t.proposal && <span style={{ fontSize:10, color:'#1A6DB5', fontWeight:700 }}>{t.proposal}</span>}
                      {t.amount && <span style={{ fontSize:11, color:'#C9A96E', fontWeight:700 }}>{t.amount}</span>}
                    </div>
                  )}
                  {t.type === 'REJECTED' && (
                    <div style={{ padding:'8px 10px', background:'#FDECEA', borderRadius:7, border:'1px solid #F5C0B8' }}>
                      <div style={{ fontSize:11, fontWeight:700, color:'#C0392B', marginBottom:3 }}>거절 사유</div>
                      <div style={{ fontSize:11, color:'rgba(192,57,43,0.85)', lineHeight:1.6, marginBottom:4 }}>{t.reason}</div>
                      {t.competitor && <div style={{ fontSize:10, color:'rgba(0,0,0,0.5)' }}>이동처: <strong>{t.competitor}</strong></div>}
                      {t.contact && <div style={{ fontSize:10, color:'rgba(0,0,0,0.5)', marginTop:2 }}>당시 담당자: {t.contact}</div>}
                    </div>
                  )}
                  {t.note && <div style={{ marginTop:4, fontSize:11, color:'rgba(0,0,0,0.55)', background:'#F8F7F4', borderRadius:5, padding:'6px 10px', lineHeight:1.6 }}>{t.note}</div>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div style={{ padding:'12px 20px', borderTop:'1px solid #F0EDE8' }}>
        <button onClick={()=>onEdit && onEdit(c)} style={{
          width:'100%', padding:'10px 14px', borderRadius:8, fontSize:13, fontWeight:700,
          border:'none', background:'#0D1B34', color:'#C9A96E',
          cursor:'pointer', fontFamily:'inherit', letterSpacing:'0.02em'
        }}>고객사 정보 수정</button>
      </div>
    </div>
  );
}


function CustomerRegisterModal({ onClose, onSave }) {
  const [form, setForm] = React.useState({
    company:'', contact:'', email:'', tel:'', type:'CORPORATE',
    country:'KR', industry:'', notes:''
  });
  const set = (k,v) => setForm(f => ({...f, [k]:v}));

  const INDUSTRIES = ['건설/무역','전자','컨설팅','철강','자동차','금융','뷰티','반도체','IT/플랫폼','에너지','유통','기타'];
  const COUNTRIES  = [{v:'KR',l:'🇰🇷 한국'},{v:'US',l:'🇺🇸 미국'},{v:'JP',l:'🇯🇵 일본'},{v:'CN',l:'🇨🇳 중국'},{v:'OTHER',l:'기타'}];
  const fieldStyle = { width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', color:'#0D1B34' };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:540, maxHeight:'85vh', display:'flex', flexDirection:'column', overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'18px 24px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0D1B34' }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:'#fff' }}>신규 고객 등록</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)', marginTop:2 }}>고객 CRM에 새 고객을 추가합니다</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(255,255,255,0.5)' }}>✕</button>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'20px 24px' }}>
          {/* Two-column grid */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            {[
              { label:'회사명 *', key:'company', ph:'예: Samsung C&T' },
              { label:'담당자명 *', key:'contact', ph:'예: 홍길동 부장' },
              { label:'이메일 *', key:'email', ph:'예: contact@company.com' },
              { label:'전화번호', key:'tel', ph:'예: 010-1234-5678' },
            ].map(f=>(
              <div key={f.key}>
                <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>{f.label}</div>
                <input value={form[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.ph} style={fieldStyle} />
              </div>
            ))}
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>고객 유형</div>
              <select value={form.type} onChange={e=>set('type',e.target.value)} style={fieldStyle}>
                <option value="CORPORATE">기업 고객</option>
                <option value="INDIVIDUAL">개인 VIP</option>
                <option value="AGENCY">대행사</option>
              </select>
            </div>
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>국가</div>
              <select value={form.country} onChange={e=>set('country',e.target.value)} style={fieldStyle}>
                {COUNTRIES.map(c=><option key={c.v} value={c.v}>{c.l}</option>)}
              </select>
            </div>
            <div style={{ gridColumn:'1/-1' }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>업종</div>
              <select value={form.industry} onChange={e=>set('industry',e.target.value)} style={fieldStyle}>
                <option value="">-- 선택 --</option>
                {INDUSTRIES.map(i=><option key={i}>{i}</option>)}
              </select>
            </div>
            <div style={{ gridColumn:'1/-1' }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>메모</div>
              <textarea value={form.notes} onChange={e=>set('notes',e.target.value)} rows={3} placeholder="고객 특이사항, 선호 상품, 예산 규모 등…"
                style={{ ...fieldStyle, resize:'none', lineHeight:1.6 }} />
            </div>
          </div>
        </div>
        <div style={{ padding:'14px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'9px 20px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ if (!form.company || !form.contact || !form.email) { alert('필수 항목을 입력하세요 (회사명, 담당자명, 이메일)'); return; } onSave(form); onClose(); }}
            style={{ padding:'9px 20px', border:'none', borderRadius:7, background:'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
            등록 완료
          </button>
        </div>
      </div>
    </div>
  );
}

function CustomerEditModal({ customer, onClose, onSave }) {
  const [form, setForm] = React.useState({
    company: customer.company || '',
    contact: customer.contact || '',
    email: customer.email || '',
    tel: customer.tel || '',
    type: customer.type || 'CORPORATE',
    country: customer.country || 'KR',
    industry: customer.industry || '',
    notes: customer.notes || '',
  });
  const set = (k,v) => setForm(f => ({...f, [k]:v}));

  const INDUSTRIES = ['건설/무역','전자','컨설팅','철강','자동차','금융','뷰티','반도체','IT/플랫폼','에너지','유통','기타'];
  const COUNTRIES  = [{v:'KR',l:'🇰🇷 한국'},{v:'US',l:'🇺🇸 미국'},{v:'JP',l:'🇯🇵 일본'},{v:'CN',l:'🇨🇳 중국'},{v:'OTHER',l:'기타'}];
  const fieldStyle = { width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', color:'#0D1B34' };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:540, maxHeight:'85vh', display:'flex', flexDirection:'column', overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'18px 24px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0D1B34' }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:'#fff' }}>고객사 정보 수정</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginTop:2 }}>{customer.company} 정보를 변경합니다</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(255,255,255,0.5)' }}>✕</button>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'20px 24px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            {[
              { label:'회사명 *', key:'company', ph:'예: Samsung C&T' },
              { label:'담당자명 *', key:'contact', ph:'예: 홍길동 부장' },
              { label:'이메일 *', key:'email', ph:'예: contact@company.com' },
              { label:'전화번호', key:'tel', ph:'예: 010-1234-5678' },
            ].map(f=>(
              <div key={f.key}>
                <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>{f.label}</div>
                <input value={form[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.ph} style={fieldStyle} />
              </div>
            ))}
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>고객 유형</div>
              <select value={form.type} onChange={e=>set('type',e.target.value)} style={fieldStyle}>
                <option value="CORPORATE">기업 고객</option>
                <option value="INDIVIDUAL">개인 VIP</option>
                <option value="AGENCY">대행사</option>
              </select>
            </div>
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>국가</div>
              <select value={form.country} onChange={e=>set('country',e.target.value)} style={fieldStyle}>
                {COUNTRIES.map(c=><option key={c.v} value={c.v}>{c.l}</option>)}
              </select>
            </div>
            <div style={{ gridColumn:'1/-1' }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>업종</div>
              <select value={form.industry} onChange={e=>set('industry',e.target.value)} style={fieldStyle}>
                <option value="">-- 선택 --</option>
                {INDUSTRIES.map(i=><option key={i}>{i}</option>)}
              </select>
            </div>
            <div style={{ gridColumn:'1/-1' }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>메모</div>
              <textarea value={form.notes} onChange={e=>set('notes',e.target.value)} rows={3} placeholder="고객 특이사항, 선호 상품, 예산 규모 등…"
                style={{ ...fieldStyle, resize:'none', lineHeight:1.6 }} />
            </div>
          </div>
        </div>
        <div style={{ padding:'14px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'9px 20px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ if (!form.company || !form.contact || !form.email) { alert('필수 항목을 입력하세요 (회사명, 담당자명, 이메일)'); return; } onSave({ ...customer, ...form }); onClose(); }}
            style={{ padding:'9px 20px', border:'none', borderRadius:7, background:'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
            수정 완료
          </button>
        </div>
      </div>
    </div>
  );
}

function CustomersView() {
  const [selected, setSelected] = React.useState(CUSTOMERS[0]);
  const [editingCustomer, setEditingCustomer] = React.useState(null);
  const [searchInput, setSearchInput] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [showRegister, setShowRegister] = React.useState(false);
  const applySearch = () => setSearch(searchInput.trim());
  const [extraCustomers, setExtraCustomers] = React.useState([]);
  const [editedOverrides, setEditedOverrides] = React.useState({});
  const applyOverride = (c) => editedOverrides[c.id] ? { ...c, ...editedOverrides[c.id] } : c;
  const allCustomers = [...CUSTOMERS.map(applyOverride), ...extraCustomers.map(applyOverride)];

  const filtered = allCustomers.filter(c => {
    const matchSearch = c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.contact.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  return (
    <>
    <div style={{ padding:'32px 36px', flex:1, display:'flex', flexDirection:'column', background:'#F8F7F4', overflow:'hidden' }}>
      <div style={{ marginBottom:20, flexShrink:0 }}>
        <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>고객 관리</div>
        <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>총 {allCustomers.length}개 기업</div>
      </div>

      {/* 고객 등록 + 검색 */}
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap', alignItems:'center', flexShrink:0 }}>
        <button onClick={()=>setShowRegister(true)} style={{
          background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:8,
          padding:'8px 16px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit'
        }}>+ 고객 등록</button>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, padding:'0 12px', alignItems:'center', gap:8, flex:1, maxWidth:280 }}>
          <span style={{ color:'rgba(0,0,0,0.3)' }}>⌕</span>
          <input value={searchInput} onChange={e=>setSearchInput(e.target.value)}
            onKeyDown={e=>{ if(e.key==='Enter') applySearch(); }}
            placeholder="고객사, 담당자 검색…"
            style={{ border:'none', outline:'none', fontSize:13, padding:'8px 0', fontFamily:'inherit', color:'#0D1B34', background:'transparent', width:'100%' }} />
          {search && (
            <button onClick={()=>{ setSearchInput(''); setSearch(''); }}
              title="검색 초기화"
              style={{ border:'none', background:'none', color:'rgba(0,0,0,0.35)', cursor:'pointer', fontSize:13, padding:0, fontFamily:'inherit' }}>✕</button>
          )}
        </div>
        <button onClick={applySearch} style={{
          background:'#C9A96E', color:'#fff', border:'none', borderRadius:8,
          padding:'8px 16px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit', letterSpacing:'0.02em'
        }}>검색</button>
      </div>

      <div style={{ flex:1, display:'grid', gridTemplateColumns:'1fr 360px', gap:16, overflow:'hidden' }}>
        {/* Left: list */}
        <div style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ flex:1, overflowY:'auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, alignContent:'start' }}>
            {filtered.map(c => (
              <CustomerCard key={c.id} c={c} active={selected?.id===c.id} onClick={()=>setSelected(c)} />
            ))}
          </div>
        </div>

        {/* Right: detail */}
        <div style={{ overflowY:'auto' }}>
          {selected ? <CustomerDetail c={applyOverride(selected)} onEdit={c=>setEditingCustomer(c)} /> : (
            <div style={{ textAlign:'center', color:'rgba(0,0,0,0.3)', paddingTop:60, fontSize:13 }}>고객을 선택하세요</div>
          )}
        </div>
      </div>
    </div>
      {showRegister && <CustomerRegisterModal onClose={()=>setShowRegister(false)} onSave={data=>{ const newC={...data, id:'nc'+Date.now(), proposals:0, revenue:'—', lastContact:new Date().toISOString().slice(0,10)}; setExtraCustomers(p=>[...p,newC]); }} />}
      {editingCustomer && <CustomerEditModal customer={editingCustomer} onClose={()=>setEditingCustomer(null)} onSave={updated=>{
        setEditedOverrides(prev => ({ ...prev, [updated.id]: { company:updated.company, contact:updated.contact, email:updated.email, tel:updated.tel, type:updated.type, country:updated.country, industry:updated.industry, notes:updated.notes } }));
      }} />}
    </>
  );
}

Object.assign(window, { CustomersView, CustomerEditModal });
