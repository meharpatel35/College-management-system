import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import { attendanceService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';

const StudentAttendancePage = () => {
  const { showError } = useToast();
  const [summary, setSummary] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    attendanceService.getMyAttendance().then((res) => {
      setSummary(res.summary);
      setRecords(res.records || []);
    }).catch(err => showError(err.message)).finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Date', accessor: 'date', render: (r) => new Date(r.date).toLocaleDateString() },
    { header: 'Subject Name', accessor: 'subject' },
    { header: 'Status', accessor: 'status', render: (r) => (
      <span className={`badge ${r.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
        {r.status}
      </span>
    )},
    { header: 'Faculty', accessor: 'markedBy' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>My Attendance Log</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Track your subject attendance percentages and class log history</p>
        </div>

        {/* Summary Gauge Box */}
        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>ATTENDANCE RATE</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-700)' }}>{summary?.percentage || '100'}%</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>TOTAL CLASSES</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--navy-900)' }}>{summary?.totalClasses || 0}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>ATTENDED (PRESENT)</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#059669' }}>{summary?.presentClasses || 0}</div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>CLASSES ABSENT</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#dc2626' }}>{summary?.absentClasses || 0}</div>
          </div>
        </div>

        <DataTable columns={columns} data={records} loading={loading} searchPlaceholder="Search subject..." />
      </main>
    </div>
  );
};

export default StudentAttendancePage;
