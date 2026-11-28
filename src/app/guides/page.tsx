import Link from 'next/link';
import type { Metadata } from 'next';
import { guides } from '@/data/guides';
import { services } from '@/data/services';
import { buildMetadata, webPageSchema } from '@/lib/seo';
import { CONTENT_UPDATED } from '@/lib/routes';
import { absoluteUrl } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PageSchema } from '@/components/PageSchema';
import { MobileCallBar } from '@/components/MobileCallBar';
import { CtaBand, LinkCard, LinkPills, SectionHeading } from '@/components/Ui';

export const metadata: Metadata = buildMetadata({
  title: 'Sofa Care Guides | Cleaning Codes, Drying & Stains',
  description:
    'Practical sofa and upholstery care guides from London cleaners: cleaning codes explained, drying times, end-of-tenancy advice and safe home cleaning.',
  path: '/guides/',
  image: '/images/og/guide.jpg',
});

export default function GuidesHubPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Guides' }];

  return (
    <>
      <PageSchema
        crumbs={crumbs}
        nodes={[
          webPageSchema({
            path: '/guides/',
            name: 'Sofa Care Guides',
            type: 'CollectionPage',
            dateModified: CONTENT_UPDATED,
          }),
          {
            '@type': 'ItemList',
            name: 'Sofa care guides',
            itemListElement: guides.map((g, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/guides/${g.slug}/`),
              name: g.title,
            })),
          },
        ]}
      />
      <Breadcrumbs crumbs={crumbs} />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-content py-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="eyebrow">Guides</p>
            <h1 className="mt-2.5 text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Sofa and upholstery care guides
            </h1>
            <p className="mt-5 text-[1.075rem] leading-[1.7] text-ink-soft">
              Straight answers to the questions we are asked most on jobs across London — what the
              code on your sofa label means, how long cleaning takes to dry, what a landlord can
              expect at the end of a tenancy, and how to clean a sofa at home without damaging it.
              Each guide starts with the short answer, then goes into the detail.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container-content pb-14">
          <div className="grid gap-5 sm:grid-cols-2">
            {guides.map((g) => (
              <LinkCard
                key={g.slug}
                href={`/guides/${g.slug}/`}
                title={g.title}
                body={g.answer}
                footnote={`${g.readingMinutes} min read`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="defer-paint bg-brand-50/60">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Services"
            title="When you would rather have it done for you"
            intro="Every service page explains which fabrics the method suits, which it does not, and what it realistically removes."
          />
          <div className="mx-auto mt-8 max-w-4xl">
            <LinkPills links={services.map((s) => ({ path: `/services/${s.slug}/`, label: s.navLabel }))} />
            <p className="mt-6 text-[0.95rem] text-ink-soft">
              Or go back to{' '}
              <Link href="/" className="font-semibold text-brand-700 underline underline-offset-4">
                sofa cleaning in London
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
      <MobileCallBar />
    </>
  );
}
