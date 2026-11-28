import type { FAQ } from './services';

/**
 * Informational guides.
 *
 * These answer the "how", "what" and "how long" questions people search before
 * they are ready to book — the queries AI overviews and answer engines quote
 * from. Each one opens with a direct answer (`answer`), then goes into depth,
 * and links to the service page that does the job professionally.
 *
 * Rule for this file: a guide must not target a query a service page already
 * owns. Guides own informational intent; service pages own commercial intent.
 */
export type GuideSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { step: string; body: string }[];
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  navLabel: string;
  title: string;
  h1: string;
  metaDescription: string;
  /** Two or three sentence direct answer shown first on the page. */
  answer: string;
  /** Card summary for the hub. */
  summary: string;
  image: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  sections: GuideSection[];
  faqs: FAQ[];
  /** Service slugs to link to at the end. */
  relatedServices: string[];
};

export const guides: Guide[] = [
  {
    slug: 'sofa-cleaning-codes-explained',
    navLabel: 'Sofa cleaning codes explained',
    title: 'Sofa Cleaning Codes Explained: W, S, W/S and X',
    h1: 'Sofa cleaning codes explained: W, S, W/S and X',
    metaDescription:
      'What the W, S, W/S and X cleaning codes on a sofa label mean, where to find the label, and what to do if there is none. A plain-English guide.',
    answer:
      'The cleaning code on a sofa label tells you what can safely be used on the fabric. W means water-based cleaning is fine. S means solvent or dry cleaning only — no water. W/S (or SW) means either is safe. X means vacuum only, with no liquid cleaner of any kind.',
    summary:
      'What W, S, W/S and X mean on your sofa’s care label, where to find it, and what happens if you ignore it.',
    image: 'guide',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    readingMinutes: 6,
    sections: [
      {
        h2: 'The four codes at a glance',
        table: {
          head: ['Code', 'Meaning', 'Safe to use', 'Avoid'],
          rows: [
            ['W', 'Water-based cleaning', 'Water-based upholstery cleaners, hot water extraction', 'Solvents that can strip colour'],
            ['S', 'Solvent only', 'Dry-cleaning solvent, low-moisture methods', 'Water, steam, water-based sprays'],
            ['W/S or SW', 'Water or solvent', 'Either, used sparingly', 'Over-wetting'],
            ['X', 'Vacuum only', 'Vacuuming and brushing', 'Any liquid cleaner, including water'],
          ],
        },
      },
      {
        h2: 'Where to find the cleaning code',
        paragraphs: [
          'Most sofas carry the code on a sewn-in label under one of the seat cushions, on the deck (the platform the cushions sit on), or underneath the frame. On sofas with fixed cushions, look along the bottom edge at the back or under the sofa itself. Some manufacturers also print it on the zip tag of a cushion cover or in the care booklet that came with the furniture.',
          'In the UK the label you find first is often the fire safety label, which is required by the Furniture and Furnishings (Fire) (Safety) Regulations. It is useful for other reasons, but it does not tell you how to clean the fabric. The care label is usually separate and smaller.',
        ],
      },
      {
        h2: 'What each code means in practice',
        paragraphs: [
          'W is the most common code on modern sofas, because polyester and polyester blends dominate the UK market. It means the fabric and its dyes tolerate water, so water-based spot cleaners and professional hot water extraction are both suitable. It does not mean the fabric can be soaked — over-wetting can still cause shrinkage, browning or slow drying.',
          'S is found on fabrics that water damages: many velvets, linen, viscose, silk blends and some microfibres. Water can shrink them, leave rings, bleed dye or crush the pile. These need solvent-based or low-moisture cleaning, and a home spot cleaner that is water-based can do real harm.',
          'W/S means either approach is acceptable. In practice professional cleaners still test first and often choose the gentler method, because the label describes the fabric when new, not after years of sunlight and wear.',
          'X is rare and is usually found on delicate natural fabrics or those with special finishes. It means the manufacturer only approves vacuuming and light brushing. Professional cleaning of X-coded fabric is generally declined or done only with the owner’s explicit understanding of the risk.',
        ],
      },
      {
        h2: 'What if there is no label?',
        paragraphs: [
          'Labels are often cut off, and re-upholstered furniture may carry the original frame label rather than one for the current fabric. Without a label, treat the fabric as S until you know otherwise, and test anything on a hidden area first.',
        ],
        steps: [
          { step: 'Identify the fabric', body: 'Check the weave, the backing and the feel. Polyester tends to feel smooth and slightly slippery; linen is crisp with slubs; velvet has a pile that changes shade when brushed.' },
          { step: 'Test on a hidden area', body: 'Apply a small amount of the product to the back of a skirt or underneath a cushion, wait a few minutes and blot with a white cloth. Colour on the cloth, rings or puckering mean stop.' },
          { step: 'Use the least aggressive method', body: 'Start with vacuuming and dry blotting. Move to a water-based cleaner only if the test is clean and the fabric is clearly synthetic.' },
          { step: 'Ask a professional if unsure', body: 'A cleaner can identify the fibre and test properly. A photo of the fabric close-up is often enough for an initial opinion.' },
        ],
      },
      {
        h2: 'Why ignoring the code causes damage',
        paragraphs: [
          'The most common mistakes we see are water-based carpet shampoo or a steam mop used on S-coded velvet, which crushes and watermarks the pile; washing linen cushion covers, which shrinks them so they no longer fit; and scrubbing viscose blends while wet, which weakens and distorts the fibre. None of these can be fully reversed by cleaning afterwards.',
          'Using the right method is not about being cautious for its own sake. It is the difference between a sofa that comes up evenly and one that ends up patchy, shrunken or faded.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does S mean on a sofa label?',
        a: 'S means solvent cleaning only. The fabric should not be cleaned with water or water-based products, which can shrink it, leave rings or bleed the dye. Use dry-cleaning solvent or a professional low-moisture method.',
      },
      {
        q: 'Can I steam clean a sofa with an S code?',
        a: 'No. Steam and hot water extraction are water-based and can damage S-coded fabric. An S-coded sofa needs solvent or low-moisture dry cleaning.',
      },
      {
        q: 'What is the difference between W/S and SW?',
        a: 'Nothing — they are two ways of writing the same code. Both mean the fabric can be cleaned with either water-based or solvent-based products, used sparingly.',
      },
      {
        q: 'Can a sofa with an X code be cleaned at all?',
        a: 'Only by vacuuming and light brushing, according to the manufacturer. Any liquid cleaning risks damage, so most professionals will either decline or proceed only after explaining the risk.',
      },
    ],
    relatedServices: ['sofa-dry-cleaning-london', 'steam-sofa-cleaning-london', 'fabric-sofa-cleaning-london'],
  },

  {
    slug: 'how-long-does-a-sofa-take-to-dry',
    navLabel: 'How long a sofa takes to dry',
    title: 'How Long Does a Sofa Take to Dry After Cleaning?',
    h1: 'How long does a sofa take to dry after cleaning?',
    metaDescription:
      'A sofa takes 3–6 hours to dry after steam cleaning and 1–2 hours after low-moisture dry cleaning. What speeds it up, slows it down, and when to sit on it.',
    answer:
      'After professional hot water extraction (steam cleaning), a fabric sofa usually takes 3 to 6 hours to dry in a ventilated room. After low-moisture dry cleaning it is usable in 1 to 2 hours. Leather is dry in about 1 to 2 hours. Cold rooms, dense foam and poor ventilation can stretch steam-cleaned drying to 8–12 hours.',
    summary:
      'Realistic drying times for steam, dry and leather cleaning, and the things that make a sofa dry faster.',
    image: 'steam',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    readingMinutes: 5,
    sections: [
      {
        h2: 'Drying times by cleaning method',
        table: {
          head: ['Method', 'Typical drying time', 'Usable again'],
          rows: [
            ['Hot water extraction (steam)', '3–6 hours', 'Light use once dry to the touch'],
            ['Low-moisture / dry cleaning', '1–2 hours', 'Usually within 2 hours'],
            ['Leather clean and condition', '1–2 hours', 'Once conditioner has absorbed'],
            ['Mattress (low-moisture extraction)', '4–6 hours', 'When fully dry, before bedding'],
            ['DIY carpet-machine clean', '8–24 hours', 'Often longer; recovery is weaker'],
          ],
        },
      },
      {
        h2: 'What makes a sofa dry faster',
        bullets: [
          'Ventilation: open windows on opposite sides of the room to create a through-draught.',
          'Warmth: a room at normal heating temperature dries far faster than a cold one. Avoid putting a heater right against the fabric.',
          'Air movement: a fan or the cleaner’s air mover blowing across — not directly into — the cushions.',
          'Thorough extraction: the number of dry passes the technician makes matters more than anything else.',
          'Lifting cushions: stand loose seat cushions on their edges so air reaches both faces.',
          'Dehumidifier: useful in flats with tilt-only windows or in damp weather.',
        ],
      },
      {
        h2: 'What slows drying down',
        paragraphs: [
          'Dense, foam-backed cushions hold moisture in the core long after the surface feels dry. Cold basement flats and rooms with no opening window can double drying times. Heavy soiling needs more solution to remove, which means more water to dry. Humid, wet weather — common in a London winter — slows evaporation noticeably.',
          'If you need the sofa usable the same evening, or the room has poor ventilation, ask for the low-moisture method when booking. It removes slightly less soil than full extraction on heavily soiled synthetics, but on most sofas the difference is small and the drying time is a fraction.',
        ],
      },
      {
        h2: 'Can you sit on a sofa that is still damp?',
        paragraphs: [
          'Light use is fine once the surface is dry to the touch, but it is better to wait. Sitting on damp fabric flattens the pile, which can dry patchy, and dye from dark clothing — especially new jeans — can transfer onto damp, pale upholstery. Keep pets and children off until it is fully dry.',
          'Put a towel down if you must use it, and avoid putting cushions back in zipped covers until the foam is dry, or the inside can smell musty.',
        ],
      },
      {
        h2: 'Signs a sofa is not drying properly',
        paragraphs: [
          'A sofa that is still damp after 24 hours, smells musty, or develops brown rings or tide marks as it dries has been over-wetted or is drying in poor conditions. Brown edges on cotton or linen are called cellulosic browning — natural compounds wicking to the surface — and usually need a professional to correct. Contact the cleaner promptly; most issues are fixable if dealt with quickly.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long after cleaning can I sit on my sofa?',
        a: 'Usually 1 to 2 hours after low-moisture cleaning and 3 to 6 hours after steam cleaning, once the fabric is dry to the touch. Wait until it is completely dry before heavy use, and keep pets off until then.',
      },
      {
        q: 'Why is my sofa still wet the next day?',
        a: 'Usually because too much water was left in the fabric or the room is cold and poorly ventilated. Open windows, run a fan across the cushions and stand loose cushions on edge. If it is still damp after 24 hours, contact the cleaner.',
      },
      {
        q: 'Does dry cleaning a sofa use any water?',
        a: 'Very little. Low-moisture dry cleaning uses foam, solvent or encapsulation chemistry with around a tenth of the moisture of hot water extraction, which is why it dries in one to two hours.',
      },
      {
        q: 'Can I use a hairdryer to dry a sofa?',
        a: 'It is not recommended. Concentrated heat can shrink fabric, distort pile and set any remaining stain. Gentle airflow across the whole surface works better.',
      },
    ],
    relatedServices: ['steam-sofa-cleaning-london', 'sofa-dry-cleaning-london', 'leather-sofa-cleaning-london'],
  },

  {
    slug: 'end-of-tenancy-sofa-cleaning',
    navLabel: 'End-of-tenancy sofa cleaning',
    title: 'End of Tenancy Sofa Cleaning: A London Tenant’s Guide',
    h1: 'End of tenancy sofa cleaning: a London tenant’s guide',
    metaDescription:
      'Do you have to professionally clean a sofa when you move out? What the Tenant Fees Act says, what inventory clerks check, and how to protect your deposit.',
    answer:
      'In England you must return furnished items in the condition recorded at check-in, allowing for fair wear and tear. Since the Tenant Fees Act 2019, a landlord generally cannot require you to pay for a professional clean as a condition of the tenancy. But if the sofa is dirtier than at check-in, the cost of cleaning it can be deducted from your deposit — so a receipted professional clean is often the cheapest way to protect it.',
    summary:
      'What landlords can and cannot require, what inventory clerks look for, and how to time the sofa clean before checkout.',
    image: 'combined',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    readingMinutes: 7,
    sections: [
      {
        h2: 'Do you have to professionally clean a sofa when you move out?',
        paragraphs: [
          'Not automatically. Under the Tenant Fees Act 2019, which applies to most assured shorthold tenancies in England, landlords and agents can no longer charge tenants for professional cleaning or make it a condition of the tenancy. Clauses that say “the property must be professionally cleaned at the end of the tenancy” are generally unenforceable for that reason.',
          'What the law does keep is your obligation to return the property, including the furniture, in the same condition it was in at the start, apart from fair wear and tear. If the sofa has stains or soiling that were not there at check-in, the landlord can claim the reasonable cost of putting that right from your deposit. A professional clean is therefore not compulsory, but it is often the most reliable way to meet the standard and evidence that you have.',
        ],
      },
      {
        h2: 'What inventory clerks check on furniture',
        bullets: [
          'Stains and spills on seat cushions, arms and backs, compared against check-in photographs.',
          'Body-oil darkening on headrests and arm tops — a common deduction on pale fabric.',
          'Pet hair, odour and urine marks, especially where the tenancy allowed pets.',
          'Damage such as tears, burns, scratches and broken frames — cleaning will not fix these.',
          'Underneath cushions and down the sides, where crumbs and debris collect.',
          'Mattresses in furnished lets: staining, odour and whether a protector was used.',
        ],
      },
      {
        h2: 'Fair wear and tear versus damage',
        paragraphs: [
          'Fair wear and tear is the gradual deterioration you would expect from normal use over the length of the tenancy: slight fading from daylight, softening of the cushions, light general soiling after a long tenancy. Landlords should not deduct for it, and the deposit schemes take the age and original condition of the item into account.',
          'Damage and avoidable soiling are different: red wine stains, pet urine, burns, heavy grease marks or a sofa that is visibly dirtier than it should be after the time you lived there. These are what deductions are made for. Deposit scheme adjudicators also expect any deduction to be proportionate — a landlord cannot charge for a brand-new sofa because of a stain on a ten-year-old one.',
        ],
      },
      {
        h2: 'How to time the sofa clean',
        steps: [
          { step: 'Check your check-in inventory', body: 'Look at the photos and notes for each sofa and armchair. That is the standard you are being measured against, not perfection.' },
          { step: 'Move out first', body: 'Book the clean after your belongings are out, so the sofa is not re-soiled by boxes, removal teams and the last few days of living there.' },
          { step: 'Do carpets on the same visit', body: 'Combined carpet and sofa cleaning shares the visit cost and means the sofa is not walked past after it is cleaned.' },
          { step: 'Leave drying time', body: 'Allow 3–6 hours for a steam-cleaned fabric sofa, or ask for low-moisture cleaning if checkout is the same day.' },
          { step: 'Keep the invoice', body: 'A dated invoice naming the address, the items cleaned and the method is the evidence deposit schemes look for if there is a dispute.' },
        ],
      },
      {
        h2: 'If the landlord deducts from your deposit',
        paragraphs: [
          'In England, deposits for assured shorthold tenancies must be protected in a government-approved scheme — the Deposit Protection Service, mydeposits or the Tenancy Deposit Scheme. Each offers a free dispute resolution service. If you disagree with a deduction for cleaning, you can raise a dispute and submit evidence: your check-in inventory, your own move-out photos and your cleaning invoice.',
          'Adjudicators look for evidence that the item was clean at check-in, that it was dirty at checkout beyond fair wear and tear, and that the amount claimed is reasonable. A professional cleaning receipt is strong evidence on the tenant’s side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can my landlord make me pay for professional sofa cleaning?',
        a: 'Not as a blanket condition. Under the Tenant Fees Act 2019 in England, landlords generally cannot require tenants to pay for professional cleaning. They can deduct reasonable cleaning costs from the deposit if the sofa is dirtier than at check-in, beyond fair wear and tear.',
      },
      {
        q: 'Is a sofa stain fair wear and tear?',
        a: 'Usually not. Fair wear and tear is gradual deterioration from normal use, such as light fading or softening. A distinct stain from a spill, pet or food is generally treated as damage or avoidable soiling and can be deducted for.',
      },
      {
        q: 'When should I book end-of-tenancy sofa cleaning?',
        a: 'After you have moved your belongings out and ideally after or alongside the carpet clean, with enough drying time before the checkout inspection — 3–6 hours for steam cleaning, or 1–2 hours for low-moisture cleaning.',
      },
      {
        q: 'Do I need a receipt for the sofa clean?',
        a: 'Yes, keep it. A dated invoice listing the address, each item cleaned and the method is the evidence deposit schemes and agents ask for if a deduction is disputed.',
      },
    ],
    relatedServices: ['carpet-and-sofa-cleaning-london', 'steam-sofa-cleaning-london', 'mattress-cleaning-london'],
  },

  {
    slug: 'how-to-clean-a-fabric-sofa-at-home',
    navLabel: 'How to clean a fabric sofa at home',
    title: 'How to Clean a Fabric Sofa at Home (Safely)',
    h1: 'How to clean a fabric sofa at home, safely',
    metaDescription:
      'Step-by-step guide to cleaning a fabric sofa at home: check the code, vacuum, spot clean, and avoid the mistakes that cause rings and shrinkage.',
    answer:
      'To clean a fabric sofa at home: check the cleaning code on the label, vacuum thoroughly including the seams, test any cleaner on a hidden area, then blot stains with a mild solution — never rub or soak the fabric — and let it air dry with good ventilation. Only use water on W or W/S coded fabric. For a deep clean of the foam, odours or delicate fabrics, a professional is safer.',
    summary:
      'Step-by-step home care for fabric sofas — what works, what causes damage, and when it is time for a professional.',
    image: 'fabricsofa',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    readingMinutes: 7,
    sections: [
      {
        h2: 'Step by step: a safe home clean',
        steps: [
          { step: 'Check the cleaning code', body: 'Find the care label under a seat cushion or the frame. W means water-based cleaners are fine, S means solvent only, W/S means either, X means vacuum only. If there is no label, treat the fabric as S.' },
          { step: 'Vacuum everything', body: 'Use the upholstery brush and crevice tool. Remove loose cushions, vacuum both sides, the deck underneath and every seam. Dry grit is the main cause of a dull, worn sofa.' },
          { step: 'Test your cleaner', body: 'On a hidden area — the back or under a cushion — apply a little cleaner, wait five minutes and blot with a white cloth. Any colour transfer, ring or puckering means do not use it.' },
          { step: 'Spot clean, do not scrub', body: 'For W-coded fabric, mix a few drops of clear, unperfumed washing-up liquid in warm water. Dampen a white microfibre cloth, wring it well and blot the mark from the outside in. Rinse with a cloth dampened in plain water, then blot dry.' },
          { step: 'Dry with airflow', body: 'Open windows, run a fan across the sofa and stand cushions on edge. Do not use direct heat. Brush the pile in one direction once dry, especially on velvet and microfibre.' },
        ],
      },
      {
        h2: 'Mistakes that damage sofas',
        bullets: [
          'Soaking the fabric. Excess water reaches the foam, dries slowly and pulls dirt to the surface as rings.',
          'Rubbing stains. It spreads the mark, roughens the fibre and pushes the stain deeper.',
          'Using hot water on milk, blood, vomit or urine. Heat sets protein stains permanently.',
          'Bleach, oxygen bleach or bathroom sprays. They strip colour and leave permanent pale patches.',
          'Baby wipes. Their lotions and surfactants leave a sticky residue that attracts dirt.',
          'Machine-washing removable covers without checking the label. Many shrink and will no longer fit.',
          'Steam mops and hand steamers on velvet or S-coded fabric. They crush pile and leave watermarks.',
        ],
      },
      {
        h2: 'What home cleaning can and cannot do',
        paragraphs: [
          'Regular vacuuming and prompt spot cleaning are the most effective things you can do to keep a sofa looking good. They remove surface dirt and fresh spills before they set.',
          'What home cleaning cannot do is remove the body oil, sweat, dust-mite allergen and fine grit that build up inside the cushions over months and years. Hire-shop carpet machines inject more water than they recover, so they often leave sofas damp for a day or more and can cause browning and rings. Professional extraction rinses and recovers in one pass with far stronger suction.',
        ],
        table: {
          head: ['Task', 'DIY', 'Professional'],
          rows: [
            ['Weekly dust and crumbs', 'Yes — vacuum', 'Not needed'],
            ['Fresh spill', 'Yes — blot immediately', 'If it leaves a mark'],
            ['Greasy arms and headrests', 'Partly', 'Yes — lifts body oil fully'],
            ['Pet urine and odour', 'Rarely successful', 'Yes — enzyme treatment in the foam'],
            ['Velvet, linen, S-coded fabric', 'Vacuum only', 'Yes — low-moisture method'],
            ['Whole-sofa deep clean', 'Risky', 'Yes — every 12–18 months'],
          ],
        },
      },
      {
        h2: 'Keeping a sofa clean between deep cleans',
        bullets: [
          'Vacuum weekly and rotate loose cushions so wear is even.',
          'Use washable throws on the arms and headrests, where body oil builds up first.',
          'Keep pets on a blanket rather than the bare fabric.',
          'Blot spills immediately with a dry white cloth.',
          'Keep the sofa out of direct sun and away from radiators.',
          'Consider fabric protector after a professional clean on pale or family sofas.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best thing to clean a fabric sofa with?',
        a: 'For W-coded fabric, a few drops of clear, unperfumed washing-up liquid in warm water, applied with a well-wrung white microfibre cloth and blotted, followed by a plain-water rinse. Always test on a hidden area first. For S-coded fabric, use a solvent upholstery cleaner or call a professional.',
      },
      {
        q: 'Can I use a carpet cleaner on my sofa?',
        a: 'Only on W-coded fabric and with care. Most domestic carpet machines leave too much water behind, which can cause rings, browning and slow drying. Use the upholstery attachment, make several dry passes and ventilate well.',
      },
      {
        q: 'How do I get rid of a sofa smell?',
        a: 'Vacuum thoroughly, sprinkle bicarbonate of soda on W- or S-coded fabric, leave it for a few hours and vacuum it off. This helps with surface odour. Smells from urine, vomit or damp that have reached the foam need an enzyme treatment applied professionally.',
      },
      {
        q: 'How often should I deep clean my sofa?',
        a: 'Professionally every 12 to 18 months for most homes, and every 6 to 12 months with pets, young children or a smoker. Vacuum weekly in between.',
      },
    ],
    relatedServices: ['fabric-sofa-cleaning-london', 'sofa-stain-removal-london', 'steam-sofa-cleaning-london'],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
