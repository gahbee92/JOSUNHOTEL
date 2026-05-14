
// ── 추가 제안 페이지 (관광지·음식점·행사)
// Shared store for email insertion
window.__extraItems = window.__extraItems || [];
window.__extraListeners = window.__extraListeners || [];
window.__notifyExtras = function(items) {
  window.__extraItems = items;
  window.__extraListeners.forEach(fn => fn(items));
};

const DEFAULT_EXTRAS = [
  {
    id: 'e1', cat: 'ATTRACTION', name: '청계천 (Cheonggyecheon Stream)',
    desc: '서울 도심 한복판을 동서로 흐르는 총 길이 약 5.84km의 복원 하천으로, 2003~2005년 도시재생 프로젝트를 통해 콘크리트 고가도로를 철거하고 자연 형태의 수변 공간으로 되살렸습니다. 시작점인 청계광장에는 거대한 다슬기 형상의 조형물 「Spring」이 자리하며, 광교·관수교·수표교 등 22개의 다리가 도심과 수변을 연결합니다. 벽천 폭포와 인공 수로를 따라 약 1.6km는 산책 친화적으로 설계되어 있어 호텔 투숙객의 가벼운 모닝 워크나 식후 산책에 이상적이며, 매년 11월에는 「서울빛초롱축제」가 열려 한국의 전통 등(燈)이 수면에 반사되는 풍경이 장관을 이룹니다. 호텔에서 도보 10분 거리에 위치하며, 휠체어·유모차도 진입 가능한 무장애 구간이 일부 마련되어 있습니다.',
    location: '서울 중구 태평로~성동구 신답철교', duration: '1~2시간', distance: '호텔 도보 10분', tip: '일몰 후 19:00~22:00 야간 조명이 가장 아름다움 · 여름철 시원한 「발 담그기」 체험 가능 (수표교 부근)', photos: []
  },
  {
    id: 'e2', cat: 'ATTRACTION', name: '광화문 & 경복궁 (Gwanghwamun & Gyeongbokgung)',
    desc: '1395년 조선 태조 이성계가 한양 천도와 함께 세운 조선왕조의 법궁(法宮)으로, 임진왜란과 한국전쟁을 거치며 소실·복원이 반복되어 현재 모습을 갖추었습니다. 정문인 광화문(光化門)을 시작으로 근정전(국보 제223호, 즉위식·국가 의례가 거행되던 정전), 경회루(국보 제224호, 연못 위에 세운 2층 누각으로 외국 사신 접견·연회 공간), 향원정, 자경전 십장생 굴뚝까지 약 50여 채 전각이 보존·복원되어 있습니다. 매일 10:00·14:00에 광화문 앞에서 「수문장 교대식」이 진행되며, 한복 착용 시 입장료가 면제되어 한복 대여점(인근 1만~3만원)을 이용한 인증샷 투어가 외국인 VIP에게 특히 인기입니다. 궁 북쪽으로는 국립민속박물관·국립고궁박물관·청와대 사랑채가 인접해 도보 동선 하나로 연계 관람이 가능합니다.',
    location: '서울 종로구 사직로 161', duration: '2~3시간 (북악산 코스 포함 시 4시간)', distance: '호텔 차량 10분', tip: '수문장 교대식 10:00·14:00 (월요일 휴무) · 야간 개장 매년 봄·가을 한정 (사전 예약 필수)', photos: []
  },
  {
    id: 'e3', cat: 'ATTRACTION', name: '덕수궁 & 돌담길 (Deoksugung & Stonewall Walkway)',
    desc: '1593년 임진왜란 직후 선조의 행궁(行宮)으로 시작해 1897년 고종이 대한제국을 선포하며 황궁(皇宮)으로 격상된 궁궐로, 한국 근대사의 격동기를 그대로 품은 공간입니다. 전통 목조 전각인 중화전(보물)과 한국 최초의 서양식 석조 건축물인 석조전(국립현대미술관 분관·대한제국역사관)이 공존해 동·서양 건축이 한 공간에 어우러진 독특한 경관을 보여줍니다. 매일 11:00·14:00·15:30에 「대한제국 외국공사 접견례」 재현 행사와 수문장 교대식이 진행되며, 정관헌 전통 차 시음 프로그램(가을·봄 한정)도 운영됩니다. 궁을 둘러싼 약 900m의 「덕수궁 돌담길」은 가을 단풍과 야간 조명이 어우러져 「사랑이 이루어지는 길」로 유명하며, 서울시청·서울시립미술관·정동제일교회·정동극장으로 자연스럽게 이어져 도심 속 문화 산책 코스를 구성합니다.',
    location: '서울 중구 세종대로 99', duration: '1~2시간 (석조전 가이드 투어 포함 시 2.5시간)', distance: '호텔 도보 5분', tip: '덕수궁 야간 개장은 21:00까지 · 돌담길 가을 단풍은 10월 말~11월 중순이 절정 · 외국공사 접견례 재현은 영문 안내 제공', photos: []
  },
  {
    id: 'e4', cat: 'RESTAURANT', name: '금성회관 (Geumseong Hoegwan)',
    desc: '1970년대 후반 종로에서 개점해 3대에 걸쳐 운영되어 온 정통 한식당으로, 「Michelin Guide Seoul」 비브 구르망(Bib Gourmand) 부문에 다년간 등재된 서울 대표 노포 중 하나입니다. 시그니처 메뉴는 8시간 저온 숙성·압력솥으로 마무리한 「궁중 갈비찜」, 사골 육수와 차돌박이를 곁들인 「특 육회비빔밥」, 도자기 뚝배기에 끓여내는 「우거지 갈비탕」이며, 김치는 4계절 제철 재료(여름 열무·겨울 동치미)로 자체 담근 것만 사용합니다. 본관 1층은 단체석(최대 30인), 2층은 8인용 프라이빗 룸 4개·12인용 룸 2개를 갖추고 있어 임원 회식·바이어 미팅에 적합합니다. 영문 메뉴와 일·중국어 응대가 가능하며, 셀러는 안동소주·한산소곡주 등 전통주 30종 이상을 큐레이션해 둡니다. 정장(스마트 캐주얼 이상) 권장.',
    location: '서울 중구 명동길 14', cuisine: '한식 (정통 궁중·반가요리)', priceRange: '1인 5~10만원 (코스 12~25만원)', reservation: '필수 (저녁 2~3주 전 권장, 프라이빗 룸은 최소 4주 전)', photos: []
  },
  {
    id: 'e5', cat: 'RESTAURANT', name: '대보정 (Daebojung)',
    desc: '1985년 개점해 40년 가까이 한정식의 정수를 지켜온 서울 도심부 명품 한정식 레스토랑으로, 외국 정상·기업 총수의 비공식 만찬 장소로 자주 활용되어 온 곳입니다. 한옥 양식의 본관과 별관으로 구성되어 있으며, 별관 「소담채」는 최대 40인 규모의 단독 대관이 가능해 임원 만찬·바이어 환영회·CEO 라운드테이블에 적합합니다. 코스는 9첩 반상의 「반가(班家) 코스」(15만원), 활어회·전복죽이 포함된 「궁중 코스」(22만원), 한우 등심·구절판이 더해진 「프리미엄 코스」(28만원) 3종으로 구성되며, 모든 식재료는 산지 직송(완도 전복·횡성 한우·신안 천일염)으로 매일 입고됩니다. 사찰음식 명인 출신 셰프가 운영하는 채식 코스도 별도 예약 가능. 와인·전통주 페어링 서비스 제공, 발레파킹 무료, 영·중·일어 메뉴 및 응대 지원.',
    location: '서울 중구 세종대로 39', cuisine: '한정식 (반가·궁중 코스)', priceRange: '1인 8~15만원 (프리미엄 코스 28만원)', reservation: '필수 (단체·VIP 룸은 최소 1개월 전)', photos: []
  },
  {
    id: 'e6', cat: 'EVENT', name: '서울 러너 축제 (Seoul Runner Festival 2026)',
    desc: '서울시·서울관광재단이 공동 주최하는 글로벌 도심 마라톤 축제로, 한강변과 광화문·종로를 연결하는 코스를 따라 5K(가족·초보 참가)·10K(일반)·하프마라톤(21.0975km, 공식 인증)·풀코스(42.195km, 2026년 신설)의 4가지 트랙이 운영됩니다. 매년 약 5,000~7,000명이 참가하며 외국인 참가자 비중이 30%를 넘는 서울 대표 국제 러닝 이벤트로, 영문 안내·해외 참가자 전용 입국 패키지(공항 픽업 + 호텔 숙박 + 참가비 포함) 운영. 참가비 5만~12만원에 공식 기념 티셔츠·완주 메달·간식 패키지가 포함되며, 코스 곳곳 5개 급수대·구급의료팀·페이스메이커가 배치됩니다. 결승점인 여의도 한강공원에서는 K-POP 공연·푸드트럭존·맥주 가든이 운영되는 「애프터 파티」가 열리며, 호텔에서는 참가자 대상 새벽 조식(05:30 오픈) 및 단체 차량 픽업 서비스를 제공합니다.',
    date: '2026-05-15 (금) 06:00 출발', location: '여의도 한강공원 출발/도착 → 광화문 반환', category: '스포츠/국제 마라톤', capacity: '약 5,000~7,000명', photos: []
  },
  {
    id: 'e7', cat: 'EVENT', name: 'BTS 월드투어 서울 공연 (BTS World Tour: Seoul)',
    desc: '2025년 군 복무를 마치고 완전체로 복귀한 글로벌 K-POP 그룹 BTS(방탄소년단)의 새 월드투어 서울 단독 콘서트로, 잠실올림픽주경기장에서 2일간 양일 공연으로 개최됩니다(총 14만 석 규모). 본 공연 전 글로벌 팬덤 ARMY를 위한 「ARMY ZONE」(공식 굿즈샵·포토존·기념사진 부스)이 경기장 외부에 운영되며, 공연 종료 후 잠실종합운동장 일대에서 야간 드론 라이트쇼가 펼쳐집니다. VIP 좌석 패키지(80만~150만원)에는 ① 무대 앞 50m 이내 프리미엄 좌석, ② 멤버 친필 사인 포스터, ③ 공식 한정판 머치 박스, ④ VIP 라운지(전용 입장 게이트·뷔페·전담 컨시어지) 이용권이 포함됩니다. 호텔에서는 공연 당일 잠실 직행 셔틀버스(편도 약 25분), 공연 후 새벽 룸서비스(02:00까지 운영), 사후 세면·휴식용 「콘서트 패키지 룸」(체크아웃 14:00 연장)을 별도 상품으로 제공합니다. 외국인 팬 대상 영문 가이드·한국어 응원 봉(「아미밤 ver.5」) 대여 서비스 운영.',
    date: '2026-06-20 (토) ~ 06-21 (일) 19:00', location: '잠실 올림픽주경기장 (서울 송파구 올림픽로 25)', category: 'K-POP / 글로벌 콘서트', capacity: '양일 합계 약 140,000명', photos: []
  },
];

const CAT_CONFIG = {
  ATTRACTION: { label: '관광지', color: '#1E5E3A', bg: '#E8F7EE', icon: '🗺' },
  RESTAURANT: { label: '음식점', color: '#7A3B1E', bg: '#FEF0E7', icon: '🍽' },
  EVENT:      { label: '행사',   color: '#4A2C6E', bg: '#F3EDFF', icon: '🎭' },
};

function ExtraItemEditor({ item, onSave, onClose }) {
  const [data, setData] = React.useState({ ...item });
  const [files, setFiles] = React.useState([]);
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));

  const catFields = {
    ATTRACTION: [
      { key: 'location', label: '위치', ph: '예: 서울 중구' },
      { key: 'duration', label: '소요 시간', ph: '예: 1~2시간' },
      { key: 'distance', label: '거리', ph: '예: 도보 10분' },
      { key: 'tip', label: '추천 팁', ph: '예: 야간 조명 산책 추천' },
    ],
    RESTAURANT: [
      { key: 'location', label: '위치', ph: '예: 서울 중구' },
      { key: 'cuisine', label: '음식 종류', ph: '예: 한식, 한정식' },
      { key: 'priceRange', label: '가격대', ph: '예: 1인 5~10만원' },
      { key: 'reservation', label: '예약', ph: '필수/권장' },
    ],
    EVENT: [
      { key: 'date', label: '일시', ph: '예: 2026-05-15' },
      { key: 'location', label: '장소', ph: '예: 잠실올림픽주경기장' },
      { key: 'category', label: '카테고리', ph: '예: K-POP/콘서트' },
      { key: 'capacity', label: '수용 인원', ph: '예: 70,000명' },
    ],
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:560, maxHeight:'85vh', display:'flex', flexDirection:'column', overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'16px 24px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:15, fontWeight:700, color:'#0D1B34' }}>{item.id.startsWith('new') ? '새 항목 추가' : '항목 편집'}</div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(0,0,0,0.4)' }}>✕</button>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'20px 24px' }}>
          {/* Category */}
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6, letterSpacing:'0.04em' }}>카테고리</div>
            <div style={{ display:'flex', gap:8 }}>
              {Object.entries(CAT_CONFIG).map(([k, v]) => (
                <button key={k} onClick={()=>set('cat', k)} style={{ padding:'6px 14px', borderRadius:6, fontSize:12, fontWeight:700, border:`1.5px solid ${data.cat===k ? v.color : '#E8E3DB'}`, background:data.cat===k ? v.bg : '#fff', color:data.cat===k ? v.color : 'rgba(0,0,0,0.5)', cursor:'pointer', fontFamily:'inherit' }}>{v.icon} {v.label}</button>
              ))}
            </div>
          </div>
          {/* Name */}
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>이름</div>
            <input value={data.name} onChange={e=>set('name', e.target.value)} style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:13, fontFamily:'inherit', outline:'none' }} />
          </div>
          {/* Description */}
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>설명</div>
            <textarea value={data.desc} onChange={e=>set('desc', e.target.value)} rows={3} style={{ width:'100%', padding:'8px 10px', border:'1px solid #E8E3DB', borderRadius:7, fontSize:12, fontFamily:'inherit', outline:'none', resize:'none', lineHeight:1.6 }} />
          </div>
          {/* Category-specific fields */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
            {(catFields[data.cat] || []).map(f => (
              <div key={f.key}>
                <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:4 }}>{f.label}</div>
                <input value={data[f.key] || ''} onChange={e=>set(f.key, e.target.value)} placeholder={f.ph} style={{ width:'100%', padding:'7px 10px', border:'1px solid #E8E3DB', borderRadius:6, fontSize:12, fontFamily:'inherit', outline:'none' }} />
              </div>
            ))}
          </div>
          {/* Photo upload */}
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:'rgba(0,0,0,0.45)', marginBottom:6 }}>사진</div>
            <label style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 14px', border:'2px dashed #E8E3DB', borderRadius:8, cursor:'pointer', background:'#F8F7F4' }}>
              <span style={{ fontSize:18 }}>📷</span>
              <span style={{ fontSize:12, color:'rgba(0,0,0,0.5)' }}>사진 추가 (JPG, PNG)</span>
              <input type="file" accept="image/*" multiple style={{ display:'none' }} onChange={e=>{
                const newFiles = Array.from(e.target.files).map(f=>({ name:f.name, url:URL.createObjectURL(f) }));
                setFiles(p=>[...p,...newFiles]);
              }} />
            </label>
            {files.length > 0 && (
              <div style={{ display:'flex', gap:8, marginTop:8, flexWrap:'wrap' }}>
                {files.map((f,i)=>(
                  <div key={i} style={{ position:'relative', width:70, height:60, borderRadius:6, overflow:'hidden' }}>
                    <img src={f.url} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                    <button onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))} style={{ position:'absolute', top:2, right:2, background:'rgba(0,0,0,0.6)', color:'#fff', border:'none', borderRadius:'50%', width:16, height:16, fontSize:9, cursor:'pointer' }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div style={{ padding:'12px 24px', borderTop:'1px solid #F0EDE8', display:'flex', gap:8, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ padding:'8px 18px', border:'1px solid #E8E3DB', borderRadius:7, background:'#fff', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>취소</button>
          <button onClick={()=>{ onSave({...data, photos:files}); onClose(); }} style={{ padding:'8px 18px', border:'none', borderRadius:7, background:'#0D1B34', color:'#C9A96E', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>저장</button>
        </div>
      </div>
    </div>
  );
}

const EXTRA_SCENE_LABELS = {
  ATTRACTION: ['외관 사진', '내부 / 풍경', '야경', '주변 정보'],
  RESTAURANT: ['외관 사진', '메인 홀', '시그니처 메뉴', '프라이빗 룸'],
  EVENT:      ['메인 무대', '입장 / 분위기', '하이라이트', '관객 / 응원'],
};

function ExtraItemCard({ item, onEdit, onDelete, onInsertToProposal }) {
  const cfg = CAT_CONFIG[item.cat] || CAT_CONFIG.ATTRACTION;
  const scenes = EXTRA_SCENE_LABELS[item.cat] || ['이미지 1','이미지 2','이미지 3','이미지 4'];
  return (
    <div style={{ background:'#fff', borderRadius:10, border:'1px solid rgba(0,0,0,0.07)', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.05)', height:'100%', display:'flex', flexDirection:'column' }}>
      <div style={{ padding:'14px 14px 12px', flex:1, display:'flex', flexDirection:'column' }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
          <span style={{ fontSize:9, fontWeight:800, letterSpacing:'0.08em', background:cfg.color, color:'#fff', padding:'2px 7px', borderRadius:4, flexShrink:0 }}>{cfg.label}</span>
          <div style={{ fontSize:13, fontWeight:700, color:'#0D1B34', lineHeight:1.3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.name}</div>
        </div>
        <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)', lineHeight:1.6, marginBottom:8, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{item.desc}</div>
        <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:10 }}>
          {['location','duration','date','cuisine','priceRange'].filter(k=>item[k]).map(k=>(
            <span key={k} style={{ fontSize:10, padding:'2px 7px', borderRadius:4, background:`${cfg.color}12`, color:cfg.color, fontWeight:600 }}>{item[k]}</span>
          ))}
        </div>
        {/* Image placeholders (2x2) — 제안서 발송 페이지와 동일 형식, 액션 버튼 직전에 고정 */}
        <div style={{ marginTop:'auto' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:4, marginBottom:10 }}>
            {scenes.map((scene, si) => (
              <div key={si} style={{ borderRadius:5, overflow:'hidden', height:54, border:'1px solid #ddd6cc', background:'repeating-linear-gradient(45deg,#f0ede8,#f0ede8 4px,#e8e3db 4px,#e8e3db 8px)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontSize:8, color:'rgba(0,0,0,0.4)', fontFamily:'monospace', textAlign:'center', lineHeight:1.4, padding:'0 4px', whiteSpace:'pre-line' }}>{`${item.name}\n${scene}`}</span>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', gap:6 }}>
            <button onClick={()=>onEdit(item)} style={{ flex:1, padding:'6px 10px', border:'1px solid #E8E3DB', borderRadius:6, background:'#fff', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}>편집</button>
            <button onClick={()=>onDelete(item.id)} style={{ padding:'6px 10px', border:'1px solid #FDECEA', borderRadius:6, background:'#FDECEA', fontSize:11, color:'#C0392B', cursor:'pointer', fontFamily:'inherit' }}>삭제</button>
          </div>
        </div>
      </div>
    </div>
  );
}


// Shared store for proposal extra insertions
window.__proposalExtras = window.__proposalExtras || {};

const ACTIVE_PROPOSALS = [
  { id:'WJS-2026-0047', customer:'Samsung C&T', title:'Global Leadership Forum 2026' },
  { id:'WJS-2026-0046', customer:'LG Electronics', title:'임원 워크숍 패키지' },
  { id:'WJS-2026-0045', customer:'McKinsey Seoul', title:'VIP 방한 객실 제안' },
  { id:'WJS-2026-0044', customer:'POSCO Holdings', title:'연간 법인 협약 제안' },
  { id:'WJS-2026-0043', customer:'Hyundai Motor', title:'신차 발표 연회 패키지' },
];

function ProposalInsertModal({ item, onClose }) {
  const [selectedId, setSelectedId] = React.useState('');
  const [done, setDone] = React.useState(false);
  const cfg = CAT_CONFIG[item.cat] || CAT_CONFIG.ATTRACTION;

  const handleInsert = () => {
    if (!selectedId) return;
    window.__proposalExtras[selectedId] = window.__proposalExtras[selectedId] || [];
    // avoid duplicates
    if (!window.__proposalExtras[selectedId].find(x => x.id === item.id)) {
      window.__proposalExtras[selectedId].push(item);
    }
    setDone(true);
    setTimeout(onClose, 1200);
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={onClose}>
      <div style={{ background:'#fff', borderRadius:14, width:460, overflow:'hidden' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'16px 22px', borderBottom:'1px solid #F0EDE8', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0D1B34' }}>
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>제안서에 삽입</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)', marginTop:2 }}>{item.name}</div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', fontSize:18, cursor:'pointer', color:'rgba(255,255,255,0.5)' }}>✕</button>
        </div>
        <div style={{ padding:'20px 22px' }}>
          {done ? (
            <div style={{ textAlign:'center', padding:'20px 0' }}>
              <div style={{ fontSize:28, marginBottom:8 }}>✅</div>
              <div style={{ fontSize:14, fontWeight:700, color:'#1E7F4E' }}>제안서에 삽입 완료!</div>
              <div style={{ fontSize:12, color:'rgba(0,0,0,0.45)', marginTop:4 }}>
                {ACTIVE_PROPOSALS.find(p=>p.id===selectedId)?.title}
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize:12, color:'rgba(0,0,0,0.55)', marginBottom:14, lineHeight:1.6 }}>
                아래 목록에서 삽입할 제안서를 선택하세요.<br/>
                선택한 제안서 하단에 추가 제안 항목이 자동으로 삽입됩니다.
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:18 }}>
                {ACTIVE_PROPOSALS.map(p => (
                  <div key={p.id} onClick={()=>setSelectedId(p.id)} style={{
                    padding:'12px 14px', borderRadius:8, cursor:'pointer',
                    border: selectedId===p.id ? '2px solid #C9A96E' : '1.5px solid #E8E3DB',
                    background: selectedId===p.id ? '#FEF8EE' : '#FAFAF8',
                    transition:'all 0.15s'
                  }}>
                    <div style={{ fontSize:11, color:'#1A6DB5', fontWeight:700, marginBottom:2 }}>{p.id}</div>
                    <div style={{ fontSize:13, fontWeight:600, color:'#0D1B34' }}>{p.customer}</div>
                    <div style={{ fontSize:11, color:'rgba(0,0,0,0.5)' }}>{p.title}</div>
                  </div>
                ))}
              </div>
              <button onClick={handleInsert} disabled={!selectedId} style={{
                width:'100%', padding:'11px', border:'none', borderRadius:8,
                background: selectedId ? '#0D1B34' : '#E8E3DB',
                color: selectedId ? '#C9A96E' : 'rgba(0,0,0,0.3)',
                fontSize:13, fontWeight:700, cursor: selectedId ? 'pointer' : 'not-allowed', fontFamily:'inherit'
              }}>제안서에 삽입</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ExtrasView() {
  const [items, setItems] = React.useState(DEFAULT_EXTRAS);
  const [activeCat, setActiveCat] = React.useState('ALL');
  const [search, setSearch] = React.useState('');
  const [editor, setEditor] = React.useState(null);
  const [insertedIds, setInsertedIds] = React.useState([]);
  const [insertModal, setInsertModal] = React.useState(null);

  const cats = ['ALL', 'ATTRACTION', 'RESTAURANT', 'EVENT'];
  const catLabels = { ALL:'전체', ...Object.fromEntries(Object.entries(CAT_CONFIG).map(([k,v])=>[k,`${v.icon} ${v.label}`])) };

  const filtered = items.filter(i => {
    const matchCat = activeCat === 'ALL' || i.cat === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q || (i.name||'').toLowerCase().includes(q) || (i.desc||'').toLowerCase().includes(q) || (i.location||'').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const handleSave = (data) => {
    setItems(prev => {
      const existing = prev.findIndex(i => i.id === data.id);
      const updated = existing >= 0
        ? prev.map(i => i.id === data.id ? data : i)
        : [...prev, { ...data, id: 'e' + Date.now() }];
      window.__notifyExtras(updated);
      return updated;
    });
  };

  const handleDelete = (id) => {
    setItems(prev => { const updated = prev.filter(i => i.id !== id); window.__notifyExtras(updated); return updated; });
  };

  const handleInsert = (item) => {
    const updated = insertedIds.includes(item.id)
      ? insertedIds.filter(i => i !== item.id)
      : [...insertedIds, item.id];
    setInsertedIds(updated);
    const toInsert = items.filter(i => updated.includes(i.id));
    window.__notifyExtras(items);
    window.__insertedExtras = toInsert;
    window.__extraListeners.forEach(fn => fn(items, toInsert));
  };

  return (
    <div style={{ padding:'32px 36px', flex:1, overflowY:'auto', background:'#F8F7F4' }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:22, fontWeight:700, color:'#0D1B34', letterSpacing:'-0.02em' }}>기타 항목</div>
        <div style={{ fontSize:13, color:'rgba(0,0,0,0.45)', marginTop:4 }}>관광지·음식점·행사 · 이메일에 삽입 가능</div>
      </div>

      {/* Inserted notice */}
      {insertedIds.length > 0 && (
        <div style={{ background:'#E8F7EE', border:'1px solid #A8DFB8', borderRadius:8, padding:'10px 16px', marginBottom:16, display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'#1E7F4E', flexShrink:0 }} />
          <span style={{ fontSize:13, color:'#1E7F4E', fontWeight:600 }}>{insertedIds.length}개 항목이 이메일에 삽입 예정입니다.</span>
          <button onClick={()=>{setInsertedIds([]);window.__insertedExtras=[];}} style={{ marginLeft:'auto', fontSize:11, color:'#1E7F4E', background:'none', border:'none', cursor:'pointer', fontWeight:700 }}>전체 해제</button>
        </div>
      )}

      {/* Category tabs + 항목 추가 + 검색 */}
      <div style={{ display:'flex', gap:8, marginBottom:20, alignItems:'center', flexWrap:'wrap' }}>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, overflow:'hidden', flexShrink:0 }}>
          {cats.map(cat => (
            <button key={cat} onClick={()=>setActiveCat(cat)} style={{ padding:'8px 14px', border:'none', background:activeCat===cat?'#0D1B34':'transparent', color:activeCat===cat?'#C9A96E':'rgba(0,0,0,0.5)', fontSize:12, fontWeight:activeCat===cat?700:500, cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>{catLabels[cat]}</button>
          ))}
        </div>
        <button onClick={()=>setEditor({ id:'new'+Date.now(), cat:'ATTRACTION', name:'', desc:'', photos:[] })}
          style={{ background:'#0D1B34', color:'#C9A96E', border:'none', borderRadius:8, padding:'8px 16px', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>+ 항목 추가</button>
        <div style={{ display:'flex', background:'#fff', border:'1px solid #E8E3DB', borderRadius:8, padding:'0 12px', alignItems:'center', gap:8, flex:1, maxWidth:280 }}>
          <span style={{ color:'rgba(0,0,0,0.3)' }}>⌕</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="항목명, 설명, 위치 검색…"
            style={{ border:'none', outline:'none', fontSize:13, padding:'8px 0', fontFamily:'inherit', color:'#0D1B34', background:'transparent', width:'100%' }} />
        </div>
      </div>

      {/* Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:14 }}>
        {filtered.map(item => (
          <ExtraItemCard key={item.id} item={item}
            onEdit={setEditor}
            onDelete={handleDelete}
            onInsertToProposal={item=>setInsertModal(item)}
          />
        ))}
        {/* Add new card */}
        <div onClick={()=>setEditor({ id:'new'+Date.now(), cat:'ATTRACTION', name:'', desc:'', photos:[] })}
          style={{ border:'2px dashed #E8E3DB', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', minHeight:200, cursor:'pointer', color:'rgba(0,0,0,0.3)', fontSize:13, flexDirection:'column', gap:8, transition:'all 0.15s' }}
          onMouseEnter={e=>e.currentTarget.style.borderColor='#C9A96E'}
          onMouseLeave={e=>e.currentTarget.style.borderColor='#E8E3DB'}
        >
          <span style={{ fontSize:28 }}>+</span>
          <span>새 항목 추가</span>
        </div>
      </div>

      {editor && <ExtraItemEditor item={editor} onSave={handleSave} onClose={()=>setEditor(null)} />}
      {insertModal && <ProposalInsertModal item={insertModal} onClose={()=>setInsertModal(null)} />}
    </div>
  );
}

Object.assign(window, { ExtrasView, DEFAULT_EXTRAS, EXTRA_CAT_CONFIG: CAT_CONFIG, EXTRA_SCENE_LABELS });
if (!window.__extraItems || window.__extraItems.length === 0) window.__extraItems = DEFAULT_EXTRAS;
