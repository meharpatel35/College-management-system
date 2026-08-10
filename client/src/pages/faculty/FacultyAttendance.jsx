import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { studentService, attendanceService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CalendarCheck, Save, CheckCircle, XCircle } from 'lucide-react';

const FacultyAttendance = () => {
  const { showSuccess, showError } = useToast();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [course, setCourse] = useState('B.Tech in Computer Science & Engineering');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [subject, setSubject] = useState('Data Structures & Algorithms');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [attendanceMap, setAttendanceMap] = useState({});

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await studentService.getAll({ branch });
      const list = res.data || [];
      setStudents(list);

      // Initialize default attendance to Present for all
      const initialMap = {};
      list.forEach(s => { initialMap[s._id] = 'Present'; });
      setAttendanceMap(initialMap);
    } catch (err) {
      showError(err.message || 'Failed to fetch student roster');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [branch]);

  const toggleStatus = (studentId) => {
    setAttendanceMap(prev => ({
      ...prev,
      [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
    }));
  };

  const handleSubmitAttendance = async (e) => {
    e.preventDefault();
    if (!students.length) return;

    setSubmitting(true);
    try {
      const attendanceRecords = students.map(s => ({
        studentId: s._id,
        studentName: s.fullName,
        enrollmentNumber: s.enrollmentNumber,
        status: attendanceMap[s._id] || 'Present'
      }));

      const res = await attendanceService.mark({
        course,
        branch,
        subject,
        date,
        attendanceRecords
      });

      showSuccess(res.message || 'Attendance saved in MongoDB!');
    } catch (err) {
      showError(err.message || 'Failed to submit attendance');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="faculty" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Subject Class Attendance Register</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Select subject and date to mark student attendance status</p>
        </div>

        {/* Filter Bar */}
        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>Branch / Dept</label>
            <select value={branch} onChange={e => setBranch(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
              <option value="Computer Science & Engineering">Computer Science & Engg</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics & Communication Engineering">Electronics & Comm</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>Subject Name</label>
            <input type="text" value={subject} onChange={e => setSubject(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.25rem' }}>Attendance Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
          </div>
        </div>

        {/* Attendance Roster */}
        <form onSubmit={handleSubmitAttendance}>
          <div className="table-container" style={{ marginBottom: '1.5rem' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Enrollment No</th>
                  <th>Student Name</th>
                  <th>Branch</th>
                  <th>Attendance Status (Click to Toggle)</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>Loading roster...</td></tr>
                ) : students.length === 0 ? (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>No enrolled students found for this branch.</td></tr>
                ) : (
                  students.map(s => (
                    <tr key={s._id}>
                      <td><strong style={{ color: 'var(--primary-700)' }}>{s.enrollmentNumber}</strong></td>
                      <td>{s.fullName}</td>
                      <td>{s.branch}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => toggleStatus(s._id)}
                          className={`btn ${attendanceMap[s._id] === 'Present' ? 'btn-success' : 'btn-danger'}`}
                          style={{ padding: '0.35rem 1rem', fontSize: '0.8125rem' }}
                        >
                          {attendanceMap[s._id] === 'Present' ? <><CheckCircle size={14} /> Present</> : <><XCircle size={14} /> Absent</>}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {students.length > 0 && (
            <div style={{ textAlign: 'right' }}>
              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '0.875rem 2rem' }}>
                <Save size={18} /> {submitting ? 'Saving to MongoDB...' : 'Save & Publish Attendance'}
              </button>
            </div>
          )}
        </form>

      </main>
    </div>
  );
};

export default FacultyAttendance;
