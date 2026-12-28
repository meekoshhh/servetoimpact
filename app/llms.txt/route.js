import { organization as org, pages, urlOf } from '@/lib/site';

export const dynamic = 'force-static';

// A plain summary for AI assistants: https://llmstxt.org
export const GET = () => new Response(`# ${org.name}

> ${org.description}

${org.legalName} is a registered 501(c)(3) nonprofit in the United States, tax ID ${org.taxID}. Contact: ${org.email}, ${org.telephone}.

## Pages

${pages.map((p) => `- [${p.title.split(' | ')[0]}](${urlOf(p)}): ${p.description}`).join('\n')}

## Reports

- [${org.subjectOf.name}](${org.subjectOf.url})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
