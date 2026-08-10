import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { hostelService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Home, Plus, Trash2 } from 'lucide-react';

const HostelManagement = () => {
  const { showSuccess, showError } = useToast();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    roomNumber: '', blockName: 'Chanakya Boys Hostel Block A', capacity: 2, feePerSemester: 25000, status: 'Available'
  });

  const fetchRooms = async () => {
    try { setLoading(true); const res = await hostelService.getAll(); setRooms(res.data || []); }
    catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await hostelService.create(formData);
      showSuccess(res.message || 'Hostel room created');
      setIsAddModalOpen(false); fetchRooms();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    if (!selectedRoom) return; setActionLoading(true);
    try {
      const res = await hostelService.delete(selectedRoom._id);
      showSuccess(res.message || 'Room deleted');
      setIsDeleteModalOpen(false); setSelectedRoom(null); fetchRooms();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const columns = [
    { header: 'Room No', accessor: 'roomNumber', render: (r) => <strong>{r.roomNumber}</strong> },
    { header: 'Hostel Block', accessor: 'blockName' },
    { header: 'Capacity', accessor: 'capacity' },
    { header: 'Occupied', accessor: 'occupied' },
    { header: 'Fee/Semester (₹)', accessor: 'feePerSemester', render: (r) => `₹${r.feePerSemester?.toLocaleString()}` },
    { header: 'Status', accessor: 'status', render: (r) => <span className={`badge ${r.status === 'Available' ? 'badge-success' : 'badge-danger'}`}>{r.status}</span> }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Hostel Residence Management</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage hostel rooms, block capacity and availability status</p>
          </div>
          <button onClick={() => { setFormData({ roomNumber: '', blockName: 'Chanakya Boys Hostel Block A', capacity: 2, feePerSemester: 25000, status: 'Available' }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Add Hostel Room
          </button>
        </div>

        <DataTable columns={columns} data={rooms} loading={loading} searchPlaceholder="Search room number, block name..." actions={(row) => (
          <button onClick={() => { setSelectedRoom(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
            <Trash2 size={16} />
          </button>
        )} />

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Hostel Room" maxWidth="500px">
          <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Room Number *</label>
              <input type="text" required placeholder="e.g. A-103" value={formData.roomNumber} onChange={e => setFormData({ ...formData, roomNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Hostel Block *</label>
              <input type="text" required value={formData.blockName} onChange={e => setFormData({ ...formData, blockName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Fee per Semester (₹) *</label>
              <input type="number" required value={formData.feePerSemester} onChange={e => setFormData({ ...formData, feePerSemester: Number(e.target.value) })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Room'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} title="Delete Room" message={`Delete room '${selectedRoom?.roomNumber}'?`} type="danger" loading={actionLoading} />
      </main>
    </div>
  );
};

export default HostelManagement;
