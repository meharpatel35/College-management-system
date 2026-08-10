import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CollegeLogo from './CollegeLogo';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, LogIn, LayoutDashboard, UserPlus } from 'lucide-react';

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.role === 'faculty') return '/faculty/dashboard';
    return '/student/dashboard';
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
        
        {/* Brand Logo */}
        <Link to="/">
          <CollegeLogo height={44} />
        </Link>

        {/* Desktop Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-links">
          <Link to="/" style={{ fontWeight: 600, color: 'var(--navy-800)' }}>Home</Link>
          <Link to="/about" style={{ fontWeight: 600, color: 'var(--navy-800)' }}>About CIT</Link>
          <Link to="/courses" style={{ fontWeight: 600, color: 'var(--navy-800)' }}>Courses & Programs</Link>
          <Link to="/admissions" style={{ fontWeight: 600, color: 'var(--navy-800)' }}>Admissions 2026</Link>
          <Link to="/contact" style={{ fontWeight: 600, color: 'var(--navy-800)' }}>Contact Us</Link>
        </div>

        {/* Auth CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/admissions" className="btn btn-secondary" style={{ display: 'none', mdDisplay: 'inline-flex' }}>
            <UserPlus size={16} /> Apply Online
          </Link>

          {user ? (
            <button onClick={() => navigate(getDashboardPath())} className="btn btn-primary">
              <LayoutDashboard size={16} /> Dashboard ({user.role})
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary">
              <LogIn size={16} /> Student/Faculty Login
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Home</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>About CIT</Link>
          <Link to="/courses" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Courses & Programs</Link>
          <Link to="/admissions" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Admissions 2026</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
