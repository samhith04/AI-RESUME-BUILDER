import React from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const PDFExport = ({ resumeRef }) => {
  const exportToPDF = async () => {
    const resumeElement = resumeRef.current;
    if (!resumeElement) return;

    try {
      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('resume.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <button
      onClick={exportToPDF}
      className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
    >
      Export as PDF
    </button>
  );
};

export default PDFExport; 