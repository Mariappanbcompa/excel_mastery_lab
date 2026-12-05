import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { toJsDate } from './validation';

const LEVEL_THEMES = {
  Basic: {
    primary: [16, 124, 65], // #107c41
    secondary: [11, 92, 48],
    accent: [52, 211, 153],
    subtitle: 'FOUNDATION LEVEL • 36 FORMULAS • 108 PRACTICE STAGES'
  },
  Intermediate: {
    primary: [15, 118, 110], // #0f766e
    secondary: [17, 94, 89],
    accent: [45, 212, 191],
    subtitle: 'INTERMEDIATE LEVEL • 34 FORMULAS • 102 PRACTICE STAGES'
  },
  Advanced: {
    primary: [6, 78, 59], // #064e3b
    secondary: [180, 83, 9], // gold accent
    accent: [245, 158, 11],
    subtitle: 'ADVANCED LEVEL • 20 FORMULAS • 60 PRACTICE STAGES'
  }
};

async function loadImageAsDataUrl(src) {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function buildCertificateFilename(studentName, courseName) {
  const safeName = String(studentName || 'Student')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const safeCourse = String(courseName || 'Excel_Formula_Mastery')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `${safeName}_${safeCourse}_Certificate.pdf`;
}

export async function downloadCertificatePdf(cert, { isSample = false } = {}) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const width = doc.internal.pageSize.getWidth(); // 297mm
  const height = doc.internal.pageSize.getHeight(); // 210mm
  const theme = LEVEL_THEMES[cert.curriculumLevel] || LEVEL_THEMES.Basic;

  // Background
  doc.setFillColor(252, 253, 252);
  doc.rect(0, 0, width, height, 'F');

  // Outer decorative border
  doc.setDrawColor(...theme.primary);
  doc.setLineWidth(2.2);
  doc.rect(10, 10, width - 20, height - 20);

  // Inner thin border
  doc.setDrawColor(...theme.accent);
  doc.setLineWidth(0.7);
  doc.rect(14, 14, width - 28, height - 28);

  // Top header ribbon
  doc.setFillColor(...theme.primary);
  doc.rect(14, 14, width - 28, 22, 'F');

  // Logo
  const logoData = await loadImageAsDataUrl(`${import.meta.env.BASE_URL}assets/images/logo-icon.png`);
  if (logoData) {
    doc.addImage(logoData, 'PNG', 20, 16.5, 17, 17);
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('MASTER MINDZ IT SOLUTIONS', 42, 25);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('EXCEL FORMULA MASTERY LAB • VERIFIED CREDENTIAL', 42, 31);

  // Main Title
  doc.setTextColor(...theme.secondary);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text('CERTIFICATE OF COMPLETION', width / 2, 56, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...theme.primary);
  doc.text(theme.subtitle, width / 2, 63, { align: 'center' });

  // Presented to
  doc.setTextColor(90, 100, 110);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('This certificate is proudly presented to', width / 2, 76, { align: 'center' });

  // Student Name (auto-fit)
  const studentName = String(cert.studentName || 'Student');
  let nameFontSize = 28;
  if (studentName.length > 26) nameFontSize = 22;
  if (studentName.length > 38) nameFontSize = 18;
  doc.setTextColor(15, 23, 42);
  doc.setFont('times', 'bold');
  doc.setFontSize(nameFontSize);
  doc.text(studentName, width / 2, 91, { align: 'center' });

  // Underline under name
  doc.setDrawColor(...theme.accent);
  doc.setLineWidth(0.8);
  doc.line(width / 2 - 65, 95, width / 2 + 65, 95);

  // Course Description
  doc.setTextColor(60, 70, 80);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text('for successfully completing all required practical formula challenges in', width / 2, 106, { align: 'center' });

  doc.setTextColor(...theme.primary);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(cert.courseName || `${cert.curriculumLevel} Excel Formula Mastery`, width / 2, 116, { align: 'center' });

  doc.setTextColor(80, 90, 100);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    'Demonstrating proficiency in real-world spreadsheet modeling, formula syntax, and analytical problem solving.',
    width / 2,
    125,
    { align: 'center' }
  );

  // Dates & Metadata
  const compDate = toJsDate(cert.completionDate)?.toLocaleDateString() || 'N/A';
  const issueDate = toJsDate(cert.issueDate)?.toLocaleDateString() || new Date().toLocaleDateString();

  doc.setFontSize(9.5);
  doc.setTextColor(50, 60, 70);
  doc.text(`Date of Completion: ${compDate}`, 24, 152);
  doc.text(`Date of Issue: ${issueDate}`, 24, 158);
  doc.setFont('courier', 'bold');
  doc.text(`Certificate ID: ${isSample ? 'SAMPLE-PREVIEW (NOT OFFICIAL)' : cert.certificateId}`, 24, 164);

  // Verification URL
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Verify online: ${cert.verificationUrl}`, 24, 171);

  if (isSample) {
    doc.setTextColor(220, 38, 38);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(34);
    doc.text('SAMPLE PREVIEW', width / 2, 138, { align: 'center', angle: 20 });
  }

  // Signature Area (Center)
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.5);
  doc.line(width / 2 - 32, 163, width / 2 + 32, 163);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('Master Mindz IT Solutions', width / 2, 169, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Authorised Curriculum Issuer', width / 2, 174, { align: 'center' });

  // QR Code (Bottom Right)
  const qrDataUrl = await QRCode.toDataURL(cert.verificationUrl || cert.certificateId, {
    width: 180,
    margin: 1
  });
  doc.addImage(qrDataUrl, 'PNG', width - 56, 144, 32, 32);
  doc.setFontSize(7.5);
  doc.text('Scan to Verify', width - 40, 180, { align: 'center' });

  const filename = buildCertificateFilename(cert.studentName, cert.courseName);
  doc.save(isSample ? `SAMPLE_${filename}` : filename);
}
