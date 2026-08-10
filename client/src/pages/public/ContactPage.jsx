import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { contactService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { MapPin, Phone, Mail, Globe, Send } from 'lucide-react';

const ContactPage = () => {
  const { showSuccess, showError } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setSubmitting(true);
    try {
      const res = await contactService.submit(form);
      showSuccess(res.message || 'Contact message sent!');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) { showError(err.message); } finally { setSubmitting(false); }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ backgroundColor: 'var(--navy-900)', color: '#ffffff', padding: '4rem 0 3rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: '#ffffff', fontSize: '2.5rem' }}>Contact Chanakya Institute of Technology</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Campus Address, Admission Helpline & Inquiry Form
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 1.5rem', flex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--navy-900)' }}>Campus Contact Details</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.6 }}>
              Feel free to visit our campus administration office during working hours (Monday - Saturday: 9:00 AM - 5:00 PM).
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9375rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <MapPin size={24} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                <div>
                  <strong>Campus Address:</strong>
                  <div style={{ color: '#64748b', marginTop: '0.2rem' }}>Chanakya Institute of Technology, Knowledge Campus, Metro Ring Road, PIN 380001</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Phone size={24} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                <div>
                  <strong>Admission Helpline:</strong>
                  <div style={{ color: '#64748b', marginTop: '0.2rem' }}>+91 (079) 2766-8800 / 8801</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Mail size={24} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                <div>
                  <strong>Official Email:</strong>
                  <div style={{ color: '#64748b', marginTop: '0.2rem' }}>info@cit.edu.in / admissions@cit.edu.in</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '2.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1.5rem' }}>Send Us a Message</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Your Name *</label>
                <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Email Address *</label>
                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Phone Number *</label>
                <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Subject *</label>
                <input type="text" required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>Message *</label>
                <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }} />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '0.875rem', marginTop: '0.5rem' }}>
                {submitting ? 'Sending...' : 'Send Message'} <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
