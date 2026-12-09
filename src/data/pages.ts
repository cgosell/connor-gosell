/** Static pages: used for OG image generation and llms.txt. Keep titles in sync with the pages. */
export const STATIC_PAGES = [
  { path: '/', title: 'Connor Gosell', kicker: 'Software engineer · Minnesota', llms: 'Home: intro and featured projects' },
  { path: '/about/', title: 'About Connor Gosell', kicker: 'About', llms: 'Full story: work, businesses, civic role, coaching, timeline, FAQ' },
  { path: '/projects/', title: 'Projects', kicker: 'Case studies', llms: 'Index of project case studies' },
  { path: '/experience/', title: 'Experience', kicker: 'Resume', llms: 'Resume in HTML; PDF at /resume.pdf' },
  { path: '/writing/', title: 'Writing', kicker: 'Build notes', llms: 'Blog posts and build notes; RSS at /rss.xml' },
  { path: '/community/', title: 'Community', kicker: 'Planning commission · IGH Days · Coaching', llms: 'Planning Commission role, Inver Grove Heights Days planning team, and soccer coaching experience' },
  { path: '/now/', title: 'Now', kicker: 'Current focus', llms: 'What Connor is focused on right now' },
  { path: '/how-i-work/', title: 'How I work', kicker: 'Principles', llms: 'Engineering principles, each tied to a project' },
  { path: '/uses/', title: 'Uses', kicker: 'Tools and stack', llms: 'Tools, platforms and hardware' },
  { path: '/contact/', title: 'Contact', kicker: 'GitHub · LinkedIn', llms: 'How to reach Connor (GitHub, LinkedIn)' },
  { path: '/sitemap/', title: 'Site map', kicker: 'All pages', llms: 'Human-readable list of every page' },
  { path: '/404/', title: 'Page not found', kicker: '404', llms: '' },
];
