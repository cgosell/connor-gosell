import { SITE, PROFILES, ORGS, EDUCATION, KNOWS_ABOUT, abs } from '../data/site';

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const orgId = (id: string) => `${SITE.url}/#org-${id}`;

export function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.name,
    url: SITE.url + '/',
    image: abs('/og/index.png'),
    description: SITE.tagline,
    jobTitle: 'Digital Engineer 2',
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Software Engineer',
      occupationLocation: { '@type': 'State', name: 'Minnesota' },
    },
    worksFor: { '@id': orgId(ORGS.bestBuy.id) },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: EDUCATION.school,
      url: EDUCATION.url,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Inver Grove Heights',
      addressRegion: 'MN',
      addressCountry: 'US',
    },
    knowsAbout: KNOWS_ABOUT,
    memberOf: [
      {
        '@type': 'OrganizationRole',
        roleName: ORGS.planningCommission.role,
        startDate: '2025',
        memberOf: { '@id': orgId(ORGS.planningCommission.id) },
      },
      {
        '@type': 'OrganizationRole',
        roleName: ORGS.ighDays.role,
        startDate: '2024',
        memberOf: { '@id': orgId(ORGS.ighDays.id) },
      },
    ],
    sameAs: [
      PROFILES.github,
      PROFILES.linkedin,
      ORGS.allRound.url,
      ORGS.gosellGardens.url,
      ORGS.snowloco.url,
    ],
  };
}

export function orgNodes() {
  return Object.values(ORGS).map((o) => {
    const node: Record<string, unknown> = {
      '@type': o.type,
      '@id': orgId(o.id),
      name: o.name,
      description: o.description,
    };
    if (o.url) node.url = o.url;
    if (o.founded) node.foundingDate = o.founded;
    if (o.role === 'Owner' || o.role === 'Founder') node.founder = { '@id': PERSON_ID };
    if (o.type === 'LocalBusiness') {
      node.address = {
        '@type': 'PostalAddress',
        addressLocality: 'Inver Grove Heights',
        addressRegion: 'MN',
        addressCountry: 'US',
      };
    }
    return node;
  });
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url + '/',
    name: SITE.name,
    description: SITE.tagline,
    inLanguage: 'en-US',
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

export function breadcrumbNode(crumbs: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqNode(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export { orgId };
