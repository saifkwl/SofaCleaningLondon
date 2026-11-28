import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { guides } from '@/data/guides';
import { priceGroups, MINIMUM_CHARGE } from '@/data/pricing';
import { absoluteUrl, site } from '@/lib/site';

// Written out as a plain file at build time, like robots.txt and sitemap.xml.
export const dynamic = 'force-static';

/**
 * /llms.txt — a plain-Markdown summary of the business for AI assistants and
 * answer engines (the llmstxt.org convention). Generated from the same data
 * the pages render, so prices, services and areas can never drift from the
 * site itself.
 */
function fromText(value: string) {
  return value.startsWith('£') ? `From ${value}` : value;
}

export function GET() {
  const gbp = site.currencySymbol;
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> Mobile sofa, couch, upholstery, leather, mattress and carpet cleaning across Greater London, ${site.openingHours.opens}–${site.openingHours.closes} seven days a week. Fabric identified and tested before any product is used, cleaning method chosen by fabric, and the price fixed before work starts.`,
    '',
    `- Phone / WhatsApp: ${site.phoneDisplay}`,
    `- Website: ${absoluteUrl('/')}`,
    `- Minimum call-out: ${gbp}${MINIMUM_CHARGE}. Quotes are free.`,
    '- Same prices everywhere in London. Our van is ULEZ compliant.',
    '',
    '## Services',
    '',
    ...services.map(
      (s) => `- [${s.navLabel}](${absoluteUrl(`/services/${s.slug}/`)}): ${s.summary} ${fromText(s.keyFacts[s.keyFacts.length - 1].value)}.`,
    ),
    '',
    '## Prices',
    '',
    `- [Full price list](${absoluteUrl('/sofa-cleaning-prices-london/')})`,
    ...priceGroups.flatMap((g) => [
      '',
      `### ${g.title}`,
      '',
      ...g.items.map((i) => `- ${i.item}: ${gbp}${i.from}–${gbp}${i.to} (${i.minutes})`),
    ]),
    '',
    '## Areas covered',
    '',
    ...areas.map(
      (a) => `- [Sofa cleaning in ${a.name}](${absoluteUrl(`/areas-we-cover/${a.slug}/`)}): ${a.postcodes.join(', ')} — ${a.localAuthority}.`,
    ),
    '',
    '## Guides',
    '',
    ...guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}/`)}): ${g.answer}`),
    '',
    '## Optional',
    '',
    `- [About us](${absoluteUrl('/about-us/')})`,
    `- [Reviews](${absoluteUrl('/reviews/')})`,
    `- [Contact](${absoluteUrl('/contact-us/')})`,
    `- [Get a quote](${absoluteUrl('/get-a-quote/')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
