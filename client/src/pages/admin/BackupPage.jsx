import React, { useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { backupService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Database, Download, Upload, ShieldCheck } from 'lucide-react';

const BackupPage = () => {
  const { showSuccess, showError } = useToast();
  const [downloading, setDownloading] = useState(false);
  const [restoring, setRestoring] = useState(false);

  const handleDownloadBackup = async () => {
    setDownloading(true);
    try {
      const blob = await backupService.exportBackup();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CIT_MongoDB_Backup_${new Date().toISOString().slice(0,10)}.json`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showSuccess('Database backup JSON exported safely!');
    } catch (err) {
      showError(err.message || 'Backup export failed');
    } finally {
      setDownloading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        setRestoring(true);
        const payload = JSON.parse(evt.target.result);
        const res = await backupService.restoreBackup({ backupPayload: payload });
        showSuccess(res.message || 'Database collections restored successfully!');
      } catch (err) {
        showError(err.message || 'Failed to restore database from backup file.');
      } finally {
        setRestoring(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Database Backup & Restoration</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Export formatted JSON snapshots of MongoDB collections or restore database state securely</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          
          {/* Download Backup Box */}
          <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <Download size={26} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Export Full Database Backup</h3>
            <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Download a complete JSON snapshot containing all Student records, Admissions, Faculty, Courses, Fees, Notices and Events.
            </p>
            <button onClick={handleDownloadBackup} disabled={downloading} className="btn btn-primary" style={{ width: '100%', padding: '0.875rem' }}>
              {downloading ? 'Generating JSON Backup...' : 'Download JSON Backup File'}
            </button>
          </div>

          {/* Restore Backup Box */}
          <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', backgroundColor: '#d1fae5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <Upload size={26} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Restore Database from Backup</h3>
            <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Select a valid `.json` backup file previously exported from Chanakya Institute of Technology system to restore MongoDB state.
            </p>
            
            <label className="btn btn-secondary" style={{ width: '100%', padding: '0.875rem', justifyContent: 'center', cursor: 'pointer' }}>
              <Upload size={18} /> {restoring ? 'Restoring MongoDB...' : 'Select & Restore JSON Backup'}
              <input type="file" accept=".json" onChange={handleFileUpload} disabled={restoring} style={{ display: 'none' }} />
            </label>
          </div>

        </div>
      </main>
    </div>
  );
};

export default BackupPage;
