import React from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { Award, Shield, CheckCircle2, Users, BookOpen } from 'lucide-react';

const AboutPage = () => {
  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ backgroundColor: 'var(--navy-900)', color: '#ffffff', padding: '4rem 0 3rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: '#ffffff', fontSize: '2.5rem' }}>About Chanakya Institute of Technology</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Inspiring Innovation, Excellence in Technical & Management Education Since Foundation
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 1.5rem', flex: 1 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '1.875rem', marginBottom: '1rem', color: 'var(--navy-900)' }}>Institutional History & Legacy</h2>
              <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                Chanakya Institute of Technology (CIT) was established with a clear mandate to produce world-class engineers, software architects, and corporate leaders. Named after the legendary philosopher and strategist Chanakya, the institute embodies wisdom, strategic foresight, and technological mastery.
              </p>
              <p style={{ color: '#475569', lineHeight: 1.6 }}>
                Spanning across a 30-acre green knowledge campus, CIT offers premier AICTE-approved undergraduate B.Tech programs in 6 core engineering disciplines along with postgraduate MCA and MBA programs.
              </p>
            </div>

            <div style={{ borderRadius: '1rem', overflow: 'hidden', border: '3px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/college-campus.jpg" alt="Chanakya Institute of Technology Campus" style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            <div style={{ backgroundColor: '#f8fafc', padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
              <Award size={32} color="var(--primary-600)" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>NAAC A+ Accreditation</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>Recognized for exceptional teaching standards, faculty credentials, and research labs.</p>
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
              <BookOpen size={32} color="var(--primary-600)" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>AICTE & University Approved</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>All technical programs strictly adhere to statutory university guidelines and industry trends.</p>
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
              <Users size={32} color="var(--primary-600)" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>100% Active Placement Cell</h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>Strong industry tie-ups with top IT conglomerates and engineering multinationals.</p>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
