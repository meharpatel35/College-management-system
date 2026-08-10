import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { transportService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Bus, Plus, Trash2 } from 'lucide-react';

const TransportManagement = () => {
  const { showSuccess, showError } = useToast();
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    routeNumber: '', routeName: '', busNumber: '', driverName: '', driverContact: '', monthlyFee: 1500, totalSeats: 45, availableSeats: 45
  });

  const fetchRoutes = async () => {
    try { setLoading(true); const res = await transportService.getAll(); setRoutes(res.data || []); }
    catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { fetchRoutes(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await transportService.create(formData);
      showSuccess(res.message || 'Transport route added');
      setIsAddModalOpen(false); fetchRoutes();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    if (!selectedRoute) return; setActionLoading(true);
    try {
      const res = await transportService.delete(selectedRoute._id);
      showSuccess(res.message || 'Route deleted');
      setIsDeleteModalOpen(false); setSelectedRoute(null); fetchRoutes();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const columns = [
    { header: 'Route No', accessor: 'routeNumber', render: (r) => <strong>{r.routeNumber}</strong> },
    { header: 'Route Name / Stops', accessor: 'routeName' },
    { header: 'Bus Number', accessor: 'busNumber' },
    { header: 'Driver Name', accessor: 'driverName' },
    { header: 'Driver Phone', accessor: 'driverContact' },
    { header: 'Monthly Fee (₹)', accessor: 'monthlyFee', render: (r) => `₹${r.monthlyFee?.toLocaleString()}` }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Campus Transport Bus Routes</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage college bus routes, driver details and monthly transport fees</p>
          </div>
          <button onClick={() => { setFormData({ routeNumber: '', routeName: '', busNumber: '', driverName: '', driverContact: '', monthlyFee: 1500, totalSeats: 45, availableSeats: 45 }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Add Transport Route
          </button>
        </div>

        <DataTable columns={columns} data={routes} loading={loading} searchPlaceholder="Search route number, bus number, driver..." actions={(row) => (
          <button onClick={() => { setSelectedRoute(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
            <Trash2 size={16} />
          </button>
        )} />

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Transport Route" maxWidth="600px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Route Number *</label>
              <input type="text" required placeholder="e.g. R-03" value={formData.routeNumber} onChange={e => setFormData({ ...formData, routeNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Bus Number *</label>
              <input type="text" required placeholder="GJ-01-CIT-1003" value={formData.busNumber} onChange={e => setFormData({ ...formData, busNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Route Stops Description *</label>
              <input type="text" required placeholder="Central Railway Station -> CIT Campus" value={formData.routeName} onChange={e => setFormData({ ...formData, routeName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Driver Name *</label>
              <input type="text" required value={formData.driverName} onChange={e => setFormData({ ...formData, driverName: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Driver Contact *</label>
              <input type="tel" required value={formData.driverContact} onChange={e => setFormData({ ...formData, driverContact: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Route'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} title="Delete Route" message={`Delete transport route '${selectedRoute?.routeNumber}'?`} type="danger" loading={actionLoading} />
      </main>
    </div>
  );
};

export default TransportManagement;
