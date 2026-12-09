/**
 * Single source of truth for identity, naming and links.
 * Keep wording here consistent: search engines and LLMs match on it.
 */
export const SITE = {
  url: 'https://connorgosell.com',
  name: 'Connor Gosell',
  shortTitle: 'Connor Gosell',
  locale: 'en_US',
  location: 'Inver Grove Heights, Minnesota',
  region: 'Minnesota',
  /** Entity-first one-liner, reused in meta, llms.txt and JSON-LD. */
  tagline:
    'Connor Gosell is a software engineer in Minnesota who builds production software for his own small businesses and works as a Digital Engineer 2 at Best Buy.',
  /** Optional: paste the token from Google Search Console's HTML-tag method. Leave empty if you verify by DNS. */
  googleSiteVerification: '',
  /** Optional: Bing Webmaster Tools msvalidate.01 token (or import from Search Console instead). */
  bingSiteVerification: '',
};

export const PROFILES = {
  github: 'https://github.com/cgosell',
  linkedin: 'https://www.linkedin.com/in/connor-g-669b1b131',
};

export type Org = {
  id: string;
  name: string;
  url?: string;
  type: 'Organization' | 'LocalBusiness' | 'GovernmentOrganization' | 'NGO';
  role: string;
  description: string;
  founded?: string;
};

export const ORGS: Record<string, Org> = {
  allRound: {
    id: 'all-round-contracting',
    name: 'All Round Contracting LLC',
    url: 'https://allroundcontractingllc.com',
    type: 'LocalBusiness',
    role: 'Owner',
    description:
      'Snow removal and landscaping company in Inver Grove Heights, Minnesota. Connor built its in-house ordering and CRM system.',
    founded: '2021',
  },
  gosellGardens: {
    id: 'gosell-gardens',
    name: 'Gosell Gardens',
    url: 'https://gosellgardens.com',
    type: 'LocalBusiness',
    role: 'Owner',
    description:
      'Family farm in Inver Grove Heights, Minnesota selling annuals, perennials, trees, shrubs, produce and eggs. Connor built all of its software.',
    founded: '2024',
  },
  snowloco: {
    id: 'snowloco',
    name: 'Snowloco',
    url: 'https://snowloco.com',
    type: 'Organization',
    role: 'Founder',
    description: 'Snowloco is a multi-tenant CRM for snow removal businesses, built by Connor Gosell.',
  },
  bestBuy: {
    id: 'best-buy',
    name: 'Best Buy',
    url: 'https://www.bestbuy.com',
    type: 'Organization',
    role: 'Digital Engineer 2',
    description: 'Retailer headquartered in Richfield, Minnesota.',
  },
  planningCommission: {
    id: 'igh-planning-commission',
    name: 'Inver Grove Heights Planning Commission',
    url: 'https://www.ighmn.gov/1250/Planning-Commission',
    type: 'GovernmentOrganization',
    role: 'Vice Chair',
    description:
      'Reviews land use applications and makes recommendations to the Inver Grove Heights City Council.',
  },
  ighDays: {
    id: 'igh-days',
    name: 'Inver Grove Heights Days',
    url: 'https://www.invergroveheightsdays.org',
    type: 'NGO',
    role: 'Planning Team Volunteer',
    description:
      "Nonprofit that organizes Inver Grove Heights Days, the city's annual multi-day community festival with a parade, fireworks and events across town.",
  },
};

export const EDUCATION = {
  school: 'Illinois State University',
  url: 'https://illinoisstate.edu',
  degree: 'Bachelor of Science',
};

/** Topics for Person.knowsAbout and the uses page. Only list things actually used. */
export const KNOWS_ABOUT = [
  'Software engineering',
  'Web development',
  'JavaScript',
  'Node.js',
  'React',
  'PostgreSQL',
  'Supabase',
  'Netlify',
  'Serverless functions',
  'Multi-tenant SaaS',
  'Raspberry Pi',
  'IoT monitoring and alerting',
  'Twilio',
  'Technical SEO',
  'Small business software',
  'Land use planning',
];

export const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/writing/', label: 'Writing' },
  { href: '/experience/', label: 'Experience' },
  { href: '/now/', label: 'Now' },
];

export const FOOTER_NAV = [
  { href: '/community/', label: 'Community' },
  { href: '/how-i-work/', label: 'How I work' },
  { href: '/uses/', label: 'Uses' },
  { href: '/contact/', label: 'Contact' },
  { href: '/sitemap/', label: 'Site map' },
  { href: '/rss.xml', label: 'RSS' },
  { href: '/llms.txt', label: 'llms.txt' },
];

/**
 * Drafts and "TODO" notes show in `astro dev` and Netlify deploy previews,
 * never in the production build (Netlify sets CONTEXT=production).
 */
export const SHOW_DRAFTS =
  import.meta.env.DEV || (!!process.env.CONTEXT && process.env.CONTEXT !== 'production');

export const abs = (path: string) => new URL(path, SITE.url).toString();
