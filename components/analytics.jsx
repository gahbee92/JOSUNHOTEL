
// ── Analytics View

const MONTHLY_CUSTOMERS = [
  { name:'Samsung C&T', proposals:5, contracts:2, revenue:3420 },
  { name:'McKinsey Seoul', proposals:4, contracts:2, revenue:2800 },
  { name:'Goldman Sachs Seoul', proposals:3, contracts:1, revenue:1960 },
  { name:'SK하이닉스', proposals:2, contracts:1, revenue:1840 },
  { name:'Hyundai Motor', proposals:2, contracts:1, revenue:1200 },
  { name:'LG Electronics', proposals:3, contracts:1, revenue:920 },
  { name:'아모레퍼시픽', proposals:2, contracts:1, revenue:630 },
  { name:'Kakao Corp', proposals:1, contracts:0, revenue:0 },
];

const SALES_MONTHLY = {
  '김조선': { proposals:[4,5,3,6,5,4,5,6,4,7,5,6], contracts:[1,1,1,1,1,1,1,2,1,1,1,2], revenue:[820,950,710,1200,980,840,1100,1600,880,1400,1050,1240] },
  '박준혁': { proposals:[3,4,3,4,4,3,4,4,3,5,4,4], contracts:[1,1,0,1,1,1,1,1,1,1,1,1], revenue:[610,720,540,880,750,640,810,920,700,1100,820,940] },
  '이수민': { proposals:[2,3,3,3,3,2,3,3,3,4,3,3], contracts:[0,1,1,1,0,1,1,0,1,1,1,0], revenue:[380,520,490,640,420,580,710,450,660,820,590,470] },
};

function MonthlyReport() {
  const [salesperson, setSalesperson] = React.useState('김조선');
  const [month, setMonth] = React.useState(3);
  const MONTHS = ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'];
  const data = SALES_MONTHLY[salesperson] || SALES_MONTHLY['김조선'];
  const maxRev = Math.max(...data.revenue);
  const totalRev = MONTHLY_CUSTOMERS.reduce((s,x) => s + x.revenue, 0);
  const annualRev = data.revenue.slice(0, month + 1).reduce((a, b) => a + b, 0);

  const handlePDF = () => {
    const printWin = window.open('', '_blank');
    if (!printWin) return;
    const rows = MONTHLY_CUSTOMERS.sort((a,b) => b.revenue - a.revenue).map(c =>
      '<tr><td>' + c.name + '</td><td>' + c.proposals + '건</td><td>' + c.contracts + '건</td><td style="font-weight:700">' + (c.revenue > 0 ? c.revenue.toLocaleString() : '—') + '</td></tr>'
    ).join('');
    printWin.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + salesperson + ' ' + MONTHS[month] + ' 월간 보고서</title>' +
      '<style>body{font-family:sans-serif;padding:32px;color:#0D1B34;}' +
      'h2{font-size:20px;margin-bottom:4px;} .sub{color:#888;font-size:13px;margin-bottom:24px;}' +
      '.kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px;}' +
      '.kpi-card{border:1px solid #eee;border-radius:8px;padding:14px;}' +
      '.kpi-label{font-size:11px;color:#888;margin-bottom:4px;}' +
      '.kpi-value{font-size:20px;font-weight:800;}' +
      'table{width:100%;border-collapse:collapse;margin-top:8px;}' +
      'th,td{padding:9px 12px;border-bottom:1px solid #eee;text-align:left;font-size:12px;}' +
      'th{background:#F8F7F4;font-weight:700;font-size:11px;}' +
      '.footer{margin-top:32px;font-size:10px;color:#aaa;text-align:center;}' +
      '@media print{@page{size:A4;margin:16mm;}}</style></head><body>' +
      '<div style="background:#0D1B34;padding:18px 22px;border-radius:8px;margin-bottom:20px;">' +
      '<div style="font-size:9px;letter-spacing:0.15em;color:#C9A96E;">THE WESTIN JOSUN SEOUL</div>' +
      '<div style="font-size:18px;font-weight:800;color:#fff;margin-top:4px;">월간 영업 보고서</div>' +
      '<div style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:4px;">' + salesperson + ' · 2026년 ' + MONTHS[month] + ' · ' + new Date().toLocaleDateString('ko-KR') + '</div></div>' +
      '<div class="kpi">' +
      '<div class="kpi-card"><div class="kpi-label">제안서 발송</div><div class="kpi-value" style="color:#1A6DB5">' + data.proposals[month] + '건</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">계약 체결</div><div class="kpi-value" style="color:#1E7F4E">' + data.contracts[month] + '건</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">월 매출</div><div class="kpi-value" style="color:#C9A96E">' + data.revenue[month].toLocaleString() + '만원</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">연간 누계</div><div class="kpi-value">' + annualRev.toLocaleString() + '만원</div></div>' +
      '</div>' +
      '<h3 style="font-size:13px;margin-bottom:10px;">고객별 매출 현황</h3>' +
      '<table><thead><tr><th>고객사</th><th>제안서</th><th>계약</th><th>매출(만원)</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="footer">THE WESTIN JOSUN SEOUL · 서울특별시 중구 소공로 106</div>' +
      '<script>window.onload=function(){window.print();}<\/script></body></html>'
    );
    printWin.document.close();
  };

  return (
    <div>
      {/* Controls */}
      <div style={{ display:'flex', gap:12, alignItems:'flex-end', marginBottom:20, flexWrap:'wrap' }}>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.4)', marginBottom:4, letterSpacing:'0.06em' }}>담당자</div>
          <select value={salesperson} onChange={e => setSalesperson(e.target.value)}
            style={{ padding:'8px 12px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:13, fontFamily:'inherit', color:'#0D1B34', background:'#fff', outline:'none' }}>
            {Object.keys(SALES_MONTHLY).map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.4)', marginBottom:4, letterSpacing:'0.06em' }}>월</div>
          <select value={month} onChange={e => setMonth(Number(e.target.value))}
            style={{ padding:'8px 12px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:13, fontFamily:'inherit', color:'#0D1B34', background:'#fff', outline:'none' }}>
            {MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
          </select>
        </div>
        <button onClick={handlePDF} style={{ marginLeft:'auto', padding:'9px 20px', border:'none', borderRadius:7, background:'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:6 }}>
          📄 PDF 다운로드
        </button>
      </div>

      {/* Report header */}
      <div style={{ background:'#0D1B34', borderRadius:12, padding:'20px 24px', marginBottom:16 }}>
        <div style={{ fontSize:9, letterSpacing:'0.15em', color:'rgba(201,169,110,0.6)', marginBottom:4 }}>THE WESTIN JOSUN SEOUL</div>
        <div style={{ fontSize:18, fontWeight:800, color:'#fff', marginBottom:2 }}>월간 영업 보고서</div>
        <div style={{ fontSize:12, color:'rgba(255,255,255,0.45)' }}>{salesperson} · 2026년 {MONTHS[month]} · 작성일: {new Date().toLocaleDateString('ko-KR')}</div>
      </div>

      {/* KPIs */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:16 }}>
        {[
          { label:'제안서 발송', value:data.proposals[month]+'건', sub:'이번 달', color:'#1A6DB5' },
          { label:'계약 체결', value:data.contracts[month]+'건', sub:'전환율 '+Math.round(data.contracts[month]/data.proposals[month]*100)+'%', color:'#1E7F4E' },
          { label:'월 매출', value:data.revenue[month].toLocaleString()+'만원', sub:'목표 1,000만원', color:'#C9A96E' },
          { label:'연간 누계', value:annualRev.toLocaleString()+'만원', sub:'2026년', color:'#0D1B34' },
        ].map(k => (
          <div key={k.label} style={{ background:'#fff', borderRadius:10, padding:'16px', border:'1px solid rgba(0,0,0,0.07)' }}>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>{k.label}</div>
            <div style={{ fontSize:22, fontWeight:800, color:k.color, lineHeight:1, marginBottom:4 }}>{k.value}</div>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly trend bars */}
      <div style={{ background:'#fff', borderRadius:12, padding:'20px 24px', marginBottom:16, border:'1px solid rgba(0,0,0,0.07)' }}>
        <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34', marginBottom:14 }}>월별 매출 추이 (2026년)</div>
        <div style={{ display:'flex', alignItems:'flex-end', gap:6, height:80 }}>
          {data.revenue.map((v, i) => (
            <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
              <div style={{ width:'100%', borderRadius:'3px 3px 0 0', height:Math.round((v/maxRev)*72)+'px', background: i===month?'#C9A96E':i<month?'#2A5298':'#E8E3DB', transition:'all 0.3s' }} />
              <div style={{ fontSize:9, color: i===month?'#C9A96E':'rgba(0,0,0,0.35)', fontWeight:i===month?700:400 }}>{MONTHS[i].replace('월','')}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer revenue table */}
      <div style={{ background:'#fff', borderRadius:12, border:'1px solid rgba(0,0,0,0.07)', overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34' }}>고객별 매출 현황</div>
          <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)' }}>이번 달 기준</div>
        </div>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'#FAFAF8' }}>
              {['고객사','제안서','계약','매출 (만원)','점유율'].map(h => (
                <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:11, color:'rgba(0,0,0,0.45)', fontWeight:700, letterSpacing:'0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...MONTHLY_CUSTOMERS].sort((a,b) => b.revenue - a.revenue).map((c, i) => {
              const share = totalRev > 0 ? Math.round(c.revenue / totalRev * 100) : 0;
              return (
                <tr key={i} style={{ borderTop:'1px solid #F5F3EF' }}>
                  <td style={{ padding:'11px 16px', fontSize:13, fontWeight:600, color:'#0D1B34' }}>{c.name}</td>
                  <td style={{ padding:'11px 16px', fontSize:12, color:'rgba(0,0,0,0.6)' }}>{c.proposals}건</td>
                  <td style={{ padding:'11px 16px', fontSize:12, fontWeight:600, color:c.contracts>0?'#1E7F4E':'rgba(0,0,0,0.4)' }}>{c.contracts}건</td>
                  <td style={{ padding:'11px 16px', fontSize:13, fontWeight:700, color:c.revenue>0?'#0D1B34':'rgba(0,0,0,0.35)' }}>{c.revenue>0?c.revenue.toLocaleString():'—'}</td>
                  <td style={{ padding:'11px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div style={{ height:6, width:80, background:'#F0EDE8', borderRadius:3, overflow:'hidden' }}>
                        <div style={{ height:'100%', width:share+'%', background:'#C9A96E', borderRadius:3 }} />
                      </div>
                      <span style={{ fontSize:11, fontWeight:600, color:'rgba(0,0,0,0.5)' }}>{share}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnalyticsView({ onNavigate }) {
  const [tab, setTab] = React.useState('overview');

  const goToProposal = (id) => {
    if (id) window.__proposalSearch = id;
    onNavigate && onNavigate('proposals');
  };

  const productPerf = [
    { name: '로얄/프레지덴셜 스위트 (객실)', proposals: 34, contracts: 18, rate: 52.9, revenue: '12.4억', color: '#C9A96E' },
    { name: '그랜드 볼룸 (연회·MICE)', proposals: 28, contracts: 14, rate: 50.0, revenue: '9.8억', color: '#1E3A6E' },
    { name: '이그제큐티브 객실', proposals: 52, contracts: 22, rate: 42.3, revenue: '7.2억', color: '#2A5298' },
    { name: '아리아 라이브 뷔페 (F&B)', proposals: 22, contracts: 12, rate: 54.5, revenue: '5.6억', color: '#7A3B1E' },
    { name: '디럭스 객실', proposals: 61, contracts: 20, rate: 32.8, revenue: '4.1억', color: '#4472CA' },
    { name: '홍연 광동식 다이닝', proposals: 16, contracts: 9, rate: 56.3, revenue: '3.2억', color: '#A02C2C' },
    { name: '스시 조 (프리미엄 다이닝)', proposals: 12, contracts: 7, rate: 58.3, revenue: '2.4억', color: '#1E5E3A' },
  ];
  const wonCustomers = [
    { name: 'Samsung C&T', value: '8.5억', proposalId: 'WJS-2026-0047' },
    { name: 'POSCO Holdings', value: '6.4억', proposalId: 'WJS-2026-0044' },
    { name: 'McKinsey Seoul', value: '4.8억', proposalId: 'WJS-2026-0045' },
  ];
  const lostCustomers = [
    { name: 'LG Energy Solution', value: '5.4억', reason: '경쟁 호텔 가격 우위 — 타사 -15% 제안가 제출', proposalId: 'WJS-2026-0037' },
    { name: 'Kakao Corp', value: '3.2억', reason: '일정 충돌 — 그랜드 볼룸 동일 일자 선예약 보유', proposalId: 'WJS-2026-0038' },
    { name: 'Naver Cloud', value: '2.1억', reason: '예산 초과 — 제안가 대비 30% 인하 요청 결렬', proposalId: 'WJS-2026-0036' },
  ];
  const maxRevBar = 12.4;

  return (
    <div style={{ padding: '32px 36px', flex: 1, overflowY: 'auto', background: '#F8F7F4' }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#0D1B34', letterSpacing: '-0.02em' }}>영업 현황</div>
        <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', marginTop: 4 }}>2026년 4월 기준</div>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', borderBottom:'1px solid #E8E3DB', marginBottom:20 }}>
        {[['overview','전체 분석'],['monthly','개인별 월간 리포트']].map(([id,label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding:'9px 18px', border:'none', background:'transparent', fontSize:13, fontWeight:tab===id?700:500, color:tab===id?'#0D1B34':'rgba(0,0,0,0.45)', cursor:'pointer', fontFamily:'inherit', borderBottom:tab===id?'2px solid #0D1B34':'2px solid transparent', marginBottom:-1, transition:'all 0.15s' }}>{label}</button>
        ))}
      </div>

      {tab === 'monthly' && <MonthlyReport />}

      {tab === 'overview' && (
        <div>
          {/* Hotel Sales KPIs */}
          <div style={{ background: '#0D1B34', borderRadius: 14, padding: '28px 32px', marginBottom: 20, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { label: '월간 영업 매출', value: '24.8억원', sub: '전월 대비 +12.4%' },
              { label: '객실 점유율 (OCC)', value: '78.4%', sub: '월 목표 75% 초과' },
              { label: '평균 객실 단가 (ADR)', value: '38.5만원', sub: '전월 대비 +5.2%' },
            ].map((s, i) => (
              <div key={i} style={{ borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.08)' : 'none', paddingLeft: i > 0 ? 24 : 0 }}>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: 6 }}>{s.label.toUpperCase()}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#C9A96E', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div style={{ background: '#fff', borderRadius: 12, padding: '20px 24px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0D1B34', marginBottom: 4 }}>상품별 성과</div>
              <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.4)', marginBottom: 18 }}>제안서 포함 빈도 · 전환율 · 매출 기여</div>
              {productPerf.map((p, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: '#0D1B34', fontWeight: 500 }}>{p.name}</span>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 11, color: '#1E7F4E', fontWeight: 700 }}>{p.rate}%</span>
                      <span style={{ fontSize: 11, color: '#C9A96E', fontWeight: 700 }}>{p.revenue}</span>
                    </div>
                  </div>
                  <div style={{ height: 6, background: '#F0EDE8', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: (parseFloat(p.revenue) / maxRevBar * 100) + '%', background: p.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: '#fff', borderRadius: 12, padding: '20px 24px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0D1B34', marginBottom: 4 }}>성공·실패 고객사</div>
              <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.4)', marginBottom: 14 }}>이번 분기 기준 · 매출 영향 순위</div>

              {/* WIN */}
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', color: '#1E7F4E', marginBottom: 6 }}>✓ WIN · 성공 계약 TOP 3</div>
              {wonCustomers.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', marginBottom: 4, background: '#F4FBF6', borderRadius: 6, borderLeft: '3px solid #1E7F4E' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#1E7F4E', color: '#fff', fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: 700, color: '#0D1B34' }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: '#1E7F4E' }}>{c.value}</div>
                  <button onClick={() => goToProposal(c.proposalId)} title={c.proposalId} style={{ padding: '3px 9px', fontSize: 10, fontWeight: 700, border: '1px solid #1E7F4E55', borderRadius: 4, background: '#fff', color: '#1E7F4E', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>상세보기</button>
                </div>
              ))}

              <div style={{ height: 1, background: '#F0EDE8', margin: '14px 0 12px' }} />

              {/* LOST */}
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', color: '#C0392B', marginBottom: 6 }}>✕ LOST · 실패 사례 TOP 3</div>
              {lostCustomers.map((c, i) => (
                <div key={i} style={{ padding: '7px 10px', marginBottom: 4, background: '#FDF6F4', borderRadius: 6, borderLeft: '3px solid #C0392B' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#C0392B', color: '#fff', fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ flex: 1, fontSize: 12.5, fontWeight: 700, color: '#0D1B34' }}>{c.name}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#C0392B' }}>−{c.value}</div>
                    <button onClick={() => goToProposal(c.proposalId)} title={c.proposalId} style={{ padding: '3px 9px', fontSize: 10, fontWeight: 700, border: '1px solid #C0392B55', borderRadius: 4, background: '#fff', color: '#C0392B', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>상세보기</button>
                  </div>
                  <div style={{ fontSize: 10.5, color: 'rgba(0,0,0,0.6)', marginTop: 4, paddingLeft: 30, lineHeight: 1.45 }}>
                    <span style={{ fontWeight: 800, color: '#C0392B', marginRight: 4, letterSpacing: '0.04em' }}>사유</span>· {c.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

Object.assign(window, { AnalyticsView });
