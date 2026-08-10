import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import Home from '../pages/public/Home';
import AboutPage from '../pages/public/AboutPage';
import CoursesPage from '../pages/public/CoursesPage';
import AdmissionsPage from '../pages/public/AdmissionsPage';
import ContactPage from '../pages/public/ContactPage';
import LoginPage from '../pages/public/LoginPage';
import ForgotPasswordPage from '../pages/public/ForgotPasswordPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import StudentManagement from '../pages/admin/StudentManagement';
import AdmissionManagement from '../pages/admin/AdmissionManagement';
import FacultyManagement from '../pages/admin/FacultyManagement';
import CourseManagement from '../pages/admin/CourseManagement';
import DepartmentManagement from '../pages/admin/DepartmentManagement';
import AttendanceManagement from '../pages/admin/AttendanceManagement';
import FeeManagement from '../pages/admin/FeeManagement';
import LibraryManagement from '../pages/admin/LibraryManagement';
import HostelManagement from '../pages/admin/HostelManagement';
import TransportManagement from '../pages/admin/TransportManagement';
import PlacementManagement from '../pages/admin/PlacementManagement';
import ComplaintManagement from '../pages/admin/ComplaintManagement';
import NoticeManagement from '../pages/admin/NoticeManagement';
import EventManagement from '../pages/admin/EventManagement';
import ReportsPage from '../pages/admin/ReportsPage';
import BackupPage from '../pages/admin/BackupPage';

// Faculty Pages
import FacultyDashboard from '../pages/faculty/FacultyDashboard';
import FacultyAttendance from '../pages/faculty/FacultyAttendance';
import FacultyStudents from '../pages/faculty/FacultyStudents';
import FacultyAnnouncements from '../pages/faculty/FacultyAnnouncements';
import FacultyProfile from '../pages/faculty/FacultyProfile';

// Student Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import StudentProfile from '../pages/student/StudentProfile';
import StudentIDCardPage from '../pages/student/StudentIDCardPage';
import StudentFeesPage from '../pages/student/StudentFeesPage';
import StudentAttendancePage from '../pages/student/StudentAttendancePage';
import StudentNoticesPage from '../pages/student/StudentNoticesPage';
import StudentComplaintsPage from '../pages/student/StudentComplaintsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/admissions" element={<AdmissionsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected Admin Routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/students" element={<ProtectedRoute allowedRoles={['admin']}><StudentManagement /></ProtectedRoute>} />
      <Route path="/admin/admissions" element={<ProtectedRoute allowedRoles={['admin']}><AdmissionManagement /></ProtectedRoute>} />
      <Route path="/admin/faculty" element={<ProtectedRoute allowedRoles={['admin']}><FacultyManagement /></ProtectedRoute>} />
      <Route path="/admin/courses" element={<ProtectedRoute allowedRoles={['admin']}><CourseManagement /></ProtectedRoute>} />
      <Route path="/admin/departments" element={<ProtectedRoute allowedRoles={['admin']}><DepartmentManagement /></ProtectedRoute>} />
      <Route path="/admin/attendance" element={<ProtectedRoute allowedRoles={['admin', 'faculty']}><AttendanceManagement /></ProtectedRoute>} />
      <Route path="/admin/fees" element={<ProtectedRoute allowedRoles={['admin']}><FeeManagement /></ProtectedRoute>} />
      <Route path="/admin/library" element={<ProtectedRoute allowedRoles={['admin']}><LibraryManagement /></ProtectedRoute>} />
      <Route path="/admin/hostel" element={<ProtectedRoute allowedRoles={['admin']}><HostelManagement /></ProtectedRoute>} />
      <Route path="/admin/transport" element={<ProtectedRoute allowedRoles={['admin']}><TransportManagement /></ProtectedRoute>} />
      <Route path="/admin/placements" element={<ProtectedRoute allowedRoles={['admin']}><PlacementManagement /></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['admin']}><ComplaintManagement /></ProtectedRoute>} />
      <Route path="/admin/notices" element={<ProtectedRoute allowedRoles={['admin']}><NoticeManagement /></ProtectedRoute>} />
      <Route path="/admin/events" element={<ProtectedRoute allowedRoles={['admin']}><EventManagement /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><ReportsPage /></ProtectedRoute>} />
      <Route path="/admin/backup" element={<ProtectedRoute allowedRoles={['admin']}><BackupPage /></ProtectedRoute>} />

      {/* Protected Faculty Routes */}
      <Route path="/faculty/dashboard" element={<ProtectedRoute allowedRoles={['faculty', 'admin']}><FacultyDashboard /></ProtectedRoute>} />
      <Route path="/faculty/attendance" element={<ProtectedRoute allowedRoles={['faculty', 'admin']}><FacultyAttendance /></ProtectedRoute>} />
      <Route path="/faculty/students" element={<ProtectedRoute allowedRoles={['faculty', 'admin']}><FacultyStudents /></ProtectedRoute>} />
      <Route path="/faculty/announcements" element={<ProtectedRoute allowedRoles={['faculty', 'admin']}><FacultyAnnouncements /></ProtectedRoute>} />
      <Route path="/faculty/profile" element={<ProtectedRoute allowedRoles={['faculty', 'admin']}><FacultyProfile /></ProtectedRoute>} />

      {/* Protected Student Routes */}
      <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute allowedRoles={['student']}><StudentProfile /></ProtectedRoute>} />
      <Route path="/student/id-card" element={<ProtectedRoute allowedRoles={['student']}><StudentIDCardPage /></ProtectedRoute>} />
      <Route path="/student/fees" element={<ProtectedRoute allowedRoles={['student']}><StudentFeesPage /></ProtectedRoute>} />
      <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={['student']}><StudentAttendancePage /></ProtectedRoute>} />
      <Route path="/student/notices" element={<ProtectedRoute allowedRoles={['student']}><StudentNoticesPage /></ProtectedRoute>} />
      <Route path="/student/complaints" element={<ProtectedRoute allowedRoles={['student']}><StudentComplaintsPage /></ProtectedRoute>} />

      {/* Fallback Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
