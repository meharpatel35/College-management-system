import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import StatCard from '../../components/common/StatCard';
import { useAuth } from '../../context/AuthContext';
import { feeService, attendanceService } from '../../services/api';
import { CreditCard, CalendarCheck, FileText, Bell, AlertCircle, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [fee, setFee] = useState(null);
  const [attendanceSummary, setAttendanceSummary] = useState(null);

  useEffect(() => {
    feeService.getMyFee().then(res => setFee(res.data)).catch(() => {});
    attendanceService.getMyAttendance().then(res => setAttendanceSummary(res.summary)).catch(() => {});
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Welcome, {user?.fullName || 'Student'}</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Student ERP Portal • Chanakya Institute of Technology</p>
        </div>

        {/* Top Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <StatCard title="Enrollment No" value={user?.linkedProfile?.enrollmentNumber || 'CIT-2026-001'} icon={FileText} color="primary" />
          <StatCard title="Attendance Rate" value={`${attendanceSummary?.percentage || '100'}%`} icon={CalendarCheck} color="success" />
          <StatCard title="Pending Fees" value={`₹${fee?.pendingAmount?.toLocaleString() || '0'}`} icon={CreditCard} color={fee?.pendingAmount > 0 ? 'danger' : 'success'} />
        </div>

        {/* Quick Navigation Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          
          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={20} color="var(--primary-600)" /> Digital Student ID Card
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Download official PDF Identity Card with QR code verification.
            </p>
            <Link to="/student/id-card" className="btn btn-primary" style={{ width: '100%' }}>
              <Download size={16} /> View & Download ID Card
            </Link>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} color="var(--primary-600)" /> Tuition Fees & Dues
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Check pending balances, payment history and receipt downloads.
            </p>
            <Link to="/student/fees" className="btn btn-secondary" style={{ width: '100%' }}>
              Manage Fees & Payments
            </Link>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={20} color="var(--primary-600)" /> Grievance & Complaints
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Submit queries or complaints to administration and track status.
            </p>
            <Link to="/student/complaints" className="btn btn-secondary" style={{ width: '100%' }}>
              Submit Grievance
            </Link>
          </div>

        </div>

      </main>
    </div>
  );
};

export default StudentDashboard;
