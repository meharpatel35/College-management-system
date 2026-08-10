import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import StatCard from '../../components/common/StatCard';
import { useAuth } from '../../context/AuthContext';
import { Users, CalendarCheck, Bell, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const FacultyDashboard = () => {
  const { user } = useAuth();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="faculty" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Welcome, {user?.fullName || 'Prof. Faculty'}</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Faculty Academic Portal • Chanakya Institute of Technology</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <StatCard title="My Department" value={user?.linkedProfile?.department || 'Computer Science'} icon={BookOpen} color="primary" />
          <StatCard title="Designation" value={user?.linkedProfile?.designation || 'Associate Professor'} icon={Users} color="success" />
          <StatCard title="Office Room" value={user?.linkedProfile?.officeLocation || 'Block A 304'} icon={CalendarCheck} color="warning" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>Mark Subject Attendance</h3>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Select your subject class, date, and mark Present/Absent status for enrolled students.
            </p>
            <Link to="/faculty/attendance" className="btn btn-primary">
              <CalendarCheck size={18} /> Open Attendance Portal
            </Link>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>Publish Class Announcement</h3>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Broadcast exam alerts, assignment notes, or syllabus notices to students.
            </p>
            <Link to="/faculty/announcements" className="btn btn-secondary">
              <Bell size={18} /> Publish Announcement
            </Link>
          </div>

        </div>

      </main>
    </div>
  );
};

export default FacultyDashboard;
