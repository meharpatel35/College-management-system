import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { studentService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { exportToExcel, exportToPDFReport } from '../../utils/exportUtils';
import { generateStudentIDCardPDF } from '../../utils/pdfGenerator';
import { UserPlus, Eye, Edit, Trash2, Download, FileSpreadsheet, CreditCard } from 'lucide-react';

const StudentManagement = () => {
  const { showSuccess, showError } = useToast();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'Male',
    dateOfBirth: '',
    course: 'B.Tech in Computer Science & Engineering',
    branch: 'Computer Science & Engineering',
    courseValidity: '2024 - 2028',
    permanentAddress: '',
    mobileNumber: '',
    email: '',
    parentName: '',
    parentMobileNumber: '',
    parentEmail: '',
    aadhaarNumber: '',
    bloodGroup: 'O+'
  });

  const branches = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication Engineering',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Management Studies',
    'Computer Applications'
  ];

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await studentService.getAll();
      setStudents(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch students from database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      fullName: '',
      gender: 'Male',
      dateOfBirth: '',
      course: 'B.Tech in Computer Science & Engineering',
      branch: 'Computer Science & Engineering',
      courseValidity: '2024 - 2028',
      permanentAddress: '',
      mobileNumber: '',
      email: '',
      parentName: '',
      parentMobileNumber: '',
      parentEmail: '',
      aadhaarNumber: '',
      bloodGroup: 'O+'
    });
    setIsAddModalOpen(true);
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await studentService.create(formData);
      showSuccess(res.message || 'Student added successfully');
      setIsAddModalOpen(false);
      fetchStudents(); // Refresh UI directly from DB
    } catch (err) {
      showError(err.message || 'Failed to add student');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenEdit = (student) => {
    setSelectedStudent(student);
    setFormData({
      fullName: student.fullName,
      gender: student.gender,
      dateOfBirth: student.dateOfBirth ? student.dateOfBirth.slice(0, 10) : '',
      course: student.course,
      branch: student.branch,
      courseValidity: student.courseValidity,
      permanentAddress: student.permanentAddress,
      mobileNumber: student.mobileNumber,
      email: student.email,
      parentName: student.parentName,
      parentMobileNumber: student.parentMobileNumber,
      parentEmail: student.parentEmail || '',
      aadhaarNumber: student.aadhaarNumber || '',
      bloodGroup: student.bloodGroup || 'O+'
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await studentService.update(selectedStudent._id, formData);
      showSuccess(res.message || 'Student record updated');
      setIsEditModalOpen(false);
      fetchStudents();
    } catch (err) {
      showError(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenDelete = (student) => {
    setSelectedStudent(student);
    setIsDeleteModalOpen(true);
  };

  // REAL DELETE ACTION
  const handleDeleteStudent = async () => {
    if (!selectedStudent) return;
    setActionLoading(true);
    try {
      const res = await studentService.delete(selectedStudent._id);
      showSuccess(res.message || 'Student record permanently deleted');
      setIsDeleteModalOpen(false);
      setSelectedStudent(null);
      // Immediately remove from UI list and refresh from DB
      fetchStudents();
    } catch (err) {
      showError(err.message || 'Delete operation failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Enrollment No', accessor: 'enrollmentNumber', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.enrollmentNumber}</strong> },
    { header: 'Student Name', accessor: 'fullName' },
    { header: 'Course Program', accessor: 'course' },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Mobile Number', accessor: 'mobileNumber' },
    { header: 'Email Address', accessor: 'email' },
    { header: 'Status', accessor: 'status', render: (row) => <span className="badge badge-success">{row.status}</span> }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        {/* Header Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Student Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage enrolled students, details, digital ID cards and reports</p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button onClick={() => exportToExcel(students, 'CIT_Students_Export')} className="btn btn-secondary">
              <FileSpreadsheet size={16} /> Export Excel
            </button>
            <button onClick={() => exportToPDFReport('Student Directory', ['Enrollment', 'Name', 'Course', 'Branch', 'Phone', 'Email'], students.map(s => [s.enrollmentNumber, s.fullName, s.course, s.branch, s.mobileNumber, s.email]), 'CIT_Students')} className="btn btn-secondary">
              <Download size={16} /> Export PDF
            </button>
            <button onClick={handleOpenAdd} className="btn btn-primary">
              <UserPlus size={18} /> Add New Student
            </button>
          </div>
        </div>

        {/* Main Data Table */}
        <DataTable
          columns={columns}
          data={students}
          loading={loading}
          branches={branches}
          searchPlaceholder="Search by name, enrollment number, email..."
          actions={(row) => (
            <>
              <button onClick={() => { setSelectedStudent(row); setIsViewModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }} title="View Profile">
                <Eye size={16} />
              </button>
              <button onClick={() => generateStudentIDCardPDF(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: 'var(--primary-700)' }} title="Download ID Card">
                <CreditCard size={16} />
              </button>
              <button onClick={() => handleOpenEdit(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }} title="Edit">
                <Edit size={16} />
              </button>
              <button onClick={() => handleOpenDelete(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }} title="Delete Student">
                <Trash2 size={16} />
              </button>
            </>
          )}
        />

        {/* ADD STUDENT MODAL */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Student Record" maxWidth="700px">
          <form onSubmit={handleCreateStudent} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Student Full Name *</label>
              <input type="text" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Gender *</label>
              <select value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Date of Birth *</label>
              <input type="date" required value={formData.dateOfBirth} onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Course *</label>
              <input type="text" required value={formData.course} onChange={e => setFormData({ ...formData, course: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Branch *</label>
              <select value={formData.branch} onChange={e => setFormData({ ...formData, branch: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                {branches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Mobile Number *</label>
              <input type="tel" required value={formData.mobileNumber} onChange={e => setFormData({ ...formData, mobileNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Email Address *</label>
              <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Parent Name *</label>
              <input type="text" required value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Parent Mobile *</label>
              <input type="tel" required value={formData.parentMobileNumber} onChange={e => setFormData({ ...formData, parentMobileNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Permanent Address *</label>
              <textarea required rows={2} value={formData.permanentAddress} onChange={e => setFormData({ ...formData, permanentAddress: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Student'}</button>
            </div>
          </form>
        </Modal>

        {/* EDIT STUDENT MODAL */}
        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Student Record" maxWidth="700px">
          <form onSubmit={handleUpdateStudent} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Student Full Name *</label>
              <input type="text" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Mobile Number *</label>
              <input type="tel" required value={formData.mobileNumber} onChange={e => setFormData({ ...formData, mobileNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Parent Name *</label>
              <input type="text" required value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Permanent Address *</label>
              <textarea required rows={2} value={formData.permanentAddress} onChange={e => setFormData({ ...formData, permanentAddress: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Updating...' : 'Update Student'}</button>
            </div>
          </form>
        </Modal>

        {/* VIEW DETAILS MODAL */}
        {selectedStudent && (
          <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title={`Student Details - ${selectedStudent.fullName}`} maxWidth="600px">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: '#64748b', display: 'block' }}>Enrollment No</span><strong>{selectedStudent.enrollmentNumber}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Full Name</span><strong>{selectedStudent.fullName}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Course</span><strong>{selectedStudent.course}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Branch</span><strong>{selectedStudent.branch}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Mobile Number</span><strong>{selectedStudent.mobileNumber}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Email Address</span><strong>{selectedStudent.email}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Parent Name</span><strong>{selectedStudent.parentName}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Parent Mobile</span><strong>{selectedStudent.parentMobileNumber}</strong></div>
              <div style={{ gridColumn: '1 / -1' }}><span style={{ color: '#64748b', display: 'block' }}>Address</span><strong>{selectedStudent.permanentAddress}</strong></div>
            </div>
            <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
              <button onClick={() => generateStudentIDCardPDF(selectedStudent)} className="btn btn-primary" style={{ marginRight: '0.5rem' }}><CreditCard size={16} /> Download ID Card PDF</button>
              <button onClick={() => setIsViewModalOpen(false)} className="btn btn-secondary">Close</button>
            </div>
          </Modal>
        )}

        {/* REAL CONFIRMATION DELETE MODAL */}
        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteStudent}
          title="Delete Student Record"
          message={`Are you sure you want to permanently delete student '${selectedStudent?.fullName}' (${selectedStudent?.enrollmentNumber})? This will permanently remove the record from MongoDB.`}
          confirmText="Delete Record"
          type="danger"
          loading={actionLoading}
          loadingText="Deleting from MongoDB..."
        />

      </main>
    </div>
  );
};

export default StudentManagement;
