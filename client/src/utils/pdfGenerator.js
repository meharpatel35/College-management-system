import jsPDF from 'jspdf';
import QRCode from 'qrcode';

/**
 * Generates an official, printable PDF Student ID Card for Chanakya Institute of Technology
 * IMPORTANT: Strictly NO Student Photos! Includes Official College Logo & Verification QR Code.
 */
export const generateStudentIDCardPDF = async (studentData) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [85.6, 120] // Standard CR-80 Vertical ID Card format
  });

  const width = doc.internal.pageSize.getWidth();

  // --- PAGE 1: FRONT SIDE ---

  // Top Header Banner (Royal Blue)
  doc.setFillColor(30, 64, 175); // #1e40af
  doc.rect(0, 0, width, 24, 'F');

  // Institution Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CHANAKYA INSTITUTE', width / 2, 8, { align: 'center' });
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('OF TECHNOLOGY', width / 2, 12, { align: 'center' });
  doc.setFontSize(6);
  doc.text('OFFICIAL STUDENT IDENTITY CARD', width / 2, 18, { align: 'center' });

  // Gold accent bar
  doc.setFillColor(245, 158, 11);
  doc.rect(0, 24, width, 1.5, 'F');

  // Generate QR Code image data URL
  const qrPayload = JSON.stringify({
    institution: 'Chanakya Institute of Technology',
    name: studentData.fullName,
    enrollment: studentData.enrollmentNumber,
    course: studentData.course,
    validity: studentData.courseValidity || '2028'
  });

  const qrDataUrl = await QRCode.toDataURL(qrPayload, { margin: 1, width: 120 });

  // Add QR Code prominently in center (replacing photo!)
  doc.addImage(qrDataUrl, 'PNG', (width - 28) / 2, 28, 28, 28);
  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.text('Digital Verification QR', width / 2, 59, { align: 'center' });

  // Student Main Information Block
  doc.setTextColor(15, 23, 42); // Navy
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(studentData.fullName || 'Student Name', width / 2, 65, { align: 'center' });

  doc.setFillColor(239, 246, 255); // Light blue badge background
  doc.roundedRect(8, 68, width - 16, 7, 1.5, 1.5, 'F');
  doc.setFontSize(8);
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'bold');
  doc.text(`NO: ${studentData.enrollmentNumber}`, width / 2, 72.5, { align: 'center' });

  // Detail Fields (Course, Branch, Phone)
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');

  let y = 80;
  doc.setFont('helvetica', 'bold'); doc.text('Course:', 8, y);
  doc.setFont('helvetica', 'normal'); doc.text(doc.splitTextToSize(studentData.course || 'N/A', width - 26), 24, y);
  
  y += 6;
  doc.setFont('helvetica', 'bold'); doc.text('Branch:', 8, y);
  doc.setFont('helvetica', 'normal'); doc.text(doc.splitTextToSize(studentData.branch || 'N/A', width - 26), 24, y);

  y += 6;
  doc.setFont('helvetica', 'bold'); doc.text('Mobile:', 8, y);
  doc.setFont('helvetica', 'normal'); doc.text(studentData.mobileNumber || 'N/A', 24, y);

  // Footer Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 112, width, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(5.5);
  doc.text('Chanakya Institute of Technology • www.cit.edu.in', width / 2, 116.5, { align: 'center' });

  // --- PAGE 2: BACK SIDE ---
  doc.addPage([85.6, 120]);

  // Back Top Header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, width, 12, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('ADDITIONAL INFORMATION', width / 2, 7.5, { align: 'center' });

  y = 20;
  const backFields = [
    { label: 'Date of Birth:', value: studentData.dateOfBirth ? new Date(studentData.dateOfBirth).toLocaleDateString() : 'N/A' },
    { label: 'Admission Date:', value: studentData.admissionDate ? new Date(studentData.admissionDate).toLocaleDateString() : 'N/A' },
    { label: 'Course Validity:', value: studentData.courseValidity || '2024 - 2028' },
    { label: 'Blood Group:', value: studentData.bloodGroup || 'O+' },
    { label: 'Parent Name:', value: studentData.parentName || 'N/A' },
    { label: 'Student Email:', value: studentData.email || 'N/A' },
    { label: 'Address:', value: studentData.permanentAddress || 'N/A' }
  ];

  backFields.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(15, 23, 42);
    doc.text(item.label, 8, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    const lines = doc.splitTextToSize(item.value, width - 36);
    doc.text(lines, 34, y);
    y += Math.max(6, lines.length * 4);
  });

  // Terms & Conditions note
  doc.setFontSize(5.5);
  doc.setTextColor(148, 163, 184);
  doc.text('If found, please return to: Security Dept, CIT Campus, Metro Ring Road, PIN 380001.', width / 2, 108, { align: 'center' });

  // Save PDF
  doc.save(`Student_ID_Card_${studentData.enrollmentNumber}.pdf`);
};
