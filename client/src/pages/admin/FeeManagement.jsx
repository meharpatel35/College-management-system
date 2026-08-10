import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { feeService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CreditCard, DollarSign, Plus } from 'lucide-react';

const FeeManagement = () => {
  const { showSuccess, showError } = useToast();
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Online Banking');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchFees = async () => {
    try {
      setLoading(true);
      const res = await feeService.getAll();
      setFees(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch fee records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleOpenPayment = (fee) => {
    setSelectedFee(fee);
    setPaymentAmount('');
    setIsPaymentModalOpen(true);
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    if (!selectedFee) return;
    setActionLoading(true);
    try {
      const res = await feeService.recordPayment(selectedFee._id, {
        amount: Number(paymentAmount),
        paymentMode
      });
      showSuccess(res.message || 'Payment recorded!');
      setIsPaymentModalOpen(false);
      fetchFees();
    } catch (err) {
      showError(err.message || 'Payment recording failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Enrollment No', accessor: 'enrollmentNumber', render: (row) => <strong style={{ color: 'var(--primary-700)' }}>{row.enrollmentNumber}</strong> },
    { header: 'Student Name', accessor: 'studentName' },
    { header: 'Branch', accessor: 'branch' },
    { header: 'Academic Year', accessor: 'academicYear' },
    { header: 'Total Fee', accessor: 'totalFee', render: (row) => `₹${row.totalFee?.toLocaleString()}` },
    { header: 'Paid Amount', accessor: 'paidAmount', render: (row) => <span style={{ color: '#059669', fontWeight: 600 }}>₹{row.paidAmount?.toLocaleString()}</span> },
    { header: 'Pending Fee', accessor: 'pendingAmount', render: (row) => <span style={{ color: row.pendingAmount > 0 ? '#dc2626' : '#059669', fontWeight: 700 }}>₹{row.pendingAmount?.toLocaleString()}</span> },
    { header: 'Payment Status', accessor: 'paymentStatus', render: (row) => (
      <span className={`badge ${row.paymentStatus === 'Paid' ? 'badge-success' : row.paymentStatus === 'Partial' ? 'badge-warning' : 'badge-danger'}`}>
        {row.paymentStatus}
      </span>
    )}
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Student Fee Management</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Track student fee structures, record payments, and view real-time pending fee balances</p>
        </div>

        <DataTable
          columns={columns}
          data={fees}
          loading={loading}
          searchPlaceholder="Search student name, enrollment number..."
          actions={(row) => (
            <button onClick={() => handleOpenPayment(row)} className="btn btn-primary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
              <CreditCard size={14} /> Record Payment
            </button>
          )}
        />

        {/* RECORD PAYMENT MODAL */}
        {selectedFee && (
          <Modal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} title={`Record Payment - ${selectedFee.studentName}`} maxWidth="500px">
            <form onSubmit={handleRecordPayment}>
              
              <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
                <div><strong>Enrollment:</strong> {selectedFee.enrollmentNumber}</div>
                <div><strong>Total Fee:</strong> ₹{selectedFee.totalFee?.toLocaleString()}</div>
                <div><strong>Paid so far:</strong> ₹{selectedFee.paidAmount?.toLocaleString()}</div>
                <div><strong>Current Balance Pending:</strong> <span style={{ color: '#dc2626', fontWeight: 700 }}>₹{selectedFee.pendingAmount?.toLocaleString()}</span></div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Payment Amount (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={selectedFee.pendingAmount}
                  placeholder={`Max ₹${selectedFee.pendingAmount}`}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Payment Mode *</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                >
                  <option value="Online Banking">Online NetBanking / UPI</option>
                  <option value="Debit/Credit Card">Debit / Credit Card</option>
                  <option value="Bank Challan / Demand Draft">Bank Demand Draft</option>
                  <option value="Cash Deposit">Cash Counter</option>
                </select>
              </div>

              <div style={{ textAlign: 'right' }}>
                <button type="button" onClick={() => setIsPaymentModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
                <button type="submit" disabled={actionLoading} className="btn btn-success">
                  {actionLoading ? 'Recording...' : 'Save Payment Receipt'}
                </button>
              </div>

            </form>
          </Modal>
        )}

      </main>
    </div>
  );
};

export default FeeManagement;
