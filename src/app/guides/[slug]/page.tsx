import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getGuide, guides } from '@/data/guides';
import { getService } from '@/data/services';
import { getImage } from '@/data/images';
import { articleSchema, buildMetadata, faqSchema, webPageSchema } from '@/lib/seo';
import { site } from '@/lib/site';
import { PageSchema } from '@/components/PageSchema';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Faq } from '@/components/Faq';
import { MobileCallBar } from '@/components/MobileCallBar';
import { CtaBand, DataTable, LinkCard, SectionHeading } from '@/components/Ui';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.title,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}/`,
    image: getImage(guide.image).og,
  });
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}/`;
  const image = getImage(guide.image);
  const related = guide.relatedServices.map((s) => getService(s)).filter(Boolean);
  const otherGuides = guides.filter((g) => g.slug !== guide.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides/' },
    { name: guide.navLabel },
  ];

  return (
    <>
      <PageSchema
        crumbs={crumbs}
        nodes={[
          webPageSchema({
            path,
            name: guide.title,
            description: guide.metaDescription,
            dateModified: guide.dateModified,
          }),
          articleSchema({
            path,
            headline: guide.h1,
            description: guide.metaDescription,
            image: image.og,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
          faqSchema(guide.faqs),
        ]}
      />
      <Breadcrumbs crumbs={crumbs} />

      <article>
        <header className="bg-gradient-to-b from-brand-50 to-white">
          <div className="container-content py-10 sm:py-14">
            <div className="mx-auto max-w-3xl">
              <p className="eyebrow">Sofa care guide</p>
              <h1 className="mt-2.5 text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.7rem]">
                {guide.h1}
              </h1>
              <p className="mt-4 text-sm text-ink-muted">
                By the {site.name} team · Updated{' '}
                <time dateTime={guide.dateModified}>{formatDate(guide.dateModified)}</time> ·{' '}
                {guide.readingMinutes} min read
              </p>

              <div className="mt-7 rounded-xl2 border-l-4 border-brand-600 bg-white p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-700">Short answer</p>
                <p className="mt-2 text-[1.05rem] leading-[1.7] text-ink">{guide.answer}</p>
              </div>

              <div className="mt-8 overflow-hidden rounded-xl2 border border-brand-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-auto w-full"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="container-content pb-6">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="On this page" className="rounded-xl2 border border-brand-100 bg-brand-50/50 p-5">
              <p className="text-sm font-bold text-ink">On this page</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-[0.95rem]">
                {guide.sections.map((sec, i) => (
                  <li key={sec.h2}>
                    <a href={`#s${i + 1}`} className="text-brand-700 hover:underline">
                      {sec.h2}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {guide.sections.map((sec, i) => (
              <section key={sec.h2} id={`s${i + 1}`} className="scroll-mt-24 pt-12">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{sec.h2}</h2>

                {sec.paragraphs && (
                  <div className="prose-body mt-4">
                    {sec.paragraphs.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                )}

                {sec.steps && (
                  <ol className="mt-5 space-y-4">
                    {sec.steps.map((st, n) => (
                      <li key={st.step} className="card flex gap-4 p-5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-700 text-sm font-extrabold text-white">
                          {n + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[1.02rem] font-extrabold text-ink">{st.step}</h3>
                          <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{st.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {sec.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-[0.98rem] leading-relaxed text-ink-soft">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="mt-6">
                    <DataTable caption={sec.h2} head={sec.table.head} rows={sec.table.rows} />
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      <Faq faqs={guide.faqs} heading="Quick questions" emitSchema={false} />

      <section className="defer-paint bg-brand-50/60">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Need it done properly?"
            title="Professional help in London"
            intro="If you would rather not risk it yourself, these are the services that cover what this guide describes."
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <LinkCard
                key={r!.slug}
                href={`/services/${r!.slug}/`}
                title={r!.navLabel}
                body={r!.summary}
                footnote={r!.keyFacts[r!.keyFacts.length - 1].value}
              />
            ))}
          </div>
          <p className="mt-8 text-center text-[0.95rem] text-ink-soft">
            See the{' '}
            <Link href="/sofa-cleaning-prices-london/" className="font-semibold text-brand-700 underline underline-offset-4">
              sofa cleaning price list
            </Link>{' '}
            or read more{' '}
            <Link href="/guides/" className="font-semibold text-brand-700 underline underline-offset-4">
              sofa care guides
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="defer-paint">
        <div className="container-content py-12 sm:py-14">
          <SectionHeading eyebrow="Keep reading" title="Other guides" />
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {otherGuides.map((g) => (
              <LinkCard
                key={g.slug}
                href={`/guides/${g.slug}/`}
                title={g.navLabel}
                body={g.summary}
                footnote={`${g.readingMinutes} min read`}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <MobileCallBar />
    </>
  );
}
