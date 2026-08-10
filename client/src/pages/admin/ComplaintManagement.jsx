import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { complaintService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { AlertCircle, CheckCircle, Edit } from 'lucide-react';

const ComplaintManagement = () => {
  const { showSuccess, showError } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
  const [status, setStatus] = useState('In Progress');
  const [adminResponse, setAdminResponse] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await complaintService.getAll();
      setComplaints(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleOpenResponse = (comp) => {
    setSelectedComplaint(comp);
    setStatus(comp.status);
    setAdminResponse(comp.adminResponse || '');
    setIsResponseModalOpen(true);
  };

  const handleUpdateComplaint = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    setActionLoading(true);
    try {
      const res = await complaintService.update(selectedComplaint._id, { status, adminResponse });
      showSuccess(res.message || 'Complaint updated');
      setIsResponseModalOpen(false);
      fetchComplaints();
    } catch (err) {
      showError(err.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Student Name', accessor: 'studentName' },
    { header: 'Enrollment No', accessor: 'enrollmentNumber' },
    { header: 'Category', accessor: 'category', render: (row) => <span className="badge badge-secondary">{row.category}</span> },
    { header: 'Title', accessor: 'title' },
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`badge ${row.status === 'Resolved' ? 'badge-success' : row.status === 'In Progress' ? 'badge-primary' : row.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
        {row.status}
      </span>
    )},
    { header: 'Submitted Date', accessor: 'createdAt', render: (row) => new Date(row.createdAt).toLocaleDateString() }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Grievance & Complaint Management</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Review student grievances, assign status updates, and provide official resolution notes</p>
        </div>

        <DataTable
          columns={columns}
          data={complaints}
          loading={loading}
          searchPlaceholder="Search complaint title, student name, category..."
          actions={(row) => (
            <button onClick={() => handleOpenResponse(row)} className="btn btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
              <Edit size={14} /> Respond / Update
            </button>
          )}
        />

        {/* RESPOND MODAL */}
        {selectedComplaint && (
          <Modal isOpen={isResponseModalOpen} onClose={() => setIsResponseModalOpen(false)} title={`Grievance Response - ${selectedComplaint.title}`} maxWidth="600px">
            <form onSubmit={handleUpdateComplaint}>
              
              <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
                <div><strong>Student:</strong> {selectedComplaint.studentName} ({selectedComplaint.enrollmentNumber})</div>
                <div><strong>Category:</strong> {selectedComplaint.category}</div>
                <div style={{ marginTop: '0.5rem' }}><strong>Description:</strong></div>
                <p style={{ color: '#475569', marginTop: '0.2rem' }}>{selectedComplaint.description}</p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Update Status *</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Official Resolution / Reply *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Enter resolution notes for student..."
                  value={adminResponse}
                  onChange={(e) => setAdminResponse(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div style={{ textAlign: 'right' }}>
                <button type="button" onClick={() => setIsResponseModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
                <button type="submit" disabled={actionLoading} className="btn btn-primary">
                  {actionLoading ? 'Updating...' : 'Save Resolution'}
                </button>
              </div>

            </form>
          </Modal>
        )}

      </main>
    </div>
  );
};

export default ComplaintManagement;
