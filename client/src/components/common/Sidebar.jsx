import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import CollegeLogo from './CollegeLogo';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Users, FileText, UserCheck, Building2, BookOpen,
  CalendarCheck, CreditCard, BookMarked, Home, Bus, Briefcase,
  AlertCircle, Calendar, Bell, BarChart2, Database, LogOut, ChevronRight
} from 'lucide-react';

const Sidebar = ({ role = 'admin' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const adminNav = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Students', path: '/admin/students', icon: Users },
    { label: 'Admissions', path: '/admin/admissions', icon: FileText },
    { label: 'Faculty', path: '/admin/faculty', icon: UserCheck },
    { label: 'Departments', path: '/admin/departments', icon: Building2 },
    { label: 'Courses', path: '/admin/courses', icon: BookOpen },
    { label: 'Attendance', path: '/admin/attendance', icon: CalendarCheck },
    { label: 'Fees Management', path: '/admin/fees', icon: CreditCard },
    { label: 'Library', path: '/admin/library', icon: BookMarked },
    { label: 'Hostel', path: '/admin/hostel', icon: Home },
    { label: 'Transport', path: '/admin/transport', icon: Bus },
    { label: 'Placements', path: '/admin/placements', icon: Briefcase },
    { label: 'Complaints', path: '/admin/complaints', icon: AlertCircle },
    { label: 'Events', path: '/admin/events', icon: Calendar },
    { label: 'Notices', path: '/admin/notices', icon: Bell },
    { label: 'Reports', path: '/admin/reports', icon: BarChart2 },
    { label: 'Backup & Data', path: '/admin/backup', icon: Database }
  ];

  const facultyNav = [
    { label: 'Dashboard', path: '/faculty/dashboard', icon: LayoutDashboard },
    { label: 'Mark Attendance', path: '/faculty/attendance', icon: CalendarCheck },
    { label: 'Student Directory', path: '/faculty/students', icon: Users },
    { label: 'Announcements', path: '/faculty/announcements', icon: Bell },
    { label: 'My Profile', path: '/faculty/profile', icon: UserCheck }
  ];

  const studentNav = [
    { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', path: '/student/profile', icon: Users },
    { label: 'Digital ID Card', path: '/student/id-card', icon: FileText },
    { label: 'My Fees', path: '/student/fees', icon: CreditCard },
    { label: 'Attendance Log', path: '/student/attendance', icon: CalendarCheck },
    { label: 'Notices', path: '/student/notices', icon: Bell },
    { label: 'Submit Complaint', path: '/student/complaints', icon: AlertCircle }
  ];

  const navItems = role === 'admin' ? adminNav : role === 'faculty' ? facultyNav : studentNav;

  return (
    <aside style={{
      width: '260px',
      backgroundColor: '#ffffff',
      borderRight: '1px solid var(--border-color)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Top Header */}
      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <CollegeLogo height={38} showText={true} />
      </div>

      {/* User Info Badge */}
      <div style={{
        margin: '1rem',
        padding: '0.875rem',
        backgroundColor: '#f8fafc',
        borderRadius: '0.625rem',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--navy-900)' }}>
          {user ? user.fullName : 'System User'}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--primary-600)', textTransform: 'capitalize', fontWeight: 600 }}>
          {user ? `${user.role} Portal` : 'Portal'}
        </div>
      </div>

      {/* Menu Links */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '0 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 0.875rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--primary-700)' : 'var(--text-muted)',
                backgroundColor: isActive ? 'var(--primary-50)' : 'transparent',
                transition: 'all 0.15s ease'
              })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
              <ChevronRight size={14} style={{ opacity: 0.5 }} />
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Footer */}
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={handleLogout}
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'flex-start', color: '#ef4444' }}
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
