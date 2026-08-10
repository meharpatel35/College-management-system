import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { departmentService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Building2, Plus, Edit, Trash2 } from 'lucide-react';

const DepartmentManagement = () => {
  const { showSuccess, showError } = useToast();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    deptCode: '',
    deptName: '',
    description: '',
    headOfDepartment: '',
    contactEmail: ''
  });

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const res = await departmentService.getAll();
      setDepartments(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch departments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleOpenAdd = () => {
    setFormData({ deptCode: '', deptName: '', description: '', headOfDepartment: '', contactEmail: '' });
    setIsAddModalOpen(true);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await departmentService.create(formData);
      showSuccess(res.message || 'Department created');
      setIsAddModalOpen(false);
      fetchDepartments();
    } catch (err) {
      showError(err.message || 'Create failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenEdit = (dept) => {
    setSelectedDept(dept);
    setFormData({
      deptCode: dept.deptCode,
      deptName: dept.deptName,
      description: dept.description,
      headOfDepartment: dept.headOfDepartment,
      contactEmail: dept.contactEmail
    });
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await departmentService.update(selectedDept._id, formData);
      showSuccess(res.message || 'Department updated');
      setIsEditModalOpen(false);
      fetchDepartments();
    } catch (err) {
      showError(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedDept) return;
    setActionLoading(true);
    try {
      const res = await departmentService.delete(selectedDept._id);
      showSuccess(res.message || 'Department deleted');
      setIsDeleteModalOpen(false);
      setSelectedDept(null);
      fetchDepartments();
    } catch (err) {
      showError(err.message || 'Delete failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Code', accessor: 'deptCode', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.deptCode}</strong> },
    { header: 'Department Name', accessor: 'deptName' },
    { header: 'Head of Department (HOD)', accessor: 'headOfDepartment' },
    { header: 'HOD Email', accessor: 'contactEmail' },
    { header: 'Description', accessor: 'description' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Department Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage academic departments and Head of Department assignments</p>
          </div>
          <button onClick={handleOpenAdd} className="btn btn-primary">
            <Plus size={18} /> Add Department
          </button>
        </div>

        <DataTable
          columns={columns}
          data={departments}
          loading={loading}
          searchPlaceholder="Search department code, name, HOD..."
          actions={(row) => (
            <>
              <button onClick={() => handleOpenEdit(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }}>
                <Edit size={16} />
              </button>
              <button onClick={() => { setSelectedDept(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
                <Trash2 size={16} />
              </button>
            </>
          )}
        />

        {/* ADD DEPT MODAL */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Department" maxWidth="600px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Dept Code *</label>
              <input type="text" required placeholder="e.g. CSE" value={formData.deptCode} onChange={e => setFormData({ ...formData, deptCode: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Department Name *</label>
              <input type="text" required placeholder="e.g. Computer Science" value={formData.deptName} onChange={e => setFormData({ ...formData, deptName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>HOD Name *</label>
              <input type="text" required placeholder="Dr. V. K. Raman" value={formData.headOfDepartment} onChange={e => setFormData({ ...formData, headOfDepartment: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Contact Email *</label>
              <input type="email" required placeholder="hod.cse@cit.edu.in" value={formData.contactEmail} onChange={e => setFormData({ ...formData, contactEmail: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Description *</label>
              <textarea required rows={2} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Department'}</button>
            </div>
          </form>
        </Modal>

        {/* EDIT DEPT MODAL */}
        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Department" maxWidth="600px">
          <form onSubmit={handleUpdate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>HOD Name *</label>
              <input type="text" required value={formData.headOfDepartment} onChange={e => setFormData({ ...formData, headOfDepartment: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Updating...' : 'Update Department'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
          title="Delete Department"
          message={`Are you sure you want to delete department '${selectedDept?.deptName}'?`}
          confirmText="Delete Department"
          type="danger"
          loading={actionLoading}
          loadingText="Deleting from MongoDB..."
        />

      </main>
    </div>
  );
};

export default DepartmentManagement;
