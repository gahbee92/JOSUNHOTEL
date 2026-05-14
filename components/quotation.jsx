
// ── 견적서 발송 페이지

const QUOTATION_PROPOSALS = [
  { id:'WJS-2026-0047', customer:'Samsung C&T', title:'Global Leadership Forum 2026', amount:'12,017,500원', contact:'이준혁 부사장', email:'jhlee@samsung.com', tel:'010-1234-5678', lang:'EN' },
  { id:'WJS-2026-0046', customer:'LG Electronics', title:'임원 워크숍 패키지', amount:'9,240,000원', contact:'박소연 이사', email:'sy.park@lge.com', tel:'010-2345-6789', lang:'KO' },
  { id:'WJS-2026-0045', customer:'McKinsey Seoul', title:'VIP 방한 객실 제안', amount:'3,960,000원', contact:'David Kim', email:'d.kim@mckinsey.com', tel:'010-3456-7890', lang:'EN' },
  { id:'WJS-2026-0043', customer:'Hyundai Motor', title:'신차 발표 연회 패키지', amount:'22,000,000원', contact:'김태형 차장', email:'th.kim@hyundai.com', tel:'010-4567-8901', lang:'KO' },
];

const QUOTATION_ITEMS_MAP = {
  'WJS-2026-0047': [
    { name:'로얄 스위트 (Royal Suite)', spec:'18F · 100㎡+ · 3박', unit:'1,800,000원', qty:3, total:'5,400,000원' },
    { name:'그랜드 볼룸 (Grand Ballroom)', spec:'2F · 700㎡ · 1일', unit:'협의', qty:1, total:'협의' },
    { name:'아리아 갈라 디너', spec:'B1F · 30인', unit:'120,000원/인', qty:30, total:'3,600,000원' },
    { name:'Mercedes-Benz S580', spec:'공항 픽업/드롭 2회', unit:'350,000원/회', qty:2, total:'700,000원' },
    { name:'스파 서비스 단체', spec:'B2F · 10인', unit:'180,000원/인', qty:10, total:'1,800,000원' },
  ],
};

const QUOTATION_SCENE_LABELS = {
  '객실':    ['외관 사진', '침실', '욕실', '라운지'],
  '연회장':  ['전체 뷰', '무대', '좌석 배치', '입구'],
  '레스토랑':['외관 사진', '홀 전경', '시그니처 메뉴', '셰프 테이블'],
  '차량':    ['외부 사진', '내부 사진', '좌석', '측면 사진'],
  '부대시설':['전체 뷰', '입구', '시설 사진', '부속 공간'],
};

function inferQuotationCat(name) {
  if (/스위트|디럭스|이그제큐티브|객실|킹|트윈|Suite|Room/i.test(name)) return '객실';
  if (/볼룸|연회장|Hall|Ballroom/i.test(name)) return '연회장';
  if (/디너|아리아|홍연|루브리카|스시|Aria|Hong|Sushi|레스토랑|뷔페/i.test(name)) return '레스토랑';
  if (/Mercedes|Hyundai|Kia|G90|Carnival|Staria|차량|리무진|승합|공항/i.test(name)) return '차량';
  return '부대시설';
}

function QuotationDoc({ proposal, signed, hotelSigned }) {
  const items = QUOTATION_ITEMS_MAP[proposal?.id] || [
    { name:'객실 패키지', spec:'상세 제안서 참조', unit:'협의', qty:1, total:'협의' },
  ];
  const today = new Date().toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' });
  const [expandedIdx, setExpandedIdx] = React.useState(null);

  React.useEffect(() => { setExpandedIdx(null); }, [proposal?.id]);

  return (
    <div style={{ background:'#fff', borderRadius:8, overflow:'hidden', fontFamily:'inherit', border:'1px solid #E8E3DB' }}>
      {/* Header */}
      <div style={{ background:'#0D1B34', padding:'24px 32px', display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
        <div>
          <div style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(201,169,110,0.6)', marginBottom:4 }}>THE WESTIN JOSUN SEOUL</div>
          <div style={{ fontSize:20, fontWeight:800, color:'#fff' }}>견 적 서</div>
          <div style={{ fontSize:10, color:'rgba(255,255,255,0.4)', marginTop:4 }}>QUOTATION</div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginBottom:2 }}>문서번호: {proposal?.id || '—'}-Q</div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>발행일: {today}</div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginTop:2 }}>유효기간: 2026. 05. 31.</div>
        </div>
      </div>

      {/* Customer / Hotel info */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', borderBottom:'1px solid #E8E3DB' }}>
        <div style={{ padding:'16px 20px', borderRight:'1px solid #E8E3DB' }}>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:10 }}>수신 (BILL TO)</div>
          <div style={{ fontSize:14, fontWeight:800, color:'#0D1B34', marginBottom:4 }}>{proposal?.customer || '—'}</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', marginBottom:2 }}>담당: {proposal?.contact || '—'}</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', marginBottom:2 }}>{proposal?.email || '—'}</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)' }}>{proposal?.tel || '—'}</div>
        </div>
        <div style={{ padding:'16px 20px' }}>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:10 }}>발신 (FROM)</div>
          <div style={{ fontSize:14, fontWeight:800, color:'#0D1B34', marginBottom:4 }}>더 웨스틴 조선 서울</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', marginBottom:2 }}>담당: 김조선 (Sales Manager)</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', marginBottom:2 }}>js.kim@westin-josun.com</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)' }}>T: 02-771-2200</div>
        </div>
      </div>

      {/* Title */}
      <div style={{ padding:'14px 20px', background:'#FAFAF8', borderBottom:'1px solid #E8E3DB' }}>
        <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>건명: {proposal?.title || '—'}</div>
      </div>

      {/* Items table */}
      <div style={{ padding:'0 20px' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
          <thead>
            <tr style={{ background:'#F8F7F4' }}>
              {['No.','상품명','사양/규격','단가','수량','합계'].map((h,i) => (
                <th key={h} style={{ padding:'9px 10px', textAlign: i >= 3 ? 'right' : 'left', fontSize:11, color:'rgba(0,0,0,0.45)', fontWeight:700, borderBottom:'2px solid #E8E3DB', letterSpacing:'0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => {
              const isOpen = expandedIdx === i;
              const cat = inferQuotationCat(item.name);
              const scenes = QUOTATION_SCENE_LABELS[cat] || ['이미지 1','이미지 2','이미지 3','이미지 4'];
              return (
                <React.Fragment key={i}>
                  <tr onClick={() => setExpandedIdx(isOpen ? null : i)}
                    style={{ borderBottom:'1px solid #F5F3EF', cursor:'pointer', background:isOpen?'#FAFAF8':'transparent', transition:'background 0.15s' }}
                    onMouseEnter={e=>{ if(!isOpen) e.currentTarget.style.background='#FBFAF7'; }}
                    onMouseLeave={e=>{ if(!isOpen) e.currentTarget.style.background='transparent'; }}>
                    <td style={{ padding:'10px', color:'rgba(0,0,0,0.4)', fontSize:11, width:28 }}>{i+1}</td>
                    <td style={{ padding:'10px', fontWeight:600, color:'#0D1B34' }}>
                      <span style={{ marginRight:6, color:'#C9A96E', fontSize:9, display:'inline-block', transform:isOpen?'rotate(90deg)':'rotate(0deg)', transition:'transform 0.15s' }}>▶</span>
                      {item.name}
                    </td>
                    <td style={{ padding:'10px', color:'rgba(0,0,0,0.55)', fontSize:11 }}>{item.spec}</td>
                    <td style={{ padding:'10px', textAlign:'right', color:'rgba(0,0,0,0.65)' }}>{item.unit}</td>
                    <td style={{ padding:'10px', textAlign:'right', color:'rgba(0,0,0,0.65)' }}>{item.qty}</td>
                    <td style={{ padding:'10px', textAlign:'right', fontWeight:700, color:'#0D1B34' }}>{item.total}</td>
                  </tr>
                  {isOpen && (
                    <tr>
                      <td colSpan={6} style={{ padding:'4px 10px 14px', background:'#FAFAF8', borderBottom:'1px solid #F5F3EF' }}>
                        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:8 }}>
                          {scenes.map((scene, si) => (
                            <div key={si} style={{ borderRadius:6, overflow:'hidden', height:96, border:'1px solid #ddd6cc', background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                              <span style={{ fontSize:10, color:'rgba(0,0,0,0.45)', fontFamily:'monospace', textAlign:'center', lineHeight:1.5, padding:'0 6px', whiteSpace:'pre-line' }}>{`${item.name}\n${scene}`}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div style={{ padding:'12px 20px 16px', background:'#FAFAF8', borderTop:'1px solid #E8E3DB' }}>
        <div style={{ display:'flex', justifyContent:'flex-end' }}>
          <div style={{ width:280 }}>
            {[
              { label:'소계', value:'11,500,000원' },
              { label:'Special DC (5%)', value:'-575,000원', red:true },
              { label:'부가세 (VAT 10%)', value:'1,092,500원' },
            ].map(row => (
              <div key={row.label} style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', fontSize:12, borderBottom:'1px solid #F0EDE8' }}>
                <span style={{ color:'rgba(0,0,0,0.5)' }}>{row.label}</span>
                <span style={{ fontWeight:600, color: row.red ? '#C0392B' : '#0D1B34' }}>{row.value}</span>
              </div>
            ))}
            <div style={{ display:'flex', justifyContent:'space-between', padding:'10px 12px', background:'#0D1B34', borderRadius:6, marginTop:8 }}>
              <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.6)', letterSpacing:'0.04em' }}>합계 (TOTAL)</span>
              <span style={{ fontSize:17, fontWeight:800, color:'#C9A96E' }}>{proposal?.amount || '—'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Signatures */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:0, borderTop:'2px solid #E8E3DB', margin:'0 20px', marginBottom:20 }}>
        <div style={{ padding:'16px 12px 16px 0', borderRight:'1px dashed #E8E3DB' }}>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:12 }}>고객 확인 서명</div>
          {signed
            ? <div style={{ padding:'10px 14px', background:'#E8F7EE', borderRadius:8, border:'1px solid #A8DFB8', textAlign:'center' }}>
                <div style={{ fontSize:18, color:'#1E7F4E', fontWeight:800, fontFamily:'serif', letterSpacing:'0.1em' }}>{proposal?.contact}</div>
                <div style={{ fontSize:9, color:'rgba(0,0,0,0.4)', marginTop:4 }}>{new Date().toLocaleDateString('ko-KR')}</div>
              </div>
            : <div style={{ height:50, border:'1px dashed #D0C9BF', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontSize:11, color:'rgba(0,0,0,0.3)' }}>서명란</span>
              </div>
          }
          <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginTop:8 }}>{proposal?.contact || '—'} <span style={{ color:'rgba(0,0,0,0.35)'}}>({proposal?.customer})</span></div>
        </div>
        <div style={{ padding:'16px 0 16px 12px' }}>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:12 }}>호텔 확인 서명</div>
          {hotelSigned
            ? <div style={{ padding:'10px 14px', background:'#F8F4EC', borderRadius:8, border:'1px solid #C9A96E66', textAlign:'center' }}>
                <div style={{ fontSize:16, color:'#C9A96E', fontWeight:800, fontFamily:'serif', letterSpacing:'0.1em' }}>김조선</div>
                <div style={{ fontSize:9, color:'rgba(0,0,0,0.4)', marginTop:4 }}>{new Date().toLocaleDateString('ko-KR')}</div>
              </div>
            : <div style={{ height:50, border:'1px dashed #D0C9BF', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontSize:11, color:'rgba(0,0,0,0.3)' }}>서명란</span>
              </div>
          }
          <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginTop:8 }}>김조선 <span style={{ color:'rgba(0,0,0,0.35)' }}>(더 웨스틴 조선 서울)</span></div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background:'#0D1B34', padding:'10px 20px', textAlign:'center' }}>
        <div style={{ fontSize:9, color:'rgba(255,255,255,0.3)', letterSpacing:'0.06em' }}>THE WESTIN JOSUN SEOUL · 서울특별시 중구 소공로 106 · T: 02-771-2200 · www.marriott.com/westin-josun-seoul</div>
      </div>
    </div>
  );
}

function QuotationView() {
  const [selectedProp, setSelectedProp] = React.useState(null);
  const [signed, setSigned] = React.useState(false);
  const [hotelSigned, setHotelSigned] = React.useState(false);
  const [sending, setSending] = React.useState('');
  const [sent, setSent] = React.useState('');

  const handleSend = (method) => {
    setSending(method);
    setTimeout(() => { setSending(''); setSent(method); setTimeout(() => setSent(''), 3000); }, 1800);
  };

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', background:'#F8F7F4', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ padding:'32px 36px 16px', background:'#F8F7F4', flexShrink:0 }}>
        <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>견적서 발송</div>
        <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>서명 포함 견적서 송부</div>
      </div>
      {/* Toolbar */}
      <div style={{ margin:'0 36px', padding:'10px 16px', background:'#fff', border:'1px solid #E8E3DB', borderRadius:'8px 8px 0 0', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, gap:12, minHeight:42 }}>
        <div style={{ fontSize:12, fontWeight:700, color:'#0D1B34' }}>📄 견적서 작성 & 송부</div>
        {selectedProp && (
          <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
            <span style={{ fontSize:11, color:'#1A6DB5', fontWeight:700 }}>{selectedProp.id}</span>
            <span style={{ fontSize:12, fontWeight:600, color:'#0D1B34', maxWidth:220, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{selectedProp.customer} · {selectedProp.title}</span>
            <button onClick={()=>{ setSelectedProp(null); setSigned(false); setHotelSigned(false); }}
              style={{ padding:'4px 10px', borderRadius:5, fontSize:10, fontWeight:600, border:'1px solid #E8E3DB', background:'#fff', color:'rgba(0,0,0,0.5)', cursor:'pointer', fontFamily:'inherit' }}>
              ← 다른 제안서
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ flex:1, overflow:'hidden', display:'flex', margin:'0 36px 32px', padding:'16px', gap:16, background:'#fff', border:'1px solid #E8E3DB', borderTop:'none', borderRadius:'0 0 8px 8px' }}>

        <>
            {/* Left: proposal selector + options */}
            <div style={{ width:320, flexShrink:0, display:'flex', flexDirection:'column', gap:10, overflowY:'auto' }}>
              {QUOTATION_PROPOSALS.map(p => {
                const sel = selectedProp?.id === p.id;
                return (
                  <div key={p.id} onClick={()=>{setSelectedProp(p);setSigned(false);setHotelSigned(false);}}
                    style={{
                      background:'#fff', borderRadius:10, padding:'14px 16px', cursor:'pointer',
                      border: sel ? '2px solid #C9A96E' : '1.5px solid rgba(0,0,0,0.07)',
                      boxShadow: sel ? '0 4px 14px rgba(201,169,110,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
                      transition:'all 0.15s', opacity: selectedProp && !sel ? 0.5 : 1
                    }}
                    onMouseEnter={e => { if (!sel) e.currentTarget.style.borderColor = '#C9A96E66'; }}
                    onMouseLeave={e => { if (!sel) e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'; }}>
                    <div style={{ fontSize:11, color:'#1A6DB5', fontWeight:700, marginBottom:4 }}>{p.id}</div>
                    <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34', marginBottom:2 }}>{p.customer}</div>
                    <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', marginBottom:6 }}>{p.title}</div>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <span style={{ fontSize:12, color:'#C9A96E', fontWeight:700 }}>{p.amount}</span>
                      <span style={{
                        fontSize:9, padding:'2px 6px', borderRadius:3, fontWeight:800,
                        background: p.lang === 'EN' ? '#EBF4FF' : '#F0EDE8',
                        color: p.lang === 'EN' ? '#1A6DB5' : '#6B5A3E', letterSpacing:'0.06em'
                      }}>{p.lang}</span>
                    </div>
                  </div>
                );
              })}

              {selectedProp && (
                <>
                  {/* Signature options */}
                  <div style={{ background:'#fff', borderRadius:10, padding:'14px', border:'1px solid rgba(0,0,0,0.07)', marginTop:4 }}>
                    <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:10, letterSpacing:'0.06em' }}>서명 설정</div>
                    {[
                      { label:'호텔 서명 추가', val:hotelSigned, set:setHotelSigned },
                      { label:'고객 서명 추가 (시뮬레이션)', val:signed, set:setSigned },
                    ].map(opt => (
                      <div key={opt.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                        <span style={{ fontSize:12, color:'#0D1B34' }}>{opt.label}</span>
                        <button onClick={()=>opt.set(!opt.val)} style={{ width:40, height:22, borderRadius:11, border:'none', cursor:'pointer', background:opt.val?'#0D1B34':'#E8E3DB', position:'relative', transition:'background 0.2s', flexShrink:0 }}>
                          <div style={{ position:'absolute', top:2, width:16, height:16, borderRadius:'50%', background:'#fff', left:opt.val?22:2, transition:'left 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Send buttons */}
                  <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:4 }}>
                    {[
                      { method:'email', label:'✉ 이메일로 송부', bg:'#0D1B34', color:'#C9A96E' },
                      { method:'kakao', label:'💬 카카오톡으로 송부', bg:'#FAE100', color:'#3C1E1E' },
                    ].map(btn => (
                      <button key={btn.method} onClick={()=>handleSend(btn.method)} style={{ width:'100%', padding:'11px', border:'none', borderRadius:8, background: sending===btn.method ? '#666' : sent===btn.method ? '#1E7F4E' : btn.bg, color: sending===btn.method || sent===btn.method ? '#fff' : btn.color, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' }}>
                        {sending===btn.method ? '전송 중…' : sent===btn.method ? '✓ 전송 완료' : btn.label}
                      </button>
                    ))}
                    <button onClick={()=>window.print?.()} style={{ width:'100%', padding:'9px', border:'1px solid #E8E3DB', borderRadius:8, background:'#fff', color:'rgba(0,0,0,0.6)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>🖨 PDF로 저장</button>
                    <button onClick={()=>{setSelectedProp(null);setSigned(false);setHotelSigned(false);}} style={{ width:'100%', padding:'8px', border:'1px solid #E8E3DB', borderRadius:8, background:'#fff', color:'rgba(0,0,0,0.4)', fontSize:11, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>← 다른 제안서 선택</button>
                  </div>
                </>
              )}
            </div>

            {/* Right: quotation document preview OR empty state */}
            {selectedProp ? (
              <div style={{ flex:1, overflowY:'auto' }}>
                <QuotationDoc proposal={selectedProp} signed={signed} hotelSigned={hotelSigned} />
              </div>
            ) : (
              <div style={{ flex:1, display:'flex', alignItems:'flex-start', justifyContent:'flex-start', paddingTop:60, paddingLeft:80 }}>
                <div style={{ textAlign:'center', maxWidth:360, padding:'48px 32px', background:'#fff', borderRadius:14, border:'1px dashed #D6CFC0' }}>
                  <div style={{ width:64, height:64, borderRadius:14, background:'#F8F4EC', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px', fontSize:28, color:'#C9A96E' }}>📄</div>
                  <div style={{ fontSize:15, fontWeight:800, color:'#0D1B34', marginBottom:8 }}>견적서를 만들 제안서를 선택하세요</div>
                  <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)', lineHeight:1.7 }}>
                    좌측 목록에서 제안서를 클릭하면<br/>견적서 미리보기·서명 설정·송부 옵션이 활성화됩니다.
                  </div>
                </div>
              </div>
            )}
          </>
      </div>
    </div>
  );
}

Object.assign(window, { QuotationView });
