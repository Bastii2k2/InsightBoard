import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const EXPORT_ELEMENT_ID = 'dashboard-export';
const SCALE = 2;

async function captureCanvas() {
  const element = document.getElementById(EXPORT_ELEMENT_ID);
  if (!element) throw new Error(`Element #${EXPORT_ELEMENT_ID} not found`);
  return html2canvas(element, { scale: SCALE, useCORS: true, logging: false });
}

export async function exportToPDF(filename = 'insightboard-report.pdf') {
  const canvas = await captureCanvas();
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] });
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save(filename);
}

export async function exportToPNG(filename = 'insightboard-report.png') {
  const canvas = await captureCanvas();
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
