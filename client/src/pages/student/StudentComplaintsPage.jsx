import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { complaintService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { AlertCircle, Plus, Send } from 'lucide-react';

const StudentComplaintsPage = () => {
  const { showSuccess, showError } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [category, setCategory] = useState('Academic');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchMyComplaints = async () => {
    try {
      setLoading(true);
      const res = await complaintService.getMyComplaints();
      setComplaints(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyComplaints();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await complaintService.submit({ category, title, description });
      showSuccess(res.message || 'Grievance submitted successfully!');
      setIsSubmitModalOpen(false);
      setTitle('');
      setDescription('');
      fetchMyComplaints();
    } catch (err) {
      showError(err.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Grievance & Complaint Portal</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Submit academic or facility complaints directly to campus administration</p>
          </div>

          <button onClick={() => setIsSubmitModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Submit New Grievance
          </button>
        </div>

        {/* Complaints List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '850px' }}>
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>Loading your complaints...</div>
          ) : complaints.length === 0 ? (
            <div style={{ padding: '3rem', backgroundColor: '#ffffff', borderRadius: '0.875rem', border: '1px solid var(--border-color)', textAlign: 'center', color: '#64748b' }}>
              No complaints submitted yet.
            </div>
          ) : (
            complaints.map((c) => (
              <div key={c._id} style={{ backgroundColor: '#ffffff', borderRadius: '0.875rem', padding: '1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <span className="badge badge-secondary" style={{ marginBottom: '0.35rem' }}>{c.category}</span>
                    <h3 style={{ fontSize: '1.125rem', color: 'var(--navy-900)' }}>{c.title}</h3>
                  </div>
                  <span className={`badge ${c.status === 'Resolved' ? 'badge-success' : c.status === 'In Progress' ? 'badge-primary' : c.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
                    {c.status}
                  </span>
                </div>

                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '1rem' }}>
                  {c.description}
                </p>

                {c.adminResponse && (
                  <div style={{ backgroundColor: '#f1f5f9', borderLeft: '4px solid var(--primary-600)', padding: '0.875rem 1rem', borderRadius: '0 0.5rem 0.5rem 0', fontSize: '0.84rem' }}>
                    <strong style={{ color: 'var(--primary-800)', display: 'block', marginBottom: '0.2rem' }}>Administration Reply:</strong>
                    {c.adminResponse}
                  </div>
                )}

                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.75rem' }}>
                  Submitted on: {new Date(c.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))
          )}
        </div>

        {/* SUBMIT GRIEVANCE MODAL */}
        <Modal isOpen={isSubmitModalOpen} onClose={() => setIsSubmitModalOpen(false)} title="Submit Student Grievance" maxWidth="550px">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
              >
                <option value="Academic">Academic / Examination</option>
                <option value="Hostel">Hostel Accommodation</option>
                <option value="Transport">Transport Bus Service</option>
                <option value="Facilities">Campus Infrastructure & Labs</option>
                <option value="Other">Other Issues</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Subject / Title *</label>
              <input
                type="text"
                required
                placeholder="Brief summary of your grievance"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Detailed Description *</label>
              <textarea
                required
                rows={4}
                placeholder="Explain your problem or grievance clearly..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
              />
            </div>

            <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
              <button type="button" onClick={() => setIsSubmitModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={submitting} className="btn btn-primary">
                {submitting ? 'Submitting...' : 'Submit Grievance'} <Send size={16} />
              </button>
            </div>
          </form>
        </Modal>

      </main>
    </div>
  );
};

export default StudentComplaintsPage;
