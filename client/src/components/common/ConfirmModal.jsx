import React from 'react';
import Modal from './Modal';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger', // 'danger' | 'success' | 'warning'
  loading = false,
  loadingText = 'Processing...'
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="450px">
      <div style={{ textAlign: 'center', padding: '0.5rem 0 1.5rem 0' }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: type === 'danger' ? '#fee2e2' : type === 'success' ? '#d1fae5' : '#fef3c7',
          color: type === 'danger' ? '#ef4444' : type === 'success' ? '#10b981' : '#f59e0b',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem'
        }}>
          {type === 'danger' && <AlertTriangle size={28} />}
          {type === 'success' && <CheckCircle size={28} />}
          {type === 'warning' && <AlertTriangle size={28} />}
        </div>
        <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
          {message}
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            disabled={loading}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`btn ${type === 'danger' ? 'btn-danger' : type === 'success' ? 'btn-success' : 'btn-primary'}`}
            disabled={loading}
          >
            {loading ? loadingText : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
