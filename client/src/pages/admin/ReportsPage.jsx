import React, { useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { reportService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { exportToExcel, exportToPDFReport } from '../../utils/exportUtils';
import { BarChart2, FileSpreadsheet, Download, FileText } from 'lucide-react';

const ReportsPage = () => {
  const { showSuccess, showError } = useToast();
  const [selectedReport, setSelectedReport] = useState('students');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);

  const reportTypes = [
    { id: 'students', label: 'Enrolled Students Report' },
    { id: 'faculty', label: 'Faculty Directory Report' },
    { id: 'admissions', label: 'Admissions & Applications Report' },
    { id: 'courses', label: 'Course & Fee Structure Report' },
    { id: 'attendance', label: 'Attendance Audit Log Report' },
    { id: 'fees', label: 'Student Fees & Pending Balance Report' },
    { id: 'placements', label: 'Campus Placement Drives Report' }
  ];

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const res = await reportService.getData({ reportType: selectedReport });
      setReportData(res.data || []);
      showSuccess(`Report generated from MongoDB data successfully!`);
    } catch (err) {
      showError(err.message || 'Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  };

  const handleExportExcel = () => {
    if (!reportData || !Array.isArray(reportData)) return;
    exportToExcel(reportData, `CIT_${selectedReport.toUpperCase()}_REPORT`);
    showSuccess('Excel file exported!');
  };

  const handleExportPDF = () => {
    if (!reportData || !Array.isArray(reportData) || !reportData.length) return;
    const firstObj = reportData[0];
    const headers = Object.keys(firstObj).slice(0, 6);
    const rows = reportData.map(item => headers.map(h => String(item[h] || '')));
    exportToPDFReport(`CIT ${selectedReport.toUpperCase()} MASTER REPORT`, headers, rows, `CIT_${selectedReport}`);
    showSuccess('PDF report exported!');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar role="admin" />

      <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--navy-900)' }}>Institutional Reports Generator</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Generate real-time MongoDB reports and export directly to PDF or Excel spreadsheets</p>
        </div>

        {/* Report Selector Card */}
        <div style={{ backgroundColor: '#ffffff', padding: '2rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart2 size={20} color="var(--primary-600)" /> Select Target Report Module
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            {reportTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedReport(type.id)}
                style={{
                  padding: '1rem',
                  borderRadius: '0.625rem',
                  border: selectedReport === type.id ? '2px solid var(--primary-600)' : '1px solid var(--border-color)',
                  backgroundColor: selectedReport === type.id ? 'var(--primary-50)' : '#ffffff',
                  color: selectedReport === type.id ? 'var(--primary-800)' : 'var(--navy-800)',
                  fontWeight: selectedReport === type.id ? 700 : 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.875rem'
                }}
              >
                {type.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={handleGenerateReport} disabled={loading} className="btn btn-primary" style={{ padding: '0.75rem 1.75rem' }}>
              {loading ? 'Fetching MongoDB Data...' : 'Generate Live Report Data'}
            </button>

            {reportData && Array.isArray(reportData) && (
              <>
                <button onClick={handleExportExcel} className="btn btn-secondary">
                  <FileSpreadsheet size={16} /> Export to Excel (.xlsx)
                </button>
                <button onClick={handleExportPDF} className="btn btn-secondary">
                  <Download size={16} /> Export to PDF Report
                </button>
              </>
            )}
          </div>
        </div>

        {/* Data Preview */}
        {reportData && Array.isArray(reportData) && (
          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.875rem', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Previewing {reportData.length} records</h4>
            <div style={{ overflowX: 'auto', maxHeight: '400px' }}>
              <pre style={{ fontSize: '0.78125rem', backgroundColor: '#0f172a', color: '#38bdf8', padding: '1rem', borderRadius: '0.5rem' }}>
                {JSON.stringify(reportData.slice(0, 5), null, 2)}
              </pre>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default ReportsPage;
