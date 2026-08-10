import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import CollegeLogo from '../../components/common/CollegeLogo';
import { useAuth } from '../../context/AuthContext';
import { idCardService } from '../../services/api';
import { generateStudentIDCardPDF } from '../../utils/pdfGenerator';
import { useToast } from '../../context/ToastContext';
import QRCode from 'qrcode';
import { Download, ShieldCheck, RefreshCw, CreditCard } from 'lucide-react';

const StudentIDCardPage = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [studentData, setStudentData] = useState(null);
  const [qrUrl, setQrUrl] = useState('');
  const [activeSide, setActiveSide] = useState('front'); // 'front' | 'back'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.linkedProfile) {
      idCardService.getCard(user.linkedProfile._id).then(async (res) => {
        setStudentData(res.data.student);

        // Generate QR code data URL for preview
        const qrPayload = JSON.stringify({
          institution: 'Chanakya Institute of Technology',
          name: res.data.student.fullName,
          enrollment: res.data.student.enrollmentNumber,
          course: res.data.student.course,
          validity: res.data.student.courseValidity || '2028'
        });

        const url = await QRCode.toDataURL(qrPayload, { margin: 1, width: 140 });
        setQrUrl(url);
      }).catch(err => showError(err.message || 'Failed to load ID card details')).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleDownloadPDF = async () => {
    if (!studentData) return;
    try {
      await generateStudentIDCardPDF(studentData);
      showSuccess('Student ID Card PDF downloaded successfully!');
    } catch (err) {
      showError('Failed to generate ID Card PDF');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="student" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Digital Student Identity Card</h1>
            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Official printable ID Card with digital verification QR Code (Photo-Free System)</p>
          </div>

          <button onClick={handleDownloadPDF} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
            <Download size={18} /> Download Printable PDF ID Card
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>Loading ID Card details...</div>
        ) : !studentData ? (
          <div style={{ padding: '3rem', backgroundColor: '#ffffff', borderRadius: '0.875rem', textAlign: 'center' }}>
            No student profile linked yet.
          </div>
        ) : (
          <div style={{ maxWidth: '420px', margin: '0 auto' }}>
            
            {/* Front / Back Toggle Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
              <button
                onClick={() => setActiveSide('front')}
                className={`btn ${activeSide === 'front' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Front Side
              </button>
              <button
                onClick={() => setActiveSide('back')}
                className={`btn ${activeSide === 'back' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Back Side
              </button>
            </div>

            {/* ID CARD VISUAL PREVIEW CARD */}
            <div style={{
              width: '100%',
              minHeight: '480px',
              backgroundColor: '#ffffff',
              borderRadius: '1.25rem',
              boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.25)',
              border: '2px solid var(--border-color)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              
              {activeSide === 'front' ? (
                /* FRONT PREVIEW */
                <>
                  <div style={{ backgroundColor: 'var(--primary-800)', color: '#ffffff', padding: '1.25rem 1rem', textAlign: 'center', borderBottom: '3px solid #f59e0b' }}>
                    <CollegeLogo height={34} showText={false} />
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.02em', marginTop: '0.25rem' }}>
                      CHANAKYA INSTITUTE OF TECHNOLOGY
                    </div>
                    <div style={{ fontSize: '0.675rem', color: '#bfdbfe', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      OFFICIAL STUDENT IDENTITY CARD
                    </div>
                  </div>

                  <div style={{ padding: '1.5rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    {/* QR Code replaces Photo */}
                    {qrUrl && (
                      <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '0.75rem', backgroundColor: '#fff', boxShadow: 'var(--shadow-sm)', marginBottom: '0.75rem' }}>
                        <img src={qrUrl} alt="Digital Verification QR Code" style={{ width: '110px', height: '110px', display: 'block' }} />
                      </div>
                    )}
                    <div style={{ fontSize: '0.675rem', color: '#64748b', fontWeight: 600, marginBottom: '1rem' }}>
                      <ShieldCheck size={12} style={{ display: 'inline', marginRight: '0.25rem' }} /> Digital Verification QR
                    </div>

                    <h3 style={{ fontSize: '1.25rem', color: 'var(--navy-900)', marginBottom: '0.35rem' }}>
                      {studentData.fullName}
                    </h3>

                    <div style={{ backgroundColor: 'var(--primary-50)', color: 'var(--primary-800)', padding: '0.35rem 0.875rem', borderRadius: '9999px', fontSize: '0.8125rem', fontWeight: 700, marginBottom: '1rem' }}>
                      NO: {studentData.enrollmentNumber}
                    </div>

                    <div style={{ fontSize: '0.8125rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.25rem', textAlign: 'center' }}>
                      <div><strong>Course:</strong> {studentData.course}</div>
                      <div><strong>Branch:</strong> {studentData.branch}</div>
                      <div><strong>Mobile:</strong> {studentData.mobileNumber}</div>
                    </div>
                  </div>

                  <div style={{ backgroundColor: 'var(--navy-900)', color: '#94a3b8', padding: '0.75rem', textAlign: 'center', fontSize: '0.675rem' }}>
                    Chanakya Institute of Technology • Metro Ring Road, PIN 380001
                  </div>
                </>
              ) : (
                /* BACK PREVIEW */
                <>
                  <div style={{ backgroundColor: 'var(--navy-900)', color: '#ffffff', padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>ADDITIONAL CARD INFORMATION</div>
                  </div>

                  <div style={{ padding: '1.5rem', flex: 1, fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>DATE OF BIRTH</span><strong>{studentData.dateOfBirth ? new Date(studentData.dateOfBirth).toLocaleDateString() : 'N/A'}</strong></div>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>COURSE VALIDITY</span><strong>{studentData.courseValidity || '2024 - 2028'}</strong></div>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>BLOOD GROUP</span><strong>{studentData.bloodGroup || 'O+'}</strong></div>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PARENT / GUARDIAN</span><strong>{studentData.parentName}</strong></div>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>STUDENT EMAIL</span><strong>{studentData.email}</strong></div>
                    <div><span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>PERMANENT ADDRESS</span><strong>{studentData.permanentAddress}</strong></div>
                  </div>

                  <div style={{ backgroundColor: '#f1f5f9', color: '#64748b', padding: '0.75rem', textAlign: 'center', fontSize: '0.675rem' }}>
                    If found, please return to Security Dept, CIT Campus.
                  </div>
                </>
              )}

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default StudentIDCardPage;
