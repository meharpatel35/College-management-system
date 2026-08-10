import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import CollegeLogo from '../../components/common/CollegeLogo';
import { useToast } from '../../context/ToastContext';
import { contactService, dashboardService, noticeService, eventService } from '../../services/api';
import {
  GraduationCap, BookOpen, Award, Users, Shield, ArrowRight,
  Send, Calendar, Bell, CheckCircle2, ChevronRight, Briefcase, Trophy
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const [stats, setStats] = useState({
    totalStudents: 1450,
    totalFaculty: 85,
    placementPercentage: '96.4%',
    highestPackage: '42 LPA',
    averagePackage: '8.5 LPA',
    companiesVisited: 120
  });

  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);

  useEffect(() => {
    // Load live statistics from backend
    dashboardService.getStatistics().then((res) => {
      if (res.statistics) {
        setStats(prev => ({
          ...prev,
          totalStudents: res.statistics.totalStudents || 1450,
          totalFaculty: res.statistics.totalFaculty || 85
        }));
      }
      if (res.recentData) {
        setNotices(res.recentData.latestNotices || []);
        setEvents(res.recentData.upcomingEvents || []);
      }
    }).catch(err => console.log('Dashboard fetch error:', err));
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    try {
      const res = await contactService.submit(contactForm);
      showSuccess(res.message || 'Message sent successfully!');
      setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      showError(err.message || 'Failed to submit contact message');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
        color: '#ffffff',
        overflow: 'hidden'
      }}>
        {/* Background Image Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("/images/college-campus.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.25,
          zIndex: 1
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '3rem', paddingBottom: '3rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', fontSize: '0.8125rem', fontWeight: 600, color: '#60a5fa', marginBottom: '1.5rem' }}>
                <Award size={16} /> NAAC A+ Accredited Technical Campus
              </div>

              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#ffffff', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                CHANAKYA INSTITUTE OF TECHNOLOGY
              </h1>

              <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#93c5fd', marginBottom: '1rem' }}>
                "Empowering Minds, Shaping Innovations, Building Leaders of Tomorrow"
              </p>

              <p style={{ fontSize: '1rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '580px' }}>
                Welcome to Chanakya Institute of Technology. A premier center of academic excellence offering AICTE-approved undergraduate and postgraduate programs in Engineering, Computer Applications, and Management.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/admissions" className="btn btn-primary" style={{ padding: '0.875rem 1.75rem', fontSize: '1rem' }}>
                  Apply for Admission 2026 <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-secondary" style={{ padding: '0.875rem 1.75rem', fontSize: '1rem', background: 'rgba(255,255,255,0.9)', color: 'var(--navy-900)' }}>
                  ERP Login Portal
                </Link>
                <Link to="/courses" className="btn" style={{ padding: '0.875rem 1.5rem', fontSize: '1rem', color: '#ffffff', border: '1px solid rgba(255,255,255,0.3)' }}>
                  Explore Courses
                </Link>
              </div>
            </div>

            {/* Hero Image Card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '1.25rem',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                border: '4px solid rgba(255,255,255,0.2)',
                backgroundColor: '#0f172a'
              }}>
                <img
                  src="/images/college-campus.jpg"
                  alt="Chanakya Institute of Technology Campus"
                  style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Floating Stat Badge */}
              <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '20px',
                backgroundColor: '#ffffff',
                color: 'var(--navy-900)',
                padding: '1rem 1.5rem',
                borderRadius: '0.875rem',
                boxShadow: 'var(--shadow-xl)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Trophy size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>{stats.placementPercentage}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Campus Placement Record</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* STATS HIGHLIGHT BAR */}
      <section style={{ backgroundColor: 'var(--navy-900)', padding: '2.5rem 0', color: '#ffffff', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#60a5fa' }}>{stats.totalStudents}+</div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.25rem' }}>Enrolled Students</div>
            </div>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#34d399' }}>{stats.totalFaculty}+</div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.25rem' }}>Expert Faculty</div>
            </div>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#fbbf24' }}>{stats.highestPackage}</div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.25rem' }}>Highest Salary Package</div>
            </div>
            <div>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#f472b6' }}>{stats.companiesVisited}+</div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.25rem' }}>Recruiting Companies</div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT COLLEGE & VISION / MISSION */}
      <section style={{ padding: '5rem 0', backgroundColor: '#f8fafc' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3.5rem auto' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--primary-600)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              About Chanakya Institute of Technology
            </span>
            <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', color: 'var(--navy-900)' }}>
              Pioneering Technological & Management Education
            </h2>
            <p style={{ color: '#64748b', marginTop: '1rem', lineHeight: 1.6 }}>
              Established with a vision to nurture world-class engineers, computer scientists, and business leaders, Chanakya Institute of Technology combines modern infrastructure with rigorous academic standards.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            
            {/* Vision Card */}
            <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Award size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>OUR VISION</h3>
              <p style={{ color: '#64748b', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                To emerge as a premier global technological institute fostering groundbreaking research, ethical leadership, and sustainable innovation for national and international development.
              </p>
            </div>

            {/* Mission Card */}
            <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', backgroundColor: '#d1fae5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Shield size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>OUR MISSION</h3>
              <ul style={{ color: '#64748b', fontSize: '0.9375rem', lineHeight: 1.6, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>Deliver state-of-the-art curriculum aligned with industry requirements.</li>
                <li>Foster an environment of hands-on research and entrepreneurial mindset.</li>
                <li>Ensure 100% career placement assistance with top global recruiters.</li>
              </ul>
            </div>

            {/* Why Choose Us */}
            <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <CheckCircle2 size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>WHY CHOOSE CIT?</h3>
              <ul style={{ color: '#64748b', fontSize: '0.9375rem', lineHeight: 1.6, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="#10b981" /> 100% Industry-Integrated Labs</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="#10b981" /> Ph.D. Qualified Faculty Members</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="#10b981" /> Active Placement Cell & Internships</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="#10b981" /> Modern ERP Portal for Students</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* CAMPUS HIGHLIGHTS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.25rem', color: 'var(--navy-900)' }}>World-Class Campus Infrastructure</h2>
            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Designed to inspire innovation, learning, and holistic development</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {[
              { title: 'High-Tech Laboratories', desc: 'Advanced AI, Robotics, Embedded Systems and CAD/CAM research centers.', icon: BookOpen },
              { title: 'Central Digital Library', desc: 'Over 50,000+ volumes, IEEE journals, and e-learning digital portals.', icon: GraduationCap },
              { title: 'Smart Classrooms', desc: 'Air-conditioned digital audio-visual classrooms and seminar halls.', icon: Users },
              { title: 'Sports & Student Activity', desc: 'Indoor sports complex, football grounds, and cultural auditoriums.', icon: Trophy }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} style={{
                  padding: '1.75rem',
                  borderRadius: '0.875rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid var(--border-color)',
                  transition: 'transform 0.2s ease'
                }}>
                  <Icon size={32} color="var(--primary-600)" style={{ marginBottom: '1rem' }} />
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LATEST NOTICES & UPCOMING EVENTS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
            
            {/* Notices Column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Bell size={22} color="var(--primary-600)" /> Official Announcements
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {notices.length === 0 ? (
                  <p style={{ color: '#64748b', fontSize: '0.875rem' }}>No active announcements at the moment.</p>
                ) : (
                  notices.map((n) => (
                    <div key={n._id} style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)' }}>
                      <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>{n.category}</span>
                      <h4 style={{ fontSize: '1rem', color: 'var(--navy-900)', marginBottom: '0.35rem' }}>{n.title}</h4>
                      <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.4 }}>{n.content}</p>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.5rem' }}>Published on: {new Date(n.date).toLocaleDateString()}</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming Events Column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={22} color="var(--primary-600)" /> Campus Events
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {events.length === 0 ? (
                  <p style={{ color: '#64748b', fontSize: '0.875rem' }}>No upcoming events scheduled.</p>
                ) : (
                  events.map((e) => (
                    <div key={e._id} style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
                      <div style={{ backgroundColor: 'var(--primary-50)', color: 'var(--primary-700)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center', minWidth: '60px', height: 'fit-content' }}>
                        <div style={{ fontWeight: 800, fontSize: '1.25rem', lineHeight: 1 }}>{new Date(e.date).getDate()}</div>
                        <div style={{ fontSize: '0.675rem', textTransform: 'uppercase', fontWeight: 700 }}>{new Date(e.date).toLocaleString('default', { month: 'short' })}</div>
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1rem', color: 'var(--navy-900)' }}>{e.title}</h4>
                        <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '0.25rem' }}>{e.description}</p>
                        <div style={{ fontSize: '0.75rem', color: 'var(--primary-600)', marginTop: '0.35rem', fontWeight: 600 }}>📍 {e.location}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WORKING CONTACT FORM SECTION */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }} id="contact">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#f8fafc', padding: '3rem', borderRadius: '1.25rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', color: 'var(--navy-900)' }}>Get In Touch with CIT Admissions</h2>
              <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Have questions regarding admissions, courses, or campus visits? Fill out the form below.</p>
            </div>

            <form onSubmit={handleContactSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. ramesh@example.com"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. B.Tech CSE Admission Query"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Your Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Enter details of your inquiry..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '0.5rem' }}>
                <button type="submit" disabled={contactSubmitting} className="btn btn-primary" style={{ padding: '0.875rem 2.5rem', fontSize: '1rem' }}>
                  {contactSubmitting ? 'Sending Message...' : 'Send Message'} <Send size={18} />
                </button>
              </div>

            </form>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
