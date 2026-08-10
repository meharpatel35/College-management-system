import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { feeService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CreditCard, CheckCircle, Clock } from 'lucide-react';

const StudentFeesPage = () => {
  const { showSuccess, showError } = useToast();
  const [fee, setFee] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Online NetBanking');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchFee = async () => {
    try {
      setLoading(true);
      const res = await feeService.getMyFee();
      setFee(res.data);
    } catch (err) {
      showError(err.message || 'Failed to fetch fee details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFee();
  }, []);

  const handlePayFee = async (e) => {
    e.preventDefault();
    if (!fee) return;
    setActionLoading(true);
    try {
      const res = await feeService.recordPayment(fee._id, {
        amount: Number(paymentAmount),
        paymentMode
      });
      showSuccess(res.message || 'Payment completed!');
      setIsPayModalOpen(false);
      fetchFee();
    } catch (err) {
      showError(err.message || 'Payment failed');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Tuition Fees & Payments</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>View your fee structure, pending balance, and payment transaction history</p>
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>Loading fee details...</div>
        ) : !fee ? (
          <div>No fee records found.</div>
        ) : (
          <div style={{ maxWidth: '850px' }}>
            
            {/* Fee Overview Card */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '1rem',
              padding: '2rem',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem'
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>TOTAL ACADEMIC FEE</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy-900)' }}>₹{fee.totalFee?.toLocaleString()}</div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>PAID AMOUNT</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#059669' }}>₹{fee.paidAmount?.toLocaleString()}</div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>PENDING BALANCE</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: fee.pendingAmount > 0 ? '#dc2626' : '#059669' }}>
                  ₹{fee.pendingAmount?.toLocaleString()}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                {fee.pendingAmount > 0 ? (
                  <button onClick={() => { setPaymentAmount(fee.pendingAmount); setIsPayModalOpen(true); }} className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
                    <CreditCard size={18} /> Pay Pending Fee
                  </button>
                ) : (
                  <div style={{ color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <CheckCircle size={20} /> All Fees Paid in Full!
                  </div>
                )}
              </div>
            </div>

            {/* Payment History Log */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '1rem', padding: '1.5rem', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Transaction & Receipt History</h3>
              {fee.paymentHistory?.length === 0 ? (
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>No payment receipts recorded yet.</p>
              ) : (
                <div className="table-container">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Receipt No</th>
                        <th>Payment Date</th>
                        <th>Payment Mode</th>
                        <th>Transaction ID</th>
                        <th>Amount Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fee.paymentHistory.map((item, idx) => (
                        <tr key={idx}>
                          <td><strong style={{ color: 'var(--primary-700)' }}>{item.receiptNo}</strong></td>
                          <td>{new Date(item.paymentDate).toLocaleDateString()}</td>
                          <td>{item.paymentMode}</td>
                          <td>{item.transactionId}</td>
                          <td><strong style={{ color: '#059669' }}>₹{item.amount?.toLocaleString()}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ONLINE PAYMENT MODAL */}
        {fee && (
          <Modal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} title="Online Fee Payment Portal" maxWidth="450px">
            <form onSubmit={handlePayFee}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Amount to Pay (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={fee.pendingAmount}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Payment Gateway / Mode *</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                >
                  <option value="Online NetBanking">Online NetBanking / UPI</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="Credit Card">Credit Card</option>
                </select>
              </div>

              <div style={{ textAlign: 'right' }}>
                <button type="button" onClick={() => setIsPayModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
                <button type="submit" disabled={actionLoading} className="btn btn-success">
                  {actionLoading ? 'Processing Payment...' : 'Confirm & Pay Now'}
                </button>
              </div>
            </form>
          </Modal>
        )}

      </main>
    </div>
  );
};

export default StudentFeesPage;
