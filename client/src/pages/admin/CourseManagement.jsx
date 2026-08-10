import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { courseService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { BookOpen, Plus, Edit, Trash2 } from 'lucide-react';

const CourseManagement = () => {
  const { showSuccess, showError } = useToast();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    level: 'Engineering',
    branch: 'Computer Science & Engineering',
    duration: '4 Years (8 Semesters)',
    eligibility: '10+2 with Physics & Math min 60%',
    intake: 60,
    totalFeePerYear: 85000,
    description: '',
    careerOpportunities: ''
  });

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await courseService.getAll();
      setCourses(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      courseCode: '',
      courseName: '',
      level: 'Engineering',
      branch: 'Computer Science & Engineering',
      duration: '4 Years (8 Semesters)',
      eligibility: '10+2 with Physics & Math min 60%',
      intake: 60,
      totalFeePerYear: 85000,
      description: '',
      careerOpportunities: ''
    });
    setIsAddModalOpen(true);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await courseService.create(formData);
      showSuccess(res.message || 'Course added');
      setIsAddModalOpen(false);
      fetchCourses();
    } catch (err) {
      showError(err.message || 'Failed to add course');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenEdit = (course) => {
    setSelectedCourse(course);
    setFormData({
      courseCode: course.courseCode,
      courseName: course.courseName,
      level: course.level,
      branch: course.branch,
      duration: course.duration,
      eligibility: course.eligibility,
      intake: course.intake,
      totalFeePerYear: course.totalFeePerYear || 85000,
      description: course.description || '',
      careerOpportunities: course.careerOpportunities || ''
    });
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await courseService.update(selectedCourse._id, formData);
      showSuccess(res.message || 'Course updated');
      setIsEditModalOpen(false);
      fetchCourses();
    } catch (err) {
      showError(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedCourse) return;
    setActionLoading(true);
    try {
      const res = await courseService.delete(selectedCourse._id);
      showSuccess(res.message || 'Course deleted');
      setIsDeleteModalOpen(false);
      setSelectedCourse(null);
      fetchCourses();
    } catch (err) {
      showError(err.message || 'Delete failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Code', accessor: 'courseCode', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.courseCode}</strong> },
    { header: 'Course Name', accessor: 'courseName' },
    { header: 'Level', accessor: 'level', render: (row) => <span className={`badge ${row.level === 'Engineering' ? 'badge-primary' : 'badge-warning'}`}>{row.level}</span> },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Duration', accessor: 'duration' },
    { header: 'Intake', accessor: 'intake' },
    { header: 'Fee/Year (₹)', accessor: 'totalFeePerYear', render: (row) => `₹${(row.totalFeePerYear || 75000).toLocaleString()}` }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Course Program Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage Engineering and Postgraduate Degree Programs</p>
          </div>
          <button onClick={handleOpenAdd} className="btn btn-primary">
            <Plus size={18} /> Add New Course
          </button>
        </div>

        <DataTable
          columns={columns}
          data={courses}
          loading={loading}
          searchPlaceholder="Search course code, name, branch..."
          actions={(row) => (
            <>
              <button onClick={() => handleOpenEdit(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }}>
                <Edit size={16} />
              </button>
              <button onClick={() => { setSelectedCourse(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
                <Trash2 size={16} />
              </button>
            </>
          )}
        />

        {/* ADD COURSE MODAL */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Academic Course" maxWidth="650px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Course Code *</label>
              <input type="text" required placeholder="e.g. CSE-BTECH" value={formData.courseCode} onChange={e => setFormData({ ...formData, courseCode: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Course Level *</label>
              <select value={formData.level} onChange={e => setFormData({ ...formData, level: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                <option value="Engineering">Engineering</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Course Name *</label>
              <input type="text" required placeholder="e.g. B.Tech in Computer Science & Engineering" value={formData.courseName} onChange={e => setFormData({ ...formData, courseName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Branch *</label>
              <input type="text" required value={formData.branch} onChange={e => setFormData({ ...formData, branch: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Annual Fee (₹) *</label>
              <input type="number" required value={formData.totalFeePerYear} onChange={e => setFormData({ ...formData, totalFeePerYear: Number(e.target.value) })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Course'}</button>
            </div>
          </form>
        </Modal>

        {/* EDIT COURSE MODAL */}
        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Academic Course" maxWidth="650px">
          <form onSubmit={handleUpdate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Course Name *</label>
              <input type="text" required value={formData.courseName} onChange={e => setFormData({ ...formData, courseName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Annual Fee (₹) *</label>
              <input type="number" required value={formData.totalFeePerYear} onChange={e => setFormData({ ...formData, totalFeePerYear: Number(e.target.value) })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Updating...' : 'Update Course'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
          title="Delete Academic Course"
          message={`Are you sure you want to delete course '${selectedCourse?.courseName}'?`}
          confirmText="Delete Course"
          type="danger"
          loading={actionLoading}
          loadingText="Deleting from MongoDB..."
        />

      </main>
    </div>
  );
};

export default CourseManagement;
