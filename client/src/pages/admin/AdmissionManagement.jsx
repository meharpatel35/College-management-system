import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { admissionService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, XCircle, Eye, FileText } from 'lucide-react';

const AdmissionManagement = () => {
  const { showSuccess, showError } = useToast();
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Selection & Action states
  const [selectedAdmission, setSelectedAdmission] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  const [rejectionReason, setRejectionReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchAdmissions = async () => {
    try {
      setLoading(true);
      const res = await admissionService.getAll();
      setAdmissions(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch admissions list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmissions();
  }, []);

  // REAL APPROVE ACTION
  const handleApprove = async () => {
    if (!selectedAdmission) return;
    setActionLoading(true);
    try {
      const res = await admissionService.approve(selectedAdmission._id);
      showSuccess(res.message || `Admission approved! Enrollment No generated.`);
      setIsApproveModalOpen(false);
      setSelectedAdmission(null);
      fetchAdmissions(); // Refresh UI directly from MongoDB
    } catch (err) {
      showError(err.message || 'Approval failed');
    } finally {
      setActionLoading(false);
    }
  };

  // REAL REJECT ACTION
  const handleReject = async (e) => {
    e.preventDefault();
    if (!selectedAdmission) return;
    setActionLoading(true);
    try {
      const res = await admissionService.reject(selectedAdmission._id, { rejectionReason });
      showSuccess(res.message || 'Admission application rejected');
      setIsRejectModalOpen(false);
      setSelectedAdmission(null);
      setRejectionReason('');
      fetchAdmissions();
    } catch (err) {
      showError(err.message || 'Rejection failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'App ID', accessor: 'applicationId', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.applicationId}</strong> },
    { header: 'Student Name', accessor: 'fullName' },
    { header: 'Course Program', accessor: 'course' },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Phone Number', accessor: 'mobileNumber' },
    { header: 'Email', accessor: 'studentEmail' },
    { header: 'Enrollment No', accessor: 'enrollmentNumber', render: (row) => row.enrollmentNumber ? <span className="badge badge-primary">{row.enrollmentNumber}</span> : <span style={{ color: '#94a3b8' }}>-</span> },
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`badge ${row.status === 'Approved' ? 'badge-success' : row.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
        {row.status}
      </span>
    )}
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Admission Applications Management</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Review online applications, approve students with auto-generated enrollment IDs, or reject with reason</p>
        </div>

        <DataTable
          columns={columns}
          data={admissions}
          loading={loading}
          searchPlaceholder="Search application ID, student name, email..."
          actions={(row) => (
            <>
              <button onClick={() => { setSelectedAdmission(row); setIsViewModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem' }} title="View Details">
                <Eye size={16} />
              </button>

              {row.status === 'Pending' && (
                <>
                  <button onClick={() => { setSelectedAdmission(row); setIsApproveModalOpen(true); }} className="btn btn-success" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
                    <CheckCircle2 size={14} /> Approve
                  </button>
                  <button onClick={() => { setSelectedAdmission(row); setRejectionReason(''); setIsRejectModalOpen(true); }} className="btn btn-danger" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
                    <XCircle size={14} /> Reject
                  </button>
                </>
              )}
            </>
          )}
        />

        {/* VIEW APPLICATION MODAL */}
        {selectedAdmission && (
          <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title={`Application ${selectedAdmission.applicationId}`} maxWidth="600px">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: '#64748b', display: 'block' }}>Applicant Name</span><strong>{selectedAdmission.fullName}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Gender / DOB</span><strong>{selectedAdmission.gender} ({selectedAdmission.dateOfBirth ? new Date(selectedAdmission.dateOfBirth).toLocaleDateString() : 'N/A'})</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Course</span><strong>{selectedAdmission.course}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Branch</span><strong>{selectedAdmission.branch}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Mobile Number</span><strong>{selectedAdmission.mobileNumber}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Student Email</span><strong>{selectedAdmission.studentEmail}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block' }}>Parent Name</span><strong>{selectedAdmission.parentName} ({selectedAdmission.parentMobileNumber})</strong></div>
              <div style={{ gridColumn: '1 / -1' }}><span style={{ color: '#64748b', display: 'block' }}>Permanent Address</span><strong>{selectedAdmission.permanentAddress}</strong></div>
              {selectedAdmission.rejectionReason && (
                <div style={{ gridColumn: '1 / -1', color: '#dc2626' }}><span style={{ color: '#64748b', display: 'block' }}>Rejection Reason</span><strong>{selectedAdmission.rejectionReason}</strong></div>
              )}
            </div>
            <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
              <button onClick={() => setIsViewModalOpen(false)} className="btn btn-secondary">Close</button>
            </div>
          </Modal>
        )}

        {/* APPROVE CONFIRMATION MODAL */}
        <ConfirmModal
          isOpen={isApproveModalOpen}
          onClose={() => setIsApproveModalOpen(false)}
          onConfirm={handleApprove}
          title="Approve Admission Application"
          message={`Approve admission for '${selectedAdmission?.fullName}'? This will generate a unique sequential Enrollment Number (e.g. CIT-2026-CSE-BTECH-######), create an official Student profile, and enable ERP student login access.`}
          confirmText="Approve & Generate ID"
          type="success"
          loading={actionLoading}
          loadingText="Approving in MongoDB..."
        />

        {/* REJECT MODAL WITH REASON PROMPT */}
        <Modal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} title="Reject Admission Application" maxWidth="500px">
          <form onSubmit={handleReject}>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>
              Please specify the official reason for rejecting the admission application for <strong>{selectedAdmission?.fullName}</strong>.
            </p>
            <textarea
              required
              rows={4}
              placeholder="e.g. Minimum academic percentage requirements not satisfied in 10+2 / Eligibility criteria incomplete."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', marginBottom: '1.5rem' }}
            />
            <div style={{ textAlign: 'right' }}>
              <button type="button" onClick={() => setIsRejectModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-danger">
                {actionLoading ? 'Rejecting...' : 'Confirm Rejection'}
              </button>
            </div>
          </form>
        </Modal>

      </main>
    </div>
  );
};

export default AdmissionManagement;
