import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { noticeService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Bell } from 'lucide-react';

const StudentNoticesPage = () => {
  const { showError } = useToast();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    noticeService.getAll({ audience: 'Students' }).then(res => setNotices(res.data || [])).catch(err => showError(err.message)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Notice Board & Announcements</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Official notices published by campus administration and faculty</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '850px' }}>
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>Loading notices...</div>
          ) : notices.length === 0 ? (
            <div style={{ padding: '3rem', backgroundColor: '#ffffff', borderRadius: '0.875rem', textAlign: 'center' }}>No active notices found.</div>
          ) : (
            notices.map(n => (
              <div key={n._id} style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>{n.category}</span>
                <h3 style={{ fontSize: '1.125rem', color: 'var(--navy-900)', marginBottom: '0.5rem' }}>{n.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6 }}>{n.content}</p>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '1rem' }}>
                  Published by: <strong>{n.publishedBy}</strong> • {new Date(n.date).toLocaleDateString()}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentNoticesPage;
