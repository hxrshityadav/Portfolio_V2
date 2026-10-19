import fs from 'node:fs';
import path from 'node:path';

import {
  INDEXABLE_PATHS,
  NOINDEX_PATHS,
  PRODUCTION_ORIGIN,
  blogPosting,
  canonicalUrl,
  isOwnedCaseStudy,
  personAndWebsite,
  projectList,
  resolveSiteOrigin,
} from '../src/lib/site.ts';

function readFrontmatter(file: string): Record<string, string> {
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data: Record<string, string> = {};
  if (!match?.[1]) return data;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv?.[1] || kv[2] === undefined) continue;
    data[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '');
  }
  return data;
}

const root = process.cwd();
const failures: string[] = [];

function assert(condition: boolean, message: string) {
  if (!condition) failures.push(message);
}

const productionOrigin = resolveSiteOrigin({
  NODE_ENV: 'production',
  NEXT_PUBLIC_URL: 'http://localhost:3000',
});
assert(
  productionOrigin === PRODUCTION_ORIGIN,
  `production build kept localhost origin: ${productionOrigin}`,
);

const devOrigin = resolveSiteOrigin({
  NODE_ENV: 'development',
  NEXT_PUBLIC_URL: 'http://localhost:3000',
});
assert(
  devOrigin === 'http://localhost:3000',
  `development origin changed: ${devOrigin}`,
);

const customOrigin = resolveSiteOrigin({
  NODE_ENV: 'production',
  NEXT_PUBLIC_URL: 'https://harshityadav.dev',
});
assert(
  customOrigin === 'https://harshityadav.dev',
  'custom https origin rejected',
);

assert(
  canonicalUrl('/', PRODUCTION_ORIGIN) === 'https://harshityadav.dev',
  'homepage canonical is not the apex URL',
);

const titles = new Map<string, string>();
for (const pathname of INDEXABLE_PATHS) {
  const url = canonicalUrl(pathname, PRODUCTION_ORIGIN);
  assert(
    url.startsWith('https://harshityadav.dev'),
    `${pathname} is not on the production origin`,
  );
  assert(
    !url.includes('localhost'),
    `${pathname} canonical contains localhost`,
  );
  assert(
    !NOINDEX_PATHS.includes(pathname as (typeof NOINDEX_PATHS)[number]),
    `${pathname} is both indexable and noindex`,
  );
}

assert(
  canonicalUrl('/links', PRODUCTION_ORIGIN) ===
    'https://harshityadav.dev/links',
  'links canonical is wrong',
);
assert(
  !INDEXABLE_PATHS.includes('/links' as (typeof INDEXABLE_PATHS)[number]),
  'links page is in the sitemap path list',
);

const blogDir = path.join(root, 'src/data/blog');
const blogSlugs = fs
  .readdirSync(blogDir)
  .filter((file) => file.endsWith('.mdx'));

for (const file of blogSlugs) {
  const slug = file.replace(/\.mdx$/, '');
  const data = readFrontmatter(path.join(blogDir, file));
  const title = data.title ?? '';
  const description = data.description ?? '';
  assert(Boolean(title), `${file} is missing a title`);
  assert(Boolean(description), `${file} is missing a description`);
  if (titles.has(title)) failures.push(`duplicate title: ${title}`);
  titles.set(title, slug);
  const url = canonicalUrl(`/blog/${slug}`, PRODUCTION_ORIGIN);
  assert(!url.includes('localhost'), `blog canonical is localhost: ${url}`);
  if (data.isPublished === 'true') {
    const json = blogPosting({
      title,
      description,
      slug,
      datePublished: data.date ?? '',
      image: data.image,
    });
    JSON.parse(JSON.stringify(json));
    assert(
      json.mainEntityOfPage === url,
      `BlogPosting URL mismatch for ${slug}`,
    );
  }
}

const projectDir = path.join(root, 'src/data/projects');
const studyFiles = fs
  .readdirSync(projectDir)
  .filter((file) => file.endsWith('.mdx'));
let ownedStudies = 0;

for (const file of studyFiles) {
  const data = readFrontmatter(path.join(projectDir, file));
  const owned = isOwnedCaseStudy({
    title: data.title,
    github: data.github,
    live: data.live,
  });
  if (owned) ownedStudies += 1;
  const slug = file.replace(/\.mdx$/, '');
  const url = canonicalUrl(`/projects/${slug}`, PRODUCTION_ORIGIN);
  assert(
    !url.includes('localhost'),
    `case study canonical is localhost: ${url}`,
  );
}

assert(
  studyFiles.length === 12,
  `expected 12 case-study files, found ${studyFiles.length}`,
);
assert(
  ownedStudies === 0,
  `${ownedStudies} template case studies were marked as owned portfolio work`,
);

const graph = personAndWebsite('Software developer and content creator.');
JSON.parse(JSON.stringify(graph));
const graphText = JSON.stringify(graph);
assert(!graphText.includes('localhost'), 'person schema contains localhost');
assert(
  graphText.includes('https://x.com/HxrshitYadav'),
  'person schema is missing the X profile',
);
assert(
  !graphText.includes('HxshitYadav'),
  'person schema still uses the mismatched X handle',
);

const projects = projectList([
  {
    title: 'ResuMate: AI Resume Builder',
    description:
      'A powerful AI-driven resume builder that helps users craft professional resumes instantly.',
    url: 'https://resumate.harshityadav.dev',
  },
]);
JSON.parse(JSON.stringify(projects));

const hero = fs.readFileSync(path.join(root, 'src/config/Hero.tsx'), 'utf8');
for (const profile of [
  'https://x.com/HxrshitYadav',
  'https://www.linkedin.com/in/hxrshityadav/',
  'https://github.com/HxrshitYadav',
  'https://medium.com/@hxrshityadav',
]) {
  assert(hero.includes(profile), `homepage hero is missing ${profile}`);
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `- ${failure}`).join('\n'));
  process.exit(1);
}

console.log(
  `SEO checks passed (${INDEXABLE_PATHS.length} indexable paths, ${blogSlugs.length} essays, ${studyFiles.length} unlisted case studies).`,
);
