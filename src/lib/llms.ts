import { SITE, PROFILES, ORGS, EDUCATION, abs } from '../data/site';
import { STATIC_PAGES } from '../data/pages';
import { getProjects, getPosts, projectPath, postPath } from './content';
import resume from '../data/resume.json';

const factLines = () => [
  `- Name: ${SITE.name}`,
  `- Role: Software engineer; Digital Engineer 2 at Best Buy (Associate Digital Engineer 2021, Digital Engineer 1 2022, Digital Engineer 2 since 2023; at Best Buy since 2016)`,
  `- Location: ${SITE.location}, USA`,
  `- Businesses: Owner of ${ORGS.gosellGardens.name} (founded 2024) and ${ORGS.allRound.name} (founded 2021); founder of ${ORGS.snowloco.name}`,
  `- Civic: Vice Chair, ${ORGS.planningCommission.name} (appointed 2025); Planning Team Volunteer, ${ORGS.ighDays.name} (since 2024; annual city festival: parade, fireworks, thousands of attendees)`,
  `- Coaching: Goalkeeping coach, Mundelein Soccer Club, Illinois (2015–2020)`,
  `- Interests: watching hockey, the outdoors, traveling, gardening`,
  `- Education: ${EDUCATION.degree}, ${EDUCATION.school}`,
  `- Profiles: GitHub ${PROFILES.github} ; LinkedIn ${PROFILES.linkedin}`,
  `- Contact: via GitHub or LinkedIn only`,
];

export async function buildLlmsTxt() {
  const projects = await getProjects();
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.tagline}`,
    '',
    `${SITE.name} builds and runs production software for businesses he owns: e-commerce and back-office systems, ordering and CRM software, IoT monitoring on Raspberry Pi, an AI sales agent, and Snowloco, a multi-tenant CRM for snow removal companies. Most of his work runs on Netlify and Supabase (PostgreSQL).`,
    '',
    '## Key facts',
    ...factLines(),
    '',
    '## Pages',
    ...STATIC_PAGES.filter((p) => p.llms).map((p) => `- [${p.title}](${abs(p.path)}): ${p.llms}`),
    `- [Resume PDF](${abs('/resume.pdf')}): Downloadable resume generated from the same data as /experience/`,
    '',
    '## Projects',
    ...projects.map((p) => `- [${p.data.title}](${abs(projectPath(p.id))}): ${p.data.description}`),
    '',
  ];
  if (posts.length) {
    lines.push('## Writing', ...posts.map((p) => `- [${p.data.title}](${abs(postPath(p.id))}): ${p.data.description}`), '');
  }
  lines.push(
    '## Organizations',
    ...Object.values(ORGS).map((o) => `- ${o.name}${o.url ? ` (${o.url})` : ''}: ${o.role}. ${o.description}`),
    '',
    '## Optional',
    `- [Full text for LLMs](${abs('/llms-full.txt')}): All case studies and resume details in one file`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  );
  return lines.join('\n');
}

const stripMdx = (body = '') =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<Diagram[\s\S]*?\/>/g, '[Architecture diagram on the web page]')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export async function buildLlmsFullTxt() {
  const projects = await getProjects();
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  type W = { name: string; position: string; startDate?: string; endDate?: string; summary?: string; highlights: string[] };
  const work = resume.work as W[];
  const out = [
    `# ${SITE.name}: full profile`,
    '',
    `> ${SITE.tagline}`,
    '',
    '## Key facts',
    ...factLines(),
    '',
    '## Experience',
    ...work.flatMap((w) => [
      `### ${w.position}, ${w.name}${w.startDate ? ` (${w.startDate}–${w.endDate ?? 'present'})` : ''}`,
      w.summary ?? '',
      ...w.highlights.map((h) => `- ${h}`),
      '',
    ]),
    '## Projects',
    '',
  ];
  for (const p of projects) {
    const d = p.data;
    out.push(
      `### ${d.title}`,
      `URL: ${abs(projectPath(p.id))}${d.url ? ` | Live: ${d.url}` : ''}`,
      `Role: ${d.role} | Status: ${d.status}${d.started ? ` | Started: ${d.started}` : ''}`,
      d.stack.length ? `Stack: ${d.stack.join(', ')}` : '',
      '',
      d.summary,
      '',
      stripMdx(p.body),
      '',
      d.results.length ? 'Results:\n' + d.results.map((r) => `- ${r}`).join('\n') : '',
      '',
    );
  }
  if (posts.length) {
    out.push('## Writing', '');
    for (const p of posts) out.push(`### ${p.data.title}`, abs(postPath(p.id)), '', stripMdx(p.body), '');
  }
  return out.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
}
