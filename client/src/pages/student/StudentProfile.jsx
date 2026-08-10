import React from 'react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin, GraduationCap } from 'lucide-react';

const StudentProfile = () => {
  const { user } = useAuth();
  const student = user?.linkedProfile || {};

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>My Student Profile</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Official academic enrollment details & personal records</p>
        </div>

        <div style={{ maxWidth: '700px', backgroundColor: '#ffffff', borderRadius: '0.875rem', padding: '2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.5rem' }}>
              {user?.fullName?.charAt(0) || 'S'}
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--navy-900)' }}>{user?.fullName}</h2>
              <div style={{ fontSize: '0.875rem', color: 'var(--primary-600)', fontWeight: 700 }}>
                NO: {student.enrollmentNumber || 'CIT-2026-001'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', fontSize: '0.875rem' }}>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>COURSE PROGRAM</span><strong>{student.course || 'B.Tech CSE'}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>BRANCH</span><strong>{student.branch || 'CSE'}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>GENDER / DOB</span><strong>{student.gender} ({student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'N/A'})</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>STUDENT MOBILE</span><strong>{student.mobileNumber || user?.phone}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>STUDENT EMAIL</span><strong>{user?.email}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>BLOOD GROUP</span><strong>{student.bloodGroup || 'O+'}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PARENT NAME</span><strong>{student.parentName}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PARENT MOBILE</span><strong>{student.parentMobileNumber}</strong></div>
            <div style={{ gridColumn: '1 / -1' }}><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PERMANENT ADDRESS</span><strong>{student.permanentAddress}</strong></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentProfile;
