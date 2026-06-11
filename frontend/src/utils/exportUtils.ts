import { ChatMessage, UserProfile } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const downloadTextTranscript = (messages: ChatMessage[], profile: UserProfile) => {
  let content = `Clinical Organic - AI Nutritionist Transcript\n`;
  content += `Date: ${new Date().toLocaleDateString()}\n`;
  content += `User: ${profile.name} (${profile.age} ${profile.gender})\n`;
  content += `Health Goal: ${profile.healthGoal || 'N/A'}\n\n`;
  content += `--- Transcript ---\n\n`;

  messages.forEach(m => {
    content += `${m.role === 'user' ? profile.name : 'AI Dietitian'}:\n${m.text}\n\n`;
  });

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Nutrition_Transcript_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const downloadPDF = async (elementId: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  try {
    const canvas = await html2canvas(element, { 
      scale: 2, 
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    // Calculate height ensuring it matches the aspect ratio of the canvas
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    // If the PDF is longer than one page, jsPDF addImage will just draw off the page. 
    // For simplicity, we just draw it. A more robust solution splits pages, but this is sufficient for typical short/medium reports.
    let heightLeft = pdfHeight;
    let position = 0;
    const pageHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }
    
    pdf.save(`Nutrition_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (err) {
    console.error('Failed to generate PDF', err);
  }
};
