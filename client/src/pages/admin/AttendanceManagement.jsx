import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import { attendanceService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CalendarCheck, Filter } from 'lucide-react';

const AttendanceManagement = () => {
  const { showError } = useToast();
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const res = await attendanceService.getAll();
      setAttendanceRecords(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to load attendance logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const columns = [
    { header: 'Date', accessor: 'date', render: (row) => new Date(row.date).toLocaleDateString() },
    { header: 'Enrollment No', accessor: 'enrollmentNumber', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.enrollmentNumber}</strong> },
    { header: 'Student Name', accessor: 'studentName' },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Subject', accessor: 'subject' },
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`badge ${row.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
        {row.status}
      </span>
    )},
    { header: 'Marked By', accessor: 'markedBy' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Attendance Management & Reports</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>View master attendance logs submitted by department faculty</p>
        </div>

        <DataTable
          columns={columns}
          data={attendanceRecords}
          loading={loading}
          searchPlaceholder="Search student name, enrollment, subject..."
        />
      </main>
    </div>
  );
};

export default AttendanceManagement;
