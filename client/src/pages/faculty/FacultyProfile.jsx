import React from 'react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { UserCheck, Mail, Phone, MapPin, Award } from 'lucide-react';

const FacultyProfile = () => {
  const { user } = useAuth();
  const profile = user?.linkedProfile || {};

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="faculty" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Faculty Profile</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage your academic background and contact information</p>
        </div>

        <div style={{ maxWidth: '650px', backgroundColor: '#ffffff', borderRadius: '0.875rem', padding: '2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.5rem' }}>
              {user?.fullName?.charAt(0) || 'F'}
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--navy-900)' }}>{user?.fullName}</h2>
              <div style={{ fontSize: '0.875rem', color: 'var(--primary-600)', fontWeight: 600 }}>{profile.designation} • {profile.department}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', fontSize: '0.875rem' }}>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>QUALIFICATION</span><strong>{profile.qualification || 'Ph.D.'}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>TEACHING EXPERIENCE</span><strong>{profile.experience || '8 Years'}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PHONE NUMBER</span><strong>{profile.phoneNumber || user?.phone}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>OFFICIAL EMAIL</span><strong>{user?.email}</strong></div>
            <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>OFFICE ROOM</span><strong>{profile.officeLocation || 'Block A'}</strong></div>
            <div style={{ gridColumn: '1 / -1' }}><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>SPECIALIZATION</span><strong>{profile.specialization || 'Computer Science'}</strong></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FacultyProfile;
