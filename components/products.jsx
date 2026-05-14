
// ── Products DB v2 (차량·재고·사진 포함)

const ALL_PRODUCTS = [
  // ROOM
  { id:'r1', cat:'ROOM', name:'디럭스 킹', name_en:'Deluxe King', area:33, floor:'5F~18F', capacity:2, price:'350,000원', grade:'Standard', stock:12 },
  { id:'r2', cat:'ROOM', name:'디럭스 트윈', name_en:'Deluxe Twin', area:33, floor:'5F~18F', capacity:2, price:'350,000원', grade:'Standard', stock:8 },
  { id:'r3', cat:'ROOM', name:'비즈니스 디럭스', name_en:'Business Deluxe', area:36, floor:'10F~15F', capacity:2, price:'420,000원', grade:'Standard+', stock:5 },
  { id:'r4', cat:'ROOM', name:'이그제큐티브 킹', name_en:'Executive King', area:36, floor:'16F~18F', capacity:2, price:'480,000원', grade:'Premium', stock:4 },
  { id:'r5', cat:'ROOM', name:'이그제큐티브 트윈', name_en:'Executive Twin', area:36, floor:'16F~18F', capacity:2, price:'480,000원', grade:'Premium', stock:2 },
  { id:'r6', cat:'ROOM', name:'주니어 스위트', name_en:'Junior Suite', area:50, floor:'16F~18F', capacity:2, price:'680,000원', grade:'Suite', stock:2 },
  { id:'r7', cat:'ROOM', name:'로얄 스위트', name_en:'Royal Suite', area:100, floor:'18F', capacity:7, price:'1,800,000원', grade:'Royal', stock:1 },
  { id:'r8', cat:'ROOM', name:'프레지덴셜 스위트', name_en:'Presidential', area:150, floor:'18F', capacity:4, price:'3,200,000원', grade:'Presidential', stock:0 },
  // BANQUET
  { id:'b1', cat:'BANQUET', name:'그랜드 볼룸', name_en:'Grand Ballroom', area:700, floor:'2F', capacity:450, price:'협의', grade:'대연회장', stock:3 },
  { id:'b2', cat:'BANQUET', name:'중연회장', name_en:'Medium Hall', area:250, floor:'2F', capacity:200, price:'협의', grade:'중연회장', stock:2 },
  { id:'b3', cat:'BANQUET', name:'소연회장 A', name_en:'Small Hall A', area:90, floor:'2F', capacity:60, price:'협의', grade:'소연회장', stock:0 },
  { id:'b4', cat:'BANQUET', name:'소연회장 B', name_en:'Small Hall B', area:70, floor:'2F', capacity:40, price:'협의', grade:'소연회장', stock:1 },
  // RESTAURANT
  { id:'f1', cat:'RESTAURANT', name:'아리아 (Aria)', name_en:'Aria', area:null, floor:'B1F', capacity:200, price:'120,000원/인', grade:'All-day', stock:200 },
  { id:'f2', cat:'RESTAURANT', name:'스시조', name_en:'Sushi-cho', area:null, floor:'B1F', capacity:60, price:'280,000원/인', grade:'Fine Dining', stock:8 },
  { id:'f3', cat:'RESTAURANT', name:'홍연', name_en:'Hong Yuan', area:null, floor:'B1F', capacity:80, price:'180,000원/인', grade:'Fine Dining', stock:15 },
  { id:'f4', cat:'RESTAURANT', name:'루브리카', name_en:'Lubrica', area:null, floor:'1F', capacity:70, price:'150,000원/인', grade:'Casual Fine', stock:20 },
  { id:'f5', cat:'RESTAURANT', name:'나인스 게이트', name_en:'9th Gate', area:null, floor:'1F', capacity:80, price:'브라세리', grade:'Casual Fine', stock:30 },
  // VEHICLE
  { id:'v1', cat:'VEHICLE', name:'Mercedes-Benz S580', name_en:'Mercedes S-Class Limousine', area:null, floor:'지하 주차장', capacity:3, price:'350,000원/회', grade:'리무진', stock:2 },
  { id:'v2', cat:'VEHICLE', name:'Hyundai G90 EQ900', name_en:'Genesis G90 Premium Sedan', area:null, floor:'지하 주차장', capacity:3, price:'180,000원/회', grade:'프리미엄', stock:4 },
  { id:'v3', cat:'VEHICLE', name:'Kia Carnival', name_en:'Kia Carnival Van', area:null, floor:'지하 주차장', capacity:7, price:'120,000원/회', grade:'승합', stock:3 },
  { id:'v4', cat:'VEHICLE', name:'Hyundai Staria Limousine', name_en:'Hyundai Staria XRT', area:null, floor:'지하 주차장', capacity:11, price:'150,000원/회', grade:'대형승합', stock:0 },
  { id:'v5', cat:'VEHICLE', name:'공항 VIP 리무진', name_en:'Airport VIP Limousine', area:null, floor:'인천/김포', capacity:3, price:'500,000원/왕복', grade:'공항', stock:5 },
  // FACILITY
  { id:'fc1', cat:'FACILITY', name:'시티 애슬레틱 클럽', name_en:'City Athletic Club', area:3235, floor:'B2F', capacity:null, price:'투숙객 무료', grade:'부대시설', stock:99 },
  { id:'fc2', cat:'FACILITY', name:'실내 수영장', name_en:'Indoor Pool', area:null, floor:'B2F', capacity:null, price:'투숙객 무료', grade:'부대시설', stock:99 },
  { id:'fc3', cat:'FACILITY', name:'스파 서비스', name_en:'Spa', area:null, floor:'B2F', capacity:null, price:'180,000원~', grade:'스파', stock:3 },
];

const CAT_COLORS_P = { ROOM:'#1E3A6E', BANQUET:'#4A2C6E', RESTAURANT:'#1E5E3A', VEHICLE:'#7A3B1E', FACILITY:'#4A3A1E' };

const GRADE_COLORS = {
  Standard:{bg:'#F0EDE8',color:'#6B5A3E'}, 'Standard+':{bg:'#EBF4FF',color:'#1A6DB5'},
  Premium:{bg:'#F3EDFF',color:'#6B3DAA'}, Suite:{bg:'#FEF6E7',color:'#B8830A'},
  'Suite+':{bg:'#FEF6E7',color:'#B8830A'}, Royal:{bg:'#FFF0F0',color:'#C0392B'},
  Presidential:{bg:'#0D1B34',color:'#C9A96E'}, '대연회장':{bg:'#E8F7EE',color:'#1E7F4E'},
  '중연회장':{bg:'#EBF4FF',color:'#1A6DB5'}, '소연회장':{bg:'#F0EDE8',color:'#6B5A3E'},
  '부대시설':{bg:'#F8F7F4',color:'#8A8A8A'}, 스파:{bg:'#F3EDFF',color:'#6B3DAA'},
  'All-day':{bg:'#E8F7EE',color:'#1E7F4E'}, 'Fine Dining':{bg:'#FEF6E7',color:'#B8830A'},
  'Casual Fine':{bg:'#F0EDE8',color:'#6B5A3E'}, 리무진:{bg:'#0D1B34',color:'#C9A96E'},
  프리미엄:{bg:'#1E3A6E18',color:'#1E3A6E'}, 승합:{bg:'#F0EDE8',color:'#6B5A3E'},
  대형승합:{bg:'#EBF4FF',color:'#1A6DB5'}, 공항:{bg:'#E8F7EE',color:'#1E7F4E'},
};

function GradeBadge({ grade }) {
  const cfg = GRADE_COLORS[grade] || { bg:'#F0EDE8', color:'#6B5A3E' };
  return <span style={{ display:'inline-block', padding:'2px 8px', borderRadius:4, fontSize:11, fontWeight:700, background:cfg.bg, color:cfg.color, letterSpacing:'0.02em' }}>{grade}</span>;
}

function StockBadge({ stock }) {
  if (stock === 0)    return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#FDECEA', color:'#C0392B', letterSpacing:'0.02em' }}>예약불가</span>;
  if (stock <= 2)     return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#FEF6E7', color:'#B8830A' }}>잔여 {stock}</span>;
  if (stock <= 5)     return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#FFF8E6', color:'#B8830A' }}>잔여 {stock}</span>;
  return <span style={{ fontSize:10, padding:'2px 7px', borderRadius:3, fontWeight:700, background:'#E8F7EE', color:'#1E7F4E' }}>잔여 {stock}</span>;
}

// Photo placeholder (striped)
function PhotoPlaceholderDB({ label }) {
  return (
    <div style={{
      height:72, borderRadius:6, overflow:'hidden',
      background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)',
      border:'1px solid #ddd6cc', display:'flex', alignItems:'center', justifyContent:'center'
    }}>
      <span style={{ fontSize:9, color:'rgba(0,0,0,0.35)', fontFamily:'monospace', textAlign:'center', padding:'0 8px', lineHeight:1.5 }}>{label}</span>
    </div>
  );
}

// Vehicle card with exterior/interior photos
function VehicleCard({ p, selected, onClick, onPhotoAdd }) {
  const unavail = p.stock === 0;
  return (
    <div onClick={onClick} style={{
      background:'#fff', borderRadius:10,
      border: selected ? '2px solid #C9A96E' : unavail ? '1.5px solid #FDECEA' : '1.5px solid rgba(0,0,0,0.07)',
      padding:'14px', cursor:'pointer', transition:'all 0.15s',
      opacity: unavail ? 0.85 : 1,
      boxShadow: selected ? '0 4px 16px rgba(201,169,110,0.15)' : '0 1px 3px rgba(0,0,0,0.04)'
    }}>
      {unavail && (
        <div style={{ background:'#FDECEA', margin:'-14px -14px 12px', padding:'6px 12px', borderRadius:'8px 8px 0 0', display:'flex', alignItems:'center', gap:6 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'#C0392B' }} />
          <span style={{ fontSize:11, fontWeight:700, color:'#C0392B' }}>당일 예약불가</span>
        </div>
      )}
      {/* Vehicle exterior + interior */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:10 }}>
        <div>
          <div style={{ fontSize:9, color:'rgba(0,0,0,0.35)', marginBottom:3, fontWeight:600 }}>EXTERIOR</div>
          <PhotoPlaceholderDB label={`${p.name}\n외부 사진`} />
        </div>
        <div>
          <div style={{ fontSize:9, color:'rgba(0,0,0,0.35)', marginBottom:3, fontWeight:600 }}>INTERIOR</div>
          <PhotoPlaceholderDB label={`${p.name}\n내부 사진`} />
        </div>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:4 }}>
        <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>{p.name}</div>
        <GradeBadge grade={p.grade} />
      </div>
      <div style={{ fontSize:11, color:'rgba(0,0,0,0.45)', marginBottom:6 }}>{p.name_en}</div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
        <div style={{ display:'flex', gap:8, fontSize:11, color:'rgba(0,0,0,0.5)' }}>
          <span>⊙ {p.floor}</span>
          {p.capacity && <span>👤 최대 {p.capacity}인</span>}
        </div>
        <StockBadge stock={p.stock} />
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:12, color:'#C9A96E', fontWeight:700 }}>{p.price}</span>
        <button onClick={e=>{e.stopPropagation();onPhotoAdd(p.id);}} style={{ fontSize:10, padding:'3px 10px', border:'1px solid #E8E3DB', borderRadius:5, background:'#fff', color:'rgba(0,0,0,0.5)', cursor:'pointer', fontFamily:'inherit', fontWeight:600 }}>
          📷 사진 추가
        </button>
      </div>
    </div>
  );
}

// Regular product card
function ProductCard({ p, selected, onClick, onPhotoAdd }) {
  const unavail = p.stock === 0;
  return (
    <div onClick={onClick} style={{
      background:'#fff', borderRadius:10,
      border: selected ? '2px solid #C9A96E' : unavail ? '1.5px solid #FDECEA' : '1.5px solid rgba(0,0,0,0.07)',
      padding:'14px', cursor:'pointer', transition:'all 0.15s',
      opacity: unavail ? 0.85 : 1,
      boxShadow: selected ? '0 4px 16px rgba(201,169,110,0.15)' : '0 1px 3px rgba(0,0,0,0.04)'
    }}
      onMouseEnter={e=>{ if(!selected && !unavail) e.currentTarget.style.borderColor='#C9A96E66'; }}
      onMouseLeave={e=>{ if(!selected) e.currentTarget.style.borderColor = unavail?'#FDECEA':'rgba(0,0,0,0.07)'; }}
    >
      {unavail && (
        <div style={{ background:'#FDECEA', margin:'-14px -14px 12px', padding:'5px 12px', borderRadius:'8px 8px 0 0', display:'flex', alignItems:'center', gap:6 }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'#C0392B' }} />
          <span style={{ fontSize:11, fontWeight:700, color:'#C0392B' }}>당일 예약불가</span>
        </div>
      )}
      {/* Placeholder image */}
      <div style={{
        height:72, borderRadius:6, marginBottom:10,
        background:`${CAT_COLORS_P[p.cat]}10`,
        border:`1px solid ${CAT_COLORS_P[p.cat]}20`,
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden'
      }}>
        <div style={{ fontSize:9, color:CAT_COLORS_P[p.cat], opacity:0.5, fontFamily:'monospace', textAlign:'center' }}>{p.name} 이미지</div>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:4 }}>
        <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34' }}>{p.name}</div>
        <GradeBadge grade={p.grade} />
      </div>
      <div style={{ fontSize:11, color:'rgba(0,0,0,0.45)', marginBottom:6 }}>{p.name_en}</div>
      <div style={{ display:'flex', gap:8, fontSize:11, color:'rgba(0,0,0,0.5)', marginBottom:8, flexWrap:'wrap' }}>
        {p.area && <span>◻ {p.area}㎡</span>}
        <span>⊙ {p.floor}</span>
        {p.capacity && <span>👤 최대 {p.capacity}{p.cat==='ROOM'?'명':'석'}</span>}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <span style={{ fontSize:12, color:'#C9A96E', fontWeight:700 }}>{p.price}</span>
          <StockBadge stock={p.stock} />
        </div>
        <button onClick={e=>{e.stopPropagation();onPhotoAdd(p.id);}} style={{ fontSize:10, padding:'3px 10px', border:'1px solid #E8E3DB', borderRadius:5, background:'#fff', color:'rgba(0,0,0,0.5)', cursor:'pointer', fontFamily:'inherit', fontWeight:600 }}>
          📷 사진 추가
        </button>
      </div>
    </div>
  );
}

// Photo Upload Modal
function PhotoModal({ product, onClose }) {
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState([]);
  const isVehicle = product?.cat === 'VEHICLE';

  const handleDrop = e => {
    e.preventDefault(); setDragging(false);
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    setFiles(prev => [...prev, ...dropped.map(f => ({ name:f.name, url:URL.createObjectURL(f), type:f.type }))]);
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:520, maxHeight:'80vh', overflow:'hidden', display:'flex', flexDirection:'column' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'18px 24px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:'#0D1B34' }}>사진 관리 — {product?.name}</div>
            <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', marginTop:2 }}>{product?.grade} · {product?.floor}</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(0,0,0,0.4)' }}>✕</button>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'20px 24px' }}>
          {isVehicle && (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:20 }}>
              {['외부 (Exterior)','내부 (Interior)'].map(label => (
                <div key={label} style={{ border:'2px dashed #E8E3DB', borderRadius:8, padding:'20px 12px', textAlign:'center' }}>
                  <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.5)', marginBottom:8 }}>{label}</div>
                  <div style={{ fontSize:9, color:'rgba(0,0,0,0.3)', fontFamily:'monospace', marginBottom:10 }}>현재 사진 없음</div>
                  <label style={{ fontSize:11, padding:'5px 12px', border:'1px solid #C9A96E', borderRadius:5, color:'#C9A96E', cursor:'pointer', fontWeight:600 }}>
                    업로드 <input type="file" accept="image/*" style={{ display:'none' }} onChange={e=>{
                      const f=e.target.files[0]; if(f) setFiles(p=>[...p,{name:f.name,url:URL.createObjectURL(f),label}]);
                    }} />
                  </label>
                </div>
              ))}
            </div>
          )}

          {/* Drop zone */}
          <div
            onDragOver={e=>{e.preventDefault();setDragging(true);}}
            onDragLeave={()=>setDragging(false)}
            onDrop={handleDrop}
            style={{
              border:`2px dashed ${dragging?'#C9A96E':'#E8E3DB'}`,
              borderRadius:10, padding:'24px', textAlign:'center', marginBottom:16,
              background:dragging?'rgba(201,169,110,0.05)':'#F8F7F4', transition:'all 0.2s'
            }}
          >
            <div style={{ fontSize:24, marginBottom:8 }}>📷</div>
            <div style={{ fontSize:13, fontWeight:600, color:'#0D1B34', marginBottom:4 }}>이미지를 드래그하거나 클릭하여 업로드</div>
            <div style={{ fontSize:11, color:'rgba(0,0,0,0.4)', marginBottom:12 }}>JPG, PNG, WEBP · 최대 10MB · 여러 장 선택 가능</div>
            <label style={{ padding:'7px 18px', background:'#0D1B34', color:'#C9A96E', borderRadius:7, fontSize:12, fontWeight:700, cursor:'pointer' }}>
              파일 선택
              <input type="file" accept="image/*" multiple style={{ display:'none' }} onChange={e=>{
                const newFiles=Array.from(e.target.files).map(f=>({name:f.name,url:URL.createObjectURL(f)}));
                setFiles(p=>[...p,...newFiles]);
              }} />
            </label>
          </div>

          {/* Uploaded previews */}
          {files.length > 0 && (
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:8, letterSpacing:'0.06em' }}>업로드된 사진 ({files.length}장)</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
                {files.map((f,i) => (
                  <div key={i} style={{ position:'relative', borderRadius:8, overflow:'hidden', aspectRatio:'4/3', background:'#F0EDE8' }}>
                    <img src={f.url} alt={f.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                    <button onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))}
                      style={{ position:'absolute', top:4, right:4, background:'rgba(0,0,0,0.6)', color:'#fff', border:'none', borderRadius:'50%', width:20, height:20, fontSize:11, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
                    {f.label && <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'rgba(0,0,0,0.5)', fontSize:9, color:'#fff', padding:'3px 6px' }}>{f.label}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div style={{ padding:'14px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'none', borderRadius:7, background:'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>저장 ({files.length}장)</button>
        </div>
      </div>
    </div>
  );
}

// API 카탈로그 시뮬레이션 (Asset Catalog API · 동기화 09:00)
const API_PRODUCT_CATALOG = {
  ROOM: [
    { sku:'RM-2025-A1', name:'프리미어 디럭스', name_en:'Premier Deluxe', area:42, floor:'14F~17F', capacity:2, price:'520,000원', grade:'Premium', stock:6 },
    { sku:'RM-2025-A2', name:'클럽 디럭스', name_en:'Club Deluxe', area:38, floor:'18F~20F', capacity:2, price:'580,000원', grade:'Premium', stock:4 },
    { sku:'RM-2025-A3', name:'패밀리 스위트', name_en:'Family Suite', area:65, floor:'15F', capacity:4, price:'920,000원', grade:'Suite', stock:3 },
    { sku:'RM-2025-A4', name:'코너 스위트', name_en:'Corner Suite', area:80, floor:'17F', capacity:3, price:'1,200,000원', grade:'Suite+', stock:2 },
  ],
  BANQUET: [
    { sku:'BQ-2025-A1', name:'프라이빗 다이닝룸', name_en:'Private Dining Room', area:60, floor:'B1F', capacity:30, price:'협의', grade:'프라이빗', stock:2 },
    { sku:'BQ-2025-A2', name:'스카이 라운지', name_en:'Sky Lounge', area:180, floor:'21F', capacity:120, price:'협의', grade:'중연회장', stock:1 },
    { sku:'BQ-2025-A3', name:'가든 테라스', name_en:'Garden Terrace', area:300, floor:'21F', capacity:150, price:'협의', grade:'아웃도어', stock:1 },
  ],
  RESTAURANT: [
    { sku:'FB-2025-A1', name:'옴부 (Ombu)', name_en:'Ombu Steakhouse', area:null, floor:'1F', capacity:50, price:'250,000원/인', grade:'Fine Dining', stock:10 },
    { sku:'FB-2025-A2', name:'테라스 카페', name_en:'Terrace Cafe', area:null, floor:'1F', capacity:40, price:'45,000원/인', grade:'Casual', stock:30 },
    { sku:'FB-2025-A3', name:'와인 셀라', name_en:'Wine Cellar', area:null, floor:'B1F', capacity:20, price:'180,000원/인', grade:'Pairing', stock:5 },
  ],
  VEHICLE: [
    { sku:'VH-2025-A1', name:'BMW 7시리즈', name_en:'BMW 7 Series', area:null, floor:'지하 주차장', capacity:3, price:'320,000원/회', grade:'프리미엄', stock:3 },
    { sku:'VH-2025-A2', name:'전기 셔틀버스', name_en:'EV Shuttle', area:null, floor:'지하 주차장', capacity:15, price:'200,000원/회', grade:'대형승합', stock:1 },
    { sku:'VH-2025-A3', name:'Bentley Mulsanne', name_en:'Bentley Mulsanne', area:null, floor:'지하 주차장', capacity:3, price:'650,000원/회', grade:'리무진', stock:1 },
  ],
  FACILITY: [
    { sku:'FC-2025-A1', name:'골프 시뮬레이터', name_en:'Golf Simulator', area:120, floor:'B2F', capacity:6, price:'80,000원/시간', grade:'부대시설', stock:2 },
    { sku:'FC-2025-A2', name:'프라이빗 라운지', name_en:'Private Lounge', area:200, floor:'21F', capacity:30, price:'투숙객 무료', grade:'부대시설', stock:99 },
    { sku:'FC-2025-A3', name:'키즈 플레이존', name_en:'Kids Playzone', area:90, floor:'B1F', capacity:25, price:'무료', grade:'부대시설', stock:99 },
  ],
};

function ProductRegisterModal({ existingSkus, onClose, onSave }) {
  const [cat, setCat] = React.useState('ROOM');
  const [sku, setSku] = React.useState('');
  const [opStatus, setOpStatus] = React.useState('LIVE'); // 'LIVE' | 'BLOCKED' | 'BETA'
  const [priority, setPriority] = React.useState('STANDARD'); // 'STANDARD' | 'FEATURED'
  const [fetching, setFetching] = React.useState(false);

  const catLabels = { ROOM:'객실', BANQUET:'연회장', RESTAURANT:'레스토랑', VEHICLE:'차량', FACILITY:'부대시설' };

  const catalogForCat = (API_PRODUCT_CATALOG[cat] || []).filter(p => !existingSkus.includes(p.sku));
  const selectedItem = catalogForCat.find(p => p.sku === sku);

  React.useEffect(() => {
    setFetching(true);
    setSku('');
    const t = setTimeout(() => setFetching(false), 400);
    return () => clearTimeout(t);
  }, [cat]);

  const fieldStyle = { width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', color:'#0D1B34', background:'#fff' };
  const radioBtnStyle = (active, accent='#0D1B34') => ({
    flex:1, padding:'8px', borderRadius:7, fontSize:12, fontWeight:700,
    border:'1.5px solid '+(active ? accent : '#E8E3DB'),
    background: active ? '#FEF8EE' : '#fff',
    color: active ? accent : 'rgba(0,0,0,0.5)',
    cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s'
  });

  const handleSave = () => {
    if (!selectedItem) { alert('등록할 상품을 카탈로그에서 선택하세요.'); return; }
    const newProduct = {
      id: 'np' + Date.now(),
      cat,
      name: selectedItem.name,
      name_en: selectedItem.name_en,
      area: selectedItem.area,
      floor: selectedItem.floor,
      capacity: selectedItem.capacity,
      price: selectedItem.price,
      grade: selectedItem.grade,
      stock: opStatus === 'BLOCKED' ? 0 : selectedItem.stock,
      sku: selectedItem.sku,
      opStatus,
      priority,
    };
    onSave(newProduct);
    onClose();
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:580, maxHeight:'88vh', display:'flex', flexDirection:'column', overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'18px 24px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0D1B34' }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:'#fff' }}>상품 등록</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginTop:2, display:'flex', alignItems:'center', gap:6 }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'#1E7F4E' }} />
              JosunCorp Asset Catalog API · 동기화 09:00
            </div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(255,255,255,0.5)' }}>✕</button>
        </div>

        <div style={{ flex:1, overflowY:'auto', padding:'20px 24px' }}>
          {/* 카테고리 라디오 */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>1. 카테고리 선택</div>
            <div style={{ display:'flex', gap:6 }}>
              {['ROOM','BANQUET','RESTAURANT','VEHICLE','FACILITY'].map(k => (
                <button key={k} onClick={()=>setCat(k)} style={radioBtnStyle(cat===k, '#C9A96E')}>{catLabels[k]}</button>
              ))}
            </div>
          </div>

          {/* API 카탈로그 드롭다운 */}
          <div style={{ marginBottom:16 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
              <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', letterSpacing:'0.04em' }}>2. API 카탈로그에서 선택</div>
              <span style={{ fontSize:10, color:'rgba(0,0,0,0.35)' }}>
                {fetching ? '조회 중…' : `등록 가능 ${catalogForCat.length}건 (이미 등록된 항목 제외)`}
              </span>
            </div>
            <select value={sku} onChange={e=>setSku(e.target.value)} disabled={fetching || catalogForCat.length === 0}
              style={{ ...fieldStyle, cursor: fetching ? 'wait' : (catalogForCat.length === 0 ? 'not-allowed' : 'pointer'), background: fetching || catalogForCat.length === 0 ? '#F8F7F4' : '#fff' }}>
              <option value="">{fetching ? 'API 호출 중…' : (catalogForCat.length === 0 ? '등록 가능한 신규 상품이 없습니다' : '-- 카탈로그에서 선택 --')}</option>
              {!fetching && catalogForCat.map(p => (
                <option key={p.sku} value={p.sku}>{p.sku} · {p.name} ({p.name_en}) · {p.price}</option>
              ))}
            </select>
          </div>

          {/* API 응답 미리보기 (read-only) */}
          {selectedItem && (
            <div style={{ marginBottom:16, background:'#FAFAF8', borderRadius:8, padding:'14px 16px', border:'1px solid #E8E3DB' }}>
              <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,0,0,0.4)', letterSpacing:'0.06em', marginBottom:8 }}>API 응답 — 자동 매핑 필드 (수정 불가)</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px 16px', fontSize:12 }}>
                {[
                  ['상품명 (KO)', selectedItem.name],
                  ['상품명 (EN)', selectedItem.name_en],
                  ['층/위치', selectedItem.floor],
                  ['수용 인원', selectedItem.capacity ? `${selectedItem.capacity}명` : '—'],
                  ['면적', selectedItem.area ? `${selectedItem.area}㎡` : '—'],
                  ['단가', selectedItem.price],
                  ['등급', selectedItem.grade],
                  ['초기 재고', `${selectedItem.stock}개`],
                ].map(([l,v]) => (
                  <div key={l}>
                    <div style={{ fontSize:10, color:'rgba(0,0,0,0.4)' }}>{l}</div>
                    <div style={{ fontWeight:600, color:'#0D1B34' }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 운영 상태 라디오 */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>3. 운영 상태</div>
            <div style={{ display:'flex', gap:6 }}>
              {[
                { v:'LIVE',    l:'즉시 운영',  c:'#1E7F4E' },
                { v:'BLOCKED', l:'예약 차단', c:'#C0392B' },
                { v:'BETA',    l:'베타 공개', c:'#B8830A' },
              ].map(o => (
                <button key={o.v} onClick={()=>setOpStatus(o.v)} style={radioBtnStyle(opStatus===o.v, o.c)}>{o.l}</button>
              ))}
            </div>
          </div>

          {/* 노출 우선순위 라디오 */}
          <div style={{ marginBottom:8 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>4. 노출 우선순위</div>
            <div style={{ display:'flex', gap:6 }}>
              {[
                { v:'STANDARD', l:'표준' },
                { v:'FEATURED', l:'강조 노출' },
              ].map(o => (
                <button key={o.v} onClick={()=>setPriority(o.v)} style={radioBtnStyle(priority===o.v, '#1A6DB5')}>{o.l}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding:'14px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'9px 20px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={handleSave} disabled={!selectedItem}
            style={{ padding:'9px 20px', border:'none', borderRadius:7, background: selectedItem ? '#0D1B34' : '#E8E3DB', color: selectedItem ? '#C9A96E' : 'rgba(0,0,0,0.3)', fontSize:12, fontWeight:700, cursor: selectedItem ? 'pointer' : 'not-allowed', fontFamily:'inherit' }}>
            등록 완료
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductsDB() {
  const [activeCat, setActiveCat] = React.useState('ALL');
  const [search, setSearch] = React.useState('');
  const [selected, setSelected] = React.useState(null);
  const [photoModal, setPhotoModal] = React.useState(null);
  const [showRegister, setShowRegister] = React.useState(false);
  const [extraProducts, setExtraProducts] = React.useState([]);

  const cats = ['ALL','ROOM','BANQUET','RESTAURANT','VEHICLE','FACILITY'];
  const catLabels = { ALL:'전체', ROOM:'객실', BANQUET:'연회장', RESTAURANT:'레스토랑', VEHICLE:'차량', FACILITY:'부대시설' };

  const allProducts = [...ALL_PRODUCTS, ...extraProducts];
  const existingSkus = extraProducts.map(p => p.sku).filter(Boolean);
  const filtered = allProducts.filter(p => {
    const matchCat = activeCat==='ALL' || p.cat===activeCat;
    const matchSearch = p.name.includes(search) || p.name_en.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const unavailCount = filtered.filter(p=>p.stock===0).length;

  return (
    <div style={{ padding:'32px 36px', flex:1, overflowY:'auto', background:'#F8F7F4' }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>상품 관리</div>
        <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>
          웨스틴 조선 서울 · 총 {allProducts.length}개 상품
          {unavailCount > 0 && <span style={{ marginLeft:8, color:'#C0392B', fontWeight:600 }}>예약불가 {unavailCount}건</span>}
        </div>
      </div>

      <div style={{ display:'flex', gap:8, marginBottom:20, alignItems:'center', flexWrap:'wrap' }}>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, overflow:'hidden', flexShrink:0 }}>
          {cats.map(cat=>(
            <button key={cat} onClick={()=>setActiveCat(cat)} style={{ padding:'8px 14px', border:'none', background:activeCat===cat?'#0D1B34':'transparent', color:activeCat===cat?'#C9A96E':'rgba(0,0,0,0.5)', fontSize:12, fontWeight:activeCat===cat?700:500, cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>{catLabels[cat]}</button>
          ))}
        </div>
        <button onClick={()=>setShowRegister(true)} style={{ background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:8, padding:'8px 16px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>+ 상품 등록</button>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, padding:'0 12px', alignItems:'center', gap:8, flex:1, maxWidth:280 }}>
          <span style={{ color:'rgba(0,0,0,0.3)' }}>⌕</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="상품명 검색…"
            style={{ border:'none', outline:'none', fontSize:13, padding:'8px 0', fontFamily:'inherit', background:'transparent', width:'100%' }} />
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:12 }}>
        {filtered.map(p => (
          p.cat === 'VEHICLE'
            ? <VehicleCard key={p.id} p={p} selected={selected?.id===p.id} onClick={()=>setSelected(selected?.id===p.id?null:p)} onPhotoAdd={id=>setPhotoModal(p)} />
            : <ProductCard key={p.id} p={p} selected={selected?.id===p.id} onClick={()=>setSelected(selected?.id===p.id?null:p)} onPhotoAdd={id=>setPhotoModal(p)} />
        ))}
        {/* Add new product card (마지막 항목 옆 점선 박스) */}
        <div onClick={()=>setShowRegister(true)}
          style={{ border:'2px dashed #E8E3DB', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', minHeight:220, cursor:'pointer', color:'rgba(0,0,0,0.3)', fontSize:13, flexDirection:'column', gap:8, transition:'all 0.15s', background:'transparent' }}
          onMouseEnter={e=>{ e.currentTarget.style.borderColor='#C9A96E'; e.currentTarget.style.color='#C9A96E'; }}
          onMouseLeave={e=>{ e.currentTarget.style.borderColor='#E8E3DB'; e.currentTarget.style.color='rgba(0,0,0,0.3)'; }}
        >
          <span style={{ fontSize:28 }}>+</span>
          <span>새 상품 등록</span>
        </div>
      </div>

      {photoModal && <PhotoModal product={photoModal} onClose={()=>setPhotoModal(null)} />}
      {showRegister && (
        <ProductRegisterModal
          existingSkus={existingSkus}
          onClose={()=>setShowRegister(false)}
          onSave={p => setExtraProducts(prev => [...prev, p])}
        />
      )}
    </div>
  );
}

Object.assign(window, { ProductsDB, GradeBadge, ProductRegisterModal });
