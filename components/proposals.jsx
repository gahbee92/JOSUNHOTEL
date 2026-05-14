
// ── Proposals List View
const ALL_PROPOSALS = [
  { id: 'WJS-2026-0047', customer: 'Samsung C&T', title: 'Global Leadership Forum 2026', amount: '8,500만원', status: 'SENT', date: '2026-04-22', lang: 'EN', owner: '김조선' },
  { id: 'WJS-2026-0046', customer: 'LG Electronics', title: '임원 워크숍 패키지', amount: '3,200만원', status: 'ACCEPTED', date: '2026-04-21', lang: 'KO', owner: '박준혁' },
  { id: 'WJS-2026-0045', customer: 'McKinsey Seoul', title: 'VIP 방한 객실 제안', amount: '1,800만원', status: 'REVIEW', date: '2026-04-20', lang: 'EN', owner: '김조선' },
  { id: 'WJS-2026-0044', customer: 'POSCO Holdings', title: '연간 법인 협약 제안', amount: '2억 4,000만원', status: 'DRAFT', date: '2026-04-19', lang: 'KO', owner: '이수민' },
  { id: 'WJS-2026-0043', customer: 'Hyundai Motor', title: '신차 발표 연회 패키지', amount: '1억 2,000만원', status: 'ACCEPTED', date: '2026-04-18', lang: 'KO', owner: '박준혁' },
  { id: 'WJS-2026-0042', customer: 'Goldman Sachs Seoul', title: 'Executive Retreat Package', amount: '6,400만원', status: 'SENT', date: '2026-04-17', lang: 'EN', owner: '김조선' },
  { id: 'WJS-2026-0041', customer: '아모레퍼시픽', title: 'R&D 워크숍 연회장', amount: '2,100만원', status: 'ACCEPTED', date: '2026-04-15', lang: 'KO', owner: '이수민' },
  { id: 'WJS-2026-0040', customer: 'Bain & Company', title: 'Annual Strategy Off-site', amount: '4,800만원', status: 'REJECTED', date: '2026-04-12', lang: 'EN', owner: '김조선' },
  { id: 'WJS-2026-0039', customer: 'SK하이닉스', title: '주주총회 연회 패키지', amount: '9,200만원', status: 'ACCEPTED', date: '2026-04-10', lang: 'KO', owner: '박준혁' },
  { id: 'WJS-2026-0038', customer: 'Kakao Corp', title: 'M&A 협상 VIP 스위트', amount: '3,600만원', status: 'SENT', date: '2026-04-08', lang: 'KO', owner: '이수민' },
  { id: 'WJS-2026-0037', customer: 'LG Energy Solution', title: 'ESG 글로벌 정상회의 패키지', amount: '5억 4,000만원', status: 'REJECTED', date: '2026-04-05', lang: 'EN', owner: '김조선' },
  { id: 'WJS-2026-0036', customer: 'Naver Cloud', title: 'AI Summit 2026 객실+컨퍼런스', amount: '2억 1,000만원', status: 'REJECTED', date: '2026-04-03', lang: 'KO', owner: '박준혁' },
];


const REJECTION_REASONS = {
  'WJS-2026-0040': { reason: '가격 문제로 롯데호텔로 이동', detail: '객실 단가가 경쟁사 대비 약 15% 높아 최종 계약 불성사. 고객사(Bain & Company) 측에서 롯데호텔 시그니처 패키지 선택.', date: '2026-04-14', contact: '김민준 이사', budget: '4,000만원', competitor: '롯데호텔 서울' },
};

const ACCEPTANCE_REASONS = {
  'WJS-2026-0046': { reason: '맞춤 패키지 제안', detail: '임원 워크숍 일정 + 그랜드볼룸 + 단체 디너 패키지 구성이 경쟁사 대비 통합 운영 측면에서 우수 평가. 박소연 이사가 직접 호텔 투어 후 최종 결정.', date: '2026-04-23', contact: '박소연 이사', amount: '3,200만원', driver: '맞춤 패키지' },
};

function RejectionModal({ proposal, onClose, onSave }) {
  const existing = REJECTION_REASONS[proposal?.id] || {};
  const [reason, setReason] = React.useState(existing.reason || '');
  const [detail, setDetail] = React.useState(existing.detail || '');
  const [competitor, setCompetitor] = React.useState(existing.competitor || '');
  const [budget, setBudget] = React.useState(existing.budget || '');

  const PRESETS = ['가격 문제로 타 호텔 이동','예산 삭감으로 행사 취소','일정 변경','내부 방침 변경','응답 없음','기타'];

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:520, overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ background:'#FDECEA', padding:'16px 24px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:'#C0392B' }}>거절 사유 기록</div>
            <div style={{ fontSize:11, color:'rgba(192,57,43,0.7)', marginTop:2 }}>{proposal?.id} · {proposal?.customer}</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(0,0,0,0.4)' }}>✕</button>
        </div>
        <div style={{ padding:'20px 24px' }}>
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>빠른 선택</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {PRESETS.map(p => (
                <button key={p} onClick={()=>setReason(p)} style={{ padding:'4px 10px', borderRadius:5, fontSize:11, fontWeight:600, border:'1px solid #E8E3DB', background: reason===p?'#FDECEA':'#fff', color:reason===p?'#C0392B':'rgba(0,0,0,0.55)', cursor:'pointer', fontFamily:'inherit' }}>{p}</button>
              ))}
            </div>
          </div>
          {[
            { label:'거절 사유', val:reason, set:setReason, ph:'거절 사유를 입력하세요' },
            { label:'상세 내용', val:detail, set:setDetail, ph:'고객이 언급한 구체적인 사유...', multi:true },
            { label:'경쟁사/이동처', val:competitor, set:setCompetitor, ph:'예: 롯데호텔, 신라호텔...' },
            { label:'고객 예산', val:budget, set:setBudget, ph:'예: 4,000만원' },
          ].map(f => (
            <div key={f.label} style={{ marginBottom:12 }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4, letterSpacing:'0.04em' }}>{f.label}</div>
              {f.multi
                ? <textarea value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph} rows={3}
                    style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', resize:'none', lineHeight:1.6 }} />
                : <input value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph}
                    style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none' }} />
              }
            </div>
          ))}
        </div>
        <div style={{ padding:'12px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ onSave({reason,detail,competitor,budget}); onClose(); }} style={{ padding:'8px 18px', border:'none', borderRadius:7, background:'#C0392B', color:'#fff', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>저장</button>
        </div>
      </div>
    </div>
  );
}

function AcceptanceModal({ proposal, onClose, onSave }) {
  const existing = ACCEPTANCE_REASONS[proposal?.id] || {};
  const [reason, setReason] = React.useState(existing.reason || '');
  const [detail, setDetail] = React.useState(existing.detail || '');
  const [driver, setDriver] = React.useState(existing.driver || '');
  const [amount, setAmount] = React.useState(existing.amount || '');

  const PRESETS = ['가격 경쟁력','브랜드 신뢰도','시설/서비스 품질','입지/접근성','기존 거래 관계','맞춤 패키지 제안'];

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:520, overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ background:'#E8F7EE', padding:'16px 24px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:'#1E7F4E' }}>수주 사유 기록</div>
            <div style={{ fontSize:11, color:'rgba(30,127,78,0.7)', marginTop:2 }}>{proposal?.id} · {proposal?.customer}</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(0,0,0,0.4)' }}>✕</button>
        </div>
        <div style={{ padding:'20px 24px' }}>
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>빠른 선택</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {PRESETS.map(p => (
                <button key={p} onClick={()=>setReason(p)} style={{ padding:'4px 10px', borderRadius:5, fontSize:11, fontWeight:600, border:'1px solid #E8E3DB', background: reason===p?'#E8F7EE':'#fff', color:reason===p?'#1E7F4E':'rgba(0,0,0,0.55)', cursor:'pointer', fontFamily:'inherit' }}>{p}</button>
              ))}
            </div>
          </div>
          {[
            { label:'수주 사유', val:reason, set:setReason, ph:'수주 사유를 입력하세요' },
            { label:'상세 내용', val:detail, set:setDetail, ph:'고객이 언급한 결정 배경, 협상 과정, 핵심 셀링 포인트...', multi:true },
            { label:'결정 요인', val:driver, set:setDriver, ph:'예: 맞춤 패키지, 가격 협상, 임원 직접 투어' },
            { label:'최종 계약 금액', val:amount, set:setAmount, ph:'예: 3,200만원' },
          ].map(f => (
            <div key={f.label} style={{ marginBottom:12 }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4, letterSpacing:'0.04em' }}>{f.label}</div>
              {f.multi
                ? <textarea value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph} rows={3}
                    style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', resize:'none', lineHeight:1.6 }} />
                : <input value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph}
                    style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none' }} />
              }
            </div>
          ))}
        </div>
        <div style={{ padding:'12px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ onSave({reason,detail,driver,amount}); onClose(); }} style={{ padding:'8px 18px', border:'none', borderRadius:7, background:'#1E7F4E', color:'#fff', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>저장</button>
        </div>
      </div>
    </div>
  );
}

function ProposalDetailModal({ proposal, onClose }) {
  const [copied, setCopied] = React.useState(false);
  const [pdfDone, setPdfDone] = React.useState(false);

  const linkUrl = `https://sales.westinjosun.kr/p/${proposal.id}`;

  const handleCopyLink = () => {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = linkUrl;
      ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(linkUrl).catch(fallback);
    } else {
      fallback();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPdf = () => {
    setPdfDone(true);
    setTimeout(() => setPdfDone(false), 2200);
  };

  const statusInfo = STATUS_CONFIG[proposal.status] || { label: proposal.status, color: '#0D1B34', bg: '#F0EDE8' };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:12, width:760, maxHeight:'92vh', display:'flex', flexDirection:'column', overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.3)' }} onClick={e=>e.stopPropagation()}>
        {/* Header */}
        <div style={{ padding:'14px 20px', background:'#0D1B34', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
          <div>
            <div style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(201,169,110,0.7)', marginBottom:2 }}>THE WESTIN JOSUN SEOUL · PROPOSAL</div>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>{proposal.id} · {proposal.title}</div>
          </div>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <span style={{ fontSize:11, color:'rgba(255,255,255,0.45)' }}>{proposal.customer} · {proposal.lang}</span>
            <button onClick={onClose} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:28, height:28, borderRadius:'50%', cursor:'pointer', fontSize:14, fontFamily:'inherit' }}>✕</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex:1, overflowY:'auto', padding:'28px 32px', background:'#FAFAF8' }}>
          <div style={{ maxWidth:640, margin:'0 auto', background:'#fff', border:'1px solid #F0EDE8', borderRadius:10, overflow:'hidden' }}>
            {/* Document head */}
            <div style={{ padding:'28px 32px 22px', borderBottom:'1px solid #F0EDE8' }}>
              <div style={{ fontSize:10, letterSpacing:'0.26em', color:'#C9A96E', fontWeight:800 }}>PROPOSAL</div>
              <div style={{ fontSize:22, fontWeight:800, color:'#0D1B34', marginTop:4, letterSpacing:'-0.01em' }}>{proposal.title}</div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginTop:18, gap:16 }}>
                <div>
                  <div style={{ fontSize:10, color:'rgba(0,0,0,0.45)', fontWeight:600, letterSpacing:'0.06em' }}>CLIENT</div>
                  <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34', marginTop:3 }}>{proposal.customer}</div>
                </div>
                <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:4, fontSize:10, fontWeight:800, letterSpacing:'0.08em', background:statusInfo.bg, color:statusInfo.color }}>{statusInfo.label}</span>
              </div>
            </div>

            {/* Meta grid */}
            <div style={{ padding:'20px 32px', borderBottom:'1px solid #F0EDE8', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px 24px' }}>
              {[
                ['제안서 번호', proposal.id],
                ['작성일', proposal.date],
                ['담당자', proposal.owner],
                ['언어', proposal.lang],
              ].map(([k, v]) => (
                <div key={k} style={{ display:'flex', gap:10, fontSize:12, padding:'6px 0', borderBottom:'1px dashed #F5F3EF' }}>
                  <div style={{ width:80, color:'rgba(0,0,0,0.45)', fontWeight:600 }}>{k}</div>
                  <div style={{ color:'#0D1B34', fontWeight:600 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Sample sections */}
            <div style={{ padding:'22px 32px', borderBottom:'1px solid #F0EDE8' }}>
              <div style={{ fontSize:10, letterSpacing:'0.22em', color:'#C9A96E', fontWeight:800 }}>01 · OVERVIEW</div>
              <div style={{ fontSize:14, fontWeight:800, color:'#0D1B34', marginTop:4 }}>제안 개요</div>
              <p style={{ fontSize:12.5, color:'rgba(0,0,0,0.65)', marginTop:10, lineHeight:1.75 }}>
                THE WESTIN JOSUN SEOUL이 <strong style={{ color:'#0D1B34' }}>{proposal.customer}</strong> 귀하께 제안드리는 맞춤형 호스피탈리티 패키지입니다.
                객실 · F&amp;B · 연회 · 부대시설을 포함한 통합 견적 내역과 운영 일정이 본 제안서에 포함되어 있습니다.
              </p>
            </div>

            <div style={{ padding:'22px 32px', borderBottom:'1px solid #F0EDE8' }}>
              <div style={{ fontSize:10, letterSpacing:'0.22em', color:'#C9A96E', fontWeight:800 }}>02 · INCLUSIONS</div>
              <div style={{ fontSize:14, fontWeight:800, color:'#0D1B34', marginTop:4 }}>포함 항목</div>
              <ul style={{ listStyle:'none', padding:0, margin:'12px 0 0' }}>
                {['디럭스 · 이그제큐티브 객실 · 조식 포함','그랜드볼룸 · 컨퍼런스룸 대관','웰컴 칵테일 리셉션 · VIP 어메니티','전담 컨시어지 · 발렛파킹 · 비즈니스 라운지'].map((it, i) => (
                  <li key={i} style={{ padding:'9px 0 9px 22px', position:'relative', fontSize:12, color:'rgba(0,0,0,0.72)', borderBottom:'1px dashed #F0EDE8' }}>
                    <span style={{ position:'absolute', left:4, top:11, color:'#C9A96E', fontSize:9 }}>◆</span>{it}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ padding:'22px 32px', background:'linear-gradient(135deg, rgba(201,169,110,0.10) 0%, rgba(255,210,122,0.04) 100%)' }}>
              <div style={{ fontSize:10, letterSpacing:'0.22em', color:'#B8830A', fontWeight:800 }}>03 · TOTAL</div>
              <div style={{ fontSize:14, fontWeight:800, color:'#0D1B34', marginTop:4 }}>제안 금액</div>
              <div style={{ marginTop:14, padding:'18px 22px', background:'linear-gradient(135deg, #0D1B34 0%, #1E3A6E 100%)', color:'#fff', borderRadius:10, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div style={{ fontSize:11, letterSpacing:'0.18em', color:'rgba(201,169,110,0.9)', fontWeight:800 }}>
                  TOTAL PROPOSAL
                  <div style={{ color:'#fff', fontSize:12, fontWeight:700, marginTop:4, letterSpacing:'0.04em' }}>총 제안가 (VAT 별도)</div>
                </div>
                <div style={{ fontSize:26, fontWeight:900, color:'#C9A96E', fontVariantNumeric:'tabular-nums' }}>{proposal.amount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:'14px 20px', borderTop:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0, background:'#fff' }}>
          <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)' }}>{proposal.customer} · {proposal.date}</div>
          <div style={{ display:'flex', gap:8 }}>
            <button onClick={handleCopyLink} style={{ padding:'8px 16px', borderRadius:7, fontSize:12, fontWeight:700, border:'1px solid #C9A96E', background:'#fff', color:'#B8830A', cursor:'pointer', fontFamily:'inherit' }}>HTML 링크 생성</button>
            <button onClick={handleDownloadPdf} style={{ padding:'8px 16px', borderRadius:7, fontSize:12, fontWeight:700, border:'none', background:'#0D1B34', color:'#C9A96E', cursor:'pointer', fontFamily:'inherit' }}>PDF로 다운로드</button>
            <button onClick={onClose} style={{ padding:'8px 16px', borderRadius:7, fontSize:12, fontWeight:600, border:'1px solid #E8E3DB', background:'#fff', color:'rgba(0,0,0,0.6)', cursor:'pointer', fontFamily:'inherit' }}>닫기</button>
          </div>
        </div>
      </div>

      {copied && (
        <div style={{ position:'fixed', bottom:24, right:24, background:'#1E7F4E', color:'#fff', padding:'12px 18px', borderRadius:10, fontSize:13, fontWeight:700, boxShadow:'0 8px 24px rgba(30,127,78,0.35)', zIndex:1100, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:16 }}>✓</span>
          <div>
            <div>HTML 링크가 복사되었습니다</div>
            <div style={{ fontSize:10, fontWeight:400, opacity:0.85, marginTop:1 }}>{linkUrl}</div>
          </div>
        </div>
      )}

      {pdfDone && (
        <div style={{ position:'fixed', bottom:24, right:24, background:'#0D1B34', color:'#fff', padding:'12px 18px', borderRadius:10, fontSize:13, fontWeight:700, boxShadow:'0 8px 24px rgba(0,0,0,0.35)', zIndex:1100, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:16, color:'#C9A96E' }}>↓</span>
          <div>
            <div>PDF 다운로드 완료</div>
            <div style={{ fontSize:10, fontWeight:400, opacity:0.75, marginTop:1 }}>{proposal.id}.pdf</div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProposalList({ onNavigate }) {
  const [filter, setFilter] = React.useState('ALL');
  const [search, setSearch] = React.useState(() => {
    const presearch = window.__proposalSearch;
    if (presearch) { delete window.__proposalSearch; return presearch; }
    return '';
  });
  const [rejectionModal, setRejectionModal] = React.useState(null);
  const [rejections, setRejections] = React.useState(REJECTION_REASONS);
  const [acceptanceModal, setAcceptanceModal] = React.useState(null);
  const [acceptances, setAcceptances] = React.useState(ACCEPTANCE_REASONS);
  const [detailModal, setDetailModal] = React.useState(null);

  const statuses = ['ALL', 'DRAFT', 'REVIEW', 'SENT', 'ACCEPTED', 'REJECTED'];
  const filtered = ALL_PROPOSALS.filter(p => {
    const matchStatus = filter === 'ALL' || p.status === filter;
    const matchSearch = p.customer.toLowerCase().includes(search.toLowerCase()) ||
      p.title.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search);
    return matchStatus && matchSearch;
  });

  const counts = {};
  statuses.forEach(s => counts[s] = s === 'ALL' ? ALL_PROPOSALS.length : ALL_PROPOSALS.filter(p => p.status === s).length);

  return (
    <div style={{ padding: '32px 36px', flex: 1, overflowY: 'auto', background: '#F8F7F4' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#0D1B34', letterSpacing: '-0.02em' }}>제안 관리</div>
        <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', marginTop: 4 }}>총 {ALL_PROPOSALS.length}건 · 이번 달 신규 47건</div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, overflow:'hidden', flexShrink:0 }}>
          {statuses.map(s => {
            const active = filter === s;
            return (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding:'8px 14px', border:'none',
                background: active ? '#0D1B34' : 'transparent',
                color: active ? '#C9A96E' : 'rgba(0,0,0,0.5)',
                fontSize:12, fontWeight: active ? 700 : 500,
                cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s'
              }}>
                {s === 'ALL' ? '전체' : STATUS_CONFIG[s]?.label} <span style={{ opacity:0.55, fontWeight:600 }}>{counts[s]}</span>
              </button>
            );
          })}
        </div>
        <button onClick={() => { window.__resetBuilder = true; onNavigate('builder'); }} style={{
          background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:8,
          padding:'8px 16px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit'
        }}>+ 제안 작성</button>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, padding:'0 12px', alignItems:'center', gap:8, flex:1, maxWidth:280 }}>
          <span style={{ color:'rgba(0,0,0,0.3)' }}>⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="제안서 번호, 고객사, 제목 검색…"
            style={{ border:'none', outline:'none', fontSize:13, padding:'8px 0', fontFamily:'inherit', color:'#0D1B34', background:'transparent', width:'100%' }} />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#FAFAF8', borderBottom: '1px solid #F2F0EC' }}>
              {['제안서 번호','고객사','제목','제안 금액','언어','담당자','상태','작성일',''].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: 11, color: 'rgba(0,0,0,0.45)', fontWeight: 600, letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={i} style={{ borderTop: i > 0 ? '1px solid #F5F3EF' : 'none' }}
                onMouseEnter={e => e.currentTarget.style.background = '#FAFAF8'}
                onMouseLeave={e => e.currentTarget.style.background = ''}>
                <td style={{ padding: '13px 16px', fontSize: 12, color: '#1A6DB5', fontWeight: 600, whiteSpace: 'nowrap' }}>{p.id}</td>
                <td style={{ padding: '13px 16px', fontSize: 13, color: '#0D1B34', fontWeight: 600 }}>{p.customer}</td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(0,0,0,0.65)', maxWidth: 200 }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                </td>
                <td style={{ padding: '13px 16px', fontSize: 13, color: '#0D1B34', fontWeight: 700, whiteSpace: 'nowrap' }}>{p.amount}</td>
                <td style={{ padding: '13px 16px' }}>
                  <span style={{
                    display: 'inline-block', padding: '1px 7px', borderRadius: 3, fontSize: 10,
                    fontWeight: 700, letterSpacing: '0.06em',
                    background: p.lang === 'EN' ? '#EBF4FF' : '#F0EDE8',
                    color: p.lang === 'EN' ? '#1A6DB5' : '#6B5A3E'
                  }}>{p.lang}</span>
                </td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(0,0,0,0.6)' }}>{p.owner}</td>
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                    <StatusBadge status={p.status} />
                    {p.status === 'REJECTED' && (
                      <button onClick={()=>setRejectionModal(p)} style={{ fontSize:10, padding:'2px 8px', border:'1px solid #FDECEA', borderRadius:4, background:'#FDECEA', color:'#C0392B', cursor:'pointer', fontFamily:'inherit', fontWeight:600 }}>
                        {rejections[p.id] ? '사유 보기' : '사유 입력'}
                      </button>
                    )}
                    {p.status === 'ACCEPTED' && (
                      <button onClick={()=>setAcceptanceModal(p)} style={{ fontSize:10, padding:'2px 8px', border:'1px solid #C8EAD4', borderRadius:4, background:'#E8F7EE', color:'#1E7F4E', cursor:'pointer', fontFamily:'inherit', fontWeight:600 }}>
                        {acceptances[p.id] ? '사유 보기' : '사유 입력'}
                      </button>
                    )}
                  </div>
                  {p.status === 'REJECTED' && rejections[p.id] && (
                    <div style={{ fontSize:10, color:'rgba(192,57,43,0.8)', marginTop:3, maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{rejections[p.id].reason}</div>
                  )}
                  {p.status === 'ACCEPTED' && acceptances[p.id] && (
                    <div style={{ fontSize:10, color:'rgba(30,127,78,0.85)', marginTop:3, maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{acceptances[p.id].reason}</div>
                  )}
                </td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(0,0,0,0.4)', whiteSpace: 'nowrap' }}>{p.date}</td>
                <td style={{ padding: '13px 16px' }}>
                  {p.status === 'ACCEPTED' || p.status === 'REJECTED' ? (
                    <button onClick={() => setDetailModal(p)} style={{
                      fontSize: 11, color: '#0D1B34', background: '#fff', border: '1px solid #0D1B34',
                      borderRadius: 5, padding: '3px 10px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600
                    }}>상세보기</button>
                  ) : (
                    <button onClick={() => { window.__loadProposalId = p.id; onNavigate('builder'); }} style={{
                      fontSize: 11, color: '#C9A96E', background: 'none', border: '1px solid #C9A96E',
                      borderRadius: 5, padding: '3px 10px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600
                    }}>편집</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rejectionModal && <RejectionModal proposal={rejectionModal} onClose={()=>setRejectionModal(null)} onSave={data=>setRejections(r=>({...r,[rejectionModal.id]:data}))} />}
      {acceptanceModal && <AcceptanceModal proposal={acceptanceModal} onClose={()=>setAcceptanceModal(null)} onSave={data=>setAcceptances(a=>({...a,[acceptanceModal.id]:data}))} />}
      {detailModal && <ProposalDetailModal proposal={detailModal} onClose={()=>setDetailModal(null)} />}
    </div>
  );
}

Object.assign(window, { ProposalList, RejectionModal, AcceptanceModal, ProposalDetailModal });
