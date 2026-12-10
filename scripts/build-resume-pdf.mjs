// Generates public/resume.pdf from src/data/resume.json (the same data as /experience/).
// Runs automatically before `npm run dev` and `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const resume = JSON.parse(fs.readFileSync(path.join(root, 'src/data/resume.json'), 'utf8'));
const outFile = path.join(root, 'public/resume.pdf');

const INK = '#1c1e1a';
const MUTED = '#5a5e55';
const ACCENT = '#2f6a3a';
const range = (s, e) => (!s && !e ? '' : s && e && s === e ? s : `${s ?? ''}–${e ?? 'present'}`);

const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 48, bottom: 48, left: 54, right: 54 },
  info: {
    Title: `${resume.basics.name} – Resume`,
    Author: resume.basics.name,
    Subject: resume.basics.label,
    Keywords: resume.skills.flatMap((s) => s.keywords).join(', '),
  },
});
const stream = fs.createWriteStream(outFile);
doc.pipe(stream);
const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;

const heading = (text) => {
  doc.moveDown(0.8);
  doc.font('Helvetica-Bold').fontSize(11).fillColor(ACCENT).text(text.toUpperCase(), { characterSpacing: 1 });
  const y = doc.y + 2;
  doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.margins.left + width, y).lineWidth(0.5).strokeColor('#d9d4c7').stroke();
  doc.moveDown(0.4);
};
const entry = (title, meta, summary, bullets = []) => {
  doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(title, { continued: !!meta });
  if (meta) doc.font('Helvetica').fillColor(MUTED).text(`   ${meta}`);
  if (summary) doc.font('Helvetica').fontSize(10).fillColor(INK).text(summary, { width });
  for (const b of bullets) doc.font('Helvetica').fontSize(10).fillColor(INK).text(`•  ${b}`, { width, indent: 8 });
  doc.moveDown(0.45);
};

// Header
const b = resume.basics;
doc.font('Helvetica-Bold').fontSize(22).fillColor(INK).text(b.name);
doc.font('Helvetica').fontSize(11).fillColor(MUTED).text(`${b.label} · ${b.location.city}, ${b.location.region}`);
const links = [b.url, ...b.profiles.map((p) => p.url)].map((u) => u.replace(/^https?:\/\/(www\.)?/, ''));
doc.fillColor(ACCENT).text(links.join('   ·   '));
doc.moveDown(0.5);
doc.font('Helvetica').fontSize(10.5).fillColor(INK).text(b.summary, { width });

// Work, grouping consecutive roles at the same employer
heading('Experience');
let i = 0;
while (i < resume.work.length) {
  const name = resume.work[i].name;
  const roles = [];
  while (i < resume.work.length && resume.work[i].name === name) roles.push(resume.work[i++]);
  if (roles.length === 1) {
    const r = roles[0];
    entry(`${r.position}, ${r.name}`, range(r.startDate, r.endDate), r.summary, r.highlights);
  } else {
    const starts = roles.map((r) => r.startDate).filter(Boolean).sort();
    const current = roles.some((r) => r.startDate && !r.endDate);
    const end = current ? undefined : roles.map((r) => r.endDate).filter(Boolean).sort().pop();
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(name, { continued: true });
    doc.font('Helvetica').fillColor(MUTED).text(`   ${range(starts[0], end)}`);
    for (const r of roles) {
      doc.font('Helvetica').fontSize(10).fillColor(INK).text(r.position, { continued: true });
      doc.fillColor(MUTED).text(`   ${range(r.startDate, r.endDate)}`);
      for (const h of r.highlights) doc.fillColor(INK).text(`•  ${h}`, { width, indent: 8 });
    }
    doc.moveDown(0.45);
  }
}

heading('Community');
for (const v of resume.volunteer) entry(`${v.position}, ${v.organization}`, range(v.startDate, v.endDate), v.summary);

heading('Education');
for (const e of resume.education) entry(e.institution, '', e.studyType);

heading('Skills');
for (const s of resume.skills) {
  doc.font('Helvetica-Bold').fontSize(10).fillColor(INK).text(`${s.name}: `, { continued: true });
  doc.font('Helvetica').text(s.keywords.join(', '));
}

heading('Selected projects');
doc.font('Helvetica').fontSize(10).fillColor(INK).text(resume.projects.map((p) => p.name).join(' · '), { width });
doc.fillColor(MUTED).text('Case studies: connorgosell.com/projects');

doc.end();
await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});
console.log(`resume.pdf written (${fs.statSync(outFile).size} bytes)`);
