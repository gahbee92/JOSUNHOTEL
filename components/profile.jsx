function ProfilePage({ onNavigate }) {
  const [form, setForm] = React.useState({
    name: '김조선',
    nameEn: 'Kim Jo-Sun',
    title: 'Sales Manager',
    department: '영업팀',
    email: 'jokim@westin-josun.com',
    phone: '02-1234-5678',
    mobile: '010-9876-5432',
    extension: '2031',
    signature: '감사합니다.\n김조선 드림\n더 웨스틴 조선 서울 영업팀',
  });
  const [saved, setSaved] = React.useState(false);
  const [passwordForm, setPasswordForm] = React.useState({ current: '', next: '', confirm: '' });
  const [pwMsg, setPwMsg] = React.useState('');

  const accent = '#C9A96E';
  const cardStyle = { background: '#fff', borderRadius: 12, border: '1px solid #e8e3da', padding: '28px 32px', marginBottom: 24 };
  const labelStyle = { fontSize: 11, fontWeight: 700, color: '#888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6, display: 'block' };
  const inputStyle = { width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', color: '#1a1a1a', background: '#fafaf8', outline: 'none', boxSizing: 'border-box' };
  const rowStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 };

  const handleChange = (field, value) => { setForm(prev => ({ ...prev, [field]: value })); setSaved(false); };
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };
  const handlePwChange = () => {
    if (!passwordForm.current) { setPwMsg('현재 비밀번호를 입력해주세요.'); return; }
    if (!passwordForm.next) { setPwMsg('새 비밀번호를 입력해주세요.'); return; }
    if (passwordForm.next !== passwordForm.confirm) { setPwMsg('새 비밀번호가 일치하지 않습니다.'); return; }
    setPwMsg('비밀번호가 변경되었습니다.'); setPasswordForm({ current: '', next: '', confirm: '' });
    setTimeout(() => setPwMsg(''), 3000);
  };

  return (
    <div style={{ flex: 1, overflow: 'auto', background: '#f5f3ef', padding: '32px 36px' }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <button onClick={() => onNavigate('dashboard')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: 20, padding: 0, lineHeight: 1 }}>←</button>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', margin: 0 }}>개인정보 수정</h1>
        </div>
        <p style={{ fontSize: 13, color: '#888', margin: 0, marginLeft: 36 }}>계정 정보 및 프로필을 관리하세요</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24, alignItems: 'start' }}>
        <div style={{ ...cardStyle, textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #C9A96E, #8B6914)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: '#fff', fontWeight: 700, margin: '0 auto 16px' }}>김</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 4 }}>{form.name}</div>
          <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>{form.title}</div>
          <div style={{ fontSize: 12, color: '#bbb', marginBottom: 20 }}>{form.department}</div>
          <div style={{ borderTop: '1px solid #f0ece4', paddingTop: 20 }}>
            <div style={{ fontSize: 11, color: '#bbb', marginBottom: 12, letterSpacing: '0.06em', fontWeight: 600 }}>연락처</div>
            {[['이메일', 'email'], ['휴대폰', 'mobile'], ['내선', 'extension']].map(([lbl, key]) => (
              <div key={key} style={{ fontSize: 12, color: '#666', marginBottom: 8, textAlign: 'left' }}>
                <span style={{ color: '#aaa', display: 'inline-block', width: 48, fontSize: 11 }}>{lbl}</span>
                <span>{form[key]}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={cardStyle}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 24px', paddingBottom: 14, borderBottom: '1px solid #f0ece4' }}>기본 정보</h2>
            <div style={rowStyle}>
              <div><label style={labelStyle}>이름 (한글)</label><input style={inputStyle} value={form.name} onChange={e => handleChange('name', e.target.value)} /></div>
              <div><label style={labelStyle}>이름 (영문)</label><input style={inputStyle} value={form.nameEn} onChange={e => handleChange('nameEn', e.target.value)} /></div>
            </div>
            <div style={rowStyle}>
              <div><label style={labelStyle}>직책</label><input style={inputStyle} value={form.title} onChange={e => handleChange('title', e.target.value)} /></div>
              <div><label style={labelStyle}>부서</label><input style={inputStyle} value={form.department} onChange={e => handleChange('department', e.target.value)} /></div>
            </div>
          </div>

          <div style={cardStyle}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 24px', paddingBottom: 14, borderBottom: '1px solid #f0ece4' }}>연락처 정보</h2>
            <div style={{ marginBottom: 20 }}><label style={labelStyle}>이메일 주소</label><input style={inputStyle} type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} /></div>
            <div style={rowStyle}>
              <div><label style={labelStyle}>사무실 전화</label><input style={inputStyle} value={form.phone} onChange={e => handleChange('phone', e.target.value)} /></div>
              <div><label style={labelStyle}>내선 번호</label><input style={inputStyle} value={form.extension} onChange={e => handleChange('extension', e.target.value)} /></div>
            </div>
            <div><label style={labelStyle}>휴대폰</label><input style={inputStyle} value={form.mobile} onChange={e => handleChange('mobile', e.target.value)} /></div>
          </div>

          <div style={cardStyle}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 24px', paddingBottom: 14, borderBottom: '1px solid #f0ece4' }}>이메일 서명</h2>
            <label style={labelStyle}>서명 내용</label>
            <textarea style={{ ...inputStyle, height: 90, resize: 'vertical', lineHeight: 1.7 }} value={form.signature} onChange={e => handleChange('signature', e.target.value)} />
            <div style={{ marginTop: 10, padding: '12px 16px', background: '#fafaf8', border: '1px dashed #ddd', borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: '#aaa', marginBottom: 6, fontWeight: 600, letterSpacing: '0.06em' }}>미리보기</div>
              <div style={{ fontSize: 12, color: '#555', whiteSpace: 'pre-line', lineHeight: 1.8 }}>{form.signature}</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
            <button onClick={handleSave} style={{ padding: '12px 32px', background: saved ? '#4caf50' : accent, color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.3s' }}>
              {saved ? '✓ 저장되었습니다' : '변경사항 저장'}
            </button>
          </div>

          <div style={cardStyle}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 24px', paddingBottom: 14, borderBottom: '1px solid #f0ece4' }}>비밀번호 변경</h2>
            <div style={{ marginBottom: 16 }}><label style={labelStyle}>현재 비밀번호</label><input style={inputStyle} type="password" placeholder="현재 비밀번호 입력" value={passwordForm.current} onChange={e => setPasswordForm(p => ({ ...p, current: e.target.value }))} /></div>
            <div style={rowStyle}>
              <div><label style={labelStyle}>새 비밀번호</label><input style={inputStyle} type="password" placeholder="새 비밀번호 입력" value={passwordForm.next} onChange={e => setPasswordForm(p => ({ ...p, next: e.target.value }))} /></div>
              <div><label style={labelStyle}>새 비밀번호 확인</label><input style={inputStyle} type="password" placeholder="새 비밀번호 재입력" value={passwordForm.confirm} onChange={e => setPasswordForm(p => ({ ...p, confirm: e.target.value }))} /></div>
            </div>
            {pwMsg && (
              <div style={{ padding: '10px 14px', borderRadius: 8, background: pwMsg.includes('변경되었습니다') ? '#e8f5e9' : '#fff3e0', color: pwMsg.includes('변경되었습니다') ? '#2e7d32' : '#e65100', fontSize: 12, marginBottom: 16 }}>
                {pwMsg}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={handlePwChange} style={{ padding: '10px 24px', background: '#333', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                비밀번호 변경
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { ProfilePage });