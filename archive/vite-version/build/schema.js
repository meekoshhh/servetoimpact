import { readFileSync } from 'node:fs';

export const SITE = 'https://servetoimpact.org';
const ref = (id) => ({ '@id': `${SITE}/#${id}` });
const places = (...names) => names.map((name) => ({ '@type': 'Place', name: `${name}, Haiti` }));

// What a page is about, beyond being a page. Only facts that are also written on that page.
const extras = {
  'who-we-are': { type: 'AboutPage', mainEntity: ref('organization') },
  'get-involved': { type: 'ContactPage' },
  sponsorship: { mainEntity: {
    '@type': 'Service', name: 'Child sponsorship in Haiti', serviceType: 'Child sponsorship', provider: ref('organization'), areaServed: { '@type': 'Country', name: 'Haiti' },
    description: 'School enrollment, medical care and food for one child in Haiti.',
    offers: { '@type': 'Offer', price: 30, priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: 30, priceCurrency: 'USD', unitText: 'month' } },
  } },
  'next-gen-projects': { mainEntity: {
    '@type': 'Service', name: 'Sewing classes for young people in Haiti', serviceType: 'Vocational training', provider: ref('organization'), areaServed: places('Drouillard', 'Mirebalais', 'Passe-Pilons', 'Jonc'),
    audience: { '@type': 'Audience', audienceType: 'Teenagers and young adults' },
  } },
  'community-projects': { mentions: { '@type': 'SportsTeam', name: 'Football Club of Cesselesse', sport: 'Soccer', location: places('Lilavois')[0], sponsor: ref('organization') } },
  donate: { potentialAction: { '@type': 'DonateAction', recipient: ref('organization'), target: `${SITE}/donate` } },
};

const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// One connected graph per page: the organization, its founders, the site, this page, the way to it, and its questions.
export function schema({ slug, url, title, description, updated, html }) {
  const { type = 'WebPage', ...extra } = extras[slug] ?? {}, id = (part) => ({ '@id': `${url}#${part}` });
  const photo = html.match(/<(?:photo|poster) src="([\w-]+-haiti)"/)?.[1];
  const page = {
    '@type': type, ...id('page'), url, name: title, description, inLanguage: 'en', dateModified: updated,
    isPartOf: ref('website'), about: ref('organization'), publisher: ref('organization'),
    primaryImageOfPage: { '@type': 'ImageObject', url: photo ? `${SITE}/photos/${photo}.webp` : `${SITE}/share.jpg` },
    ...(slug && { breadcrumb: id('breadcrumb') }), ...extra,
  };
  const crumbs = slug && { '@type': 'BreadcrumbList', ...id('breadcrumb'), itemListElement: [['Home', `${SITE}/`], [title.split(' | ')[0], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  const questions = html.includes('class="faq"') && { '@type': 'FAQPage', ...id('faq'), isPartOf: id('page'), mainEntity: [...html.matchAll(/<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/gs)].map(([, q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) };
  return { '@context': 'https://schema.org', '@graph': [...JSON.parse(readFileSync('partials/organization.json', 'utf8')), page, crumbs, questions].filter(Boolean) };
}
