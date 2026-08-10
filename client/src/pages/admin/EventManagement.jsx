import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { eventService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Calendar, Plus, Trash2 } from 'lucide-react';

const EventManagement = () => {
  const { showSuccess, showError } = useToast();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '', category: 'Technical', date: new Date().toISOString().slice(0, 10), location: 'Auditorium Hall A', description: '', organizer: 'CIT Student Council', isPublished: true
  });

  const fetchEvents = async () => {
    try { setLoading(true); const res = await eventService.getAll(); setEvents(res.data || []); }
    catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await eventService.create(formData);
      showSuccess(res.message || 'Event created');
      setIsAddModalOpen(false); fetchEvents();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    if (!selectedEvent) return; setActionLoading(true);
    try {
      const res = await eventService.delete(selectedEvent._id);
      showSuccess(res.message || 'Event deleted');
      setIsDeleteModalOpen(false); setSelectedEvent(null); fetchEvents();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const columns = [
    { header: 'Event Title', accessor: 'title', render: (r) => <strong>{r.title}</strong> },
    { header: 'Category', accessor: 'category' },
    { header: 'Event Date', accessor: 'date', render: (r) => new Date(r.date).toLocaleDateString() },
    { header: 'Location', accessor: 'location' },
    { header: 'Organizer', accessor: 'organizer' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Campus Event Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Schedule and publish technical symposiums, sports events, workshops and seminars</p>
          </div>
          <button onClick={() => { setFormData({ title: '', category: 'Technical', date: new Date().toISOString().slice(0, 10), location: 'Auditorium Hall A', description: '', organizer: 'CIT Student Council', isPublished: true }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Create New Event
          </button>
        </div>

        <DataTable columns={columns} data={events} loading={loading} searchPlaceholder="Search event title, category, location..." actions={(row) => (
          <button onClick={() => { setSelectedEvent(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
            <Trash2 size={16} />
          </button>
        )} />

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create Campus Event" maxWidth="600px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Event Title *</label>
              <input type="text" required placeholder="CHANAKYA TECHFEST 2026" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Category *</label>
              <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                <option value="Technical">Technical</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="Seminar">Seminar / Workshop</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Event Date *</label>
              <input type="date" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Location / Venue *</label>
              <input type="text" required value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Organizer *</label>
              <input type="text" required value={formData.organizer} onChange={e => setFormData({ ...formData, organizer: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Event Description *</label>
              <textarea required rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Event'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} title="Delete Event" message={`Delete event '${selectedEvent?.title}'?`} type="danger" loading={actionLoading} />
      </main>
    </div>
  );
};

export default EventManagement;
