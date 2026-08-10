import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { courseService } from '../../services/api';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService.getAll().then(res => setCourses(res.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ backgroundColor: 'var(--navy-900)', color: '#ffffff', padding: '4rem 0 3rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: '#ffffff', fontSize: '2.5rem' }}>Academic Courses & Degree Programs</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Industry-integrated 4-Year B.Tech & 2-Year PG Programs
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 1.5rem', flex: 1 }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>Loading courses...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {courses.map(c => (
              <div key={c._id} style={{ backgroundColor: '#f8fafc', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className={`badge ${c.level === 'Engineering' ? 'badge-primary' : 'badge-warning'}`} style={{ marginBottom: '0.75rem' }}>{c.level}</span>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--navy-900)', marginBottom: '0.5rem' }}>{c.courseName}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1rem' }}>{c.description}</p>
                  
                  <div style={{ fontSize: '0.8125rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1.5rem' }}>
                    <div><strong>Duration:</strong> {c.duration}</div>
                    <div><strong>Eligibility:</strong> {c.eligibility}</div>
                    <div><strong>Annual Intake:</strong> {c.intake} Seats</div>
                    <div><strong>Annual Fee:</strong> ₹{(c.totalFeePerYear || 75000).toLocaleString()}</div>
                  </div>
                </div>

                <Link to="/admissions" className="btn btn-primary" style={{ width: '100%' }}>
                  Apply for {c.courseCode} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CoursesPage;
