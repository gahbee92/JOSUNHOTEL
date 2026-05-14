
// ── Proposal Builder v2 (날짜·DC·차량·합계 포함)

const PRODUCT_PALETTE = {
  ROOM: [
    { id:'r1', name:'디럭스 킹', sub:'33㎡ · 5F~18F', price:350000, priceLabel:'350,000원', tag:'Standard', stock:12 },
    { id:'r2', name:'이그제큐티브 킹', sub:'36㎡ · 16F~18F', price:480000, priceLabel:'480,000원', tag:'Premium', stock:4 },
    { id:'r3', name:'주니어 스위트', sub:'50㎡ · 16F~18F', price:680000, priceLabel:'680,000원', tag:'Suite', stock:2 },
    { id:'r4', name:'로얄 스위트', sub:'100㎡+ · 18F', price:1800000, priceLabel:'1,800,000원', tag:'Royal', stock:1 },
    { id:'r5', name:'프레지덴셜', sub:'150㎡+ · 18F', price:3200000, priceLabel:'3,200,000원', tag:'Presidential', stock:0 },
  ],
  BANQUET: [
    { id:'b1', name:'그랜드 볼룸', sub:'700㎡ · 최대 450명', price:0, priceLabel:'협의', tag:'대연회장', stock:3 },
    { id:'b2', name:'중연회장', sub:'200~300㎡ · 최대 200명', price:0, priceLabel:'협의', tag:'중연회장', stock:2 },
    { id:'b3', name:'소연회장 A', sub:'80~100㎡ · 최대 60명', price:0, priceLabel:'협의', tag:'소연회장', stock:0 },
  ],
  RESTAURANT: [
    { id:'f1', name:'아리아 (Aria)', sub:'B1F · 200석 뷔페', price:120000, priceLabel:'120,000원/인', tag:'뷔페', stock:200 },
    { id:'f2', name:'스시조', sub:'B1F · 60석 오마카세', price:280000, priceLabel:'280,000원/인', tag:'일식', stock:8 },
    { id:'f3', name:'홍연', sub:'B1F · 80석 광동식', price:180000, priceLabel:'180,000원/인', tag:'중식', stock:15 },
    { id:'f4', name:'루브리카', sub:'1F · 70석 이탈리안', price:150000, priceLabel:'150,000원/인', tag:'양식', stock:20 },
  ],
  VEHICLE: [
    { id:'v1', name:'Mercedes-Benz S580', sub:'VIP 리무진 · 최대 3인', price:350000, priceLabel:'350,000원/회', tag:'리무진', stock:2 },
    { id:'v2', name:'Hyundai G90 EQ900', sub:'프리미엄 세단 · 최대 3인', price:180000, priceLabel:'180,000원/회', tag:'프리미엄', stock:4 },
    { id:'v3', name:'Kia Carnival', sub:'일반 승합 · 최대 7인', price:120000, priceLabel:'120,000원/회', tag:'승합', stock:3 },
    { id:'v4', name:'Hyundai Staria', sub:'대형 승합 · 최대 11인', price:150000, priceLabel:'150,000원/회', tag:'대형승합', stock:0 },
    { id:'v5', name:'공항 VIP 리무진', sub:'인천 ↔ 호텔 왕복', price:500000, priceLabel:'500,000원/왕복', tag:'공항편도', stock:5 },
  ],
  FACILITY: [
    { id:'fc1', name:'시티 애슬레틱 클럽', sub:'B2F · 피트니스+수영장', price:0, priceLabel:'투숙객 무료', tag:'부대시설', stock:99 },
    { id:'fc2', name:'스파 서비스', sub:'B2F · 아로마/페이셜', price:180000, priceLabel:'180,000원~', tag:'스파', stock:3 },
    { id:'fc3', name:'웨스틴 클럽 라운지', sub:'20F · 조식+칵테일', price:0, priceLabel:'Executive 이상', tag:'클럽', stock:30 },
  ],
};

const CAT_LABELS = { ROOM:'객실', BANQUET:'연회장', RESTAURANT:'레스토랑', VEHICLE:'차량', FACILITY:'부대시설' };
const CAT_COLORS = { ROOM:'#1E3A6E', BANQUET:'#4A2C6E', RESTAURANT:'#1E5E3A', VEHICLE:'#7A3B1E', FACILITY:'#4A3A1E' };

const BLOCK_TYPES = {
  COVER:   { label:'표지', icon:'◈' },
  INTRO:   { label:'인사말', icon:'✉' },
  SUMMARY: { label:'견적 요약', icon:'◑' },
  PRODUCT: { label:'상품 블록', icon:'◉' },
  PRICING: { label:'견적표', icon:'₩' },
  EXTRA:   { label:'기타 항목', icon:'✧' },
  CLOSING: { label:'마무리', icon:'✦' },
};

const QUOTATION_TEMPLATES = [
  {
    id: 'basic', name: '기본 견적서', desc: '표지 · 인사말 · 견적 요약 · 견적표 · 마무리',
    icon: '◈', color: '#C9A96E',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'CLOSING'}],
  },
  {
    id: 'simple', name: '간소형 견적서', desc: '표지와 견적표만 · 빠른 발송용',
    icon: '◇', color: '#7B8FA1',
    blocks: [{type:'COVER'},{type:'PRICING'},{type:'CLOSING'}],
  },
  {
    id: 'wedding', name: '웨딩 패키지', desc: '웨딩 연회 견적 · 부대 항목 포함',
    icon: '✦', color: '#B8830A',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'EXTRA',extras:[]},{type:'CLOSING'}],
  },
  {
    id: 'conference', name: '컨퍼런스/세미나', desc: '회의실 + F&B 통합 견적',
    icon: '◑', color: '#1A6DB5',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'EXTRA',extras:[]},{type:'CLOSING'}],
  },
  {
    id: 'group_room', name: '객실 단체 예약', desc: '단체 객실 견적 · 간소 구성',
    icon: '◉', color: '#1E7F4E',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'PRICING'},{type:'CLOSING'}],
  },
  {
    id: 'banquet', name: '다이닝/연회', desc: '레스토랑·연회장 단체 견적',
    icon: '✣', color: '#A0521A',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'CLOSING'}],
  },
  {
    id: 'longstay', name: '장기 투숙', desc: '월 단위 장기 객실 견적',
    icon: '☷', color: '#5A6B8C',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'CLOSING'}],
  },
  {
    id: 'vip', name: 'VIP 맞춤형', desc: '프리미엄 의전 · 부대 서비스 포함',
    icon: '✪', color: '#7E2C57',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRODUCT'},{type:'PRICING'},{type:'EXTRA',extras:[]},{type:'CLOSING'}],
  },
  {
    id: 'corporate', name: '기업 출장', desc: '법인 협약·출장 견적',
    icon: '▦', color: '#2A5298',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'PRICING'},{type:'EXTRA',extras:[]},{type:'CLOSING'}],
  },
  {
    id: 'promotion', name: '시즌 프로모션', desc: '특가·기획전 견적',
    icon: '✺', color: '#C0392B',
    blocks: [{type:'COVER'},{type:'INTRO'},{type:'SUMMARY'},{type:'PRICING'},{type:'CLOSING'}],
  },
];

const MINI_BLOCK_STYLE = {
  COVER:   { h:14, bg:'#0D1B34' },
  INTRO:   { h:5,  bg:'#E8E3DB' },
  SUMMARY: { h:8,  bg:'#FEF8EE', border:'1px solid #E8D4A8' },
  PRODUCT: { h:9,  bg:'#F0F6FB', border:'1px solid #C7DAEC' },
  PRICING: { h:12, bg:'#FAFAF8', border:'1px solid #C9A96E' },
  EXTRA:   { h:6,  bg:'#EBF4FF', border:'1px solid #C7DAEC' },
  CLOSING: { h:5,  bg:'#F8F7F4' },
};

function TemplateThumbnail({ blocks, height = 78 }) {
  return (
    <div style={{ width:'100%', height, background:'#fff', border:'1px solid #E8E3DB', borderRadius:4, padding:4, display:'flex', flexDirection:'column', gap:2 }}>
      {blocks.map((b,i)=>{
        const m = MINI_BLOCK_STYLE[b.type] || { h:5, bg:'#eee' };
        return <div key={i} style={{ height:m.h, background:m.bg, border:m.border||'none', borderRadius:1, flexShrink:0 }} />;
      })}
    </div>
  );
}

Object.assign(window, { QUOTATION_TEMPLATES, TemplateThumbnail, BLOCK_TYPES });

// ── Photo placeholder (striped)
function PhotoPlaceholder({ label, width = '100%', height = 80 }) {
  return (
    <div style={{
      width, height, borderRadius:6, overflow:'hidden', position:'relative',
      background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)',
      border:'1px solid #ddd6cc', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0
    }}>
      <span style={{ fontSize:9, color:'rgba(0,0,0,0.35)', fontFamily:'monospace', textAlign:'center', lineHeight:1.4, padding:'0 8px' }}>{label}</span>
    </div>
  );
}

// ── Availability badge
function AvailBadge({ stock }) {
  if (stock === 0) return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#FDECEA', color:'#C0392B' }}>예약불가</span>;
  if (stock <= 2)  return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#FEF6E7', color:'#B8830A' }}>잔여 {stock}개</span>;
  return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#E8F7EE', color:'#1E7F4E' }}>잔여 {stock}개</span>;
}

function ProductPill({ product, cat }) {
  const unavail = product.stock === 0;
  return (
    <div
      draggable={!unavail}
      onDragStart={e => { if (!unavail) e.dataTransfer.setData('product', JSON.stringify({ ...product, cat })); }}
      style={{
        background: unavail ? '#F8F7F4' : '#fff',
        border:'1px solid #E8E3DB', borderRadius:8,
        padding:'10px 12px', marginBottom:6,
        cursor: unavail ? 'not-allowed' : 'grab',
        opacity: unavail ? 0.65 : 1,
        transition:'box-shadow 0.15s',
      }}
      onMouseEnter={e => { if (!unavail) e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'; }}
      onMouseLeave={e => e.currentTarget.style.boxShadow='none'}
    >
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <div style={{ fontSize:12, fontWeight:700, color: unavail ? 'rgba(0,0,0,0.4)' : '#0D1B34' }}>{product.name}</div>
        <div style={{ display:'flex', gap:4, flexShrink:0, marginLeft:6 }}>
          {unavail
            ? <span style={{ fontSize:9, padding:'2px 6px', borderRadius:3, fontWeight:700, background:'#FDECEA', color:'#C0392B' }}>예약불가</span>
            : <span style={{ fontSize:9, padding:'2px 6px', borderRadius:3, fontWeight:700, background:CAT_COLORS[cat]+'18', color:CAT_COLORS[cat] }}>{product.tag}</span>
          }
        </div>
      </div>
      <div style={{ fontSize:10, color:'rgba(0,0,0,0.45)', marginTop:3 }}>{product.sub}</div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:4 }}>
        <span style={{ fontSize:11, color:'#C9A96E', fontWeight:600 }}>{product.priceLabel}</span>
        {product.stock > 0 && product.stock <= 5 &&
          <span style={{ fontSize:9, color:'#B8830A', fontWeight:600 }}>잔여 {product.stock}</span>
        }
      </div>
    </div>
  );
}

// ── Pricing block with subtotal, DC, tax, total
function PricingBlock({ blockIdx, onChange }) {
  const [items, setItems] = React.useState([
    { name:'로얄 스위트 (3박)', unitPrice:1800000, qty:3 },
    { name:'아리아 디너 (30명)', unitPrice:120000, qty:30 },
    { name:'Mercedes-Benz S580 (공항픽업)', unitPrice:350000, qty:1 },
  ]);
  const [dcPct, setDcPct] = React.useState(5);
  const [dcAmt, setDcAmt] = React.useState(0);
  const [dcMode, setDcMode] = React.useState('pct'); // 'pct' | 'amt'
  const [dcNote, setDcNote] = React.useState('Special Offer (영업 DC)');
  const taxRate = 0.1;

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const discountAmount = dcMode === 'pct' ? Math.round(subtotal * dcPct / 100) : dcAmt;
  const afterDc = subtotal - discountAmount;
  const tax = Math.round(afterDc * taxRate);
  const total = afterDc + tax;

  const fmt = n => n.toLocaleString('ko-KR') + '원';
  const updateItem = (i, key, val) => setItems(prev => prev.map((it,idx) => idx===i ? {...it,[key]:val} : it));
  const removeItem = i => setItems(prev => prev.filter((_,idx)=>idx!==i));

  return (
    <div>
      <table style={{ width:'100%', fontSize:12, borderCollapse:'collapse', marginBottom:12 }}>
        <thead>
          <tr style={{ background:'#F8F7F4' }}>
            {['항목','단가','수량','합계',''].map(h => (
              <th key={h} style={{ padding:'7px 10px', textAlign:'left', color:'rgba(0,0,0,0.45)', fontWeight:600, fontSize:11, borderBottom:'1px solid #E8E3DB' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i} style={{ borderBottom:'1px solid #F5F3EF' }}>
              <td style={{ padding:'7px 10px' }}>
                <input value={item.name} onChange={e=>updateItem(i,'name',e.target.value)}
                  style={{ border:'none', outline:'none', fontSize:12, fontFamily:'inherit', color:'#0D1B34', background:'transparent', width:'100%' }} />
              </td>
              <td style={{ padding:'7px 10px', color:'rgba(0,0,0,0.6)', whiteSpace:'nowrap' }}>
                {item.unitPrice > 0 ? fmt(item.unitPrice) : '협의'}
              </td>
              <td style={{ padding:'7px 10px' }}>
                <input type="number" value={item.qty} min={1} onChange={e=>updateItem(i,'qty',parseInt(e.target.value)||1)}
                  style={{ width:50, border:'1px solid #E8E3DB', borderRadius:4, padding:'2px 6px', fontSize:12, fontFamily:'inherit', color:'#0D1B34', textAlign:'center' }} />
              </td>
              <td style={{ padding:'7px 10px', fontWeight:700, color:'#0D1B34', whiteSpace:'nowrap' }}>
                {item.unitPrice > 0 ? fmt(item.unitPrice * item.qty) : '협의'}
              </td>
              <td style={{ padding:'7px 4px' }}>
                <button onClick={()=>removeItem(i)} style={{ fontSize:11, color:'#C0392B', background:'none', border:'none', cursor:'pointer' }}>✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Subtotal */}
      <div style={{ borderTop:'2px solid #E8E3DB', paddingTop:8 }}>
        <div style={{ display:'flex', justifyContent:'space-between', padding:'4px 10px', fontSize:12 }}>
          <span style={{ color:'rgba(0,0,0,0.5)' }}>소계 (Subtotal)</span>
          <span style={{ fontWeight:600, color:'#0D1B34' }}>{fmt(subtotal)}</span>
        </div>

        {/* Special DC */}
        <div style={{ margin:'8px 10px', padding:'10px 12px', background:'#FEF6E7', borderRadius:8, border:'1px solid #F5E5B8' }}>
          <div style={{ fontSize:11, fontWeight:700, color:'#B8830A', marginBottom:8, letterSpacing:'0.04em' }}>✦ SPECIAL DISCOUNT</div>
          <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
            <input value={dcNote} onChange={e=>setDcNote(e.target.value)}
              style={{ flex:1, minWidth:140, border:'1px solid #E8D99A', borderRadius:5, padding:'5px 8px', fontSize:12, fontFamily:'inherit', color:'#6B4C0A', background:'#FFFBF0' }}
              placeholder="DC 사유 입력" />
            <div style={{ display:'flex', background:'#fff', border:'1px solid #E8D99A', borderRadius:5, overflow:'hidden' }}>
              <button onClick={()=>setDcMode('pct')} style={{ padding:'4px 10px', fontSize:11, fontWeight:700, border:'none', background:dcMode==='pct'?'#B8830A':'transparent', color:dcMode==='pct'?'#fff':'#B8830A', cursor:'pointer', fontFamily:'inherit' }}>%</button>
              <button onClick={()=>setDcMode('amt')} style={{ padding:'4px 10px', fontSize:11, fontWeight:700, border:'none', background:dcMode==='amt'?'#B8830A':'transparent', color:dcMode==='amt'?'#fff':'#B8830A', cursor:'pointer', fontFamily:'inherit' }}>원</button>
            </div>
            {dcMode === 'pct'
              ? <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                  <input type="number" value={dcPct} min={0} max={100} onChange={e=>setDcPct(Number(e.target.value))}
                    style={{ width:52, border:'1px solid #E8D99A', borderRadius:5, padding:'4px 8px', fontSize:13, fontWeight:700, fontFamily:'inherit', color:'#B8830A', textAlign:'center', background:'#FFFBF0' }} />
                  <span style={{ fontSize:12, color:'#B8830A', fontWeight:700 }}>%</span>
                </div>
              : <input type="number" value={dcAmt} min={0} onChange={e=>setDcAmt(Number(e.target.value))}
                  style={{ width:100, border:'1px solid #E8D99A', borderRadius:5, padding:'4px 8px', fontSize:12, fontFamily:'inherit', color:'#B8830A', background:'#FFFBF0' }} />
            }
            <span style={{ fontSize:12, fontWeight:700, color:'#C0392B' }}>
              -{discountAmount > 0 ? fmt(discountAmount) : '0원'}
            </span>
          </div>
        </div>

        {/* Tax + Total */}
        <div style={{ display:'flex', justifyContent:'space-between', padding:'4px 10px', fontSize:12 }}>
          <span style={{ color:'rgba(0,0,0,0.5)' }}>부가세 (VAT 10%)</span>
          <span style={{ color:'rgba(0,0,0,0.6)' }}>{fmt(tax)}</span>
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', padding:'8px 10px', fontSize:15, fontWeight:800, background:'#0D1B34', borderRadius:'0 0 8px 8px', marginTop:4 }}>
          <span style={{ color:'rgba(255,255,255,0.7)', letterSpacing:'0.04em', fontSize:12 }}>총 합계 (Total)</span>
          <span style={{ color:'#C9A96E' }}>{fmt(total)}</span>
        </div>
      </div>

      {/* Add item */}
      <button onClick={()=>setItems(p=>[...p,{name:'새 항목',unitPrice:0,qty:1}])}
        style={{ marginTop:10, fontSize:11, color:'rgba(0,0,0,0.45)', background:'none', border:'1px dashed #D0C9BF', borderRadius:6, padding:'5px 14px', cursor:'pointer', fontFamily:'inherit', width:'100%' }}>
        + 항목 추가
      </button>
    </div>
  );
}

// ── Vehicle block with photos
function VehicleBlock({ product }) {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
        <div>
          <div style={{ fontSize:15, fontWeight:700, color:'#0D1B34', marginBottom:3 }}>{product.name}</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)', marginBottom:6 }}>{product.sub}</div>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <span style={{ fontSize:13, color:'#C9A96E', fontWeight:700 }}>{product.priceLabel}</span>
            <AvailBadge stock={product.stock} />
          </div>
        </div>
        <span style={{ fontSize:10, padding:'2px 8px', borderRadius:3, fontWeight:700, background:CAT_COLORS.VEHICLE+'18', color:CAT_COLORS.VEHICLE }}>{product.tag}</span>
      </div>
      {/* Photos side by side */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
        <div>
          <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', marginBottom:4, fontWeight:600 }}>외부 (Exterior)</div>
          <PhotoPlaceholder label={`${product.name}\n외부 사진`} height={90} />
        </div>
        <div>
          <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', marginBottom:4, fontWeight:600 }}>내부 (Interior)</div>
          <PhotoPlaceholder label={`${product.name}\n내부 사진`} height={90} />
        </div>
      </div>
    </div>
  );
}

// ── Quote Summary Block
function SummaryBlock({ blocks, checkIn, checkOut, nights }) {
  const products = blocks.filter(b => b.type === 'PRODUCT' && b.product);

  // Compute total from pricing blocks (fallback: sum product prices)
  const totalFromProducts = products.reduce((s, b) => s + (b.product.price || 0), 0);
  const totalLabel = totalFromProducts > 0
    ? totalFromProducts.toLocaleString('ko-KR') + '원~'
    : '견적표 참조';

  const formatDate = d => {
    if (!d) return '—';
    const dt = new Date(d);
    return `${dt.getFullYear()}년 ${dt.getMonth()+1}월 ${dt.getDate()}일`;
  };

  return (
    <div style={{ background:'linear-gradient(135deg,#0D1B34 0%,#1E3A6E 100%)', borderRadius:10, padding:'20px 22px', color:'#fff' }}>
      {/* Header */}
      <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', color:'#C9A96E', marginBottom:16, opacity:0.9 }}>PROPOSAL SUMMARY · 견적 요약</div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:18 }}>
        {/* 투숙 일정 */}
        <div style={{ background:'rgba(255,255,255,0.07)', borderRadius:8, padding:'12px 14px' }}>
          <div style={{ fontSize:10, color:'rgba(255,255,255,0.45)', letterSpacing:'0.06em', marginBottom:8, fontWeight:600 }}>투숙 일정</div>
          <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:6 }}>
            <div>
              <div style={{ fontSize:9, color:'rgba(255,255,255,0.4)', marginBottom:2 }}>체크인</div>
              <div style={{ fontSize:13, fontWeight:700, color:'#fff' }}>{formatDate(checkIn)}</div>
            </div>
            <div style={{ color:'rgba(255,255,255,0.3)', fontSize:14 }}>→</div>
            <div>
              <div style={{ fontSize:9, color:'rgba(255,255,255,0.4)', marginBottom:2 }}>체크아웃</div>
              <div style={{ fontSize:13, fontWeight:700, color:'#fff' }}>{formatDate(checkOut)}</div>
            </div>
          </div>
          {nights > 0 && (
            <div style={{ display:'inline-block', background:'#C9A96E', color:'#0D1B34', fontSize:11, fontWeight:800, padding:'3px 10px', borderRadius:5 }}>
              {nights}박 {nights+1}일
            </div>
          )}
        </div>

        {/* 전체 금액 */}
        <div style={{ background:'rgba(201,169,110,0.12)', borderRadius:8, padding:'12px 14px', border:'1px solid rgba(201,169,110,0.25)' }}>
          <div style={{ fontSize:10, color:'rgba(201,169,110,0.7)', letterSpacing:'0.06em', marginBottom:8, fontWeight:600 }}>예상 금액 (VAT 포함)</div>
          <div style={{ fontSize:22, fontWeight:800, color:'#C9A96E', lineHeight:1, marginBottom:4 }}>{totalLabel}</div>
          <div style={{ fontSize:10, color:'rgba(255,255,255,0.35)' }}>견적표에서 최종 확인</div>
        </div>
      </div>

      {/* 상품 목록 */}
      {products.length > 0 && (
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:10, color:'rgba(255,255,255,0.45)', letterSpacing:'0.06em', marginBottom:8, fontWeight:600 }}>포함 상품</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {products.map((b, i) => (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap:6,
                background:'rgba(255,255,255,0.08)', borderRadius:6,
                padding:'5px 10px', fontSize:11
              }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:CAT_COLORS[b.product.cat], flexShrink:0 }} />
                <span style={{ color:'rgba(255,255,255,0.8)', fontWeight:500 }}>{b.product.name}</span>
                <span style={{ color:'rgba(255,255,255,0.35)', fontSize:10 }}>{CAT_LABELS[b.product.cat]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 담당자 */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:14 }}>
        <div style={{ fontSize:10, color:'rgba(255,255,255,0.45)', letterSpacing:'0.06em', marginBottom:10, fontWeight:600 }}>영업 담당자</div>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:38, height:38, borderRadius:'50%', background:'linear-gradient(135deg,#C9A96E,#8B6914)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:800, color:'#fff', flexShrink:0 }}>조</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff', marginBottom:4 }}>김조선 <span style={{ fontSize:11, color:'rgba(255,255,255,0.5)', fontWeight:400 }}>| Sales Manager</span></div>
            <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.55)', display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ color:'#C9A96E' }}>✆</span> 02-771-2200
              </span>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.55)', display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ color:'#C9A96E' }}>✉</span> js.kim@westin-josun.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_INTRO = '안녕하십니까, Samsung C&T 임원진 여러분.\n웨스틴 조선 서울에서는 귀사의 글로벌 리더십 포럼을 위한 특별 제안을 드립니다.';

function CanvasBlock({ block, idx, onRemove, onMoveUp, onMoveDown, onUpdate, allBlocks, checkIn, checkOut, nights, readOnly }) {
  const isVehicle = block.type === 'PRODUCT' && block.product?.cat === 'VEHICLE';
  return (
    <div style={{
      background:'#fff', border:'1.5px solid #E8E3DB', borderRadius:10,
      marginBottom:10, overflow:'hidden', position:'relative',
    }}
      onMouseEnter={e=>e.currentTarget.querySelector('.block-actions').style.opacity='1'}
      onMouseLeave={e=>e.currentTarget.querySelector('.block-actions').style.opacity='0'}
    >
      <div style={{ padding:'7px 14px', background:'#F8F7F4', borderBottom:'1px solid #F0EDE8', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:12, color:'#C9A96E' }}>{BLOCK_TYPES[block.type]?.icon}</span>
          <span style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.5)', letterSpacing:'0.06em' }}>{BLOCK_TYPES[block.type]?.label}</span>
          {block.product && (
            <span style={{ fontSize:10, padding:'1px 7px', borderRadius:3, fontWeight:700, background:CAT_COLORS[block.product.cat]+'18', color:CAT_COLORS[block.product.cat] }}>
              {CAT_LABELS[block.product.cat]}
            </span>
          )}
        </div>
        <div className="block-actions" style={{ display:'flex', gap:4, opacity:0, transition:'opacity 0.15s' }}>
          <button onClick={()=>onMoveUp(idx)} style={btnSm}>↑</button>
          <button onClick={()=>onMoveDown(idx)} style={btnSm}>↓</button>
          <button onClick={()=>onRemove(idx)} style={{...btnSm, color:'#C0392B'}}>✕</button>
        </div>
      </div>
      <div style={{ padding:'14px 16px' }}>
        {block.type === 'COVER' && (
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:'#0D1B34', marginBottom:4 }}>Global Leadership Forum 2026</div>
            <div style={{ fontSize:12, color:'rgba(0,0,0,0.45)' }}>Samsung C&T Corporation · 제안서 번호: WJS-2026-0047</div>
          </div>
        )}
        {block.type === 'INTRO' && (
          readOnly ? (
            <div style={{ fontSize:13, color:'rgba(0,0,0,0.65)', lineHeight:1.7, whiteSpace:'pre-wrap' }}>
              {block.text || DEFAULT_INTRO}
            </div>
          ) : (
            <textarea
              value={block.text ?? DEFAULT_INTRO}
              onChange={e => onUpdate && onUpdate(idx, { text: e.target.value })}
              placeholder="고객사에게 전달할 인사말을 입력하세요…"
              rows={Math.max(2, ((block.text ?? DEFAULT_INTRO).match(/\n/g) || []).length + 1)}
              style={{
                width:'100%', border:'1px dashed transparent', borderRadius:6,
                padding:'8px 10px', fontSize:13, color:'rgba(0,0,0,0.7)', lineHeight:1.7,
                fontFamily:'inherit', background:'transparent', outline:'none', resize:'vertical',
                transition:'border-color 0.15s, background 0.15s',
              }}
              onFocus={e=>{ e.currentTarget.style.borderColor='#C9A96E'; e.currentTarget.style.background='#FEF8EE'; }}
              onBlur={e=>{ e.currentTarget.style.borderColor='transparent'; e.currentTarget.style.background='transparent'; }}
            />
          )
        )}
        {block.type === 'SUMMARY' && (
          <SummaryBlock blocks={allBlocks} checkIn={checkIn} checkOut={checkOut} nights={nights} />
        )}
        {block.type === 'PRODUCT' && block.product && (
          isVehicle
            ? <VehicleBlock product={block.product} />
            : (
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:12 }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15, fontWeight:700, color:'#0D1B34', marginBottom:3 }}>{block.product.name}</div>
                  <div style={{ fontSize:12, color:'rgba(0,0,0,0.5)', marginBottom:6 }}>{block.product.sub}</div>
                  <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                    <span style={{ fontSize:13, color:'#C9A96E', fontWeight:700 }}>{block.product.priceLabel}</span>
                    <AvailBadge stock={block.product.stock} />
                  </div>
                </div>
                <PhotoPlaceholder label={`${block.product.name}\n이미지`} width={80} height={60} />
              </div>
            )
        )}
        {block.type === 'PRICING' && <PricingBlock blockIdx={idx} />}
        {block.type === 'EXTRA' && Array.isArray(block.extras) && block.extras.length > 0 && (
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em' }}>
              ADDITIONAL RECOMMENDATIONS · 추가 추천 항목 ({block.extras.length}개)
            </div>
            {block.extras.map((extra, ei) => {
              const cfg = (window.EXTRA_CAT_CONFIG && window.EXTRA_CAT_CONFIG[extra.cat])
                || { label: extra.cat, color:'#0D1B34', bg:'#F8F7F4', icon:'✧' };
              const scenes = (window.EXTRA_SCENE_LABELS && window.EXTRA_SCENE_LABELS[extra.cat])
                || ['이미지 1','이미지 2','이미지 3','이미지 4'];
              return (
                <div key={extra.id || ei} style={{ borderTop: ei > 0 ? '1px dashed #E8E3DB' : 'none', paddingTop: ei > 0 ? 14 : 0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                    <span style={{ fontSize:9, fontWeight:800, letterSpacing:'0.08em', background:cfg.color, color:'#fff', padding:'2px 7px', borderRadius:4 }}>{cfg.label}</span>
                    <div style={{ fontSize:14, fontWeight:700, color:'#0D1B34' }}>{extra.name}</div>
                  </div>
                  <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', lineHeight:1.7, marginBottom:8, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{extra.desc}</div>
                  <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:8 }}>
                    {['location','duration','date','cuisine','priceRange'].filter(k=>extra[k]).map(k=>(
                      <span key={k} style={{ fontSize:10, padding:'2px 7px', borderRadius:4, background:`${cfg.color}12`, color:cfg.color, fontWeight:600 }}>{extra[k]}</span>
                    ))}
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:6 }}>
                    {scenes.map((scene, si) => (
                      <div key={si} style={{ borderRadius:6, overflow:'hidden', height:64, border:'1px solid #ddd6cc', background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                        <span style={{ fontSize:9, color:'rgba(0,0,0,0.4)', fontFamily:'monospace', textAlign:'center', lineHeight:1.4, padding:'0 4px', whiteSpace:'pre-line' }}>{`${extra.name}\n${scene}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {block.type === 'CLOSING' && (
          <div style={{ fontSize:13, color:'rgba(0,0,0,0.65)', lineHeight:1.7 }}>
            본 제안서는 2026년 5월 31일까지 유효합니다. 추가 문의사항은 언제든지 연락 주시기 바랍니다.
          </div>
        )}
      </div>
    </div>
  );
}

const btnSm = { background:'none', border:'1px solid #E8E3DB', borderRadius:4, padding:'2px 7px', fontSize:11, color:'rgba(0,0,0,0.45)', cursor:'pointer', fontFamily:'inherit' };

const DEFAULT_BLOCKS_SAMPLE = [
  { type:'COVER' },
  { type:'INTRO' },
  { type:'SUMMARY' },
  { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[3], cat:'ROOM' }},
  { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.VEHICLE[0], cat:'VEHICLE' }},
  { type:'PRICING' },
  { type:'CLOSING' },
];


const PAST_PROPOSALS = [
  { id:'WJS-2026-0047', customer:'Samsung C&T', title:'Global Leadership Forum 2026', date:'2026-04-22',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'SUMMARY' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[3], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.VEHICLE[0], cat:'VEHICLE' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-20', checkOut:'2026-05-23', customer:'Samsung C&T'
  },
  { id:'WJS-2026-0046', customer:'LG Electronics', title:'임원 워크숍 패키지', date:'2026-04-21',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'SUMMARY' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[1], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[2], cat:'BANQUET' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-10', checkOut:'2026-05-11', customer:'LG Electronics'
  },
  { id:'WJS-2026-0045', customer:'McKinsey Seoul', title:'VIP 방한 객실 제안', date:'2026-04-20',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[3], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.VEHICLE[4], cat:'VEHICLE' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-05', checkOut:'2026-05-07', customer:'McKinsey Seoul'
  },
  { id:'WJS-2026-0043', customer:'Hyundai Motor', title:'신차 발표 연회 패키지', date:'2026-04-18',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[0], cat:'BANQUET' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.RESTAURANT[0], cat:'RESTAURANT' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-06-10', checkOut:'2026-06-11', customer:'Hyundai Motor'
  },
  { id:'WJS-2026-0044', customer:'POSCO Holdings', title:'연간 법인 협약 제안', date:'2026-04-19',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'SUMMARY' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[1], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[1], cat:'BANQUET' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-07-01', checkOut:'2026-07-03', customer:'POSCO Holdings'
  },
  { id:'WJS-2026-0042', customer:'Goldman Sachs Seoul', title:'Executive Retreat Package', date:'2026-04-17',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[2], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.RESTAURANT[1], cat:'RESTAURANT' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.VEHICLE[0], cat:'VEHICLE' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-12', checkOut:'2026-05-14', customer:'Goldman Sachs Seoul'
  },
  { id:'WJS-2026-0041', customer:'아모레퍼시픽', title:'R&D 워크숍 연회장', date:'2026-04-15',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[1], cat:'BANQUET' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.RESTAURANT[3], cat:'RESTAURANT' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-08', checkOut:'2026-05-09', customer:'아모레퍼시픽'
  },
  { id:'WJS-2026-0040', customer:'Bain & Company', title:'Annual Strategy Off-site', date:'2026-04-12',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'SUMMARY' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[1], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[2], cat:'BANQUET' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-06-22', checkOut:'2026-06-24', customer:'Bain & Company'
  },
  { id:'WJS-2026-0039', customer:'SK하이닉스', title:'주주총회 연회 패키지', date:'2026-04-10',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[0], cat:'BANQUET' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.RESTAURANT[0], cat:'RESTAURANT' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-30', checkOut:'2026-05-30', customer:'SK하이닉스'
  },
  { id:'WJS-2026-0038', customer:'Kakao Corp', title:'M&A 협상 VIP 스위트', date:'2026-04-08',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[3], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.VEHICLE[1], cat:'VEHICLE' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-05-15', checkOut:'2026-05-17', customer:'Kakao Corp'
  },
  { id:'WJS-2026-0037', customer:'LG Energy Solution', title:'ESG 글로벌 정상회의 패키지', date:'2026-04-05',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'SUMMARY' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[3], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[0], cat:'BANQUET' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.RESTAURANT[0], cat:'RESTAURANT' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-09-10', checkOut:'2026-09-13', customer:'LG Energy Solution'
  },
  { id:'WJS-2026-0036', customer:'Naver Cloud', title:'AI Summit 2026 객실+컨퍼런스', date:'2026-04-03',
    blocks:[
      { type:'COVER' },
      { type:'INTRO' },
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.ROOM[1], cat:'ROOM' }},
      { type:'PRODUCT', product:{ ...PRODUCT_PALETTE.BANQUET[0], cat:'BANQUET' }},
      { type:'PRICING' },
      { type:'CLOSING' },
    ],
    checkIn:'2026-08-20', checkOut:'2026-08-22', customer:'Naver Cloud'
  },
];

window.PAST_PROPOSALS = PAST_PROPOSALS;

function ExtrasInsertModal({ currentExtras, onInsert, onClose }) {
  const allExtras = (window.__extraItems && window.__extraItems.length > 0) ? window.__extraItems : (window.DEFAULT_EXTRAS || []);
  const [selectedIds, setSelectedIds] = React.useState((currentExtras || []).map(ex => ex?.id).filter(Boolean));
  const [activeCat, setActiveCat] = React.useState('ALL');
  const cats = ['ALL', 'ATTRACTION', 'RESTAURANT', 'EVENT'];
  const cfgMap = window.EXTRA_CAT_CONFIG || {};
  const catLabel = (k) => k === 'ALL' ? '전체' : (cfgMap[k]?.icon ? `${cfgMap[k].icon} ${cfgMap[k].label}` : k);
  const filtered = allExtras.filter(it => activeCat === 'ALL' || it.cat === activeCat);
  const toggle = (id) => setSelectedIds(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]);

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:560, maxHeight:'88vh', display:'flex', flexDirection:'column', overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'16px 22px', background:'#0D1B34', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize:15, fontWeight:700, color:'#fff' }}>기타 항목 추가</div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)', marginTop:2 }}>제안서 본문(견적표 ↔ 마무리 사이)에 삽입할 관광지·음식점·행사 항목을 선택하세요</div>
        </div>
        <div style={{ padding:'12px 20px 0', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'space-between', gap:8, flexWrap:'wrap' }}>
          <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, overflow:'hidden', flexShrink:0 }}>
            {cats.map(c => (
              <button key={c} onClick={()=>setActiveCat(c)} style={{ padding:'7px 14px', border:'none', background:activeCat===c?'#0D1B34':'transparent', color:activeCat===c?'#C9A96E':'rgba(0,0,0,0.5)', fontSize:11, fontWeight:activeCat===c?700:500, cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>{catLabel(c)}</button>
            ))}
          </div>
          <div style={{ display:'flex', gap:6 }}>
            <button
              onClick={()=>setSelectedIds([])}
              disabled={selectedIds.length === 0}
              style={{
                padding:'5px 10px', borderRadius:5, fontSize:10, fontWeight:700,
                border:'1px solid #E8E3DB',
                background: selectedIds.length === 0 ? '#F5F3EF' : '#fff',
                color: selectedIds.length === 0 ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.55)',
                cursor: selectedIds.length === 0 ? 'not-allowed' : 'pointer',
                fontFamily:'inherit', transition:'all 0.15s'
              }}>모두 해제</button>
            <button
              onClick={()=>setSelectedIds(prev => Array.from(new Set([...prev, ...filtered.map(it=>it.id)])))}
              disabled={filtered.length === 0 || filtered.every(it=>selectedIds.includes(it.id))}
              style={{
                padding:'5px 10px', borderRadius:5, fontSize:10, fontWeight:700,
                border:'1px solid ' + (filtered.length === 0 || filtered.every(it=>selectedIds.includes(it.id)) ? '#E8E3DB' : '#1A6DB5'),
                background: filtered.length === 0 || filtered.every(it=>selectedIds.includes(it.id)) ? '#F5F3EF' : '#EBF4FF',
                color: filtered.length === 0 || filtered.every(it=>selectedIds.includes(it.id)) ? 'rgba(0,0,0,0.25)' : '#1A6DB5',
                cursor: filtered.length === 0 || filtered.every(it=>selectedIds.includes(it.id)) ? 'not-allowed' : 'pointer',
                fontFamily:'inherit', transition:'all 0.15s'
              }}>{activeCat === 'ALL' ? '모두 추가' : '이 카테고리 모두 추가'}</button>
          </div>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'16px 20px' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign:'center', padding:'40px 20px', color:'rgba(0,0,0,0.35)', fontSize:12 }}>해당 카테고리에 항목이 없습니다.</div>
          ) : (
            filtered.map(item => {
              const sel = selectedIds.includes(item.id);
              const cfg = cfgMap[item.cat] || { color:'#0D1B34', bg:'#F8F7F4', label:item.cat };
              return (
                <div key={item.id} onClick={()=>toggle(item.id)} style={{
                  padding:'12px 14px', borderRadius:8, cursor:'pointer', marginBottom:8,
                  border: sel ? '2px solid #C9A96E' : '1.5px solid #E8E3DB',
                  background: sel ? '#FEF8EE' : '#fff',
                  display:'flex', gap:12, alignItems:'flex-start', transition:'all 0.15s'
                }}>
                  <div style={{ width:18, height:18, borderRadius:4, flexShrink:0, marginTop:2, background:sel?'#0D1B34':'#fff', border:`2px solid ${sel?'#0D1B34':'#D0C9BF'}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    {sel && <span style={{ color:'#C9A96E', fontSize:11, fontWeight:900 }}>✓</span>}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:3 }}>
                      <span style={{ fontSize:9, fontWeight:800, letterSpacing:'0.08em', background:cfg.color, color:'#fff', padding:'1px 6px', borderRadius:3, flexShrink:0 }}>{cfg.label}</span>
                      <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.name}</div>
                    </div>
                    <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', lineHeight:1.5, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{item.desc}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div style={{ padding:'12px 20px', borderTop:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
          <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)' }}>{selectedIds.length}개 선택됨</div>
          <div style={{ display:'flex', gap:8 }}>
            <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
            <button onClick={()=>{ onInsert(allExtras.filter(it => selectedIds.includes(it.id))); onClose(); }}
              style={{ padding:'8px 18px', border:'none', borderRadius:7, background:'#1A6DB5', color:'#fff', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
              삽입
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadProposalModal({ onLoad, onClose }) {
  const [selected, setSelected] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const PER_PAGE = 6;
  const totalPages = Math.max(1, Math.ceil(PAST_PROPOSALS.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PER_PAGE;
  const visible = PAST_PROPOSALS.slice(start, start + PER_PAGE);

  const pageBtnStyle = (active, disabled) => ({
    minWidth:28, height:28, padding:'0 8px', borderRadius:6, fontSize:12, fontWeight: active ? 700 : 500,
    border:'1px solid ' + (active ? '#0D1B34' : '#E8E3DB'),
    background: active ? '#0D1B34' : '#fff',
    color: active ? '#C9A96E' : (disabled ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.55)'),
    cursor: disabled ? 'not-allowed' : 'pointer', fontFamily:'inherit', transition:'all 0.15s',
    display:'inline-flex', alignItems:'center', justifyContent:'center'
  });

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:480, overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'16px 22px', background:'#0D1B34', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize:15, fontWeight:700, color:'#fff' }}>지난 제안서 불러오기</div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)', marginTop:2 }}>선택한 제안서의 블록 구성을 현재 제안서에 불러옵니다 · 총 {PAST_PROPOSALS.length}건</div>
        </div>
        <div style={{ padding:'16px 20px' }}>
          {visible.map(p => (
            <div key={p.id} onClick={()=>setSelected(p)} style={{
              padding:'12px 14px', borderRadius:8, cursor:'pointer', marginBottom:8,
              border: selected?.id===p.id ? '2px solid #C9A96E' : '1.5px solid #E8E3DB',
              background: selected?.id===p.id ? '#FEF8EE' : '#FAFAF8',
              transition:'all 0.15s'
            }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div>
                  <div style={{ fontSize:11, color:'#1A6DB5', fontWeight:700, marginBottom:2 }}>{p.id}</div>
                  <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>{p.customer}</div>
                  <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)' }}>{p.title}</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)' }}>{p.date}</div>
                  <div style={{ fontSize:10, color:'rgba(0,0,0,0.5)', marginTop:3 }}>{p.blocks.length}개 블록</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div style={{ padding:'10px 20px 14px', display:'flex', alignItems:'center', justifyContent:'center', gap:6, borderTop:'1px solid #F5F3EF' }}>
            <button onClick={()=>setPage(p=>Math.max(1, p-1))} disabled={safePage===1} style={pageBtnStyle(false, safePage===1)}>‹</button>
            {Array.from({length: totalPages}, (_, i) => i + 1).map(n => (
              <button key={n} onClick={()=>setPage(n)} style={pageBtnStyle(safePage===n, false)}>{n}</button>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages, p+1))} disabled={safePage===totalPages} style={pageBtnStyle(false, safePage===totalPages)}>›</button>
          </div>
        )}
        <div style={{ padding:'12px 20px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ if(selected){ onLoad(selected); onClose(); }}} disabled={!selected}
            style={{ padding:'8px 18px', border:'none', borderRadius:7, background:selected?'#0D1B34':'#E8E3DB', color:selected?'#C9A96E':'rgba(0,0,0,0.3)', fontSize:12, fontWeight:700, cursor:selected?'pointer':'not-allowed', fontFamily:'inherit' }}>
            불러오기
          </button>
        </div>
      </div>
    </div>
  );
}

function QuotationTemplateModal({ onSelect, onClose }) {
  return (
    <div onClick={onClose}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:1100, display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }}>
      <div onClick={e=>e.stopPropagation()}
        style={{ background:'#fff', borderRadius:12, width:760, maxWidth:'100%', maxHeight:'92vh', display:'flex', flexDirection:'column', overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ padding:'16px 22px', background:'#0D1B34', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(201,169,110,0.7)', marginBottom:2 }}>QUOTATION TEMPLATE</div>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>견적서 템플릿 선택</div>
          </div>
          <button onClick={onClose} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:28, height:28, borderRadius:'50%', cursor:'pointer', fontSize:14, fontFamily:'inherit' }}>✕</button>
        </div>
        <div style={{ padding:'18px 22px', fontSize:12, color:'rgba(0,0,0,0.55)', borderBottom:'1px solid #F0EDE8' }}>
          기본 블록 구성을 한 번에 채워 넣습니다. 선택 시 기존 캔버스의 블록은 대체됩니다.
        </div>
        <div style={{ padding:'16px 18px 20px', display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10, overflowY:'auto' }}>
          {QUOTATION_TEMPLATES.map(tpl => (
            <button key={tpl.id} onClick={()=>onSelect(tpl)}
              title={tpl.desc}
              style={{
                textAlign:'left', padding:'10px', borderRadius:8,
                border:`1px solid ${tpl.color}33`, background:'#FAFAF8',
                cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s',
                display:'flex', flexDirection:'column', gap:6
              }}
              onMouseEnter={e=>{ e.currentTarget.style.background='#fff'; e.currentTarget.style.borderColor=tpl.color; e.currentTarget.style.boxShadow=`0 3px 10px ${tpl.color}33`; }}
              onMouseLeave={e=>{ e.currentTarget.style.background='#FAFAF8'; e.currentTarget.style.borderColor=`${tpl.color}33`; e.currentTarget.style.boxShadow='none'; }}>
              <TemplateThumbnail blocks={tpl.blocks} />
              <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:2 }}>
                <span style={{ width:20, height:20, borderRadius:5, background:`${tpl.color}1A`, color:tpl.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, flexShrink:0 }}>{tpl.icon}</span>
                <div style={{ fontSize:12, fontWeight:800, color:'#0D1B34', letterSpacing:'0.02em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{tpl.name}</div>
              </div>
              <div style={{ fontSize:10, color:'rgba(0,0,0,0.5)', lineHeight:1.4, minHeight:28 }}>{tpl.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProposalBuilder() {
  const [blocks, setBlocks] = React.useState([]);
  const [activeTab, setActiveTab] = React.useState('ROOM');
  const [dragOver, setDragOver] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [lang, setLang] = React.useState('KO');
  const [checkIn, setCheckIn] = React.useState('');
  const [checkOut, setCheckOut] = React.useState('');
  const [customer, setCustomer] = React.useState('');
  const [showLoad, setShowLoad] = React.useState(false);
  const [loadedId, setLoadedId] = React.useState('');
  const [loadedTitle, setLoadedTitle] = React.useState('');
  const [readOnly, setReadOnly] = React.useState(false);
  const [currency, setCurrency] = React.useState('KRW');
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [pdfState, setPdfState] = React.useState(''); // '' | 'exporting' | 'done'
  const [extrasModalOpen, setExtrasModalOpen] = React.useState(false);
  const [templateModalOpen, setTemplateModalOpen] = React.useState(false);

  const insertExtras = (selectedExtras) => {
    setBlocks(prev => {
      // 1. 기존 EXTRA 블록 모두 제거 (단일 블록으로 통합)
      const without = prev.filter(b => b.type !== 'EXTRA');
      if (selectedExtras.length === 0) return without;
      // 2. 단일 EXTRA 블록으로 합치기
      const newBlock = { type:'EXTRA', extras: selectedExtras };
      // 3. PRICING 다음, CLOSING 이전 위치에 삽입 (BLOCK_PRIORITY 기준)
      const result = [];
      let inserted = false;
      for (const b of without) {
        const pri = BLOCK_PRIORITY[b.type] ?? 4;
        if (!inserted && pri > 5 /* PRICING 이후 */) {
          result.push(newBlock);
          inserted = true;
        }
        result.push(b);
      }
      if (!inserted) result.push(newBlock);
      return result;
    });
  };

  const buildProposalHtml = () => {
    const today = new Date().toLocaleDateString('ko-KR');
    const blockRows = blocks.map((b, i) => {
      const label = (BLOCK_TYPES[b.type] && BLOCK_TYPES[b.type].label) || b.type;
      const productLine = b.product
        ? `<div style="font-size:12px;color:#555;margin-top:4px"><strong>${b.product.name}</strong> · ${b.product.sub || ''} · ${b.product.priceLabel || '-'}</div>`
        : '';
      return `<tr><td style="padding:9px 12px;border-bottom:1px solid #eee;font-size:11px;color:#888;width:32px">${i + 1}</td><td style="padding:9px 12px;border-bottom:1px solid #eee"><div style="font-weight:700;color:#0D1B34">${label}</div>${productLine}</td></tr>`;
    }).join('');
    return `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>${(loadedId||'WJS-NEW')} 제안서</title>` +
      `<style>body{font-family:'Noto Sans KR',sans-serif;padding:40px;color:#0D1B34;background:#fff;max-width:780px;margin:0 auto}` +
      `.cover{background:#0D1B34;color:#fff;padding:32px;border-radius:10px;margin-bottom:24px}` +
      `.brand{font-size:10px;letter-spacing:0.2em;color:#C9A96E;margin-bottom:6px}` +
      `.title{font-size:24px;font-weight:800;margin-bottom:6px}` +
      `.sub{font-size:13px;color:rgba(255,255,255,0.55)}` +
      `.meta{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}` +
      `.meta-card{border:1px solid #eee;border-radius:8px;padding:12px}` +
      `.meta-label{font-size:10px;color:#888;letter-spacing:0.06em;margin-bottom:4px}` +
      `.meta-value{font-size:14px;font-weight:700;color:#0D1B34}` +
      `h2{font-size:13px;color:#888;letter-spacing:0.08em;margin:28px 0 10px}` +
      `table{width:100%;border-collapse:collapse;border-top:2px solid #0D1B34}` +
      `.footer{margin-top:32px;padding-top:16px;border-top:1px solid #eee;font-size:10px;color:#888;text-align:center}</style>` +
      `</head><body>` +
      `<div class="cover"><div class="brand">THE WESTIN JOSUN SEOUL · 제안서</div>` +
      `<div class="title">${loadedTitle || '신규 제안서'}</div>` +
      `<div class="sub">${customer || '고객사 미지정'} · ${loadedId || 'WJS-NEW'} · 발행일 ${today}</div></div>` +
      `<div class="meta">` +
      `<div class="meta-card"><div class="meta-label">CHECK-IN</div><div class="meta-value">${checkIn || '—'}</div></div>` +
      `<div class="meta-card"><div class="meta-label">CHECK-OUT</div><div class="meta-value">${checkOut || '—'}</div></div>` +
      `<div class="meta-card"><div class="meta-label">기간 / 통화 / 언어</div><div class="meta-value">${nights > 0 ? `${nights}박 ${nights+1}일` : '—'} · ${currency} · ${lang}</div></div>` +
      `</div>` +
      `<h2>제안 블록 (${blocks.length}개)</h2>` +
      `<table>${blockRows || '<tr><td style="padding:18px;color:#bbb;text-align:center;font-size:12px">블록이 없습니다.</td></tr>'}</table>` +
      `<div class="footer">THE WESTIN JOSUN SEOUL · 서울특별시 중구 소공로 106 · T: 02-771-2200<br/>본 문서는 시스템에서 자동 생성된 제안서 미리보기입니다.</div>` +
      `</body></html>`;
  };

  const handleExportPdf = () => {
    if (pdfState) return;
    setPdfState('exporting');
    setTimeout(() => {
      const html = buildProposalHtml();
      const blob = new Blob([html], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const filename = (loadedId || 'proposal-' + Date.now()) + '.pdf';
      const a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setPdfState('done');
      setTimeout(() => setPdfState(''), 2400);
    }, 800);
  };

  const CURRENCIES = [
    { code:'KRW', label:'KRW · 대한민국 원 (₩)' },
    { code:'USD', label:'USD · 미국 달러 ($)' },
    { code:'EUR', label:'EUR · 유로 (€)' },
    { code:'JPY', label:'JPY · 일본 엔 (¥)' },
    { code:'CNY', label:'CNY · 중국 위안 (¥)' },
    { code:'GBP', label:'GBP · 영국 파운드 (£)' },
    { code:'HKD', label:'HKD · 홍콩 달러 (HK$)' },
    { code:'SGD', label:'SGD · 싱가포르 달러 (S$)' },
  ];

  // 외부에서 진입 시(편집/상세보기) 자동 로드
  React.useEffect(() => {
    if (window.__resetBuilder) {
      window.__resetBuilder = false;
      setBlocks([]); setCheckIn(''); setCheckOut(''); setCustomer('');
      setLoadedId(''); setLoadedTitle(''); setReadOnly(false);
      return;
    }
    const targetId = window.__viewProposalId || window.__loadProposalId;
    const isView = !!window.__viewProposalId;
    if (!targetId) return;
    const past = PAST_PROPOSALS.find(p => p.id === targetId);
    if (past) {
      setBlocks(past.blocks);
      setCheckIn(past.checkIn || '');
      setCheckOut(past.checkOut || '');
      setCustomer(past.customer || '');
      setLoadedId(past.id);
      setLoadedTitle(past.title || '');
    }
    setReadOnly(isView);
    window.__loadProposalId = null;
    window.__viewProposalId = null;
  }, []);

  const CRM_CUSTOMERS = ['Samsung C&T','LG Electronics','McKinsey Seoul','POSCO Holdings','Hyundai Motor Company','Goldman Sachs Seoul','아모레퍼시픽','SK하이닉스','Kakao Corp','Bain & Company'];



  const handleDrop = e => {
    e.preventDefault(); setDragOver(false);
    try {
      const product = JSON.parse(e.dataTransfer.getData('product'));
      if (product.stock === 0) return;
      setBlocks(b => [...b.filter(bl=>bl.type!=='PRICING'&&bl.type!=='CLOSING'), { type:'PRODUCT', product }, ...b.filter(bl=>bl.type==='PRICING'||bl.type==='CLOSING')]);
    } catch {}
  };

  const nights = checkIn && checkOut
    ? Math.max(0, (new Date(checkOut) - new Date(checkIn)) / 86400000)
    : 0;

  const removeBlock = idx => setBlocks(b=>b.filter((_,i)=>i!==idx));
  const moveUp = idx => { if (idx===0) return; setBlocks(b=>{const n=[...b];[n[idx-1],n[idx]]=[n[idx],n[idx-1]];return n;}); };
  const moveDown = idx => setBlocks(b=>{if(idx>=b.length-1)return b;const n=[...b];[n[idx],n[idx+1]]=[n[idx+1],n[idx]];return n;});
  const updateBlock = (idx, patch) => setBlocks(b => b.map((bl, i) => i === idx ? { ...bl, ...patch } : bl));

  // 블록 정렬 우선순위: 표지 → 인사말 → 견적 요약 → 상품들 → 견적표 → 기타 항목 → 마무리
  const BLOCK_PRIORITY = { COVER: 1, INTRO: 2, SUMMARY: 3, PRODUCT: 4, PRICING: 5, EXTRA: 6, CLOSING: 7 };
  const toggleStaticBlock = (type) => {
    if (readOnly) return;
    setBlocks(prev => {
      if (prev.some(b => b.type === type)) {
        return prev.filter(b => b.type !== type);
      }
      const newBlock = { type };
      const newPri = BLOCK_PRIORITY[type] ?? 4;
      const result = [];
      let inserted = false;
      for (const b of prev) {
        const pri = BLOCK_PRIORITY[b.type] ?? 4;
        if (!inserted && pri > newPri) {
          result.push(newBlock);
          inserted = true;
        }
        result.push(b);
      }
      if (!inserted) result.push(newBlock);
      return result;
    });
  };

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', background:'#F8F7F4', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ padding:'32px 36px 16px', background:'#F8F7F4', flexShrink:0 }}>
        <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>{readOnly ? '제안서 상세보기' : '제안서 작성'}</div>
        <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>
          {readOnly
            ? <>읽기 전용 · 계약 완료 / 수주실패 제안서는 수정할 수 없습니다</>
            : (loadedId ? <>기존 제안서 편집 모드 · 변경 후 저장하세요</> : <>상품을 드래그하여 제안서 블록을 구성하세요</>)}
        </div>
      </div>
      {/* Toolbar */}
      <div style={{ margin:'0 36px', padding:'10px 16px', background:'#fff', border:'1px solid #E8E3DB', borderRadius:'8px 8px 0 0', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:320 }}>{loadedId ? `${loadedId} · ${loadedTitle}` : 'WJS-2026-0047 · Global Leadership Forum'}</div>
          <div style={{ display:'flex', gap:1, background:'#F8F7F4', borderRadius:6, padding:2, flexShrink:0 }}>
            {['KO','EN','ZH','JP'].map(l=>(
              <button key={l} onClick={()=>setLang(l)} style={{ padding:'4px 9px', borderRadius:5, fontSize:11, fontWeight:700, border:'none', cursor:'pointer', fontFamily:'inherit', background:lang===l?'#0D1B34':'transparent', color:lang===l?'#C9A96E':'rgba(0,0,0,0.4)' }}>{l}</button>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', gap:8, flexShrink:0 }}>
          <button onClick={()=>setPreviewOpen(true)} style={{ padding:'7px 12px', borderRadius:6, fontSize:12, fontWeight:600, border:'1px solid #E8E3DB', background:'#fff', color:'#0D1B34', cursor:'pointer', fontFamily:'inherit' }}>미리보기</button>
          {!readOnly && (
            <button onClick={()=>{ setBlocks([]); setCheckIn(''); setCheckOut(''); setCustomer(''); setSaved(false); setLoadedId(''); setLoadedTitle(''); }} style={{ padding:'7px 14px', borderRadius:6, fontSize:12, fontWeight:700, border:'1.5px solid #1A6DB5', background:'#fff', color:'#1A6DB5', cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:5 }}>
              <span>+</span> 신규 작성
            </button>
          )}
          {!readOnly && (
            <button onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2500);}} style={{ padding:'7px 14px', borderRadius:6, fontSize:12, fontWeight:700, border:'none', background:saved?'#1E7F4E':'#1A6DB5', color:'#fff', cursor:'pointer', fontFamily:'inherit', transition:'background 0.3s' }}>
              {saved?'✓ 저장됨':'저장'}
            </button>
          )}
          {readOnly && (
            <span style={{ padding:'7px 14px', borderRadius:6, fontSize:11, fontWeight:700, background:'#F2F2F2', color:'rgba(0,0,0,0.5)', letterSpacing:'0.04em' }}>읽기 전용</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div style={{ flex:1, margin:'0 36px 32px', display:'flex', overflow:'hidden', border:'1px solid #E8E3DB', borderTop:'none', borderRadius:'0 0 8px 8px' }}>
        {/* Left: Product Palette */}
        <div style={{ width:248, background:'#fff', borderRight:'1px solid #E8E3DB', display:'flex', flexDirection:'column', flexShrink:0 }}>
          <div style={{ padding:'12px 10px 10px' }}>
            <button onClick={()=>{ if (!readOnly) setTemplateModalOpen(true); }} disabled={readOnly}
              style={{
                width:'100%', padding:'16px 12px', border:'none', borderRadius:9,
                background: readOnly ? '#F2F2F2' : 'linear-gradient(135deg, #C9A96E 0%, #B8830A 100%)',
                color: readOnly ? 'rgba(0,0,0,0.3)' : '#fff',
                fontSize:14, fontWeight:800, letterSpacing:'0.06em',
                cursor: readOnly ? 'not-allowed' : 'pointer',
                fontFamily:'inherit',
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                boxShadow: readOnly ? 'none' : '0 3px 10px rgba(201,169,110,0.4)',
                transition:'transform 0.15s, box-shadow 0.15s'
              }}
              onMouseEnter={e=>{ if (!readOnly) { e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 5px 14px rgba(201,169,110,0.5)'; } }}
              onMouseLeave={e=>{ if (!readOnly) { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 3px 10px rgba(201,169,110,0.4)'; } }}>
              <span style={{ fontSize:18 }}>◈</span>
              템플릿 선택
            </button>
          </div>
          <div style={{ display:'flex', borderBottom:'1px solid #F0EDE8', overflowX:'auto', flexShrink:0 }}>
            {Object.keys(CAT_LABELS).map(cat=>(
              <button key={cat} onClick={()=>setActiveTab(cat)} style={{ flexShrink:0, padding:'6px 10px', fontSize:10, fontWeight:700, border:'none', background:activeTab===cat?'#F8F7F4':'#fff', color:activeTab===cat?CAT_COLORS[cat]:'rgba(0,0,0,0.35)', cursor:'pointer', fontFamily:'inherit', borderBottom:activeTab===cat?`2px solid ${CAT_COLORS[cat]}`:'2px solid transparent' }}>{CAT_LABELS[cat]}</button>
            ))}
          </div>
          <div style={{ flex:1, overflowY:'auto', padding:'8px 10px' }}>
            {(PRODUCT_PALETTE[activeTab]||[]).map(p=><ProductPill key={p.id} product={p} cat={activeTab} />)}
          </div>
          <div style={{ padding:'8px', borderTop:'1px solid #F0EDE8' }}>
            {['COVER','INTRO','SUMMARY','PRICING','EXTRA','CLOSING'].map(t=>{
              if (t === 'EXTRA') {
                const extraBlock = blocks.find(b => b.type === 'EXTRA');
                const extraCount = (extraBlock && Array.isArray(extraBlock.extras)) ? extraBlock.extras.length : 0;
                return (
                  <button key={t} onClick={()=>{ if (!readOnly) setExtrasModalOpen(true); }} disabled={readOnly}
                    title={readOnly ? '' : '팝업으로 기타 항목 선택 후 본문에 삽입'}
                    style={{
                      display:'block', width:'100%', marginBottom:4, padding:'6px',
                      background: extraCount > 0 ? '#EBF4FF' : '#F0F6FB',
                      border:'1px solid ' + (extraCount > 0 ? '#1A6DB5' : '#A5C8E8'),
                      borderRadius:6, fontSize:11,
                      color: readOnly ? 'rgba(0,0,0,0.3)' : '#1A6DB5',
                      cursor: readOnly ? 'not-allowed' : 'pointer',
                      fontFamily:'inherit', textAlign:'left', fontWeight:700,
                      transition:'all 0.15s'
                    }}>
                    <span style={{ color: readOnly ? 'rgba(0,0,0,0.25)' : '#1A6DB5', marginRight:6 }}>{BLOCK_TYPES.EXTRA.icon}</span>
                    {BLOCK_TYPES.EXTRA.label}
                    {extraCount > 0
                      ? <span style={{ float:'right', fontSize:10, color:'#1A6DB5', fontWeight:700 }}>✓ {extraCount}개 삽입됨</span>
                      : ' 추가'}
                  </button>
                );
              }
              const inserted = blocks.some(b => b.type === t);
              return (
                <button key={t} onClick={()=>toggleStaticBlock(t)} disabled={readOnly}
                  title={readOnly ? '' : (inserted ? '클릭하여 본문에서 제거' : '클릭하여 본문에 추가')}
                  style={{
                    display:'block', width:'100%', marginBottom:4, padding:'6px',
                    background: inserted ? '#FEF8EE' : '#F8F7F4',
                    border:'1px solid ' + (inserted ? '#C9A96E' : '#E8E3DB'),
                    borderRadius:6, fontSize:11,
                    color: readOnly ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.6)',
                    cursor: readOnly ? 'not-allowed' : 'pointer',
                    fontFamily:'inherit', textAlign:'left', fontWeight:600,
                    transition:'all 0.15s'
                  }}>
                  <span style={{ color: readOnly ? 'rgba(0,0,0,0.25)' : '#C9A96E', marginRight:6 }}>{BLOCK_TYPES[t]?.icon}</span>
                  {BLOCK_TYPES[t]?.label}
                  {inserted
                    ? <span style={{ float:'right', fontSize:10, color:'#C9A96E', fontWeight:700 }}>✓ 삽입됨</span>
                    : ' 추가'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Canvas */}
        <div style={{ flex:1, overflowY:'auto', padding:'16px 20px' }}>
          <div
            onDragOver={readOnly ? undefined : e=>{e.preventDefault();setDragOver(true);}}
            onDragLeave={readOnly ? undefined : ()=>setDragOver(false)}
            onDrop={readOnly ? undefined : handleDrop}
            style={{ maxWidth:700, margin:'0 auto', minHeight:'100%', outline:dragOver?'2px dashed #C9A96E':'2px dashed transparent', borderRadius:12, padding:4, transition:'outline 0.2s' }}
          >
            {dragOver && !readOnly && (
              <div style={{ textAlign:'center', padding:'14px', marginBottom:10, background:'rgba(201,169,110,0.08)', borderRadius:8, fontSize:13, color:'#C9A96E', fontWeight:600 }}>여기에 놓으세요</div>
            )}
            {blocks.map((block,i)=>(
              <CanvasBlock key={i} block={block} idx={i}
                onRemove={readOnly ? () => {} : removeBlock}
                onMoveUp={readOnly ? () => {} : moveUp}
                onMoveDown={readOnly ? () => {} : moveDown}
                onUpdate={readOnly ? () => {} : updateBlock}
                allBlocks={blocks} checkIn={checkIn} checkOut={checkOut} nights={nights}
                readOnly={readOnly} />
            ))}
            {!readOnly && (
              <div style={{ border:'2px dashed #E8E3DB', borderRadius:10, padding:'16px', textAlign:'center', color:'rgba(0,0,0,0.3)', fontSize:12 }}>
                ← 왼쪽 패널에서 상품을 드래그하여 추가
              </div>
            )}
          </div>
        </div>

        {/* Right: Properties */}
        <div style={{ width:220, background:'#fff', borderLeft:'1px solid #E8E3DB', padding:'14px', flexShrink:0, overflowY:'auto' }}>
          <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:14 }}>제안서 설정</div>

          {/* Load past proposal */}
          <button onClick={()=>setShowLoad(true)} style={{ width:'100%', marginBottom:10, padding:'8px', border:'1px dashed #C9A96E', borderRadius:7, background:'#FEF8EE', color:'#B8830A', fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
            ↩ 지난 제안서 불러오기
          </button>

          {/* Date picker */}
          <div style={{ marginBottom:14, padding:'12px', background:'#F8F7F4', borderRadius:8, border:'1px solid #E8E3DB' }}>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', fontWeight:700, marginBottom:8, letterSpacing:'0.04em' }}>투숙 일정</div>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', marginBottom:3 }}>체크인</div>
              <input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)}
                style={{ width:'100%', padding:'6px 8px', border:'1px solid #E8E3DB', borderRadius:6, fontSize:12, fontFamily:'inherit', color:'#0D1B34', background:'#fff' }} />
            </div>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', marginBottom:3 }}>체크아웃</div>
              <input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)}
                style={{ width:'100%', padding:'6px 8px', border:'1px solid #E8E3DB', borderRadius:6, fontSize:12, fontFamily:'inherit', color:'#0D1B34', background:'#fff' }} />
            </div>
            {nights > 0 && (
              <div style={{ textAlign:'center', fontSize:12, fontWeight:700, color:'#C9A96E', background:'#0D1B34', borderRadius:6, padding:'5px' }}>
                {nights}박 {nights+1}일
              </div>
            )}
          </div>

          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', fontWeight:600, marginBottom:4, letterSpacing:'0.04em' }}>고객사</div>
            <select value={customer} onChange={e=>setCustomer(e.target.value)}
              style={{ width:'100%', padding:'6px 8px', background:'#fff', borderRadius:6, fontSize:12, color:'#0D1B34', border:'1px solid #E8E3DB', fontFamily:'inherit', outline:'none' }}>
              <option value="">-- 고객 선택 --</option>
              {CRM_CUSTOMERS.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', fontWeight:600, marginBottom:4, letterSpacing:'0.04em' }}>통화</div>
            <select value={currency} onChange={e=>setCurrency(e.target.value)} disabled={readOnly}
              style={{ width:'100%', padding:'6px 8px', background:readOnly?'#F8F7F4':'#fff', borderRadius:6, fontSize:12, color:'#0D1B34', border:'1px solid #E8E3DB', fontFamily:'inherit', outline:'none', cursor:readOnly?'not-allowed':'pointer' }}>
              {CURRENCIES.map(cu => <option key={cu.code} value={cu.code}>{cu.label}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)', fontWeight:600, marginBottom:4, letterSpacing:'0.04em' }}>담당자</div>
            <div style={{ padding:'6px 10px', background:'#F8F7F4', borderRadius:6, fontSize:12, color:'#0D1B34', border:'1px solid #E8E3DB' }}>김조선</div>
          </div>

          <div style={{ marginTop:16, borderTop:'1px solid #F0EDE8', paddingTop:12 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.08em', marginBottom:8 }}>블록 ({blocks.length}개)</div>
            {blocks.map((b,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center', gap:6, marginBottom:4, padding:'4px 6px', borderRadius:5, cursor:'pointer' }}
                onMouseEnter={e=>e.currentTarget.style.background='#F8F7F4'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}
              >
                <span style={{ fontSize:10, color:'#C9A96E' }}>{BLOCK_TYPES[b.type]?.icon}</span>
                <span style={{ fontSize:11, color:'rgba(0,0,0,0.6)', flex:1 }}>{BLOCK_TYPES[b.type]?.label}</span>
                {b.product && <span style={{ fontSize:9, color:'rgba(0,0,0,0.3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:60 }}>{b.product.name}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
      {showLoad && <LoadProposalModal onClose={()=>setShowLoad(false)} onLoad={p=>{ setBlocks(p.blocks); setCheckIn(p.checkIn); setCheckOut(p.checkOut); setCustomer(p.customer); }} />}
      {extrasModalOpen && (
        <ExtrasInsertModal
          currentExtras={(blocks.find(b => b.type === 'EXTRA')?.extras) || []}
          onInsert={insertExtras}
          onClose={()=>setExtrasModalOpen(false)}
        />
      )}
      {templateModalOpen && (
        <QuotationTemplateModal
          onSelect={(tpl)=>{
            if (!readOnly) {
              setBlocks(tpl.blocks.map(b => ({ ...b, ...(b.extras ? { extras: [] } : {}) })));
              setSaved(false);
            }
            setTemplateModalOpen(false);
          }}
          onClose={()=>setTemplateModalOpen(false)}
        />
      )}
      {previewOpen && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:'24px' }} onClick={()=>setPreviewOpen(false)}>
          <div style={{ background:'#fff', borderRadius:12, width:760, maxHeight:'92vh', display:'flex', flexDirection:'column', overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.3)' }} onClick={e=>e.stopPropagation()}>
            {/* Preview header */}
            <div style={{ padding:'14px 20px', background:'#0D1B34', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
              <div>
                <div style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(201,169,110,0.7)', marginBottom:2 }}>THE WESTIN JOSUN SEOUL · PROPOSAL PREVIEW</div>
                <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>{loadedId ? `${loadedId} · ${loadedTitle}` : '신규 제안서 미리보기'}</div>
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <span style={{ fontSize:11, color:'rgba(255,255,255,0.45)' }}>{customer || '고객사 미지정'} · {lang} · {currency}</span>
                <button onClick={()=>setPreviewOpen(false)} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:28, height:28, borderRadius:'50%', cursor:'pointer', fontSize:14, fontFamily:'inherit' }}>✕</button>
              </div>
            </div>
            {/* Preview body */}
            <div style={{ flex:1, overflowY:'auto', padding:'24px 28px', background:'#FAFAF8' }}>
              <div style={{ maxWidth:640, margin:'0 auto' }}>
                {blocks.length === 0 ? (
                  <div style={{ textAlign:'center', padding:'80px 20px', color:'rgba(0,0,0,0.35)', fontSize:13 }}>
                    아직 추가된 블록이 없습니다.<br/>왼쪽 패널에서 상품을 드래그하거나 블록을 추가한 후 미리보기를 다시 열어주세요.
                  </div>
                ) : (
                  blocks.map((block, i) => (
                    <CanvasBlock key={i} block={block} idx={i} onRemove={()=>{}} onMoveUp={()=>{}} onMoveDown={()=>{}} onUpdate={()=>{}} allBlocks={blocks} checkIn={checkIn} checkOut={checkOut} nights={nights} readOnly={true} />
                  ))
                )}
              </div>
            </div>
            {/* Preview footer */}
            <div style={{ padding:'12px 20px', borderTop:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
              <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)' }}>총 {blocks.length}개 블록 · {checkIn && checkOut ? `${nights}박 ${nights+1}일` : '일정 미지정'}</div>
              <div style={{ display:'flex', gap:8 }}>
                <button onClick={()=>{ setPreviewOpen(false); handleExportPdf(); }} style={{ padding:'8px 16px', borderRadius:7, fontSize:12, fontWeight:700, border:'none', background:'#0D1B34', color:'#C9A96E', cursor:'pointer', fontFamily:'inherit' }}>PDF로 저장</button>
                <button onClick={()=>setPreviewOpen(false)} style={{ padding:'8px 16px', borderRadius:7, fontSize:12, fontWeight:600, border:'1px solid #E8E3DB', background:'#fff', color:'rgba(0,0,0,0.6)', cursor:'pointer', fontFamily:'inherit' }}>닫기</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {pdfState==='done' && (
        <div style={{ position:'fixed', bottom:24, right:24, background:'#1E7F4E', color:'#fff', padding:'12px 18px', borderRadius:10, fontSize:13, fontWeight:700, boxShadow:'0 8px 24px rgba(30,127,78,0.35)', zIndex:1100, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:16 }}>✓</span>
          <div>
            <div>PDF 저장 완료</div>
            <div style={{ fontSize:10, fontWeight:400, opacity:0.85, marginTop:1 }}>{(loadedId || 'proposal-' + Date.now())}.pdf</div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ProposalBuilder });
