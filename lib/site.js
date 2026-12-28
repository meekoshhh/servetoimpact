import graph from './organization.json';

export const SITE = 'https://servetoimpact.org';
export const organization = graph[0];

// What each page says about itself in search results. `updated` is the date its content last changed: change it when you edit the text.
export const pages = [
  { slug: '', updated: '2026-12-26', photo: 'sewing-class-passe-pilons-haiti',
    title: 'Help Children in Haiti | Serve to Impact',
    description: 'Serve to Impact is a Haitian-founded nonprofit. We help children and young people in Haiti go to school, learn to sew and play football. See the projects and how to help.' },
  { slug: 'who-we-are', updated: '2026-12-26', photo: 'food-drive-2018-children-haiti',
    title: 'Who We Are: A Haitian-Founded Nonprofit | Serve to Impact',
    description: 'Pierre-Camy Destine left Haiti after the 2010 earthquake. His father stayed to help. Together they founded Serve to Impact to train the next generation in Haiti.' },
  { slug: 'mission', updated: '2026-12-26', photo: 'next-gen-students-haiti',
    title: 'Our Mission: Helping Youth in Haiti | Serve to Impact',
    description: 'Our mission is to equip the next generation in Haiti to become agents of change in their communities. Why we focus on teenagers, and why trades matter.' },
  { slug: 'strategy', updated: '2026-12-26', photo: 'community-children-haiti',
    title: 'Our Strategy for Youth in Haiti | Serve to Impact',
    description: 'We partner with churches and schools in Haiti, sponsor vocational training for young people, and teach health, money and civic skills alongside the trade.' },
  { slug: 'beliefs', updated: '2026-12-26', photo: 'student-at-sewing-machine-haiti',
    title: 'Beliefs: A Christian Nonprofit in Haiti | Serve to Impact',
    description: 'The Christian beliefs behind our work in Haiti: the next generation, sustainability over dependency, the dignity of every person, and leading by serving.' },
  { slug: 'next-gen-projects', updated: '2026-12-26', photo: 'sewing-class-mirebalais-haiti',
    title: 'Vocational Training in Haiti | Serve to Impact',
    description: 'Our sewing classes give young people in Drouillard, Mirebalais, Passe-Pilons and Jonc, Haiti a trade. 102 students took part in 2024.' },
  { slug: 'community-projects', updated: '2026-12-26', photo: 'football-club-cesselesse-haiti',
    title: 'Community Projects in Haiti | Serve to Impact',
    description: 'Community projects in Haiti: a boys football club in Lilavois, food for families fleeing gangs, a church roof in Mirebalais, a water well and school repairs.' },
  { slug: 'covid-19-response', updated: '2026-12-26', photo: 'handwashing-station-drouillard-haiti',
    title: 'COVID-19 Response in Haiti | Serve to Impact',
    description: 'In 2020 we installed a chlorinated handwashing station at a school in Drouillard, Haiti, and opened it to the whole community during the COVID-19 pandemic.' },
  { slug: 'sponsorship', updated: '2026-12-26', photo: 'students-in-school-uniform-haiti',
    title: 'Sponsor a Child in Haiti for $30 a Month | Serve to Impact',
    description: 'Sponsor a child in Haiti for $30 a month. It pays for school enrollment, medical care and food, plus social activities at our local center. Tax-deductible.' },
  { slug: 'get-involved', updated: '2026-12-26', photo: 'community-children-haiti',
    title: 'Get Involved: Help Haiti With Us | Serve to Impact',
    description: 'Ways to help Haiti with Serve to Impact: become an ambassador, sponsor a child, join the list for future impact trips, or partner with us. Email or call us.' },
  { slug: 'donate', updated: '2026-12-26', photo: 'music-class-haiti',
    title: 'Donate to Help Children in Haiti | Serve to Impact',
    description: 'Donate to help children in Haiti go to school and learn a trade. Give once or monthly. Serve to Impact is a 501(c)(3), so your gift is tax-deductible.' },
];
export const pageOf = (slug) => pages.find((p) => p.slug === slug);
export const urlOf = ({ slug }) => `${SITE}/${slug}`;

export function metadataOf(slug) {
  const page = pageOf(slug), { title, description } = page, url = urlOf(page);
  return {
    title, description,
    alternates: { canonical: url },
    robots: { 'max-image-preview': 'large' },
    openGraph: { type: 'website', siteName: organization.name, locale: 'en_US', title, description, url, images: [{ url: `${SITE}/share.jpg`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  };
}
