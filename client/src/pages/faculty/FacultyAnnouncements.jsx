import React, { useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { noticeService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Bell, Send } from 'lucide-react';

const FacultyAnnouncements = () => {
  const { showSuccess, showError } = useToast();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Academic');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await noticeService.create({ title, category, targetAudience: 'Students', content, isPublished: true });
      showSuccess(res.message || 'Announcement published to students!');
      setTitle(''); setContent('');
    } catch (err) { showError(err.message); } finally { setLoading(false); }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="faculty" />
      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Publish Student Announcement</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Broadcast class notices, assignment guidelines, or test alerts</p>
        </div>

        <div style={{ maxWidth: '650px', backgroundColor: '#ffffff', padding: '2rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Announcement Subject *</label>
              <input type="text" required placeholder="e.g. Assignment 2 Submission Deadline Extended" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Category *</label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}>
                <option value="Academic">Academic</option>
                <option value="Examination">Examination / Test</option>
                <option value="General">General Notice</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Detailed Message *</label>
              <textarea required rows={5} value={content} onChange={e => setContent(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0.875rem' }}>
              {loading ? 'Broadcasting...' : 'Publish Announcement'} <Send size={18} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default FacultyAnnouncements;
