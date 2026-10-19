import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), '.next/server/app');
const files = [
  'index.html',
  'blog.html',
  'blog/why-watching-300-hours-of-tutorials-made-me-a-worse-developer.html',
  'projects.html',
  'projects/notesbuddy.html',
  'journey.html',
  'journey/certificates.html',
  'contact.html',
  'links.html',
  'work-experience.html',
];

function pick(html, re) {
  const match = html.match(re);
  return match ? match[1] : 'MISSING';
}

let failed = false;

for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const canon = pick(html, /rel="canonical" href="([^"]+)"/);
  const ogurl = pick(html, /property="og:url" content="([^"]+)"/);
  const ogimg = pick(html, /property="og:image" content="([^"]+)"/);
  const robots = pick(html, /name="robots" content="([^"]+)"/);
  const title = pick(html, /<title>(.*?)<\/title>/);
  const localhost = html.includes('localhost') || html.includes('127.0.0.1');
  if (localhost || !canon.startsWith('https://harshityadav.dev')) failed = true;
  console.log(
    [
      file,
      `title=${title}`,
      `canon=${canon}`,
      `og=${ogurl}`,
      `img=${ogimg}`,
      `robots=${robots}`,
      `h1=${(html.match(/<h1/g) || []).length}`,
      `ld=${(html.match(/application\/ld\+json/g) || []).length}`,
      `localhost=${localhost}`,
    ].join('\n  '),
  );
}

for (const file of ['robots.txt.body', 'sitemap.xml.body', 'llms.txt.body']) {
  const body = fs.readFileSync(path.join(root, file), 'utf8');
  console.log(`\n===== ${file} localhost=${body.includes('localhost')} =====`);
  console.log(body.slice(0, 1500));
  if (body.includes('localhost') || body.includes('ramx')) failed = true;
}

if (failed) {
  console.error('\nRendered SEO check failed');
  process.exit(1);
}

console.log('\nRendered SEO check passed');
