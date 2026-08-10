import React from 'react';
import { Link } from 'react-router-dom';
import CollegeLogo from './CollegeLogo';
import { MapPin, Phone, Mail, Globe, Shield, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--navy-900)', color: '#94a3b8', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          
          {/* Col 1: Brand & Slogan */}
          <div>
            <CollegeLogo height={48} textStyle={{ color: '#ffffff' }} />
            <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
              Chanakya Institute of Technology is a premier engineering and technical institution committed to academic excellence, innovative research, and holistic student development.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
              <span className="badge badge-primary"><Shield size={12} /> AICTE Approved</span>
              <span className="badge badge-success"><Award size={12} /> NAAC A+ Grade</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '1.25rem' }}>Quick Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem' }}>
              <li><Link to="/" style={{ color: '#94a3b8' }}>Home Page</Link></li>
              <li><Link to="/about" style={{ color: '#94a3b8' }}>About Institution</Link></li>
              <li><Link to="/courses" style={{ color: '#94a3b8' }}>Academic Programs</Link></li>
              <li><Link to="/admissions" style={{ color: '#94a3b8' }}>Admission Form 2026</Link></li>
              <li><Link to="/login" style={{ color: '#94a3b8' }}>ERP Student/Faculty Portal</Link></li>
            </ul>
          </div>

          {/* Col 3: Popular Programs */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '1.25rem' }}>Academic Programs</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem' }}>
              <li>B.Tech Computer Science & Engineering</li>
              <li>B.Tech Information Technology</li>
              <li>B.Tech Electronics & Communication</li>
              <li>B.Tech Mechanical Engineering</li>
              <li>Master of Computer Applications (MCA)</li>
              <li>Master of Business Administration (MBA)</li>
            </ul>
          </div>

          {/* Col 4: Official Contact Info */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '1.25rem' }}>Contact Campus</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <MapPin size={18} color="var(--primary-500)" style={{ flexShrink: 0 }} />
                <span>Chanakya Institute of Technology, Knowledge Campus, Metro Ring Road, PIN 380001</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} color="var(--primary-500)" style={{ flexShrink: 0 }} />
                <span>+91 (079) 2766-8800 / 8801</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} color="var(--primary-500)" style={{ flexShrink: 0 }} />
                <span>info@cit.edu.in / admissions@cit.edu.in</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Globe size={18} color="var(--primary-500)" style={{ flexShrink: 0 }} />
                <span>www.cit.edu.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div style={{
          borderTop: '1px solid #1e293b',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8125rem'
        }}>
          <div>
            © {new Date().getFullYear()} Chanakya Institute of Technology. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Mandatory Disclosures</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
