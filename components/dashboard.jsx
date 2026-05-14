
// ── KPI Mini Sparkline
function Sparkline({ data, color = '#C9A96E', width = 80, height = 32 }) {
  const max = Math.max(...data),min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = i / (data.length - 1) * width;
    const y = height - (v - min) / range * (height - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>);

}

// ── Mini Bar Chart
function MiniBar({ data, color = '#C9A96E' }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 36 }}>
      {data.map((v, i) =>
      <div key={i} style={{
        flex: 1, borderRadius: 2,
        background: i === data.length - 1 ? color : `${color}55`,
        height: `${v / max * 100}%`, minHeight: 3
      }} />
      )}
    </div>);

}

// ── Funnel
function FunnelChart() {
  const stages = [
  { label: '제안서 발송', value: 120, pct: 100, color: '#1E3A6E' },
  { label: '열람 완료', value: 87, pct: 73, color: '#2A5298' },
  { label: '검토 중', value: 54, pct: 45, color: '#4472CA' },
  { label: '계약 체결', value: 24, pct: 20, color: '#C9A96E' }];

  return (
    <div style={{ padding: '8px 0' }}>
      {stages.map((s, i) =>
      <div key={i} style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: 'rgba(0,0,0,0.55)' }}>{s.label}</span>
            <span style={{ fontSize: 11, color: '#0D1B34', fontWeight: 600 }}>{s.value}건 <span style={{ color: 'rgba(0,0,0,0.4)', fontWeight: 400 }}>({s.pct}%)</span></span>
          </div>
          <div style={{ height: 8, background: '#F0EDE8', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${s.pct}%`, background: s.color, borderRadius: 4, transition: 'width 0.6s ease' }} />
          </div>
        </div>
      )}
    </div>);

}

// ── Revenue Bar
function RevenueChart() {
  const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  const data = [210, 185, 260, 310, 290, 340, 380, 355, 420, 390, 445, 510];
  const max = Math.max(...data);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 90, paddingBottom: 4 }}>
        {data.map((v, i) =>
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <div style={{
            width: '100%', borderRadius: '3px 3px 0 0',
            height: `${v / max * 80}px`,
            background: i === 11 ? '#C9A96E' : i >= 9 ? '#2A5298' : '#E8E3DB',
            transition: 'height 0.4s ease'
          }} />
          </div>
        )}
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {months.map((m, i) =>
        <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'rgba(0,0,0,0.35)' }}>{m}</div>
        )}
      </div>
    </div>);

}

const KPI_DATA = [
{ label: '이번 달 제안서', value: '47건', delta: '+12%', up: true, sub: '전월 대비', spark: [20, 28, 24, 32, 38, 35, 44, 47] },
{ label: '계약 전환율', value: '20.3%', delta: '+2.1%p', up: true, sub: '목표 20%', spark: [14, 15, 16, 17, 18, 18, 19, 20] },
{ label: '평균 제안 금액', value: '4,870만', delta: '+8%', up: true, sub: '전월 대비', spark: [38, 40, 42, 41, 44, 46, 47, 49] }];


const RECENT_PROPOSALS = [
{ id: 'WJS-2026-0047', customer: 'Samsung C&T', title: 'Global Leadership Forum 2026', amount: '8,500만원', status: 'SENT', date: '2026-04-22' },
{ id: 'WJS-2026-0046', customer: 'LG Electronics', title: '임원 워크숍 패키지', amount: '3,200만원', status: 'ACCEPTED', date: '2026-04-21' },
{ id: 'WJS-2026-0045', customer: 'McKinsey Seoul', title: 'VIP 방한 객실 제안', amount: '1,800만원', status: 'REVIEW', date: '2026-04-20' },
{ id: 'WJS-2026-0044', customer: 'POSCO Holdings', title: '연간 법인 협약 제안', amount: '2억 4,000만원', status: 'DRAFT', date: '2026-04-19' },
{ id: 'WJS-2026-0043', customer: 'Hyundai Motor', title: '신차 발표 연회 패키지', amount: '1억 2,000만원', status: 'ACCEPTED', date: '2026-04-18' }];


const STATUS_CONFIG = {
  DRAFT: { label: '초안', color: '#8A8A8A', bg: '#F2F2F2' },
  REVIEW: { label: '검토중', color: '#B8830A', bg: '#FEF6E7' },
  SENT: { label: '발송', color: '#1A6DB5', bg: '#EBF4FF' },
  ACCEPTED: { label: '계약 완료', color: '#1E7F4E', bg: '#E8F7EE' },
  REJECTED: { label: '수주실패', color: '#C0392B', bg: '#FDECEA' }
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.DRAFT;
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px', borderRadius: 4,
      fontSize: 11, fontWeight: 600, color: cfg.color, background: cfg.bg,
      letterSpacing: '0.02em'
    }}>{cfg.label}</span>);

}

function Dashboard({ onNavigate }) {
  return (
    <div style={{ padding: '32px 36px', flex: 1, overflowY: 'auto', background: '#F8F7F4' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#0D1B34', letterSpacing: '-0.02em' }}>안녕하세요, 김조선 매니저님

        </div>
        <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', marginTop: 4 }}>
          2026년 4월 24일 목요일 · 이번 달 목표 달성률 <strong style={{ color: '#C9A96E' }}>94%</strong>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        {KPI_DATA.map((k, i) =>
        <div key={i} style={{
          background: '#fff', borderRadius: 12, padding: '20px 20px 16px',
          border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
        }}>
            <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.45)', letterSpacing: '0.04em', marginBottom: 8 }}>{k.label.toUpperCase()}</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#0D1B34', lineHeight: 1 }}>{k.value}</div>
                <div style={{ fontSize: 11, marginTop: 6 }}>
                  <span style={{ color: '#1E7F4E', fontWeight: 600 }}>{k.delta}</span>
                  <span style={{ color: 'rgba(0,0,0,0.35)', marginLeft: 4 }}>{k.sub}</span>
                </div>
              </div>
              <Sparkline data={k.spark} />
            </div>
          </div>
        )}
      </div>

      {/* Charts Row */}
      <div style={{ marginBottom: 24 }}>
        {/* Revenue */}
        <div style={{
          background: '#fff', borderRadius: 12, padding: '20px 24px',
          border: '1px solid rgba(0,0,0,0.06)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0D1B34' }}>월별 제안 매출</div>
              <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.4)', marginTop: 2 }}>2026년 연간 추이 (단위: 백만원)</div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#0D1B34' }}>51.0억 <span style={{ fontSize: 13, color: '#1E7F4E', fontWeight: 600 }}>↑18%</span></div>
          </div>
          <RevenueChart />
        </div>
      </div>

      {/* Recent Proposals */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F2F0EC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0D1B34' }}>최근 제안서</div>
          <button onClick={() => onNavigate('proposals')} style={{
            fontSize: 12, color: '#C9A96E', background: 'none', border: 'none',
            cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600
          }}>전체 보기 →</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#FAFAF8' }}>
              {['제안서 번호', '고객사', '제목', '제안 금액', '상태', '작성일'].map((h) =>
              <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, color: 'rgba(0,0,0,0.45)', fontWeight: 600, letterSpacing: '0.04em' }}>{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {RECENT_PROPOSALS.map((p, i) =>
            <tr key={i} style={{ borderTop: '1px solid #F2F0EC' }}>
                <td style={{ padding: '12px 16px', fontSize: 12, color: '#1A6DB5', fontWeight: 600 }}>{p.id}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: '#0D1B34', fontWeight: 600 }}>{p.customer}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: 'rgba(0,0,0,0.6)' }}>{p.title}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: '#0D1B34', fontWeight: 700 }}>{p.amount}</td>
                <td style={{ padding: '12px 16px' }}><StatusBadge status={p.status} /></td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: 'rgba(0,0,0,0.4)' }}>{p.date}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}

Object.assign(window, { Dashboard, StatusBadge, STATUS_CONFIG });