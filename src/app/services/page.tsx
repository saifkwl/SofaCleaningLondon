import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { priceGroups, MINIMUM_CHARGE } from '@/data/pricing';
import { buildMetadata, faqSchema, webPageSchema } from '@/lib/seo';
import { CONTENT_UPDATED } from '@/lib/routes';
import { site } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PageSchema } from '@/components/PageSchema';
import { LinkCard, LinkPills, SectionHeading, CtaBand, DataTable } from '@/components/Ui';
import { MobileCallBar } from '@/components/MobileCallBar';
import { Faq } from '@/components/Faq';

/**
 * Search Console showed this hub ranking for "sofa cleaning london" — the
 * homepage's query — while no page owned "upholstery cleaning london". The hub
 * now targets upholstery cleaning (every upholstered item, not just sofas) and
 * links to the homepage for the sofa query, so the two stop competing.
 */
export const metadata: Metadata = buildMetadata({
  title: 'Upholstery Cleaning London | Sofa, Chair & Mattress Services',
  description:
    'Upholstery cleaning in London: fabric and leather sofas, armchairs, dining chairs, headboards, mattresses and office seating, cleaned by fabric type.',
  path: '/services/',
  image: '/images/og/fabrics.jpg',
});

const hubFaqs = [
  {
    q: 'What does upholstery cleaning include?',
    a: 'Any furniture with fabric or leather over padding: sofas and couches, armchairs, footstools and ottomans, upholstered dining and office chairs, headboards, sofa beds, mattresses, cushions and window seats. Each item is vacuumed, pre-treated, cleaned by the method its fabric needs, rinsed and groomed.',
  },
  {
    q: 'How do I know which service I need?',
    a: 'The fabric decides it, not preference. Polyester, poly-blends and microfibre take steam extraction. Velvet, linen, viscose and anything with an "S" on the care label need the low-moisture dry method. Leather needs its own pH-balanced products and conditioning. If you are unsure, send a photo of the item and its care label and we will tell you which applies.',
  },
  {
    q: 'How much does upholstery cleaning cost in London?',
    a: `Armchairs are £30–£40, upholstered dining chairs £8–£14 each (minimum four), footstools £18–£28, a 3-seater sofa £75–£100 and a double mattress £45–£65. The minimum call-out is ${site.currencySymbol}${MINIMUM_CHARGE}, and the exact price is fixed before work starts.`,
  },
  {
    q: 'Can you combine services in one visit?',
    a: 'Yes, and it is usually cheaper. Most of the fixed cost of a visit is the visit itself — travel, parking, carrying equipment in and setting up — and that is the same whether we clean one sofa or a sofa and four rooms. Booking carpets and upholstery together means you pay it once rather than twice.',
  },
  {
    q: 'What is the difference between steam and dry cleaning?',
    a: 'Steam cleaning, properly called hot water extraction, injects heated solution into the fabric and vacuums it straight back out, flushing soil out of the foam as well as the fibre. Dry cleaning is low-moisture: cleaning agent applied as foam or mist, worked in mechanically and vacuumed away. Steam removes more; dry protects fabrics that water would damage and has the item usable again in one to two hours instead of three to six.',
  },
  {
    q: 'Do you clean upholstery for businesses?',
    a: 'Yes — restaurants, bars, hotels, offices, care homes, schools and short-let properties, usually outside trading hours. Commercial work is quoted per site and can be booked on a regular maintenance cycle.',
  },
];

/** Upholstered items people ask about, with where each is covered in depth. */
const ITEMS: { item: string; note: string; href: string }[] = [
  { item: 'Fabric sofas, couches and settees', note: 'Every fabric, method chosen per fibre', href: '/services/fabric-sofa-cleaning-london/' },
  { item: 'Leather sofas and chairs', note: 'Cleaned, then conditioned', href: '/services/leather-sofa-cleaning-london/' },
  { item: 'Velvet, linen and delicate fabrics', note: 'Low-moisture dry cleaning', href: '/services/sofa-dry-cleaning-london/' },
  { item: 'Armchairs, footstools and ottomans', note: 'Priced per item', href: '/sofa-cleaning-prices-london/' },
  { item: 'Upholstered dining chairs', note: 'Per chair, minimum of four', href: '/sofa-cleaning-prices-london/' },
  { item: 'Mattresses', note: 'Allergen, sweat and urine removal', href: '/services/mattress-cleaning-london/' },
  { item: 'Sofa beds', note: 'Frame and mattress', href: '/services/sofa-bed-cleaning-london/' },
  { item: 'Stains and pet odour', note: 'Targeted chemistry and enzymes', href: '/services/sofa-stain-removal-london/' },
  { item: 'Office, hotel and restaurant seating', note: 'Out of hours', href: '/services/commercial-upholstery-cleaning-london/' },
];

export default function ServicesHubPage() {
  const itemPrices = priceGroups[0].items;

  return (
    <>
      <PageSchema
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Services' }]}
        nodes={[
          webPageSchema({
            path: '/services/',
            name: 'Upholstery Cleaning London | Sofa, Chair & Mattress Services',
            type: 'CollectionPage',
            dateModified: CONTENT_UPDATED,
          }),
          faqSchema(hubFaqs),
        ]}
      />
      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Services' }]} />

      <section>
        <div className="container-content py-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="eyebrow">Services</p>
            <h1 className="mt-2.5 text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Upholstery cleaning services in London
            </h1>
            <p className="mt-5 text-[1.075rem] leading-[1.7] text-ink-soft">
              {services.length} services covering every upholstered item and fabric we are likely to
              meet in a London home or business — sofas and couches, armchairs, dining chairs,
              mattresses and commercial seating, in fabric or leather. The method is chosen by the
              fabric, and each page below explains which fabrics it suits, which it does not, and
              what it realistically will and will not remove.
            </p>
            <p className="mt-4 text-[1rem] leading-[1.7] text-ink-soft">
              Just need a sofa cleaned? Start with{' '}
              <Link href="/" className="font-semibold text-brand-700 underline underline-offset-4">
                sofa cleaning in London
              </Link>{' '}
              or go straight to the{' '}
              <Link href="/sofa-cleaning-prices-london/" className="font-semibold text-brand-700 underline underline-offset-4">
                price list
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container-content pb-4">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <LinkCard
                key={s.slug}
                href={`/services/${s.slug}/`}
                title={s.navLabel}
                body={s.summary}
                footnote={s.keyFacts[s.keyFacts.length - 1].value}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="defer-paint">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="What we clean"
            title="Every upholstered item, not just sofas"
            intro="Anything with fabric or leather over padding. If an item is not listed, send a photo and ask."
          />
          <div className="mx-auto mt-9 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ITEMS.map((i) => (
              <Link
                key={i.item}
                href={i.href}
                className="rounded-xl border border-brand-100 bg-white p-5 transition-colors hover:border-brand-300 hover:bg-brand-50/50"
              >
                <span className="block text-[0.975rem] font-extrabold text-ink">{i.item}</span>
                <span className="mt-1 block text-[0.9rem] text-ink-soft">{i.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="defer-paint bg-brand-50/60">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Compare"
            title="Which service does what"
            intro="A side-by-side view, so you can tell before you call which one your upholstery needs."
          />
          <div className="mx-auto mt-9 max-w-5xl">
            <DataTable
              caption="Comparison of upholstery cleaning services"
              head={['Service', 'Best for', 'Drying time', 'From']}
              rows={services.map((s) => [
                s.navLabel,
                s.suitedTo[0],
                s.keyFacts.find((f) => f.label.toLowerCase().includes('drying'))?.value ?? 'Varies by item',
                s.keyFacts[s.keyFacts.length - 1].value,
              ])}
            />
          </div>
        </div>
      </section>

      <section className="defer-paint">
        <div className="container-content py-14 sm:py-18">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              align="left"
              eyebrow="How it works"
              title="How we choose the cleaning method"
            />
            <div className="prose-body mt-5 max-w-prose">
              <p>
                Upholstery cleaning goes wrong when one method is used on everything. The care code
                on the manufacturer label is the starting point: <strong>W</strong> means water-based
                cleaning is safe, <strong>S</strong> means solvent or dry cleaning only,{' '}
                <strong>W/S</strong> means either, and <strong>X</strong> means vacuum only. Where
                the label is missing or the item has been re-covered, we identify the fibre by its
                weave and backing and test the cleaning solution on a hidden area.
              </p>
              <p>
                Synthetic fabrics — polyester, microfibre, olefin and most blends — tolerate{' '}
                <Link href="/services/steam-sofa-cleaning-london/" className="font-semibold text-brand-700 underline underline-offset-4">
                  hot water extraction
                </Link>
                , which removes the most soil and allergen. Natural and delicate fabrics — linen,
                viscose, silk, cotton velvet, chenille and bouclé — need{' '}
                <Link href="/services/sofa-dry-cleaning-london/" className="font-semibold text-brand-700 underline underline-offset-4">
                  low-moisture dry cleaning
                </Link>{' '}
                to avoid shrinkage, watermarks and crushed pile. Leather is a skin rather than a
                textile, and is cleaned with pH-balanced products and then conditioned. Our guide to{' '}
                <Link href="/guides/sofa-cleaning-codes-explained/" className="font-semibold text-brand-700 underline underline-offset-4">
                  upholstery cleaning codes
                </Link>{' '}
                explains the labels in more detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="defer-paint bg-brand-50/60">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Prices"
            title="Upholstery cleaning prices"
            intro={`Priced per item and the same everywhere we work. Minimum call-out ${site.currencySymbol}${MINIMUM_CHARGE}.`}
          />
          <div className="mx-auto mt-9 max-w-4xl">
            <DataTable
              caption="Guide prices for upholstery cleaning in London"
              head={['Item', 'Guide price', 'Time on site']}
              rows={itemPrices.map((p) => [
                p.item,
                `${site.currencySymbol}${p.from}–${site.currencySymbol}${p.to}`,
                p.minutes,
              ])}
            />
            <p className="mt-5 text-[0.95rem] text-ink-soft">
              Leather, mattress, carpet and extras are on the{' '}
              <Link href="/sofa-cleaning-prices-london/" className="font-semibold text-brand-700 underline underline-offset-4">
                full price list
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="defer-paint">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Coverage"
            title="Every service, everywhere we work"
            intro={`All ${services.length} services are available across our full coverage area. The area pages cover local parking, Congestion Charge position and what we typically find in the local housing.`}
          />
          <div className="mx-auto mt-8 max-w-4xl">
            <LinkPills
              links={areas.map((a) => ({ path: `/areas-we-cover/${a.slug}/`, label: a.name }))}
            />
            <p className="mt-6 text-[0.95rem] text-ink-soft">
              <Link
                href="/areas-we-cover/"
                className="font-semibold text-brand-700 underline underline-offset-4"
              >
                See all areas we cover
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Faq faqs={hubFaqs} heading="Upholstery cleaning: common questions" emitSchema={false} />
      <CtaBand />
      <MobileCallBar />
    </>
  );
}
