import Link from 'next/link';
import type { Metadata } from 'next';
import { MINIMUM_CHARGE, priceGroups, travelPolicy } from '@/data/pricing';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { buildMetadata, faqSchema, webPageSchema } from '@/lib/seo';
import { CONTENT_UPDATED } from '@/lib/routes';
import { site } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PageSchema } from '@/components/PageSchema';
import { Faq } from '@/components/Faq';
import { MobileCallBar } from '@/components/MobileCallBar';
import { CtaBand, DataTable, LinkPills, SectionHeading } from '@/components/Ui';

export const metadata: Metadata = buildMetadata({
  title: 'Sofa Cleaning Prices London | 2026 Price List & Costs',
  description:
    'How much does sofa cleaning cost in London? 2-seater £55–£75, 3-seater £75–£100, corner sofa £115–£165, armchair £30–£40. Full price list, no extras.',
  path: '/sofa-cleaning-prices-london/',
  image: '/images/og/quote.jpg',
});

const priceFaqs = [
  {
    q: 'How much does sofa cleaning cost in London?',
    a: `A 2-seater fabric sofa costs £55–£75 to clean, a 3-seater £75–£100, a 4-seater £95–£125 and an L-shaped corner sofa £115–£165. Armchairs are £30–£40. Leather costs a little more because it is cleaned and then conditioned: a leather 3-seater is £85–£110. The minimum call-out is ${site.currencySymbol}${MINIMUM_CHARGE}.`,
  },
  {
    q: 'How much does it cost to clean a 3-seater sofa?',
    a: 'A fabric 3-seater is £75–£100 and takes about an hour on site. It sits at the bottom of that range if it is polyester and lightly soiled, and towards the top if it is velvet or linen, heavily soiled, or up several flights with no lift.',
  },
  {
    q: 'How much does it cost to clean a couch?',
    a: 'The same as a sofa — couch and sofa are the same piece of furniture. Price is set by the number of seats: £55–£75 for a two-seat couch, £75–£100 for three seats, and £115–£165 for a corner couch.',
  },
  {
    q: 'Is professional sofa cleaning worth the cost?',
    a: 'For most sofas, yes. A professional clean removes body oil, grit and allergen from the foam that home machines cannot reach, and regular cleaning slows the abrasion that wears seat fronts and arms shiny. At £75–£100 for a 3-seater every year or so, it is a small fraction of the cost of replacing or re-upholstering the sofa.',
  },
  {
    q: 'Why is the price a range rather than one figure?',
    a: `Because three things move it and none of them can be judged over the phone: the fabric, how soiled the piece is, and access. A lightly used polyester 3-seater on the ground floor sits at the bottom of its range; the same sofa in cotton velvet, heavily soiled, on a third floor with no lift sits at the top. You get one exact figure at the walk-through, before any equipment comes off the van.`,
  },
  {
    q: 'Is there a minimum charge?',
    a: `Yes, ${site.currencySymbol}${MINIMUM_CHARGE}. A visit that would price below that is quoted at ${site.currencySymbol}${MINIMUM_CHARGE}, because most of the cost of any job is travel across London, parking and set-up rather than the cleaning itself. It is usually worth adding an armchair or a rug to make the visit work harder.`,
  },
  {
    q: 'Do you charge extra for stains?',
    a: 'General spot treatment is included — tannin, protein and oil spotting is part of a normal clean. Separate charges apply only where something needs a distinct treatment and significant extra time: heavy pet-hair removal woven into the weave, or an enzyme odour treatment where urine has reached the foam. Both are listed in the extras table and both are agreed with you before they happen.',
  },
  {
    q: 'What happens if the price changes on the day?',
    a: 'It only changes before we start, never after. If the walk-through turns up something the phone description did not — a fabric that needs the slower method, or a stain needing specialist treatment — we tell you the revised figure then, and you decide. If you would rather not go ahead, there is no charge for the visit.',
  },
  {
    q: 'Do you charge a call-out fee for quoting?',
    a: 'No. Quoting is free, whether by phone, WhatsApp photo or in person. The minimum charge applies to work carried out, not to giving you a price.',
  },
  {
    q: 'Do prices differ by area?',
    a: 'No. The rates are the same everywhere we work. The only location-dependent costs are ones we actually pay out: parking where no visitor permit is available, and the Congestion Charge where an address is inside the zone — which applies to almost none of our coverage. Both are itemised at cost and told to you before you book.',
  },
];

export default function PricesPage() {
  return (
    <>
      <PageSchema
        withCatalog
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Prices' }]}
        nodes={[
          webPageSchema({
            path: '/sofa-cleaning-prices-london/',
            name: 'Sofa Cleaning Prices London | 2026 Price List & Costs',
            dateModified: CONTENT_UPDATED,
          }),
          faqSchema(priceFaqs),
        ]}
      />
      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Prices' }]} />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-content py-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="eyebrow">Price list</p>
            <h1 className="mt-2.5 text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Sofa cleaning prices in London: 2026 price list
            </h1>
            <p className="mt-5 text-[1.075rem] leading-[1.7] text-ink-soft">
              Priced per seat, with ranges rather than single figures because fabric, soil level and
              access genuinely change the work involved. You get one exact number at the walk-through,
              before any equipment comes off the van — and if it is higher than you expected, you can
              send us away with nothing to pay.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800">
                Minimum call-out {site.currencySymbol}
                {MINIMUM_CHARGE}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800">
                Free quotes
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800">
                Same rates London-wide
              </span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-content pb-4">
          <div className="max-w-4xl rounded-xl2 border border-brand-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
              How much does sofa cleaning cost? The short answer
            </h2>
            <p className="prose-body mt-3">
              In London, professional sofa cleaning costs{' '}
              <strong>
                {site.currencySymbol}55–{site.currencySymbol}75 for a 2-seater,{' '}
                {site.currencySymbol}75–{site.currencySymbol}100 for a 3-seater and{' '}
                {site.currencySymbol}115–{site.currencySymbol}165 for a corner sofa
              </strong>{' '}
              with us. Leather is slightly more because it is cleaned and conditioned. Spot treatment
              is included; the only extras are optional — fabric protector, heavy pet-hair removal
              and enzyme odour treatment.
            </p>
            <div className="mt-6">
              <DataTable
                caption="Sofa cleaning cost by size, fabric and leather"
                head={['Size', 'Fabric', 'Leather']}
                rows={[
                  ['Armchair', '£30–£40', '£35–£50'],
                  ['2-seater sofa', '£55–£75', '£65–£85'],
                  ['3-seater sofa', '£75–£100', '£85–£110'],
                  ['Corner / L-shape sofa', '£115–£165', '£130–£180'],
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {priceGroups.map((group, i) => (
        <section key={group.id} id={group.id} className={i % 2 === 1 ? 'defer-paint bg-brand-50/60' : 'defer-paint'}>
          <div className="container-content py-14 sm:py-18">
            <div className="max-w-4xl">
              <SectionHeading align="left" eyebrow={`0${i + 1}`} title={group.title} intro={group.intro} />
              <div className="mt-7">
                <DataTable
                  caption={group.title}
                  head={['Item', 'Guide price', 'Time on site', 'What moves the price']}
                  rows={group.items.map((item) => [
                    item.item,
                    `${site.currencySymbol}${item.from}–${site.currencySymbol}${item.to}`,
                    item.minutes,
                    item.note,
                  ])}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="defer-paint">
        <div className="container-content py-14 sm:py-18">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              align="left"
              eyebrow="Travel costs"
              title="Parking, Congestion Charge and ULEZ"
              intro="These are the only costs that can appear on top of the quoted price, and they are all things we pay out ourselves and pass on at cost."
            />
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              <div className="card p-6">
                <h3 className="text-[1.05rem] font-extrabold">Congestion Charge</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {travelPolicy.congestionCharge}
                </p>
              </div>
              <div className="card p-6">
                <h3 className="text-[1.05rem] font-extrabold">ULEZ</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{travelPolicy.ulez}</p>
              </div>
              <div className="card p-6">
                <h3 className="text-[1.05rem] font-extrabold">Parking</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{travelPolicy.parking}</p>
              </div>
            </div>
            <p className="mt-6 text-[0.95rem] text-ink-soft">
              Almost everywhere we work is outside the Congestion Charge zone — see the{' '}
              <Link
                href="/areas-we-cover/"
                className="font-semibold text-brand-700 underline underline-offset-4"
              >
                coverage table
              </Link>{' '}
              for the position in each area.
            </p>
          </div>
        </div>
      </section>

      <section className="defer-paint bg-brand-50/60">
        <div className="container-content py-14 sm:py-18">
          <SectionHeading
            eyebrow="Included"
            title="What every price covers"
            intro="No line items appear on the invoice that were not in the quote."
          />
          <div className="mx-auto mt-9 grid max-w-4xl gap-4 sm:grid-cols-2">
            {[
              ['Fabric identification and testing', 'Care label read, fibre identified, solution tested on a hidden panel before anything else happens.'],
              ['HEPA-filtered dry vacuuming', 'Every seam, both faces of each cushion and the deck underneath, before any moisture goes on.'],
              ['Pre-spray with proper dwell time', 'Eight to ten minutes of contact time, then agitation. This is where most of the cleaning happens.'],
              ['General spot treatment', 'Tannin, protein and oil spotting with the right chemistry for each, included as standard.'],
              ['Neutralising rinse', 'Returns the fabric to neutral pH so no residue is left to attract dirt.'],
              ['Grooming and assisted drying', 'Pile set in one direction and an air mover run where the room allows it.'],
              ['Itemised invoice', 'Dated, naming the address, every item cleaned and the method used on each.'],
              ['Honest assessment', 'We tell you before starting which marks are unlikely to lift, rather than afterwards.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-xl border border-brand-100 bg-white p-5">
                <h3 className="text-[0.975rem] font-extrabold text-ink">{title}</h3>
                <p className="mt-1.5 text-[0.925rem] leading-relaxed text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="defer-paint">
        <div className="container-content py-14 sm:py-18">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              align="left"
              eyebrow="Explained"
              title="What affects the cost of sofa cleaning"
              intro="The same three things move every price on this page. None of them can be judged reliably over the phone, which is why the exact figure is fixed at the walk-through."
            />
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {[
                ['Size and seat count', 'Priced per seat: a seat is one cushion position, so a 3-seater with a chaise is charged as four. Corner sofas vary most because seat counts vary.'],
                ['Fabric and method', 'Velvet, linen, bouclé and natural fibres need the slower low-moisture method and more grooming. Leather is cleaned and then conditioned. Both sit higher in the range.'],
                ['Condition and access', 'Heavy soiling, pet hair woven into the weave, urine in the foam, or a fourth floor with no lift all add time. Light soiling on the ground floor sits at the bottom of the range.'],
              ].map(([title, body]) => (
                <div key={title} className="card p-6">
                  <h3 className="text-[1.05rem] font-extrabold">{title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{body}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">Prices by service</h2>
            <div className="mt-6">
              <DataTable
                caption="Starting prices for each cleaning service"
                head={['Service', 'From']}
                rows={services.map((sv) => [sv.navLabel, sv.keyFacts[sv.keyFacts.length - 1].value])}
              />
            </div>
          </div>
        </div>
      </section>

      <Faq faqs={priceFaqs} heading="Sofa cleaning cost: your questions" emitSchema={false} />

      <section className="defer-paint">
        <div className="container-content pb-8">
          <div className="mx-auto max-w-4xl rounded-xl2 border border-brand-100 bg-brand-50/50 p-6 sm:p-8">
            <h2 className="text-lg font-extrabold">Prices by service and area</h2>
            <p className="mt-2 max-w-prose text-[0.95rem] leading-relaxed text-ink-soft">
              The rates above apply to every service and everywhere we work. Each page adds the
              detail specific to it.
            </p>
            <div className="mt-5 space-y-4">
              <LinkPills links={services.map((s) => ({ path: `/services/${s.slug}/`, label: s.navLabel }))} />
              <LinkPills links={areas.map((a) => ({ path: `/areas-we-cover/${a.slug}/`, label: a.name }))} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer an exact number?"
        body="Build an estimate in about thirty seconds, or send us a photo on WhatsApp and we will price it properly."
      />
      <MobileCallBar />
    </>
  );
}
