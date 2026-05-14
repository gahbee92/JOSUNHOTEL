
// ── Sticky Notes (Post-it style) — 모든 페이지/팝업 위에 떠 있는 메모 레이어

const STICKY_STORAGE_PREFIX = 'wjs.stickynotes.v1';
const stickyKeyFor = (view) => `${STICKY_STORAGE_PREFIX}.${view || 'default'}`;
const STICKY_ENABLED_KEY = 'wjs.stickynotes.enabled';
const STICKY_ENABLED_EVENT = 'wjs:stickynotes-enabled-changed';

function loadStickyEnabled() {
  try {
    return localStorage.getItem(STICKY_ENABLED_KEY) === '1';
  } catch (e) {
    return false;
  }
}

function setStickyEnabled(on) {
  try {
    localStorage.setItem(STICKY_ENABLED_KEY, on ? '1' : '0');
    window.dispatchEvent(new CustomEvent(STICKY_ENABLED_EVENT, { detail: { on } }));
  } catch (e) {}
}

const STICKY_PALETTE = [
  { bg: '#FFF59D', head: '#FFE082', text: '#5D4E1A' },  // yellow
  { bg: '#FFCDD2', head: '#FFAFB6', text: '#7A2E2E' },  // pink
  { bg: '#C8E6C9', head: '#A5D6A7', text: '#2E5732' },  // green
  { bg: '#BBDEFB', head: '#90CAF9', text: '#1F4978' },  // blue
  { bg: '#E1BEE7', head: '#CE93D8', text: '#4A2C5A' },  // purple
  { bg: '#FFE0B2', head: '#FFCC80', text: '#7A4F1A' },  // orange
];

function loadStickyNotes(view) {
  try {
    const raw = localStorage.getItem(stickyKeyFor(view));
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveStickyNotes(view, notes) {
  try {
    localStorage.setItem(stickyKeyFor(view), JSON.stringify(notes));
  } catch (e) {}
}

function StickyNote({ note, onChange, onRemove, onFocus }) {
  const palette = STICKY_PALETTE[note.colorIdx % STICKY_PALETTE.length];
  const dragRef = React.useRef(null);
  const [hover, setHover] = React.useState(false);

  const handleHeaderMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('[data-no-drag]')) return;
    e.preventDefault();
    onFocus(note.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = note.x;
    const origY = note.y;
    const move = (ev) => {
      const nx = Math.max(0, Math.min(window.innerWidth - 80, origX + (ev.clientX - startX)));
      const ny = Math.max(0, Math.min(window.innerHeight - 40, origY + (ev.clientY - startY)));
      onChange(note.id, { x: nx, y: ny });
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  };

  const handleResizeMouseDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    onFocus(note.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = note.w;
    const origH = note.h;
    const move = (ev) => {
      const nw = Math.max(160, origW + (ev.clientX - startX));
      const nh = Math.max(120, origH + (ev.clientY - startY));
      onChange(note.id, { w: nw, h: nh });
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  };

  return (
    <div
      ref={dragRef}
      onMouseDown={() => onFocus(note.id)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'fixed',
        left: note.x, top: note.y,
        width: note.w, height: note.h,
        background: palette.bg,
        boxShadow: '0 6px 18px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.12)',
        borderRadius: 3,
        zIndex: 9000 + (note.z || 0),
        display: 'flex', flexDirection: 'column',
        fontFamily: "'Noto Sans KR', sans-serif",
        transform: `rotate(${note.rot || 0}deg)`,
        transformOrigin: 'top left',
      }}
    >
      {/* Header (drag handle) */}
      <div
        onMouseDown={handleHeaderMouseDown}
        style={{
          height: 22,
          background: palette.head,
          cursor: 'grab',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 6px 0 8px',
          borderTopLeftRadius: 3, borderTopRightRadius: 3,
          userSelect: 'none',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', gap: 3 }}>
          {STICKY_PALETTE.map((p, i) => (
            <button
              key={i}
              data-no-drag
              onClick={(e) => { e.stopPropagation(); onChange(note.id, { colorIdx: i }); }}
              title="색상 변경"
              style={{
                width: 9, height: 9, borderRadius: '50%',
                background: p.bg,
                border: i === note.colorIdx % STICKY_PALETTE.length ? '1.5px solid rgba(0,0,0,0.45)' : '1px solid rgba(0,0,0,0.15)',
                cursor: 'pointer', padding: 0,
              }}
            />
          ))}
        </div>
        <button
          data-no-drag
          onClick={(e) => { e.stopPropagation(); onRemove(note.id); }}
          title="삭제"
          style={{
            border: 'none', background: 'transparent',
            color: palette.text, opacity: hover ? 0.85 : 0.4,
            cursor: 'pointer', fontSize: 13, lineHeight: 1,
            padding: '0 2px', fontWeight: 700,
          }}
        >✕</button>
      </div>

      {/* Body */}
      <textarea
        value={note.text}
        onChange={(e) => onChange(note.id, { text: e.target.value })}
        onFocus={() => onFocus(note.id)}
        placeholder="메모를 입력하세요…"
        spellCheck={false}
        style={{
          flex: 1,
          border: 'none',
          background: 'transparent',
          padding: '8px 10px',
          fontSize: 13,
          color: palette.text,
          fontFamily: "'Noto Sans KR', sans-serif",
          lineHeight: 1.55,
          resize: 'none',
          outline: 'none',
        }}
      />

      {/* Resize handle */}
      <div
        onMouseDown={handleResizeMouseDown}
        title="크기 조절"
        style={{
          position: 'absolute', right: 0, bottom: 0,
          width: 14, height: 14, cursor: 'nwse-resize',
          background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.25) 50%)',
          borderBottomRightRadius: 3,
        }}
      />
    </div>
  );
}

function StickyNotes({ view }) {
  const [enabled, setEnabled] = React.useState(() => loadStickyEnabled());
  const [notes, setNotes] = React.useState(() => loadStickyNotes(view));
  const [topZ, setTopZ] = React.useState(() => {
    const saved = loadStickyNotes(view);
    return saved.reduce((m, n) => Math.max(m, n.z || 0), 0);
  });
  const [collapsed, setCollapsed] = React.useState(false);

  React.useEffect(() => {
    const onChange = () => setEnabled(loadStickyEnabled());
    window.addEventListener(STICKY_ENABLED_EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(STICKY_ENABLED_EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  React.useEffect(() => {
    const next = loadStickyNotes(view);
    setNotes(next);
    setTopZ(next.reduce((m, n) => Math.max(m, n.z || 0), 0));
  }, [view]);

  React.useEffect(() => { saveStickyNotes(view, notes); }, [view, notes]);

  if (!enabled) return null;

  const updateNote = (id, patch) => {
    setNotes(arr => arr.map(n => n.id === id ? { ...n, ...patch } : n));
  };

  const removeNote = (id) => {
    setNotes(arr => arr.filter(n => n.id !== id));
  };

  const focusNote = (id) => {
    setTopZ(z => {
      const nz = z + 1;
      setNotes(arr => arr.map(n => n.id === id ? { ...n, z: nz } : n));
      return nz;
    });
  };

  const addNote = () => {
    const id = 'n_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const colorIdx = notes.length % STICKY_PALETTE.length;
    const offset = (notes.length % 6) * 18;
    const w = 220, h = 180;
    const x = Math.max(20, Math.min(window.innerWidth - w - 40, window.innerWidth - 320 + offset));
    const y = Math.max(20, Math.min(window.innerHeight - h - 40, 120 + offset));
    const rot = (Math.random() * 2 - 1).toFixed(2);
    const nz = topZ + 1;
    setTopZ(nz);
    setNotes(arr => [...arr, { id, x, y, w, h, text: '', colorIdx, rot: Number(rot), z: nz }]);
  };

  const clearAll = () => {
    if (notes.length === 0) return;
    if (window.confirm(`메모 ${notes.length}개를 모두 삭제하시겠습니까?`)) {
      setNotes([]);
    }
  };

  return (
    <React.Fragment>
      {notes.map(n => (
        <StickyNote
          key={n.id}
          note={n}
          onChange={updateNote}
          onRemove={removeNote}
          onFocus={focusNote}
        />
      ))}

      {/* Floating control */}
      <div style={{
        position: 'fixed',
        right: 18, bottom: 18,
        zIndex: 9999,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8,
        fontFamily: "'Noto Sans KR', sans-serif",
      }}>
        {!collapsed && (
          <div style={{
            background: '#fff',
            border: '1px solid #E8E3DB',
            borderRadius: 10,
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            padding: '8px 10px',
            display: 'flex', flexDirection: 'column', gap: 6,
            minWidth: 132,
          }}>
            <div style={{ fontSize: 10, color: 'rgba(0,0,0,0.45)', fontWeight: 700, letterSpacing: '0.06em', padding: '2px 4px' }}>
              MEMO · {notes.length} · {view || 'default'}
            </div>
            <button
              onClick={addNote}
              style={{
                background: '#FFE082', border: 'none', borderRadius: 6,
                padding: '7px 10px', fontSize: 12, fontWeight: 700,
                color: '#5D4E1A', cursor: 'pointer', textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >＋ 새 메모 추가</button>
            {notes.length > 0 && (
              <button
                onClick={clearAll}
                style={{
                  background: 'transparent', border: '1px solid #F0EDE8', borderRadius: 6,
                  padding: '5px 10px', fontSize: 11, fontWeight: 600,
                  color: 'rgba(192,57,43,0.85)', cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >전체 삭제</button>
            )}
          </div>
        )}
        <button
          onClick={() => setCollapsed(c => !c)}
          title={collapsed ? '메모 패널 열기' : '메모 패널 닫기'}
          style={{
            width: 44, height: 44, borderRadius: '50%',
            background: '#0D1B34', color: '#FFE082',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
            fontSize: 18, fontWeight: 700,
            fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >{collapsed ? '✎' : '✕'}</button>
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { StickyNotes, StickyNote, loadStickyEnabled, setStickyEnabled, STICKY_ENABLED_EVENT });
