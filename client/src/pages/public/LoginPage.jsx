import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CollegeLogo from '../../components/common/CollegeLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Eye, EyeOff, LogIn, Key, Shield, User } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const [loginIdentifier, setLoginIdentifier] = useState('admin@cit.edu.in');
  const [password, setPassword] = useState('Admin@123456');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleDemoFill = (emailVal, passVal) => {
    setLoginIdentifier(emailVal);
    setPassword(passVal);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(loginIdentifier, password);
      showSuccess(res.message || 'Login successful!');

      if (res.user.role === 'admin') navigate('/admin/dashboard');
      else if (res.user.role === 'faculty') navigate('/faculty/dashboard');
      else navigate('/student/dashboard');

    } catch (err) {
      showError(err.message || 'Login failed. Check email/phone and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        backgroundColor: '#ffffff',
        borderRadius: '1.25rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        width: '100%',
        maxWidth: '480px',
        overflow: 'hidden'
      }}>
        
        {/* Top Header with College Logo */}
        <div style={{
          backgroundColor: '#f8fafc',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <Link to="/">
            <CollegeLogo height={48} />
          </Link>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.75rem', fontWeight: 500 }}>
            Unified ERP Portal • Student, Faculty & Admin Sign In
          </p>
        </div>

        <div style={{ padding: '2rem 2.25rem' }}>
          
          {/* Fast Demo Credentials Preset Bar */}
          <div style={{
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: '0.625rem',
            padding: '0.75rem',
            marginBottom: '1.5rem',
            fontSize: '0.78125rem'
          }}>
            <div style={{ fontWeight: 700, color: '#1e40af', marginBottom: '0.35rem' }}>⚡ Quick Demo Accounts (Click to Autofill):</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={() => handleDemoFill('admin@cit.edu.in', 'Admin@123456')}
                style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid #93c5fd', background: '#fff', cursor: 'pointer', fontWeight: 600, color: '#1e40af' }}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('faculty.cse@cit.edu.in', 'Faculty@123456')}
                style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid #93c5fd', background: '#fff', cursor: 'pointer', fontWeight: 600, color: '#1e40af' }}
              >
                Faculty
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('student.cse@cit.edu.in', 'Student@123456')}
                style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid #93c5fd', background: '#fff', cursor: 'pointer', fontWeight: 600, color: '#1e40af' }}
              >
                Student
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* Email / Phone Input */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Email Address or Phone Number *
              </label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type="text"
                  required
                  placeholder="admin@cit.edu.in or 9876543210"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  style={{
                    width: '100%',
                    paddingLeft: '2.6rem',
                    paddingRight: '1rem',
                    paddingTop: '0.75rem',
                    paddingBottom: '0.75rem',
                    borderRadius: '0.5rem',
                    border: '1px solid var(--border-color)',
                    outline: 'none',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
            </div>

            {/* Password Input with Show/Hide Toggle */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Password *</label>
                <Link to="/forgot-password" style={{ fontSize: '0.8125rem', color: 'var(--primary-600)', fontWeight: 600 }}>
                  Forgot Password?
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <Key size={18} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    paddingLeft: '2.6rem',
                    paddingRight: '2.6rem',
                    paddingTop: '0.75rem',
                    paddingBottom: '0.75rem',
                    borderRadius: '0.5rem',
                    border: '1px solid var(--border-color)',
                    outline: 'none',
                    fontSize: '0.875rem'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ cursor: 'pointer', width: '16px', height: '16px' }}
              />
              <label htmlFor="remember" style={{ fontSize: '0.875rem', cursor: 'pointer', color: '#475569' }}>
                Remember my login credentials on this browser
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', marginTop: '0.5rem' }}
            >
              {loading ? 'Authenticating with MongoDB...' : 'Sign In to Portal'} <LogIn size={18} />
            </button>

          </form>

          <div style={{ textAlign: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', fontSize: '0.875rem', color: '#64748b' }}>
            New Student? <Link to="/admissions" style={{ fontWeight: 700 }}>Apply for Admission Online</Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
