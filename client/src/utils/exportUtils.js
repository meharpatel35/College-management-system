import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * Export JSON array of data to Excel file (.xlsx)
 */
export const exportToExcel = (data, fileName = 'CIT_Data_Export') => {
  if (!data || !data.length) return;
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  XLSX.writeFile(workbook, `${fileName}_${new Date().toISOString().slice(0, 10)}.xlsx`);
};

/**
 * Export table data to printable PDF Report
 */
export const exportToPDFReport = (title, headers, rows, fileName = 'CIT_Report') => {
  const doc = new jsPDF('landscape');

  // Add College Logo Header text
  doc.setFillColor(30, 64, 175);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 20, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('CHANAKYA INSTITUTE OF TECHNOLOGY', 14, 12);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Official Academic Report: ${title} | Date: ${new Date().toLocaleDateString()}`, 14, 17);

  doc.autoTable({
    startY: 26,
    head: [headers],
    body: rows,
    theme: 'grid',
    headStyles: { fillStyle: 'F', fillColor: [30, 64, 175], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 8, cellPadding: 3 }
  });

  doc.save(`${fileName}_${new Date().toISOString().slice(0, 10)}.pdf`);
};
