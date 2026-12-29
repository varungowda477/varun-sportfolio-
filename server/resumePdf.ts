/**
 * Builds a standards-compliant PDF 1.4 resume document for Varun N.
 * Populated with verified education history, certifications, skills, projects,
 * and contact links supplied directly by the portfolio owner.
 */

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface TextLine {
  text: string;
  x: number;
  y: number;
  size: number;
  font: 'F1' | 'F2';
  color?: [number, number, number];
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildPlaceholderResumePdf(): Buffer {
  const lines: TextLine[] = [];
  const rules: Array<{ x1: number; y: number; x2: number; width: number; color: [number, number, number] }> = [];

  const left = 52;
  const right = 560;
  let y = 746;

  const darkInk: [number, number, number] = [0.05, 0.09, 0.16];
  const mutedInk: [number, number, number] = [0.33, 0.4, 0.49];
  const accentBlue: [number, number, number] = [0.15, 0.39, 0.92];
  const hairline: [number, number, number] = [0.82, 0.86, 0.91];

  const pushText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    color: [number, number, number] = darkInk
  ) => {
    lines.push({ text, x, y: yPos, size, font, color });
  };

  const addSectionHeader = (title: string) => {
    y -= 17;
    pushText(title.toUpperCase(), left, y, 9.5, 'F2', accentBlue);
    y -= 5;
    rules.push({ x1: left, y, x2: right, width: 0.75, color: hairline });
    y -= 14;
  };

  // Header
  pushText('Varun N.', left, y, 22, 'F2', darkInk);
  y -= 17;
  pushText(
    'BCA Student  |  Aspiring Full-Stack Developer  |  Data Science Enthusiast',
    left,
    y,
    10.5,
    'F1',
    mutedInk
  );
  y -= 14;
  pushText(
    'vngowda70@gmail.com   |   linkedin.com/in/varun-gowda-n-3020a0328   |   github.com/varun123',
    left,
    y,
    8.5,
    'F1',
    mutedInk
  );
  y -= 11;
  rules.push({ x1: left, y, x2: right, width: 1.1, color: accentBlue });

  // Summary
  addSectionHeader('Profile Summary');
  const summaryLines = wrapText(
    'Bachelor of Computer Applications (BCA) student specializing in Data Science at Ramaiah Institute of Business Studies, with project experience in Python, Java, C++, web technologies, MySQL, data analytics, and machine learning. Seeking internship opportunities in Software Development, Data Analytics, and Full-Stack Development.',
    98
  );
  for (const sLine of summaryLines) {
    pushText(sLine, left, y, 9.2, 'F1', darkInk);
    y -= 12.5;
  }

  // Education
  addSectionHeader('Education');
  pushText('Bachelor of Computer Applications (BCA) - Data Science', left, y, 9.8, 'F2', darkInk);
  pushText('Ongoing', 518, y, 8.8, 'F1', mutedInk);
  y -= 12.5;
  pushText('Ramaiah Institute of Business Studies   |   CGPA: 7.55', left, y, 9, 'F1', mutedInk);
  y -= 14.5;

  pushText('2nd PUC - CEBA Stream', left, y, 9.8, 'F2', darkInk);
  pushText('2024', 533, y, 8.8, 'F1', mutedInk);
  y -= 12.5;
  pushText('BGS PU College   |   Percentage: 91.17%', left, y, 9, 'F1', mutedInk);
  y -= 14.5;

  pushText('SSLC (10th Standard)', left, y, 9.8, 'F2', darkInk);
  pushText('2022', 533, y, 8.8, 'F1', mutedInk);
  y -= 12.5;
  pushText('Premier High School   |   Percentage: 72.48%', left, y, 9, 'F1', mutedInk);
  y -= 4;

  // Technical Skills
  addSectionHeader('Technical Skills');
  const skillRows: Array<[string, string]> = [
    ['Programming:', 'Python, Java, C++'],
    ['Frontend:', 'HTML, CSS, JavaScript'],
    ['Database:', 'MySQL'],
    ['Other:', 'Data Analytics, Machine Learning, Problem Solving'],
  ];
  for (const [label, value] of skillRows) {
    pushText(label, left, y, 9.2, 'F2', darkInk);
    pushText(value, left + 86, y, 9.2, 'F1', darkInk);
    y -= 13;
  }

  // Projects
  addSectionHeader('Projects');
  const projects: Array<{ title: string; stack: string; desc: string }> = [
    {
      title: 'Sales Prediction Using Python',
      stack: 'Python, Data Analytics, Machine Learning',
      desc: 'Predicting product sales using advertising data.',
    },
    {
      title: 'Titanic Survival Prediction',
      stack: 'Python, Data Analytics, Machine Learning',
      desc: 'Exploratory data analysis and machine learning modeling.',
    },
    {
      title: 'Student Management System',
      stack: 'Java, MySQL',
      desc: 'A Java and MySQL-based student record management application.',
    },
    {
      title: 'Iris Flower Classification',
      stack: 'Python, Machine Learning, Data Analytics',
      desc: 'Machine learning model to classify iris flower species.',
    },
  ];
  for (const proj of projects) {
    pushText(proj.title, left, y, 9.6, 'F2', darkInk);
    pushText(proj.stack, 368, y, 8.4, 'F1', mutedInk);
    y -= 12.5;
    const descLines = wrapText(proj.desc, 96);
    for (const dLine of descLines) {
      pushText(dLine, left + 8, y, 8.9, 'F1', mutedInk);
      y -= 12;
    }
    y -= 3;
  }

  // Certifications
  addSectionHeader('Certifications');
  pushText('Data Analytics Course (Gold Category Certificate)', left, y, 9.5, 'F2', darkInk);
  pushText('9 May 2025', 506, y, 8.5, 'F1', mutedInk);
  y -= 12.5;
  pushText('FutureSkills Prime & NASSCOM   |   ID: FSP/2025/4/10205570', left + 8, y, 8.8, 'F1', mutedInk);
  y -= 14.5;

  const guviTitleLines = wrapText(
    'Build & Deploy Apps with Google AI Studio & Multilingual AI Speech App with Vibe Coding',
    76
  );
  pushText(guviTitleLines[0], left, y, 9.4, 'F2', darkInk);
  pushText('22 Feb 2026', 501, y, 8.5, 'F1', mutedInk);
  y -= 12;
  if (guviTitleLines[1]) {
    pushText(guviTitleLines[1], left, y, 9.4, 'F2', darkInk);
    y -= 12;
  }
  pushText('GUVI & HCL   |   ID: 4708775eY1v714PUa5   |   guvi.in/certificate?id=4708775eY1v714PUa5', left + 8, y, 8.6, 'F1', mutedInk);

  // Build content stream
  const ops: string[] = [];
  for (const r of rules) {
    ops.push(`${r.color[0]} ${r.color[1]} ${r.color[2]} RG ${r.width} w ${r.x1} ${r.y} m ${r.x2} ${r.y} l S`);
  }
  for (const line of lines) {
    const c = line.color ?? darkInk;
    ops.push(
      `BT /${line.font} ${line.size} Tf ${c[0]} ${c[1]} ${c[2]} rg 1 0 0 1 ${line.x} ${line.y} Tm (${escapePdfText(line.text)}) Tj ET`
    );
  }
  const stream = ops.join('\n');
  const streamBytes = Buffer.byteLength(stream, 'utf8');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}
