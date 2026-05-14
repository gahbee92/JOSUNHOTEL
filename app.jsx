
// ── Main App

function App() {
  const [history, setHistory] = React.useState([window.__INITIAL_VIEW__ || 'dashboard']);
  const [idx, setIdx] = React.useState(0);
  const view = history[idx];
  const canBack = idx > 0;
  const canForward = idx < history.length - 1;

  const navigate = (v) => {
    if (!v || v === view) return;
    const next = [...history.slice(0, idx + 1), v];
    setHistory(next);
    setIdx(next.length - 1);
  };
  const goBack = () => { if (canBack) setIdx(i => i - 1); };
  const goForward = () => { if (canForward) setIdx(i => i + 1); };

  const defaults = /*EDITMODE-BEGIN*/{"accentColor":"#C9A96E","navWidth":220,"density":"comfortable"}/*EDITMODE-END*/;
  const [tweaks] = window.useTweaks ? window.useTweaks(defaults) : [defaults];

  const renderView = () => {
    switch (view) {
      case 'dashboard':  return <Dashboard onNavigate={navigate} />;
      case 'proposals':  return <ProposalList onNavigate={navigate} />;
      case 'builder':    return <ProposalBuilder />;
      case 'products':   return <ProductsDB />;
      case 'customers':  return <CustomersView />;
      case 'analytics':  return <AnalyticsView onNavigate={navigate} />;
      case 'email':      return <EmailSendView />;
      case 'extras':     return <ExtrasView />;
      case 'quotation':  return <QuotationView />;
      case 'admin':      return <AdminPage />;
      case 'profile':    return <ProfilePage onNavigate={navigate} />;
      default:           return <Dashboard onNavigate={navigate} />;
    }
  };

  const navBtnStyle = (enabled) => ({
    width: 24, height: 24, borderRadius: '50%',
    border: '1px solid #E8E3DB',
    background: enabled ? '#fff' : '#F5F3EF',
    color: enabled ? '#0D1B34' : 'rgba(0,0,0,0.25)',
    fontSize: 13, fontFamily: 'inherit', lineHeight: 1,
    cursor: enabled ? 'pointer' : 'not-allowed',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: enabled ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
    transition: 'all 0.15s', padding: 0,
  });

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'Noto Sans KR', sans-serif" }}>
      <Sidebar current={view} onChange={navigate} />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        {renderView()}
        {/* History navigation (top-right of content area) */}
        <div style={{ position: 'absolute', top: 16, right: 36, display: 'flex', gap: 4, zIndex: 50 }}>
          <button onClick={goBack} disabled={!canBack} title="이전 페이지" style={navBtnStyle(canBack)}>‹</button>
          <button onClick={goForward} disabled={!canForward} title="다음 페이지" style={navBtnStyle(canForward)}>›</button>
        </div>
      </div>
      <TweaksPanel>
        <TweakSection label="테마" />
        <TweakColor label="액센트 컬러" value={tweaks.accentColor} onChange={v => {}} />
      </TweaksPanel>
      <StickyNotes view={view} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
