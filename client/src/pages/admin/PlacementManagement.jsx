import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { placementService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Briefcase, Plus, Trash2 } from 'lucide-react';

const PlacementManagement = () => {
  const { showSuccess, showError } = useToast();
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '', jobRole: '', packageOffered: '10.5 LPA', eligibilityCriteria: 'B.Tech CSE/IT with CPI >= 7.0', driveDate: new Date().toISOString().slice(0, 10), location: 'CIT Main Auditorium', status: 'Upcoming'
  });

  const fetchDrives = async () => {
    try { setLoading(true); const res = await placementService.getAll(); setDrives(res.data || []); }
    catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { fetchDrives(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await placementService.create(formData);
      showSuccess(res.message || 'Placement drive recorded');
      setIsAddModalOpen(false); fetchDrives();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    if (!selectedDrive) return; setActionLoading(true);
    try {
      const res = await placementService.delete(selectedDrive._id);
      showSuccess(res.message || 'Drive deleted');
      setIsDeleteModalOpen(false); setSelectedDrive(null); fetchDrives();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const columns = [
    { header: 'Company Name', accessor: 'companyName', render: (r) => <strong>{r.companyName}</strong> },
    { header: 'Job Role', accessor: 'jobRole' },
    { header: 'Salary Package', accessor: 'packageOffered', render: (r) => <span style={{ color: '#059669', fontWeight: 700 }}>{r.packageOffered}</span> },
    { header: 'Drive Date', accessor: 'driveDate', render: (r) => new Date(r.driveDate).toLocaleDateString() },
    { header: 'Location', accessor: 'location' },
    { header: 'Status', accessor: 'status', render: (r) => <span className="badge badge-primary">{r.status}</span> }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Training & Placement Cell</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage campus recruitment drives, company offers and salary packages</p>
          </div>
          <button onClick={() => { setFormData({ companyName: '', jobRole: '', packageOffered: '10.5 LPA', eligibilityCriteria: 'B.Tech CSE/IT with CPI >= 7.0', driveDate: new Date().toISOString().slice(0, 10), location: 'CIT Main Auditorium', status: 'Upcoming' }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Schedule Placement Drive
          </button>
        </div>

        <DataTable columns={columns} data={drives} loading={loading} searchPlaceholder="Search company, job role..." actions={(row) => (
          <button onClick={() => { setSelectedDrive(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
            <Trash2 size={16} />
          </button>
        )} />

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Schedule Placement Drive" maxWidth="600px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Company Name *</label>
              <input type="text" required placeholder="e.g. Google India" value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Job Role *</label>
              <input type="text" required placeholder="Software Development Engineer" value={formData.jobRole} onChange={e => setFormData({ ...formData, jobRole: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Package Offered *</label>
              <input type="text" required placeholder="14 LPA" value={formData.packageOffered} onChange={e => setFormData({ ...formData, packageOffered: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Drive Date *</label>
              <input type="date" required value={formData.driveDate} onChange={e => setFormData({ ...formData, driveDate: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Eligibility Criteria *</label>
              <input type="text" required value={formData.eligibilityCriteria} onChange={e => setFormData({ ...formData, eligibilityCriteria: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Drive'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} title="Delete Drive" message={`Delete placement drive '${selectedDrive?.companyName}'?`} type="danger" loading={actionLoading} />
      </main>
    </div>
  );
};

export default PlacementManagement;
