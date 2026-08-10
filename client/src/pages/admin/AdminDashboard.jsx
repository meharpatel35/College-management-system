import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import StatCard from '../../components/common/StatCard';
import { dashboardService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  Users, UserCheck, Building2, BookOpen, Briefcase, FileText,
  Clock, CheckCircle2, XCircle, Activity, Calendar, Bell
} from 'lucide-react';

const AdminDashboard = () => {
  const { showError } = useToast();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentData, setRecentData] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getStatistics();
      setStats(res.statistics);
      setRecentData(res.recentData);
    } catch (err) {
      showError(err.message || 'Failed to load live dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        {/* Top Title Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Administrator Control Panel</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Real-time institution statistics calculated directly from MongoDB</p>
          </div>
          <button onClick={fetchDashboard} className="btn btn-secondary">
            🔄 Refresh Statistics
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>
            <div className="animate-spin" style={{ width: '32px', height: '32px', border: '3px solid #cbd5e1', borderTopColor: 'var(--primary-600)', borderRadius: '50%', margin: '0 auto 1rem auto' }} />
            Calculating real-time database analytics...
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Primary Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
              <StatCard title="Total Students" value={stats?.totalStudents} icon={Users} color="primary" subText="Enrolled active students" />
              <StatCard title="Total Faculty" value={stats?.totalFaculty} icon={UserCheck} color="success" subText="Teaching & research staff" />
              <StatCard title="Departments" value={stats?.totalDepartments} icon={Building2} color="purple" subText="Academic branches" />
              <StatCard title="Total Courses" value={stats?.totalCourses} icon={BookOpen} color="cyan" subText="Degree & diploma programs" />
              <StatCard title="Placement Drives" value={stats?.totalPlacements} icon={Briefcase} color="warning" subText="Recruitment drives" />
              <StatCard title="Active System Users" value={stats?.activeUsers} icon={Activity} color="success" subText="Verified logins" />
            </div>

            {/* Admission Funnel Statistics */}
            <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={20} color="var(--primary-600)" /> Admission Applications Overview
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <StatCard title="Total Applications" value={stats?.totalAdmissions} icon={FileText} color="primary" />
                <StatCard title="Pending Review" value={stats?.pendingAdmissions} icon={Clock} color="warning" />
                <StatCard title="Approved Admissions" value={stats?.approvedAdmissions} icon={CheckCircle2} color="success" />
                <StatCard title="Rejected Applications" value={stats?.rejectedAdmissions} icon={XCircle} color="danger" />
              </div>
            </div>

            {/* Recent Activity Tables */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
              
              {/* Recent Admissions */}
              <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={18} color="var(--primary-600)" /> Recent Admission Requests
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {recentData?.recentAdmissions?.length === 0 ? (
                    <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>No recent admissions.</span>
                  ) : (
                    recentData?.recentAdmissions?.map(a => (
                      <div key={a._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.875rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', fontSize: '0.84rem' }}>
                        <div>
                          <div style={{ fontWeight: 600 }}>{a.fullName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{a.course} • {a.applicationId}</div>
                        </div>
                        <span className={`badge ${a.status === 'Approved' ? 'badge-success' : a.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
                          {a.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Upcoming Events & Notices */}
              <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Bell size={18} color="var(--primary-600)" /> Published Announcements
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {recentData?.latestNotices?.length === 0 ? (
                    <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>No published notices.</span>
                  ) : (
                    recentData?.latestNotices?.map(n => (
                      <div key={n._id} style={{ padding: '0.65rem 0.875rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', fontSize: '0.84rem' }}>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{n.title}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem' }}>Target: {n.targetAudience} • {new Date(n.date).toLocaleDateString()}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;
