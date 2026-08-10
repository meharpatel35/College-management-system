import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import { libraryService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { BookMarked, Plus, Edit, Trash2 } from 'lucide-react';

const LibraryManagement = () => {
  const { showSuccess, showError } = useToast();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    bookTitle: '', author: '', isbn: '', category: 'Computer Science', totalCopies: 10, availableCopies: 10, rackNumber: 'Rack CS-01'
  });

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await libraryService.getAll();
      setBooks(res.data || []);
    } catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault(); setActionLoading(true);
    try {
      const res = await libraryService.create(formData);
      showSuccess(res.message || 'Book added');
      setIsAddModalOpen(false); fetchBooks();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    if (!selectedBook) return; setActionLoading(true);
    try {
      const res = await libraryService.delete(selectedBook._id);
      showSuccess(res.message || 'Book deleted');
      setIsDeleteModalOpen(false); setSelectedBook(null); fetchBooks();
    } catch (err) { showError(err.message); } finally { setActionLoading(false); }
  };

  const columns = [
    { header: 'Book Title', accessor: 'bookTitle', render: (r) => <strong>{r.bookTitle}</strong> },
    { header: 'Author', accessor: 'author' },
    { header: 'ISBN', accessor: 'isbn' },
    { header: 'Category', accessor: 'category' },
    { header: 'Total Copies', accessor: 'totalCopies' },
    { header: 'Available', accessor: 'availableCopies', render: (r) => <span className="badge badge-success">{r.availableCopies}</span> },
    { header: 'Rack Location', accessor: 'rackNumber' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Central Library Inventory</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage library catalogue, ISBN tracking and available copies</p>
          </div>
          <button onClick={() => { setFormData({ bookTitle: '', author: '', isbn: '', category: 'Computer Science', totalCopies: 10, availableCopies: 10, rackNumber: 'Rack CS-01' }); setIsAddModalOpen(true); }} className="btn btn-primary">
            <Plus size={18} /> Add New Book
          </button>
        </div>

        <DataTable columns={columns} data={books} loading={loading} searchPlaceholder="Search book title, author, ISBN..." actions={(row) => (
          <button onClick={() => { setSelectedBook(row); setIsDeleteModalOpen(true); }} className="btn btn-secondary" style={{ padding: '0.35rem 0.5rem', color: '#ef4444' }}>
            <Trash2 size={16} />
          </button>
        )} />

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Library Book" maxWidth="600px">
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Book Title *</label>
              <input type="text" required value={formData.bookTitle} onChange={e => setFormData({ ...formData, bookTitle: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Author *</label>
              <input type="text" required value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>ISBN Number *</label>
              <input type="text" required value={formData.isbn} onChange={e => setFormData({ ...formData, isbn: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Total Copies *</label>
              <input type="number" required min={1} value={formData.totalCopies} onChange={e => setFormData({ ...formData, totalCopies: Number(e.target.value), availableCopies: Number(e.target.value) })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Rack Location *</label>
              <input type="text" required value={formData.rackNumber} onChange={e => setFormData({ ...formData, rackNumber: e.target.value })} style={{ width: '100%', padding: '0.65rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>
            <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '1rem' }}>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-secondary" style={{ marginRight: '0.75rem' }}>Cancel</button>
              <button type="submit" disabled={actionLoading} className="btn btn-primary">{actionLoading ? 'Saving...' : 'Save Book'}</button>
            </div>
          </form>
        </Modal>

        <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} title="Delete Book" message={`Delete '${selectedBook?.bookTitle}'?`} type="danger" loading={actionLoading} />
      </main>
    </div>
  );
};

export default LibraryManagement;
