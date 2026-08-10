import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { noticeService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Bell, Plus, Edit, Trash2 } from 'lucide-react';

const NoticeManagement = () => {
  const { showSuccess, showError } = useToast();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Academic',
    targetAudience: 'All',
    content: '',
    isPublished: true
  });

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const res = await noticeService.getAll();
      setNotices(res.data || []);
    } catch (err) {
      showError(err.message || 'Failed to fetch notices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await noticeService.create(formData);
      showSuccess(res.message || 'Notice published');
      setIsAddModalOpen(false);
      fetchNotices();
    } catch (err) {
      showError(err.message || 'Failed to publish notice');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteNotice = async () => {
    if (!selectedNotice) return;
    setActionLoading(true);
    try {
      const res = await noticeService.delete(selectedNotice._id);
      showSuccess(res.message || 'Notice deleted');
      setIsDeleteModalOpen(false);
      setSelectedNotice(null);
      fetchNotices();
    } catch (err) {
      showError(err.message || 'Delete failed');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    { header: 'Title', accessor: 'title', render: (row) => <strong style={{ color: 'var(--navy-900)' }}>{row.title}</strong> },
    { header: 'Category', accessor: 'category' },
    { header: 'Audience', accessor: 'targetAudience', render: (row) => <span className="badge badge-primary">{row.targetAudience}</span> },
    { header: 'Published By', accessor: 'publishedBy' },
    { header: 'Date', accessor: 'date', render: (row) => new Date(row.date).toLocaleDateString() }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Notice Board & Announcements</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Publish official circulars for Students, Faculty, or All Users</p>
          </div>
          <button onClick={() => { setFormData({ title: '', category: 'Academic', targetAudience: 'All', content: '', isPublished: true }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Create & Publish Notice
          </button>
        </div>

        <DataTable
          columns={columns}
          data={notices}
          loading={loading}
          searchPlaceholder="Search notice title, category..."
          actions={(row) => (
            <button onClick={() => { setSelectedNotice(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
              <Trash2 size={16} />
            </button>
          )}
        />

        {/* CREATE NOTICE MODAL */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create New Notice" maxWidth="600px">
          <form onSubmit={handleCreateNotice} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Notice Title *</label>
              <input type="text" required placeholder="e.g. Mid-Semester Exam Schedule 2026" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Category *</label>
                <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                  <option value="Academic">Academic</option>
                  <option value="Examination">Examination</option>
                  <option value="Admission">Admission</option>
                  <option value="Placement">Placement</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Target Audience *</label>
                <select value={formData.targetAudience} onChange={e => setFormData({ ...formData, targetAudience: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                  <option value="All">All Campus Users</option>
                  <option value="Students">Students Only</option>
                  <option value="Faculty">Faculty Only</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Content Details *</label>
              <textarea required rows={4} value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Publishing...' : 'Publish Notice'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteNotice}
          title="Delete Notice"
          message={`Are you sure you want to delete notice '${selectedNotice?.title}'?`}
          confirmText="Delete Notice"
          type="danger"
          loading={actionLoading}
          loadingText="Deleting..."
        />

      </main>
    </div>
  );
};

export default NoticeManagement;
