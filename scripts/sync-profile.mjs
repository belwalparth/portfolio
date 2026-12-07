import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const sources = [
  { file: 'Profile.pdf', destination: 'public/Parth-Belwal-Profile.pdf' },
  { file: process.argv[2] || 'Parth_Belwal (3).pdf', destination: 'public/Parth-Belwal-Resume.pdf' },
];
const extracted = [];
for (const source of sources) {
  const task = getDocument({ data: new Uint8Array(await readFile(source.file)), useSystemFonts: true });
  const document = await task.promise;
  const pages = [];
  const links = new Set();
  for (let index = 1; index <= document.numPages; index++) {
    const page = await document.getPage(index);
    const content = await page.getTextContent();
    pages.push(content.items.map(item => 'str' in item ? item.str + (item.hasEOL ? '\n' : ' ') : '').join(''));
    for (const annotation of await page.getAnnotations()) if (annotation.url) links.add(annotation.url);
  }
  const text = pages.join('\n\n').trim();
  if (text.length < 100) throw new Error(`${source.file} did not contain enough readable text.`);
  extracted.push({ source: source.file, text, links: [...links] });
  await task.destroy();
}
await writeFile('lib/career-profile.json', JSON.stringify({
  source: 'LinkedIn profile and resume',
  text: extracted.map(item => `SOURCE: ${item.source}\n${item.text}\nLinks: ${item.links.join('\n')}`).join('\n\n') + '\n\nPortfolio update: Nyaya AI is the flagship project, an in-progress Indian consumer-rights legal awareness RAG assistant with a published web interface. Use the latest resume for its implemented approach and safeguards. Do not claim comprehensive legal coverage, independent legal review, or measured user impact.',
}, null, 2) + '\n');
for (const source of sources) await copyFile(source.file, source.destination);
console.log('Synced LinkedIn profile, resume, embedded links, and both downloadable PDFs.');
