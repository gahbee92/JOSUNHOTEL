// ── Main App
function App() {
  const [view, setView] = React.useState('dashboard');
  const defaults = /*EDITMODE-BEGIN*/{"accentColor":"#C9A96E","navWidth":220,"density":"comfortable"}/*EDITMODE-END*/;
  const [tweaks] = window.useTweaks ? window.useTweaks(defaults) : [defaults];
  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard onNavigate={setView} />;
      case 'proposals': return <ProposalList onNavigate={setView} />;
      case 'builder': return <ProposalBuilder />;
      case 'products': return <ProductsDB />;
      case 'customers': return <CustomersView />;
      case 'analytics': return <AnalyticsView />;
      case 'email': return <EmailSendView />;
      case 'extras': return <ExtrasView />;
      case 'quotation': return <QuotationView />;
      case 'admin': return <AdminPage />;
      case 'profile': return <ProfilePage onNavigate={setView} />;
      default: return <Dashboard onNavigate={setView} />;
    }
  };
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'Noto Sans KR', sans-serif" }}>
      <Sidebar current={view} onChange={setView} />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {renderView()}
      </div>
      <TweaksPanel>
        <TweakSection label="테마" />
        <TweakColor label="액센트 컬러" value={tweaks.accentColor} onChange={v => {}} />
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);