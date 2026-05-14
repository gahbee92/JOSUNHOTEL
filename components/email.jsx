
// ── Email Send View

const EMAIL_PROPOSALS = [
{ id: 'WJS-2026-0047', customer: 'Samsung C&T', title: 'Global Leadership Forum 2026', amount: '8,500만원', lang: 'EN' },
{ id: 'WJS-2026-0046', customer: 'LG Electronics', title: '임원 워크숍 패키지', amount: '3,200만원', lang: 'KO' },
{ id: 'WJS-2026-0045', customer: 'McKinsey Seoul', title: 'VIP 방한 객실 제안', amount: '1,800만원', lang: 'EN' },
{ id: 'WJS-2026-0044', customer: 'POSCO Holdings', title: '연간 법인 협약 제안', amount: '2억 4,000만원', lang: 'KO' },
{ id: 'WJS-2026-0043', customer: 'Hyundai Motor', title: '신차 발표 연회 패키지', amount: '1억 2,000만원', lang: 'KO' }];


const CONTACTS = {
  'WJS-2026-0047': [{ name: '이준혁 부사장', email: 'jhlee@samsung.com' }, { name: '박소현 팀장', email: 'sh.park@samsung.com' }],
  'WJS-2026-0046': [{ name: '박소연 이사', email: 'sy.park@lge.com' }],
  'WJS-2026-0045': [{ name: 'David Kim', email: 'd.kim@mckinsey.com' }, { name: 'Sarah Lee', email: 's.lee@mckinsey.com' }],
  'WJS-2026-0044': [{ name: '최재원 부장', email: 'jw.choi@posco.com' }],
  'WJS-2026-0043': [{ name: '김태형 차장', email: 'th.kim@hyundai.com' }]
};

// ── Detailed proposal data for email body
const PROPOSAL_DETAILS = {
  'WJS-2026-0047': {
    checkIn: '2026-05-20', checkOut: '2026-05-23', nights: 3,
    products: [
    { cat: '객실', name: '로얄 스위트 (Royal Suite)', sub: '18F · 100㎡+ · 최대 7인', price: '1,800,000원/박', qty: '3박', amount: '5,400,000원' },
    { cat: '연회장', name: '그랜드 볼룸 (Grand Ballroom)', sub: '2F · 700㎡ · 최대 450명', price: '협의', qty: '1일', amount: '협의' },
    { cat: '레스토랑', name: '아리아 (Aria) 갈라 디너', sub: 'B1F · 200석 뷔페', price: '120,000원/인', qty: '30인', amount: '3,600,000원' },
    { cat: '차량', name: 'Mercedes-Benz S580 리무진', sub: '공항 VIP 픽업·드롭', price: '350,000원/회', qty: '2회', amount: '700,000원' },
    { cat: '부대시설', name: '스파 서비스 (단체 패키지)', sub: 'B2F · 아로마 테라피', price: '180,000원/인', qty: '10인', amount: '1,800,000원' }],

    subtotal: '11,500,000원', dc: '5% (Special Offer)', dcAmt: '575,000원',
    vat: '1,092,500원', total: '12,017,500원'
  },
  'WJS-2026-0046': {
    checkIn: '2026-05-10', checkOut: '2026-05-11', nights: 1,
    products: [
    { cat: '객실', name: '이그제큐티브 킹 (Executive King)', sub: '16F~18F · 36㎡', price: '480,000원/박', qty: '10박', amount: '4,800,000원' },
    { cat: '연회장', name: '소연회장 A', sub: '2F · 80~100㎡ · 최대 60명', price: '협의', qty: '1일', amount: '협의' },
    { cat: '레스토랑', name: '홍연 (Hong Yuan) 코스 다이닝', sub: 'B1F · 광동식', price: '180,000원/인', qty: '20인', amount: '3,600,000원' }],

    subtotal: '8,400,000원', dc: '없음', dcAmt: '—',
    vat: '840,000원', total: '9,240,000원'
  }
};

const buildBodyKO = (p, detail, contactName) => {
  const fmt = (d) => {if (!d) return '—';const dt = new Date(d);return `${dt.getFullYear()}년 ${dt.getMonth() + 1}월 ${dt.getDate()}일`;};
  const productLines = (detail?.products || []).map((pr) =>
  `  • [${pr.cat}] ${pr.name}\n    ${pr.sub} / ${pr.price} × ${pr.qty} = ${pr.amount}`
  ).join('\n');

  return `안녕하십니까, ${contactName}님.

웨스틴 조선 서울 영업팀 김조선입니다.

${p.customer}을 위해 준비한 맞춤형 제안서를 안내드립니다.

━━━━━━━━━━━━━━━━━━━━━━━━━
■ 투숙 일정
  체크인  : ${fmt(detail?.checkIn)}
  체크아웃 : ${fmt(detail?.checkOut)}
  기간    : ${detail?.nights || '—'}박 ${(detail?.nights || 0) + 1}일

━━━━━━━━━━━━━━━━━━━━━━━━━
■ 포함 상품 내역
${productLines || '  (상품 내역은 첨부 PDF를 확인하세요)'}

━━━━━━━━━━━━━━━━━━━━━━━━━
■ 견적 요약
  소계       : ${detail?.subtotal || '—'}
  Special DC : ${detail?.dc || '없음'} (-${detail?.dcAmt || '—'})
  부가세(10%) : ${detail?.vat || '—'}
  ──────────────────────
  최종 합계   : ${detail?.total || p.amount}

━━━━━━━━━━━━━━━━━━━━━━━━━

본 제안서는 2026년 5월 31일까지 유효합니다.
온라인 제안서 열람 또는 PDF 첨부파일을 통해 상세 내용을 확인하실 수 있습니다.

추가 문의사항이나 미팅 요청은 언제든지 연락 주시기 바랍니다.

감사합니다.

김조선 드림
웨스틴 조선 서울 | 영업팀
T: 02-771-2200 | E: js.kim@westin-josun.com`;
};

const buildBodyEN = (p, detail, contactName) => {
  const fmt = (d) => {if (!d) return '—';const dt = new Date(d);return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });};
  const productLines = (detail?.products || []).map((pr) =>
  `  • [${pr.cat}] ${pr.name}\n    ${pr.sub} / ${pr.price} × ${pr.qty} = ${pr.amount}`
  ).join('\n');

  return `안녕하십니까, ${contactName}님.

웨스틴 조선 서울 영업팀 김조선입니다.

${p.customer}을 위해 준비한 맞춤형 제안서를 안내드립니다.

━━━━━━━━━━━━━━━━━━━━━━━━━
■ STAY ITINERARY
  Check-in  : ${fmt(detail?.checkIn)}
  Check-out : ${fmt(detail?.checkOut)}
  Duration  : ${detail?.nights || '—'} Night(s) / ${(detail?.nights || 0) + 1} Day(s)

━━━━━━━━━━━━━━━━━━━━━━━━━
■ PACKAGE INCLUSIONS
${productLines || '  (Please refer to the attached PDF for details)'}

━━━━━━━━━━━━━━━━━━━━━━━━━
■ PRICE SUMMARY
  Subtotal      : ${detail?.subtotal || '—'}
  Special DC    : ${detail?.dc || 'None'} (-${detail?.dcAmt || '—'})
  VAT (10%)     : ${detail?.vat || '—'}
  ──────────────────────
  TOTAL         : ${detail?.total || p.amount}

━━━━━━━━━━━━━━━━━━━━━━━━━

This proposal is valid until May 31, 2026.
Please review the proposal online via the link below or refer to the attached PDF.

Should you have any questions or wish to arrange a meeting, please do not hesitate to contact me.

Warm regards,

Joseun Kim
The Westin Josun Seoul | Sales Team
T: +82-2-771-2200 | E: js.kim@westin-josun.com`;
};

const TEMPLATES = {
  KO: { subject: '[웨스틴조선서울] {title} 제안서 안내' },
  EN: { subject: '[The Westin Josun Seoul] Proposal: {title}' }
};


// ── Detailed hotel product SVG illustrations
function RoomSVG() {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="120" height="80" fill="#F5F0E8"/>
      {/* Window with city view */}
      <rect x="70" y="5" width="45" height="45" fill="#B8D4E8"/>
      <rect x="72" y="7" width="41" height="41" fill="#C8E0F0"/>
      {/* City silhouette */}
      <rect x="73" y="28" width="6" height="20" fill="#2A4A6E" opacity="0.4"/>
      <rect x="81" y="20" width="8" height="28" fill="#1E3A6E" opacity="0.5"/>
      <rect x="91" y="24" width="5" height="24" fill="#2A4A6E" opacity="0.4"/>
      <rect x="98" y="18" width="10" height="30" fill="#1E3A6E" opacity="0.5"/>
      <rect x="73" y="40" width="40" height="8" fill="#D4E8F5" opacity="0.6"/>
      {/* Bed */}
      <rect x="2" y="35" width="60" height="38" fill="#E8E0D0" rx="2"/>
      <rect x="2" y="35" width="60" height="12" fill="#0D1B34" rx="2"/>
      {/* Pillows */}
      <rect x="5" y="37" width="16" height="8" fill="#FFFFFF" rx="2"/>
      <rect x="24" y="37" width="16" height="8" fill="#FFFFFF" rx="2"/>
      {/* Bedding */}
      <rect x="2" y="47" width="60" height="26" fill="#F0EAE0" rx="1"/>
      <line x1="2" y1="52" x2="62" y2="52" stroke="#D8D0C0" strokeWidth="0.5"/>
      {/* Nightstand */}
      <rect x="64" y="52" width="10" height="18" fill="#C8B89A" rx="1"/>
      <rect x="65" y="50" width="8" height="3" fill="#D4C4A8"/>
      {/* Lamp */}
      <rect x="67" y="44" width="4" height="6" fill="#D4C4A8"/>
      <polygon points="64,44 72,44 70,38 66,38" fill="#F5E8C8"/>
      {/* Carpet */}
      <rect x="0" y="73" width="120" height="7" fill="#C4A882" opacity="0.6"/>
      {/* Gold accent line */}
      <rect x="0" y="0" width="120" height="2" fill="#C9A96E"/>
    </svg>
  );
}

function BanquetSVG() {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="120" height="80" fill="#1A1028"/>
      {/* Ceiling chandeliers */}
      <circle cx="30" cy="8" r="6" fill="#C9A96E" opacity="0.3"/>
      <circle cx="60" cy="6" r="8" fill="#C9A96E" opacity="0.4"/>
      <circle cx="90" cy="8" r="6" fill="#C9A96E" opacity="0.3"/>
      {/* Chandelier drops */}
      {[25,28,31,34,37].map((x,i) => <line key={i} x1={x} y1="14" x2={x+1} y2="22" stroke="#C9A96E" strokeWidth="0.5" opacity="0.6"/>)}
      {[55,58,61,64,67].map((x,i) => <line key={i} x1={x} y1="14" x2={x+1} y2="24" stroke="#C9A96E" strokeWidth="0.5" opacity="0.7"/>)}
      {/* Stage/front */}
      <rect x="0" y="5" width="120" height="8" fill="#2A1E3A" opacity="0.8"/>
      <rect x="10" y="6" width="100" height="6" fill="#3D2A5A" opacity="0.5"/>
      {/* Round tables */}
      {[[20,50],[50,45],[80,50],[35,65],[65,65]].map(([cx,cy],i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="14" ry="6" fill="#2A1E3A"/>
          <ellipse cx={cx} cy={cy} rx="12" ry="5" fill="#3D2A5A"/>
          <ellipse cx={cx} cy={cy} rx="10" ry="4" fill="#FFFFFF" opacity="0.1"/>
          {/* Place settings */}
          {[0,60,120,180,240,300].map((angle,j) => (
            <circle key={j} cx={cx + 9*Math.cos(angle*Math.PI/180)} cy={cy + 4*Math.sin(angle*Math.PI/180)} r="1.5" fill="#C9A96E" opacity="0.6"/>
          ))}
          {/* Centerpiece */}
          <circle cx={cx} cy={cy} r="2" fill="#C9A96E" opacity="0.8"/>
        </g>
      ))}
      {/* Lighting beams */}
      <line x1="60" y1="14" x2="20" y2="50" stroke="#C9A96E" strokeWidth="0.3" opacity="0.15"/>
      <line x1="60" y1="14" x2="60" y2="50" stroke="#C9A96E" strokeWidth="0.3" opacity="0.2"/>
      <line x1="60" y1="14" x2="100" y2="50" stroke="#C9A96E" strokeWidth="0.3" opacity="0.15"/>
      {/* Gold accent */}
      <rect x="0" y="0" width="120" height="2" fill="#C9A96E"/>
    </svg>
  );
}

function RestaurantSVG() {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="120" height="80" fill="#F8F4EE"/>
      {/* Window */}
      <rect x="0" y="0" width="120" height="30" fill="#E8F0F8"/>
      {/* Arch window frames */}
      <rect x="5" y="2" width="30" height="26" fill="none" stroke="#C4A882" strokeWidth="1.5" rx="15"/>
      <rect x="45" y="2" width="30" height="26" fill="none" stroke="#C4A882" strokeWidth="1.5" rx="15"/>
      <rect x="85" y="2" width="30" height="26" fill="none" stroke="#C4A882" strokeWidth="1.5" rx="15"/>
      {/* Table setup */}
      <rect x="20" y="42" width="35" height="25" fill="#FFFFFF" rx="2"/>
      <rect x="22" y="43" width="31" height="23" fill="#FAFAF8" rx="1"/>
      {/* Plates */}
      <circle cx="32" cy="55" r="7" fill="#F0EDE8"/>
      <circle cx="32" cy="55" r="5" fill="#FFFFFF"/>
      <circle cx="44" cy="55" r="7" fill="#F0EDE8"/>
      <circle cx="44" cy="55" r="5" fill="#FFFFFF"/>
      {/* Wine glasses */}
      <ellipse cx="26" cy="50" rx="2" ry="1" fill="none" stroke="#8B7355" strokeWidth="0.8"/>
      <line x1="26" y1="51" x2="26" y2="56" stroke="#8B7355" strokeWidth="0.8"/>
      <ellipse cx="26" cy="56" rx="3" ry="0.8" fill="none" stroke="#8B7355" strokeWidth="0.5"/>
      <ellipse cx="50" cy="50" rx="2" ry="1" fill="none" stroke="#8B7355" strokeWidth="0.8"/>
      <line x1="50" y1="51" x2="50" y2="56" stroke="#8B7355" strokeWidth="0.8"/>
      <ellipse cx="50" cy="56" rx="3" ry="0.8" fill="none" stroke="#8B7355" strokeWidth="0.5"/>
      {/* Candle */}
      <rect x="36" y="46" width="3" height="8" fill="#FFFFF0"/>
      <ellipse cx="37.5" cy="46" rx="1.5" ry="0.8" fill="#FFD700"/>
      <circle cx="37.5" cy="45" r="1" fill="#FF6600" opacity="0.8"/>
      {/* Napkin fold */}
      <polygon points="28,65 36,65 32,58" fill="#E8E3DB"/>
      <polygon points="42,65 50,65 46,58" fill="#E8E3DB"/>
      {/* Second table */}
      <rect x="65" y="42" width="35" height="25" fill="#FFFFFF" rx="2"/>
      <circle cx="78" cy="55" r="7" fill="#F0EDE8"/>
      <circle cx="78" cy="55" r="5" fill="#FFFFFF"/>
      <circle cx="90" cy="55" r="7" fill="#F0EDE8"/>
      <circle cx="90" cy="55" r="5" fill="#FFFFFF"/>
      {/* Floor */}
      <rect x="0" y="72" width="120" height="8" fill="#C8B89A" opacity="0.5"/>
      {/* Gold accent */}
      <rect x="0" y="0" width="120" height="2" fill="#C9A96E"/>
    </svg>
  );
}

function VehicleSVG() {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="120" height="80" fill="#1A1A2E"/>
      {/* Ground reflection */}
      <rect x="0" y="60" width="120" height="20" fill="#14142A"/>
      <rect x="10" y="62" width="100" height="1" fill="#C9A96E" opacity="0.3"/>
      {/* Car body - S-Class silhouette */}
      <path d="M5,52 L8,38 Q12,30 20,28 L85,26 Q95,26 100,32 L115,45 L115,52 Z" fill="#0A0A0A"/>
      {/* Roof */}
      <path d="M22,28 Q30,18 40,16 L80,16 Q90,18 95,26" fill="#111111" stroke="#222" strokeWidth="0.5"/>
      {/* Windows */}
      <path d="M27,27 Q33,20 40,18 L60,18 L58,27 Z" fill="#3A5A7A" opacity="0.8"/>
      <path d="M60,18 L80,18 Q87,20 90,26 L63,27 Z" fill="#3A5A7A" opacity="0.8"/>
      {/* Window frames */}
      <path d="M27,27 Q33,20 40,18 L60,18 L58,27 Z" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.6"/>
      <path d="M60,18 L80,18 Q87,20 90,26 L63,27 Z" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.6"/>
      {/* B-pillar */}
      <rect x="59" y="18" width="2" height="9" fill="#0A0A0A"/>
      {/* Wheels */}
      <circle cx="28" cy="52" r="11" fill="#1A1A1A"/>
      <circle cx="28" cy="52" r="8" fill="#222"/>
      <circle cx="28" cy="52" r="5" fill="#333"/>
      <circle cx="28" cy="52" r="3" fill="#C9A96E" opacity="0.7"/>
      {[0,60,120,180,240,300].map((a,i) => <line key={i} x1={28+4*Math.cos(a*Math.PI/180)} y1={52+4*Math.sin(a*Math.PI/180)} x2={28+7*Math.cos(a*Math.PI/180)} y2={52+7*Math.sin(a*Math.PI/180)} stroke="#C9A96E" strokeWidth="0.8" opacity="0.5"/>)}
      <circle cx="92" cy="52" r="11" fill="#1A1A1A"/>
      <circle cx="92" cy="52" r="8" fill="#222"/>
      <circle cx="92" cy="52" r="5" fill="#333"/>
      <circle cx="92" cy="52" r="3" fill="#C9A96E" opacity="0.7"/>
      {[0,60,120,180,240,300].map((a,i) => <line key={i} x1={92+4*Math.cos(a*Math.PI/180)} y1={52+4*Math.sin(a*Math.PI/180)} x2={92+7*Math.cos(a*Math.PI/180)} y2={52+7*Math.sin(a*Math.PI/180)} stroke="#C9A96E" strokeWidth="0.8" opacity="0.5"/>)}
      {/* Headlights */}
      <rect x="108" y="40" width="5" height="3" fill="#FFFFFF" rx="1" opacity="0.9"/>
      <rect x="108" y="44" width="5" height="2" fill="#FFD700" rx="1" opacity="0.7"/>
      {/* Taillights */}
      <rect x="7" y="40" width="4" height="5" fill="#CC2200" rx="1" opacity="0.8"/>
      {/* Mercedes star */}
      <circle cx="60" cy="16" r="3" fill="#C9A96E" opacity="0.8"/>
      <circle cx="60" cy="16" r="2" fill="none" stroke="#C9A96E" strokeWidth="0.5"/>
      {/* Chrome trim */}
      <rect x="5" y="48" width="110" height="1" fill="#C9A96E" opacity="0.4"/>
      {/* Ground glow */}
      <ellipse cx="60" cy="63" rx="55" ry="4" fill="#C9A96E" opacity="0.08"/>
      {/* Gold accent */}
      <rect x="0" y="0" width="120" height="2" fill="#C9A96E"/>
    </svg>
  );
}

function FacilitySVG() {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="120" height="80" fill="#E8F4F8"/>
      {/* Pool water */}
      <rect x="5" y="35" width="110" height="38" fill="#4A9DC8" rx="3"/>
      <rect x="5" y="35" width="110" height="38" fill="url(#poolWave)" rx="3" opacity="0.3"/>
      {/* Lane lines */}
      <line x1="5" y1="51" x2="115" y2="51" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.5"/>
      <line x1="5" y1="60" x2="115" y2="60" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.5"/>
      {/* Water shimmer */}
      <ellipse cx="30" cy="42" rx="15" ry="3" fill="#FFFFFF" opacity="0.15"/>
      <ellipse cx="80" cy="47" rx="20" ry="2" fill="#FFFFFF" opacity="0.1"/>
      <ellipse cx="55" cy="55" rx="12" ry="2" fill="#FFFFFF" opacity="0.12"/>
      {/* Poolside tiles */}
      <rect x="0" y="30" width="120" height="6" fill="#E0D8C8"/>
      {/* Tile lines */}
      {[10,20,30,40,50,60,70,80,90,100,110].map((x,i) => <line key={i} x1={x} y1="30" x2={x} y2="36" stroke="#C8C0B0" strokeWidth="0.5"/>)}
      {/* Lounge chairs */}
      <rect x="15" y="15" width="22" height="13" fill="#E8E0D0" rx="2"/>
      <rect x="15" y="15" width="22" height="5" fill="#D4C8B0" rx="2"/>
      <rect x="13" y="25" width="3" height="5" fill="#C8B898" rx="1"/>
      <rect x="36" y="25" width="3" height="5" fill="#C8B898" rx="1"/>
      <rect x="48" y="15" width="22" height="13" fill="#E8E0D0" rx="2"/>
      <rect x="48" y="15" width="22" height="5" fill="#D4C8B0" rx="2"/>
      {/* Person on chair */}
      <ellipse cx="26" cy="20" rx="3" ry="2" fill="#F4D0B0"/>
      <rect x="22" y="21" width="8" height="4" fill="#FFFFFF"/>
      {/* Umbrella */}
      <line x1="80" y1="28" x2="80" y2="10" stroke="#8B7355" strokeWidth="1"/>
      <path d="M65,14 Q80,8 95,14 Z" fill="#C9A96E" opacity="0.8"/>
      <path d="M65,14 Q72,18 80,14" fill="#B8983A" opacity="0.6"/>
      {/* Ceiling / sky */}
      <rect x="0" y="0" width="120" height="12" fill="#B8D8F0"/>
      {/* Roof beams */}
      <rect x="0" y="10" width="120" height="2" fill="#A0B8D0"/>
      {/* Gold accent */}
      <rect x="0" y="0" width="120" height="2" fill="#C9A96E"/>
    </svg>
  );
}

const PRODUCT_SVG = {
  '객실': RoomSVG,
  '연회장': BanquetSVG,
  '레스토랑': RestaurantSVG,
  '차량': VehicleSVG,
  '부대시설': FacilitySVG,
};

const SCENE_LABELS = {
  '객실':    ['외관 사진', '침실', '욕실', '라운지'],
  '연회장':  ['전체 뷰', '무대', '좌석 배치', '입구'],
  '레스토랑':['외관 사진', '홀 전경', '시그니처 메뉴', '셰프 테이블'],
  '차량':    ['외부 사진', '내부 사진', '좌석', '측면 사진'],
  '부대시설':['전체 뷰', '입구', '시설 사진', '부속 공간'],
};

// ── Extras email section (subscribes to window.__insertedExtras)
function ExtrasEmailSection() {
  const [extras, setExtras] = React.useState(window.__insertedExtras || []);
  React.useEffect(() => {
    const handler = (items, inserted) => { if (inserted) setExtras(inserted); };
    window.__extraListeners = window.__extraListeners || [];
    window.__extraListeners.push(handler);
    return () => { window.__extraListeners = window.__extraListeners.filter(f => f !== handler); };
  }, []);
  if (!extras || extras.length === 0) return null;
  const cfg = { ATTRACTION:{color:'#1E5E3A',icon:'🗺'}, RESTAURANT:{color:'#7A3B1E',icon:'🍽'}, EVENT:{color:'#4A2C6E',icon:'🎭'} };
  return (
    <div style={{ padding:'0 18px 14px' }}>
      <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', color:'rgba(0,0,0,0.35)', marginBottom:10 }}>추가 제안 · ADDITIONAL RECOMMENDATIONS</div>
      {extras.map((item, i) => {
        const c = cfg[item.cat] || cfg.ATTRACTION;
        return (
          <div key={i} style={{ display:'flex', gap:10, padding:'10px 12px', background:'#FAFAF8', borderRadius:8, marginBottom:6, border:`1px solid ${c.color}22` }}>
            <div style={{ width:44, height:44, borderRadius:8, background:`${c.color}14`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:20 }}>{c.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight:700, color:'#0D1B34', marginBottom:2 }}>{item.name}</div>
              <div style={{ fontSize:10, color:'rgba(0,0,0,0.5)', lineHeight:1.5 }}>{item.desc?.slice(0,80)}…</div>
              {item.location && <div style={{ fontSize:10, color:c.color, fontWeight:600, marginTop:3 }}>📍 {item.location}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Visual Email Render (proposal design embedded in email)
function ProposalEmailRender({ proposal, subject, body, attachHtml }) {
  const detail = PROPOSAL_DETAILS[proposal?.id] || null;
  const fmt = (d) => {if (!d) return '—';const dt = new Date(d);return `${dt.getFullYear()}. ${dt.getMonth() + 1}. ${dt.getDate()}`;};

  return (
    <div style={{ background: '#fff', borderRadius: 8, overflow: 'hidden', fontSize: 12, fontFamily: 'inherit' }}>
      {/* Email header */}
      <div style={{ background: '#0D1B34', padding: '18px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(201,169,110,0.6)', marginBottom: 4 }}>THE WESTIN JOSUN SEOUL</div>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: '0.04em' }}>웨스틴 조선 서울</div>
        <div style={{ width: 40, height: 1, background: '#C9A96E', margin: '10px auto 0' }} />
      </div>

      {/* Subject */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid #F0EDE8', background: '#FAFAF8' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#0D1B34' }}>{subject}</div>
        <div style={{ fontSize: 10, color: 'rgba(0,0,0,0.4)', marginTop: 3 }}>From: 웨스틴 조선 서울 영업팀 &lt;js.kim@westin-josun.com&gt;</div>
      </div>

      <div style={{ padding: '16px 18px' }}>
        {/* Greeting — synced with textarea */}
        <div style={{ fontSize:12, color:'rgba(0,0,0,0.65)', lineHeight:1.8, marginBottom:16, whiteSpace:'pre-line' }}>
          {(body || '').split('\n\n')[0] || '안녕하십니까,\n웨스틴 조선 서울 영업팀 김조선입니다.'}
        </div>



        {/* Stay period card */}
        {detail &&
        <div style={{ background: 'linear-gradient(135deg,#0D1B34,#1E3A6E)', borderRadius: 8, padding: '14px 16px', marginBottom: 12, color: '#fff' }}>
            <div style={{ fontSize: 9, letterSpacing: '0.1em', color: 'rgba(201,169,110,0.7)', marginBottom: 10, fontWeight: 700 }}>투숙 일정 · STAY ITINERARY</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.45)', marginBottom: 2 }}>CHECK-IN</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{fmt(detail.checkIn)}</div>
              </div>
              <div style={{ flex: 1, height: 1, background: 'rgba(201,169,110,0.4)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#C9A96E', color: '#0D1B34', fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 10, whiteSpace: 'nowrap' }}>{detail.nights}박</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.45)', marginBottom: 2 }}>CHECK-OUT</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{fmt(detail.checkOut)}</div>
              </div>
            </div>
          </div>
        }

        {/* Products */}
        {detail?.products &&
        <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,0.45)', letterSpacing: '0.08em', marginBottom: 8 }}>포함 상품 · PACKAGE INCLUSIONS</div>
            {detail.products.map((p, i) => {
                const catColor = p.cat==='객실'?'#1E3A6E':p.cat==='연회장'?'#4A2C6E':p.cat==='레스토랑'?'#1E5E3A':p.cat==='차량'?'#7A3B1E':'#4A3A1E';
                const catIcon  = p.cat==='객실'?'🏨':p.cat==='연회장'?'🎪':p.cat==='레스토랑'?'🍽':p.cat==='차량'?'🚗':'💆';
                return (
                  <div key={i} style={{ display:'flex', alignItems:'stretch', gap:0, marginBottom:6, borderRadius:7, overflow:'hidden', border:'1px solid #F0EDE8', borderTop:`3px solid ${catColor}` }}>
                    <div style={{ flex:1, background:'#FAFAF8' }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', padding:'8px 12px 6px' }}>
                        <div>
                          <div style={{ fontSize:12, fontWeight:700, color:'#0D1B34', marginBottom:1 }}>{p.name}</div>
                          <div style={{ fontSize:10, color:'rgba(0,0,0,0.45)' }}>{p.sub}</div>
                        </div>
                        <div style={{ textAlign:'right', flexShrink:0, marginLeft:8 }}>
                          <div style={{ fontSize:11, fontWeight:700, color:'#C9A96E' }}>{p.amount}</div>
                          <div style={{ fontSize:9, color:'rgba(0,0,0,0.35)' }}>{p.price} × {p.qty}</div>
                        </div>
                      </div>
                      {/* Product image boxes (2x2 = 4 placeholders) */}
                      <div style={{ margin:'0 8px 8px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:4 }}>
                        {(SCENE_LABELS[p.cat] || ['이미지 1','이미지 2','이미지 3','이미지 4']).map((scene, si) => (
                          <div key={si} style={{ borderRadius:5, overflow:'hidden', height:54, border:'1px solid #ddd6cc', background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                            <span style={{ fontSize:8, color:'rgba(0,0,0,0.4)', fontFamily:'monospace', textAlign:'center', lineHeight:1.4, padding:'0 4px', whiteSpace:'pre-line' }}>{`${p.name}\n${scene}`}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        }

        {/* Pricing summary */}
        {detail &&
        <div style={{ borderRadius: 8, overflow: 'hidden', marginBottom: 14, border: '1px solid #E8E3DB' }}>
            {[
          { label: '소계 (Subtotal)', value: detail.subtotal, style: {} },
          { label: `Special DC (${detail.dc})`, value: `-${detail.dcAmt}`, style: { color: '#C0392B' } },
          { label: '부가세 VAT 10%', value: detail.vat, style: {} }].
          map((row, i) =>
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 14px', borderBottom: '1px solid #F5F3EF', fontSize: 11, background: '#FAFAF8' }}>
                <span style={{ color: 'rgba(0,0,0,0.5)' }}>{row.label}</span>
                <span style={{ fontWeight: 600, ...row.style }}>{row.value}</span>
              </div>
          )}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#0D1B34' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.04em' }}>TOTAL</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#C9A96E' }}>{detail.total}</span>
            </div>
          </div>
        }

        {/* CTA */}
        {attachHtml &&
        <div style={{ background: '#0D1B34', borderRadius: 7, padding: '12px', textAlign: 'center', marginBottom: 14, cursor: 'pointer' }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#C9A96E', letterSpacing: '0.04em' }}>온라인 제안서 열람하기 →</div>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>클릭 시 웹 브라우저에서 상세 제안서를 확인하실 수 있습니다</div>
          </div>
        }

        {/* Contact */}
        <div style={{ borderTop: '1px solid #F0EDE8', paddingTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A96E,#8B6914)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0 }}>조</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#0D1B34' }}>김조선 <span style={{ fontWeight: 400, color: 'rgba(0,0,0,0.45)', fontSize: 11 }}>| Sales Manager</span></div>
            <div style={{ fontSize: 10, color: 'rgba(0,0,0,0.5)', marginTop: 2 }}>☎ 02-771-2200 &nbsp;·&nbsp; ✉ js.kim@westin-josun.com</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#0D1B34', padding: '10px 18px', textAlign: 'center' }}>
        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>THE WESTIN JOSUN SEOUL · 서울특별시 중구 소공로 106 · T: 02-771-2200</div>
      </div>
    </div>);

}

function EmailSendView() {
  const [step, setStep] = React.useState(1); // 1: select, 2: compose, 3: sent
  const [selectedProposal, setSelectedProposal] = React.useState(null);
  const [selectedContacts, setSelectedContacts] = React.useState([]);
  const [ccInput, setCcInput] = React.useState('');
  const [subject, setSubject] = React.useState('');
  // 인사말과 본문 나머지를 분리 보관 — 합쳐서 body로 파생. 인사말 textarea의 \n이 \n\n 단락 구분자에 흡수되는 문제 회피.
  const [greeting, setGreeting] = React.useState('');
  const [restBody, setRestBody] = React.useState('');
  const body = greeting + (restBody ? '\n\n' + restBody : '');
  const [attachPdf, setAttachPdf] = React.useState(true);
  const [attachHtml, setAttachHtml] = React.useState(true);
  const [tracking, setTracking] = React.useState(true);
  const [sending, setSending] = React.useState(false);

  const selectProposal = (p) => {
    setSelectedProposal(p);
    const lang = p.lang || 'KO';
    const contacts = CONTACTS[p.id] || [];
    const detail = PROPOSAL_DETAILS[p.id] || null;
    const contactName = contacts[0]?.name || '담당자';
    setSelectedContacts(contacts.map((c) => c.email));
    setSubject((lang === 'EN' ? TEMPLATES.EN.subject : TEMPLATES.KO.subject).replace('{title}', p.title));
    const built = lang === 'EN' ? buildBodyEN(p, detail, contactName) : buildBodyKO(p, detail, contactName);
    const parts = built.split('\n\n');
    setGreeting(parts[0] || '');
    setRestBody(parts.slice(1).join('\n\n'));
  };

  const toggleContact = (email) => {
    setSelectedContacts((prev) =>
    prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {setSending(false);setStep(3);}, 1800);
  };

  const Field = ({ label, children }) =>
  <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,0.45)', letterSpacing: '0.06em', marginBottom: 6 }}>{label}</div>
      {children}
    </div>;


  const inputStyle = {
    width: '100%', border: '1px solid #E8E3DB', borderRadius: 7,
    padding: '9px 12px', fontSize: 13, color: '#0D1B34',
    fontFamily: 'inherit', outline: 'none', background: '#fff',
    transition: 'border-color 0.15s'
  };

  if (step === 3) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F7F4' }}>
        <div style={{ textAlign: 'center', maxWidth: 440 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%', background: '#E8F7EE',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', fontSize: 32
          }}>✓</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0D1B34', marginBottom: 10 }}>이메일 발송 완료</div>
          <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.5)', lineHeight: 1.7, marginBottom: 8 }}>
            <strong style={{ color: '#0D1B34' }}>{selectedProposal?.title}</strong> 제안서가<br />
            {selectedContacts.length}명에게 성공적으로 발송되었습니다.
          </div>
          {tracking &&
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px',
            background: '#EBF4FF', borderRadius: 6, fontSize: 12, color: '#1A6DB5', fontWeight: 600, marginBottom: 28
          }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1A6DB5' }} />
              열람 추적이 활성화되었습니다
            </div>
          }
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={() => {setStep(1);setSelectedProposal(null);setSelectedContacts([]);}}
            style={{ padding: '10px 24px', borderRadius: 8, border: '1px solid #E8E3DB', background: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', color: '#0D1B34' }}>
              새 이메일 작성
            </button>
            <button style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: '#0D1B34', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', color: '#C9A96E' }}>
              발송 이력 보기
            </button>
          </div>
        </div>
      </div>);

  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#F8F7F4', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '32px 36px 16px', background: '#F8F7F4', flexShrink: 0 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#0D1B34', letterSpacing: '-0.02em' }}>제안서 발송</div>
        <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', marginTop: 4 }}>제안서를 고객에게 직접 발송하고 열람을 추적합니다</div>
      </div>
      {/* Toolbar (Steps) */}
      <div style={{ margin: '0 36px', padding: '10px 16px', background: '#fff', border: '1px solid #E8E3DB', borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {[['1', '제안서 선택'], ['2', '이메일 작성']].map(([n, label], i) => {
            const done = step > i + 1;
            const active = step === i + 1;
            return (
              <React.Fragment key={n}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%', fontSize: 10, fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: done ? '#1E7F4E' : active ? '#0D1B34' : '#E8E3DB',
                    color: done || active ? '#fff' : 'rgba(0,0,0,0.35)'
                  }}>{done ? '✓' : n}</div>
                  <span style={{ fontSize: 12, fontWeight: active ? 700 : 500, color: active ? '#0D1B34' : 'rgba(0,0,0,0.4)' }}>{label}</span>
                </div>
                {i < 1 && <div style={{ width: 28, height: 1, background: '#E8E3DB', margin: '0 10px' }} />}
              </React.Fragment>);
          })}
        </div>
        {selectedProposal && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <span style={{ fontSize: 11, color: '#1A6DB5', fontWeight: 700 }}>{selectedProposal.id}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#0D1B34', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selectedProposal.customer} · {selectedProposal.title}</span>
            <button onClick={() => { setStep(1); setSelectedProposal(null); setSelectedContacts([]); }}
              style={{ padding: '4px 10px', borderRadius: 5, fontSize: 10, fontWeight: 600, border: '1px solid #E8E3DB', background: '#fff', color: 'rgba(0,0,0,0.5)', cursor: 'pointer', fontFamily: 'inherit' }}>
              ← 다른 제안서
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', margin: '0 36px 32px', padding: '16px', gap: 16, background: '#fff', border: '1px solid #E8E3DB', borderTop: 'none', borderRadius: '0 0 8px 8px' }}>
        {/* Step 1: Proposal select */}
        <div style={{ width: 320, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
          {EMAIL_PROPOSALS.map((p) => {
            const sel = selectedProposal?.id === p.id;
            return (
              <div key={p.id} onClick={() => {selectProposal(p);setStep(2);}}
              style={{
                background: '#fff', borderRadius: 10, padding: '14px 16px', cursor: 'pointer',
                border: sel ? '2px solid #C9A96E' : '1.5px solid rgba(0,0,0,0.07)',
                boxShadow: sel ? '0 4px 14px rgba(201,169,110,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
                transition: 'all 0.15s', opacity: step === 2 && !sel ? 0.5 : 1
              }}
              onMouseEnter={(e) => {if (!sel) e.currentTarget.style.borderColor = '#C9A96E66';}}
              onMouseLeave={(e) => {if (!sel) e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)';}}>
                
                <div style={{ fontSize: 11, color: '#1A6DB5', fontWeight: 700, marginBottom: 4 }}>{p.id}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0D1B34', marginBottom: 2 }}>{p.customer}</div>
                <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.5)', marginBottom: 6 }}>{p.title}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#C9A96E', fontWeight: 700 }}>{p.amount}</span>
                  <span style={{
                    fontSize: 9, padding: '2px 6px', borderRadius: 3, fontWeight: 800,
                    background: p.lang === 'EN' ? '#EBF4FF' : '#F0EDE8',
                    color: p.lang === 'EN' ? '#1A6DB5' : '#6B5A3E', letterSpacing: '0.06em'
                  }}>{p.lang}</span>
                </div>
              </div>);

          })}
        </div>

        {/* Step 2: Compose */}
        {step === 2 && selectedProposal &&
        <div style={{ flex: 1, display: 'flex', gap: 20, overflow: 'hidden' }}>
            {/* Compose panel */}
            <div style={{ flex: 1, overflowY: 'auto', background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.07)', padding: '20px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0D1B34', marginBottom: 20 }}>이메일 작성</div>

              {/* Recipients */}
              <Field label="수신자">
                <div style={{ background: '#F8F7F4', borderRadius: 8, padding: '12px 14px', border: '1px solid #E8E3DB' }}>
                  {(CONTACTS[selectedProposal.id] || []).map((c) =>
                <label key={c.email} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 8 }}>
                      <div style={{
                    width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                    background: selectedContacts.includes(c.email) ? '#0D1B34' : '#fff',
                    border: `2px solid ${selectedContacts.includes(c.email) ? '#0D1B34' : '#D0C9BF'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s'
                  }} onClick={() => toggleContact(c.email)}>
                        {selectedContacts.includes(c.email) && <span style={{ color: '#C9A96E', fontSize: 10, fontWeight: 900 }}>✓</span>}
                      </div>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#0D1B34' }}>{c.name}</span>
                        <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.4)', marginLeft: 8 }}>{c.email}</span>
                      </div>
                    </label>
                )}
                  <div style={{ marginTop: 6, borderTop: '1px solid #E8E3DB', paddingTop: 8 }}>
                    <input value={ccInput} onChange={(e) => setCcInput(e.target.value)}
                  placeholder="+ 추가 수신자 이메일 입력 (Enter)"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && ccInput.includes('@')) {
                      setSelectedContacts((prev) => [...prev, ccInput]);
                      setCcInput('');
                    }
                  }}
                  style={{ ...inputStyle, border: 'none', padding: '4px 0', fontSize: 12, background: 'transparent' }} />
                  </div>
                </div>
              </Field>

              <Field label="제목">
                <input value={subject} onChange={(e) => setSubject(e.target.value)} style={inputStyle} />
              </Field>

              {/* 인사말: Field 컴포넌트가 매 렌더마다 재생성되며 textarea가 remount되어 한글 IME 입력이 끊기는 문제 회피용 인라인 처리 */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,0.45)', letterSpacing: '0.06em', marginBottom: 6 }}>인사말 (수정 가능, 최대 100자)</div>
                <textarea
                  value={greeting}
                  maxLength={100}
                  onChange={(e) => setGreeting(e.target.value.replace(/\n{2,}/g, '\n').slice(0, 100))}
                  rows={3}
                  style={{ ...inputStyle, resize: 'none', lineHeight: 1.7 }}
                />
              </div>

              <Field label="이메일 본문 미리보기">
                <div style={{ border: '1px solid #E8E3DB', borderRadius: 8, overflow: 'hidden', background: '#E8E3DB', padding: 6 }}>
                  <ProposalEmailRender proposal={selectedProposal} subject={subject} body={body} attachHtml={attachHtml} />
                </div>
              </Field>

              {/* Attachments */}
              <Field label="첨부 옵션">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[{ key: 'pdf', label: '📎 PDF 첨부', val: attachPdf, set: setAttachPdf }, { key: 'html', label: '🔗 온라인 링크 포함', val: attachHtml, set: setAttachHtml },
                { key: 'tracking', label: '👁 열람 추적 활성화', val: tracking, set: setTracking }].
                map((opt) =>
                <button key={opt.key} onClick={() => opt.set(!opt.val)} style={{
                  padding: '7px 14px', borderRadius: 7, fontSize: 12, fontWeight: 600,
                  border: `1.5px solid ${opt.val ? '#0D1B34' : '#E8E3DB'}`,
                  background: opt.val ? '#0D1B34' : '#fff',
                  color: opt.val ? '#C9A96E' : 'rgba(0,0,0,0.45)',
                  cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s'
                }}>{opt.label}</button>
                )}
                </div>
              </Field>
            </div>

            {/* Preview panel */}
            <div style={{ width: 240, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Summary bar */}
              <div style={{ background: '#fff', borderRadius: 10, border: '1px solid rgba(0,0,0,0.07)', padding: '10px 14px', display: 'flex', gap: 16, flexShrink: 0 }}>
                {[['제안서', selectedProposal.id], ['수신자', `${selectedContacts.length}명`], ['금액', selectedProposal.amount]].map(([l, v]) =>
              <div key={l}><div style={{ fontSize: 9, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.06em', marginBottom: 2 }}>{l}</div><div style={{ fontSize: 11, fontWeight: 700, color: '#0D1B34' }}>{v}</div></div>
              )}
              </div>

              {/* Visual proposal email render */}
              <div style={{ flex: 1, overflowY: 'auto', background: '#E8E3DB', borderRadius: 10, padding: 8 }}>
                <ProposalEmailRender proposal={selectedProposal} subject={subject} body={body} attachHtml={attachHtml} />
              </div>

              {/* Send button */}
              <button onClick={handleSend} disabled={selectedContacts.length === 0 || sending}
            style={{ width: '100%', padding: '14px', borderRadius: 10, border: 'none', background: selectedContacts.length === 0 ? '#E8E3DB' : '#0D1B34', color: selectedContacts.length === 0 ? 'rgba(0,0,0,0.3)' : '#C9A96E', fontSize: 14, fontWeight: 800, cursor: selectedContacts.length === 0 ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}>
                {sending ? '발송 중…' : `✉ ${selectedContacts.length}명에게 발송`}
              </button>
            </div>
          </div>
        }

        {step === 1 &&
        <div style={{ flex:1, display:'flex', alignItems:'flex-start', justifyContent:'flex-start', paddingTop:60, paddingLeft:80 }}>
            <div style={{ textAlign:'center', maxWidth:360, padding:'48px 32px', background:'#fff', borderRadius:14, border:'1px dashed #D6CFC0' }}>
              <div style={{ width:64, height:64, borderRadius:14, background:'#F8F4EC', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px', fontSize:28, color:'#C9A96E' }}>✉</div>
              <div style={{ fontSize:15, fontWeight:800, color:'#0D1B34', marginBottom:8 }}>이메일을 발송할 제안서를 선택하세요</div>
              <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)', lineHeight:1.7 }}>
                좌측 목록에서 제안서를 클릭하면<br/>수신자·이메일 본문·발송 옵션이 활성화됩니다.
              </div>
            </div>
          </div>
        }
      </div>
    </div>);

}

Object.assign(window, { EmailSendView });