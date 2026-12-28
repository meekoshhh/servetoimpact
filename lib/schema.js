import graph from './organization.json';
import { SITE, pageOf, urlOf } from './site';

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

// The words inside a piece of JSX, without its links and tags.
const words = (node) => (Array.isArray(node) ? node.map(words).join('') : typeof node === 'object' ? words(node?.props?.children ?? '') : String(node));

// One connected graph per page: the organization, its founders, the site, this page, the way to it, and its questions.
export function schemaOf(slug, faq) {
  const page = pageOf(slug), url = urlOf(page), { title, description, updated, photo } = page;
  const { type = 'WebPage', ...extra } = extras[slug] ?? {}, id = (part) => ({ '@id': `${url}#${part}` });
  return { '@context': 'https://schema.org', '@graph': [...graph, {
    '@type': type, ...id('page'), url, name: title, description, inLanguage: 'en', dateModified: updated,
    isPartOf: ref('website'), about: ref('organization'), publisher: ref('organization'),
    primaryImageOfPage: { '@type': 'ImageObject', url: photo ? `${SITE}/photos/${photo}.webp` : `${SITE}/share.jpg` },
    ...(slug && { breadcrumb: id('breadcrumb') }), ...extra,
  },
  slug && { '@type': 'BreadcrumbList', ...id('breadcrumb'), itemListElement: [['Home', `${SITE}/`], [title.split(' | ')[0], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  faq && { '@type': 'FAQPage', ...id('faq'), isPartOf: id('page'), mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: words(a) } })) },
  ].filter(Boolean) };
}
