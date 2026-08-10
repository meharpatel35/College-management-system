import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { admissionService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, UserPlus, FileCheck } from 'lucide-react';

const AdmissionsPage = () => {
  const { showSuccess, showError } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'Male',
    dateOfBirth: '',
    course: 'B.Tech in Computer Science & Engineering',
    branch: 'Computer Science & Engineering',
    courseValidity: '2026 - 2030',
    permanentAddress: '',
    mobileNumber: '',
    studentEmail: '',
    parentName: '',
    parentMobileNumber: '',
    parentEmail: '',
    aadhaarNumber: '',
    bloodGroup: 'O+'
  });

  const coursesList = [
    { course: 'B.Tech in Computer Science & Engineering', branch: 'Computer Science & Engineering' },
    { course: 'B.Tech in Information Technology', branch: 'Information Technology' },
    { course: 'B.Tech in Electronics & Communication', branch: 'Electronics & Communication Engineering' },
    { course: 'B.Tech in Mechanical Engineering', branch: 'Mechanical Engineering' },
    { course: 'Master of Computer Applications (MCA)', branch: 'Computer Applications' },
    { course: 'Master of Business Administration (MBA)', branch: 'Management Studies' }
  ];

  const handleCourseChange = (e) => {
    const selectedCourseName = e.target.value;
    const found = coursesList.find(c => c.course === selectedCourseName);
    setFormData({
      ...formData,
      course: selectedCourseName,
      branch: found ? found.branch : formData.branch
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await admissionService.submit(formData);
      showSuccess(res.message || 'Admission application submitted!');
      setSubmittedData(res.data);
    } catch (err) {
      showError(err.message || 'Admission submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Header Banner */}
      <div style={{ backgroundColor: 'var(--navy-900)', color: '#ffffff', padding: '3.5rem 0 3rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ color: '#ffffff', fontSize: '2.5rem' }}>Online Admission Application 2026</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Join Chanakya Institute of Technology • AICTE Approved Engineering & PG Campus
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '3.5rem 1.5rem', flex: 1 }}>
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          
          {submittedData ? (
            /* Application Success Receipt Screen */
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '1rem',
              padding: '3rem',
              textAlign: 'center',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#d1fae5', color: '#10b981', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <CheckCircle2 size={36} />
              </div>
              <h2 style={{ fontSize: '2rem', color: 'var(--navy-900)' }}>Admission Application Received!</h2>
              <p style={{ color: '#64748b', marginTop: '0.5rem', fontSize: '1rem' }}>
                Your application has been successfully saved in Chanakya Institute of Technology database.
              </p>

              {/* Receipt Summary Box */}
              <div style={{
                margin: '2rem 0',
                padding: '1.5rem',
                backgroundColor: '#f1f5f9',
                borderRadius: '0.75rem',
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                fontSize: '0.875rem'
              }}>
                <div>
                  <span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>APPLICATION ID</span>
                  <strong style={{ fontSize: '1.1rem', color: 'var(--primary-700)' }}>{submittedData.applicationId}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>APPLICANT NAME</span>
                  <strong style={{ fontSize: '1rem' }}>{submittedData.fullName}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>SELECTED PROGRAM</span>
                  <strong>{submittedData.course}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b', display: 'block', fontSize: '0.75rem' }}>STATUS</span>
                  <span className="badge badge-warning">Pending Admin Verification</span>
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '2rem' }}>
                Our Admission Cell will verify your details. Upon approval, your official Enrollment Number and ERP login access will be activated.
              </p>

              <button onClick={() => setSubmittedData(null)} className="btn btn-primary">
                <UserPlus size={18} /> Submit Another Application
              </button>
            </div>
          ) : (
            /* Main Admission Form */
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '1rem',
              padding: '2.5rem',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-md)'
            }}>
              
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileCheck size={24} color="var(--primary-600)" /> Student Registration & Admission Form
                </h2>
                <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem' }}>
                  All fields marked with (*) are mandatory for verification.
                </p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                
                {/* Full Name */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Student Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full legal name as per 10th marksheet"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Gender */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Gender *</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Date of Birth */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Course Selection */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Course Program *</label>
                  <select
                    value={formData.course}
                    onChange={handleCourseChange}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                  >
                    {coursesList.map((c, i) => (
                      <option key={i} value={c.course}>{c.course}</option>
                    ))}
                  </select>
                </div>

                {/* Branch */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Branch / Specialization *</label>
                  <input
                    type="text"
                    readOnly
                    value={formData.branch}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: '#f1f5f9', outline: 'none' }}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Student Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Student Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="student@example.com"
                    value={formData.studentEmail}
                    onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Parent Name */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Father/Mother full name"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Parent Mobile */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Parent Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Parent contact number"
                    value={formData.parentMobileNumber}
                    onChange={(e) => setFormData({ ...formData, parentMobileNumber: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Permanent Address */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Permanent Residence Address *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="House No, Street, City, State, PIN Code"
                    value={formData.permanentAddress}
                    onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                {/* Optional Fields */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Aadhaar Number (Optional)</label>
                  <input
                    type="text"
                    placeholder="12-digit Aadhaar Number"
                    value={formData.aadhaarNumber}
                    onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.35rem' }}>Blood Group (Optional)</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                {/* Submit Action */}
                <div style={{ gridColumn: '1 / -1', marginTop: '1rem', textAlign: 'right' }}>
                  <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '0.875rem 2.5rem', fontSize: '1rem' }}>
                    {submitting ? 'Submitting Application...' : 'Submit Admission Application'}
                  </button>
                </div>

              </form>

            </div>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdmissionsPage;
