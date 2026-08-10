import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { facultyService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { UserPlus, Eye, Edit, Trash2 } from 'lucide-react';

const FacultyManagement = () => {
  const { showSuccess, showError } = useToast();
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    designation: 'Assistant Professor',
    department: 'Computer Science & Engineering',
    qualification: 'M.Tech, Ph.D.',
    graduationDetails: 'B.Tech (2014), M.Tech (2016)',
    experience: '8 Years Teaching & Research',
    phoneNumber: '',
    emailAddress: '',
    officeLocation: 'Block A, Room 201',
    specialization: 'Artificial Intelligence & Machine Learning'
  });

  const departments = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication Engineering',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Department of Management Studies'
  ];

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const res = await facultyService.getAll();
      setFacultyList(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch faculty list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      fullName: '',
      designation: 'Assistant Professor',
      department: 'Computer Science & Engineering',
      qualification: 'M.Tech, Ph.D.',
      graduationDetails: 'B.Tech (2014), M.Tech (2016)',
      experience: '8 Years Teaching & Research',
      phoneNumber: '',
      emailAddress: '',
      officeLocation: 'Block A, Room 201',
      specialization: 'Artificial Intelligence & Machine Learning'
    });
    setIsAddModalOpen(true);
  };

  const handleCreateFaculty = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await facultyService.create(formData);
      showSuccess(res.message || 'Faculty added successfully');
      setIsAddModalOpen(false);
      fetchFaculty();
    } catch (err) {
      showError(err.message || 'Failed to add faculty');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenEdit = (fac) => {
    setSelectedFaculty(fac);
    setFormData({
      fullName: fac.fullName,
      designation: fac.designation,
      department: fac.department,
      qualification: fac.qualification,
      graduationDetails: fac.graduationDetails,
      experience: fac.experience,
      phoneNumber: fac.phoneNumber,
      emailAddress: fac.emailAddress,
      officeLocation: fac.officeLocation,
      specialization: fac.specialization
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateFaculty = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await facultyService.update(selectedFaculty._id, formData);
      showSuccess(res.message || 'Faculty profile updated');
      setIsEditModalOpen(false);
      fetchFaculty();
    } catch (err) {
      showError(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  // REAL DELETE FACULTY FLOW
  const handleDeleteFaculty = async () => {
    if (!selectedFaculty) return;
    setActionLoading(true);
    try {
      const res = await facultyService.delete(selectedFaculty._id);
      showSuccess(res.message || 'Faculty member deleted');
      setIsDeleteModalOpen(false);
      setSelectedFaculty(null);
      fetchFaculty(); // MongoDB updated, refresh list immediately
    } catch (err) {
      showError(err.message || 'Delete operation failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Faculty Name', accessor: 'fullName', render: (row) => <strong style={{ color: 'var(--navy-900)' }}>{row.fullName}</strong> },
    { header: 'Designation', accessor: 'designation' },
    { header: 'Department', accessor: 'department' },
    { header: 'Qualification', accessor: 'qualification' },
    { header: 'Phone Number', accessor: 'phoneNumber' },
    { header: 'Email Address', accessor: 'emailAddress' },
    { header: 'Office Location', accessor: 'officeLocation' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Faculty Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage teaching staff, designations, qualifications and office locations</p>
          </div>
          <button onClick={handleOpenAdd} className="btn btn-primary">
            <UserPlus size={18} /> Add Faculty Member
          </button>
        </div>

        <DataTable
          columns={columns}
          data={facultyList}
          loading={loading}
          branches={departments}
          searchPlaceholder="Search faculty name, department, email, specialization..."
          actions={(row) => (
            <>
              <button onClick={() => { setSelectedFaculty(row); setIsViewModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }} title="View Details">
                <Eye size={16} />
              </button>
              <button onClick={() => handleOpenEdit(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }} title="Edit">
                <Edit size={16} />
              </button>
              <button onClick={() => { setSelectedFaculty(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }} title="Delete Faculty">
                <Trash2 size={16} />
              </button>
            </>
          )}
        />

        {/* ADD FACULTY MODAL */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Faculty Member" maxWidth="700px">
          <form onSubmit={handleCreateFaculty} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Full Name *</label>
              <input type="text" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Designation *</label>
              <input type="text" required value={formData.designation} onChange={e => setFormData({ ...formData, designation: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Department *</label>
              <select value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Qualification *</label>
              <input type="text" required value={formData.qualification} onChange={e => setFormData({ ...formData, qualification: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Experience *</label>
              <input type="text" required value={formData.experience} onChange={e => setFormData({ ...formData, experience: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Phone Number *</label>
              <input type="tel" required value={formData.phoneNumber} onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Email Address *</label>
              <input type="email" required value={formData.emailAddress} onChange={e => setFormData({ ...formData, emailAddress: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Office Location *</label>
              <input type="text" required value={formData.officeLocation} onChange={e => setFormData({ ...formData, officeLocation: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Specialization *</label>
              <input type="text" required value={formData.specialization} onChange={e => setFormData({ ...formData, specialization: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Faculty'}</button>
            </div>
          </form>
        </Modal>

        {/* EDIT FACULTY MODAL */}
        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Faculty Profile" maxWidth="700px">
          <form onSubmit={handleUpdateFaculty} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Full Name *</label>
              <input type="text" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Designation *</label>
              <input type="text" required value={formData.designation} onChange={e => setFormData({ ...formData, designation: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Office Location *</label>
              <input type="text" required value={formData.officeLocation} onChange={e => setFormData({ ...formData, officeLocation: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Updating...' : 'Update Faculty'}</button>
            </div>
          </form>
        </Modal>

        {/* VIEW DETAILS MODAL */}
        {selectedFaculty && (
          <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title={`Faculty Details - ${selectedFaculty.fullName}`} maxWidth="600px">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: '#64748b', display: 'block' }}>Name</span><strong>{selectedFaculty.fullName}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Designation</span><strong>{selectedFaculty.designation}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Department</span><strong>{selectedFaculty.department}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Qualification</span><strong>{selectedFaculty.qualification}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Experience</span><strong>{selectedFaculty.experience}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Phone</span><strong>{selectedFaculty.phoneNumber}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Email</span><strong>{selectedFaculty.emailAddress}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Office</span><strong>{selectedFaculty.officeLocation}</strong></div>
              <div style={{ gridColumn: '1 / -1' }}><span style={{ color: '#64748b', display: 'block' }}>Specialization</span><strong>{selectedFaculty.specialization}</strong></div>
            </div>
            <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
              <button onClick={() => setIsViewModalOpen(false)} className="btn btn-secondary">Close</button>
            </div>
          </Modal>
        )}

        {/* REAL DELETE FACULTY CONFIRMATION MODAL */}
        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteFaculty}
          title="Delete Faculty Member"
          message={`Are you sure you want to permanently delete faculty member '${selectedFaculty?.fullName}'? This will permanently delete the record from MongoDB.`}
          confirmText="Delete Faculty"
          type="danger"
          loading={actionLoading}
          loadingText="Deleting from MongoDB..."
        />

      </main>
    </div>
  );
};

export default FacultyManagement;
