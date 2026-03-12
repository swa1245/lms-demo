import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COLLEGE_NAME, COLLEGE_SHORT, COLLEGE_LOCATION, COLLEGE_TAGLINE } from '../data/indianData';
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, GraduationCap, ShieldCheck, BookOpen } from 'lucide-react';

const Login = () => {
  const [activeTab, setActiveTab] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const demoCredentials = {
    admin: { email: 'admin@clg.edu.in', password: 'admin123', icon: <ShieldCheck size={18} />, color: '#1a237e' },
    faculty: { email: 'rajesh@clg.edu.in', password: 'faculty123', icon: <BookOpen size={18} />, color: '#283593' },
    student: { email: 'aarav@clg.edu.in', password: 'student123', icon: <GraduationCap size={18} />, color: '#ff6d00' },
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 800));

    const result = login(email, password);
    if (result.success) {
      navigate(`/${result.user.role}`);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const fillDemo = () => {
    const creds = demoCredentials[activeTab];
    setEmail(creds.email);
    setPassword(creds.password);
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--bg)',
    }}>
      {/* Left Panel - Branding */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 50%, #0a1628 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px',
        position: 'relative',
        overflow: 'hidden',
      }} className="login-left-panel">
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(245,166,35,0.08)' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '250px', height: '250px', borderRadius: '50%', background: 'rgba(233,69,96,0.08)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '400px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)' }} />

        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, animation: 'fadeIn 0.8s ease' }}>
          {/* Ashoka Chakra Design */}
          <div style={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            border: '3px solid var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 30px',
            background: 'rgba(245,166,35,0.1)',
          }}>
            <GraduationCap size={48} color="var(--gold)" />
          </div>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'white', marginBottom: '8px', lineHeight: 1.2 }}>
            {COLLEGE_SHORT}
          </h1>
          <h2 style={{ fontSize: '1rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginBottom: '6px' }}>
            {COLLEGE_NAME}
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--gold)', fontWeight: 600, marginBottom: '20px' }}>
            {COLLEGE_TAGLINE}
          </p>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '20px',
            backdropFilter: 'blur(10px)',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} />
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
              Learning Management System
            </span>
          </div>

          <p style={{
            marginTop: '40px',
            fontSize: '0.78rem',
            color: 'rgba(255,255,255,0.4)',
            maxWidth: '300px',
          }}>
            📍 {COLLEGE_LOCATION}
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        animation: 'fadeIn 0.6s ease',
      }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>
            Welcome Back 👋
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '28px' }}>
            Login to your LMS account
          </p>

          {/* Role Tabs */}
          <div style={{
            display: 'flex',
            gap: '4px',
            marginBottom: '24px',
            background: 'var(--bg)',
            padding: '4px',
            borderRadius: '12px',
          }}>
            {Object.entries(demoCredentials).map(([role, { icon, color }]) => (
              <button
                key={role}
                onClick={() => { setActiveTab(role); setError(''); }}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '10px',
                  background: activeTab === role ? 'var(--white)' : 'transparent',
                  boxShadow: activeTab === role ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: activeTab === role ? color : 'var(--text-light)',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  textTransform: 'capitalize',
                }}
              >
                {icon}
                {role}
              </button>
            ))}
          </div>

          {/* Demo Credentials Box */}
          <div style={{
            padding: '14px 16px',
            background: `${demoCredentials[activeTab].color}08`,
            border: `1px solid ${demoCredentials[activeTab].color}20`,
            borderRadius: '12px',
            marginBottom: '20px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: demoCredentials[activeTab].color, textTransform: 'capitalize' }}>
                {activeTab} Demo Credentials
              </span>
              <button
                onClick={fillDemo}
                style={{
                  background: demoCredentials[activeTab].color,
                  color: 'white',
                  border: 'none',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Use These →
              </button>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
              📧 {demoCredentials[activeTab].email} &nbsp;|&nbsp; 🔑 {demoCredentials[activeTab].password}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 16px',
              background: '#fee2e2',
              border: '1px solid #fecaca',
              borderRadius: '10px',
              marginBottom: '16px',
              animation: 'fadeIn 0.3s ease',
            }}>
              <AlertCircle size={16} color="var(--danger)" />
              <span style={{ fontSize: '0.82rem', color: '#991b1b', fontWeight: 500 }}>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingLeft: '40px', paddingRight: '40px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-light)',
                    padding: 0,
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button onClick={() => window.alert("This feature is coming soon!")}
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                background: loading ? 'var(--text-light)' : 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '8px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {loading ? (
                <>
                  <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                  Logging in...
                </>
              ) : (
                'Login to Portal'
              )}
            </button>
          </form>

          {/* Footer */}
          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
              © 2025 {COLLEGE_SHORT} • All Rights Reserved
            </p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-light)', marginTop: '4px' }}>
              📍 {COLLEGE_LOCATION} • ☎ 0230-2422100
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .login-left-panel {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
