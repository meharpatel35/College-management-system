import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import { studentService } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const FacultyStudents = () => {
  const { showError } = useToast();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getAll().then(res => setStudents(res.data || [])).catch(err => showError(err.message)).finally(() => setLoading(false));
  }, []);

  const columns = [
    { header: 'Enrollment No', accessor: 'enrollmentNumber', render: (r) => <strong style={{ color: 'var(--primary-700)' }}>{r.enrollmentNumber}</strong> },
    { header: 'Student Name', accessor: 'fullName' },
    { header: 'Course', accessor: 'course' },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Email', accessor: 'email' },
    { header: 'Mobile', accessor: 'mobileNumber' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="faculty" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Enrolled Students Directory</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Search and view enrolled student contact details</p>
        </div>
        <DataTable columns={columns} data={students} loading={loading} searchPlaceholder="Search student name, enrollment number..." />
      </main>
    </div>
  );
};

export default FacultyStudents;
