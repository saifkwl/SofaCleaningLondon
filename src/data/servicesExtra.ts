import type { Service } from './services';

/**
 * Service pages added from the Search Console query data (Nov 2026):
 *
 * - "fabric sofa cleaning london" was being answered by /services/ and the
 *   about page because no page owned it. Fabric is how people describe their
 *   sofa; steam and dry are methods. This page is the fabric-first entry point
 *   and hands off to the method pages rather than repeating them.
 * - Mattress cleaning was buried inside the sofa bed page.
 * - Stain, pet urine and odour work had no page of its own, although it is the
 *   reason a large share of people book.
 *
 * Every price here comes from src/data/pricing.ts so the two cannot disagree.
 */
export const extraServices: Service[] = [
  {
    slug: 'fabric-sofa-cleaning-london',
    navLabel: 'Fabric sofa cleaning',
    name: 'Fabric Sofa and Couch Cleaning',
    h1: 'Fabric Sofa Cleaning in London',
    title: 'Fabric Sofa Cleaning London | Every Fabric, Right Method',
    metaDescription:
      'Fabric sofa and couch cleaning across London: polyester, cotton, linen, velvet, chenille, bouclé and wool, each cleaned by the method it needs. From £55.',
    summary:
      'For any fabric sofa or couch. We identify the fibre first, then choose steam extraction or low-moisture cleaning to suit it — velvet, linen, bouclé and chenille included.',
    image: 'fabricsofa',
    beforeAfter: 'wingback-armchair',
    keyFacts: [
      { label: 'Fabrics handled', value: 'Polyester, cotton, linen, velvet, chenille, bouclé, wool, microfibre' },
      { label: 'Method', value: 'Steam extraction or low-moisture, chosen per fabric' },
      { label: 'Typical drying time', value: '1–6 hours depending on method' },
      { label: 'Sizes', value: 'Armchairs to 6-seat corner sofas' },
      { label: 'From', value: '£55 for a 2-seater, £75 for a 3-seater' },
    ],
    intro: [
      'Most people do not book "hot water extraction" or "encapsulation". They book a clean for their fabric sofa — or couch, or settee — and expect the company to know what that fabric can take. That expectation is right, and it is where most of the damage we are called in to look at begins: a single method applied to every sofa regardless of what it is made of.',
      'Fabric is not one material. A polyester three-seater from a high-street retailer, a linen-covered sofa in a Victorian conversion, a cotton velvet chesterfield and a bouclé armchair bought last year each react to water, heat and chemistry differently. Polyester tolerates almost anything. Linen shrinks and watermarks. Cotton velvet crushes permanently under a wet wand. Bouclé loops can pull and felt if they are scrubbed. Viscose loses around half its strength when wet and can tear.',
      'So a fabric sofa clean with us starts with identification — the care label under a seat cushion, then the fibre itself if there is no label — and a small test on a hidden panel. Only then do we pick the method. On roughly two thirds of the fabric sofas we see in London that is hot water extraction; on the rest it is low-moisture cleaning. You do not need to know which applies to yours before you call. Send a photo of the sofa and its label and we will tell you.',
    ],
    method: [
      {
        step: 'Read the care code and identify the fibre',
        body: 'The manufacturer label is usually stitched under a seat cushion or on the underside of the frame. W means water-based cleaning is safe, S means solvent only, W/S means either, and X means vacuum only. Labels go missing and are sometimes wrong on re-covered furniture, so we also look at the weave, the backing and how the fibre behaves — natural fibres, synthetics and blends each have tells.',
      },
      {
        step: 'Colourfastness and shrinkage test',
        body: 'The chosen solution goes on a hidden area — the back of a skirt or the underside of a cushion — and is blotted with a white cloth. Dye on the cloth means the colour is not fast. On cotton and linen we also watch how the fabric responds to moisture, because shrinkage shows up as puckering at the seams before it shows anywhere else.',
      },
      {
        step: 'Dry soil removal',
        body: 'A HEPA-filtered vacuum with a crevice tool through every seam and button, both faces of every loose cushion, and the deck underneath. Dry grit is the single biggest cause of a sofa looking dull and worn, and removing it before any moisture goes on is what stops it turning into mud that wicks back to the surface.',
      },
      {
        step: 'Pre-treatment matched to the soil',
        body: 'A pre-spray chosen for the fibre — alkaline for synthetic fabrics carrying body oil, pH-neutral and wool-safe for wool and silk blends — left to dwell for eight to ten minutes. Individual marks get their own chemistry: acid-side spotters for tea, coffee and wine, enzymes for protein such as milk or vomit, and solvent for grease, make-up and ink.',
      },
      {
        step: 'Clean by the method the fabric allows',
        body: 'Hot water extraction at 60–80°C for fabrics that tolerate water: it rinses soil out of the foam as well as the fibre. Low-moisture foam or encapsulation for linen, viscose, cotton velvet, silk blends and anything coded S. On delicate weaves such as bouclé and chenille we work with a soft brush and lighter pressure so loops are not pulled.',
      },
      {
        step: 'Rinse, groom and dry',
        body: 'A neutralising rinse so no residue is left to attract dirt, then the pile is groomed in one direction while still damp — this matters most on velvet, chenille and microfibre, which otherwise dry patchy. An air mover goes on where the room allows, and we tell you when the sofa will be ready to use.',
      },
    ],
    sections: [
      {
        h2: 'Fabric by fabric: what each one needs',
        paragraphs: [
          'This is the table we work from at the walk-through. If you know what your sofa is covered in, it tells you which method to expect and what result is realistic.',
        ],
        table: {
          head: ['Fabric', 'Method', 'What to expect'],
          rows: [
            ['Polyester and poly blends', 'Hot water extraction', 'The most forgiving fabric. Comes up well, dries in 3–5 hours, holds colour.'],
            ['Microfibre / suedette', 'Extraction, then grooming', 'Cleans very well but water rings if left to dry ungroomed. Often coded S — we check.'],
            ['Cotton and cotton blends', 'Extraction, reduced moisture', 'Can shrink if over-wet. Fewer wet passes, more dry passes.'],
            ['Linen and linen blends', 'Low-moisture', 'Prone to shrinkage, creasing and brown watermarks (cellulosic browning) when wet.'],
            ['Velvet (polyester)', 'Either, with pile reset', 'Shades unevenly unless the pile is brushed in one direction while damp.'],
            ['Velvet (cotton, silk, viscose)', 'Low-moisture only', 'Crushes and watermarks permanently under a wet wand.'],
            ['Chenille', 'Low-moisture or gentle extraction', 'Often contains viscose. Tufts can distort if over-wet or scrubbed.'],
            ['Bouclé', 'Low-moisture, soft brush', 'Loops snag and felt with aggressive agitation. Light-coloured bouclé shows soil quickly.'],
            ['Wool and wool blends', 'Wool-safe, low moisture', 'Needs pH-neutral chemistry. Alkaline products yellow and weaken wool.'],
            ['Faux leather (PU)', 'Surface clean only', 'Wiped, not extracted. Peeling PU cannot be restored by cleaning.'],
          ],
        },
      },
      {
        h2: 'Velvet, bouclé and chenille: the fabrics that catch people out',
        paragraphs: [
          'These three account for most of the "my sofa was ruined by a cleaner" stories we hear, and all three are increasingly common in London homes because they photograph well and feel soft.',
          'Velvet is a pile fabric — upright fibres standing on a backing. Synthetic velvet tolerates moisture if the pile is reset afterwards; cotton, silk and viscose velvet do not, and once the pile has been crushed flat by a wet extraction head it rarely stands up again. Bouclé is a looped yarn, usually wool or a wool-acrylic blend, and its loops snag on stiff brushes and felt together if agitated hard while wet. Chenille is a tufted yarn that frequently contains viscose, which is weak when wet and prone to distortion.',
          'None of this means those fabrics cannot be cleaned. It means they need identification first, the low-moisture method in most cases, a soft brush, and patience with the grooming. On a pale bouclé armchair the difference between doing that and not doing it is the difference between a chair that looks new and one that looks matted.',
        ],
      },
      {
        h2: 'Fabric sofas with removable covers',
        paragraphs: [
          'Loose covers look like the easy option — unzip, wash, refit. In practice it is how a lot of sofas end up with covers that no longer fit. Many covers are made from cotton or linen blends that shrink a few per cent in a machine, which is enough to stop a cushion cover zipping closed or to make a fitted back cover sit tight and pull at the seams.',
          'Our advice is to leave covers on and have them cleaned in place unless the label explicitly says machine washable, and even then to wash at the lowest temperature, never tumble dry, and refit while slightly damp so the fabric relaxes back to shape. Cleaning the covers on the frame also cleans the foam and the deck beneath them, which washing the covers alone does not touch.',
          'Zips on cushion covers are there so the cover can be fitted at the factory, not so it can be laundered. Many manufacturers say so on the label, and some void their warranty if the covers have been machine washed.',
        ],
      },
      {
        h2: 'How often a fabric sofa should be cleaned',
        paragraphs: [
          'For an average household, a professional clean every 12 to 18 months keeps a fabric sofa in good condition. With pets, young children or a smoker in the home, every 6 to 12 months. Pale fabrics and bouclé show soil sooner and tend to be cleaned more often for appearance rather than hygiene.',
          'The interval matters for a practical reason: grit and body oil build up in the seat cushions and abrade the fibre from underneath every time somebody sits down. Shiny, flattened seat fronts and arm tops are that abrasion, and it is not reversible. Cleaning before it gets that far is what extends the life of the sofa.',
        ],
        bullets: [
          'Vacuum weekly with an upholstery brush and a crevice tool along the seams.',
          'Turn and rotate loose seat cushions every couple of weeks so wear is even.',
          'Keep the sofa out of direct sunlight where you can — UV fades and weakens natural fibres.',
          'Blot spills straight away with a dry white cloth. Never rub, which spreads the mark and roughens the pile.',
          'Test any home cleaning product on a hidden area first, and never use it on S- or X-coded fabric.',
          'Consider fabric protector after a professional clean on pale or heavily used sofas.',
        ],
      },
    ],
    suitedTo: [
      'Any fabric sofa, couch, settee, armchair or footstool',
      'Polyester, cotton, microfibre and synthetic velvet — steam extraction',
      'Linen, viscose, cotton velvet, chenille, bouclé and S-coded fabric — low-moisture',
      'Sofas with loose covers that should not go in a washing machine',
      'Pale fabrics that have greyed on the arms, headrests and seat fronts',
    ],
    notSuitedTo: [
      'Leather, suede and nubuck — see leather sofa cleaning',
      'Fabric that is torn, worn through or shredded by pets — that needs re-upholstery',
      'Bleach or sun damage, which is colour loss rather than soiling',
      'X-coded fabric, which manufacturers specify as vacuum only',
    ],
    faqs: [
      {
        q: 'How much does it cost to clean a fabric sofa in London?',
        a: 'A 2-seater fabric sofa is £55–£75, a 3-seater £75–£100 and an L-shaped corner sofa £115–£165, with a £60 minimum call-out. Where a sofa lands in its range depends on the fabric (velvet and linen take longer), how soiled it is and access. You get one fixed figure at the walk-through before any work starts.',
      },
      {
        q: 'Is steam cleaning or dry cleaning better for a fabric sofa?',
        a: 'Neither is better in general — the fabric decides. Steam extraction removes more soil and suits polyester, cotton, microfibre and synthetic velvet. Low-moisture dry cleaning protects linen, viscose, cotton or silk velvet, chenille, bouclé and anything coded S on the care label, and has the sofa usable in one to two hours. We test before choosing.',
      },
      {
        q: 'Can you clean a velvet sofa without damaging it?',
        a: 'Yes, provided the velvet is identified first. Polyester velvet can be wet-cleaned if the pile is groomed in one direction while damp. Cotton, silk and viscose velvet must be cleaned with the low-moisture method because water crushes and watermarks the pile permanently. A colourfastness test on a hidden area comes before anything else.',
      },
      {
        q: 'What do the W, S, W/S and X codes on my sofa label mean?',
        a: 'W means water-based cleaning is safe. S means solvent or dry cleaning only — water can shrink, mark or bleed it. W/S means either method is suitable. X means vacuum only, with no liquid cleaning at all. The label is usually under a seat cushion or on the underside of the frame.',
      },
      {
        q: 'How long does a fabric sofa take to dry?',
        a: 'Three to six hours after steam extraction in a ventilated room, and one to two hours after low-moisture cleaning. Dense foam cushions, cold rooms and flats with windows that only tilt push it to the upper end. If you need the sofa usable the same evening, tell us when you book.',
      },
      {
        q: 'Do you clean couches and settees as well as sofas?',
        a: 'Yes — couch, settee and sofa are the same piece of furniture, and we clean all of them along with armchairs, footstools, ottomans, dining chairs and upholstered headboards. They are priced per seat or per item.',
      },
      {
        q: 'Will my fabric sofa shrink?',
        a: 'Not if the fabric is identified correctly. Shrinkage happens when cotton, linen or a natural blend is over-wetted, or when removable covers are machine washed. We test first, reduce moisture on shrink-prone fabric or switch to the low-moisture method, and clean covers in place on the frame.',
      },
    ],
    related: ['steam-sofa-cleaning-london', 'sofa-dry-cleaning-london', 'sofa-stain-removal-london'],
  },

  {
    slug: 'sofa-stain-removal-london',
    navLabel: 'Stain & odour removal',
    name: 'Sofa Stain, Pet Urine and Odour Removal',
    h1: 'Sofa Stain and Odour Removal in London',
    title: 'Sofa Stain Removal London | Pet Urine & Odour Treatment',
    metaDescription:
      'Sofa stain and odour removal in London: wine, coffee, ink, grease, pet urine and vomit, each treated with the right chemistry. Honest advice. From £20.',
    summary:
      'Targeted treatment for the marks a general clean will not shift — tannin, protein, grease, ink and dye — plus enzyme treatment for pet urine and odour in the foam.',
    image: 'stain',
    beforeAfter: 'corner-sofa-cushion',
    keyFacts: [
      { label: 'Stain groups treated', value: 'Tannin, protein, oil and grease, dye, ink, rust' },
      { label: 'Odour treatment', value: 'Enzyme digestion for urine, vomit and milk' },
      { label: 'Assessment', value: 'Each mark judged and explained before treatment' },
      { label: 'Usually booked with', value: 'A full fabric or leather clean' },
      { label: 'From', value: '£20 enzyme treatment, added to a clean' },
    ],
    intro: [
      'A stain is not dirt sitting on the surface. It is a substance that has bonded to the fibre, and different substances bond in different ways. That is why one product never removes everything, and why a stain that has been attacked with the wrong product — washing-up liquid on red wine, hot water on milk, a bleach wipe on anything — is often harder to shift afterwards than it was to begin with.',
      'Professional stain removal is mostly chemistry and patience. We identify what the mark is, or as close as we can get from its colour, edge, smell and location; pick the chemistry that breaks that particular bond; give it time to work; and rinse it out completely so nothing is left in the fibre to attract soil or cause a ring. Then we clean the whole piece, because a spot cleaned on its own on a dirty sofa leaves a clean patch that looks like a new stain.',
      'Odour is a separate problem. Smells from pet urine, vomit or spilled milk come from bacteria feeding on residue that has soaked into the foam, not from the fabric surface. Perfumed sprays mask it for a day. The fix is an enzyme treatment that digests the residue itself, applied deeply enough to reach where the liquid went.',
    ],
    method: [
      {
        step: 'Identify the stain and the fabric',
        body: 'We ask what it was and roughly when it happened, then look for ourselves. Tannin stains (tea, coffee, wine, juice) are brown or purple with a defined edge. Protein stains (milk, blood, vomit, urine) are often stiff and yellowish. Oil stains darken the fabric and spread. The fabric matters as much as the stain — some treatments that are safe on polyester will strip colour from cotton or damage wool.',
      },
      {
        step: 'Tell you honestly what is likely to come out',
        body: 'Before treating anything we tell you which marks should lift fully, which are likely to lighten, and which are permanent. Bleach marks and sun fading are colour loss, not staining. Old red wine, curry oil, ballpoint ink and hair dye often leave a shadow. You decide what you want treated with that information in hand.',
      },
      {
        step: 'Apply the matching chemistry, cold first',
        body: 'Acid-side spotters for tannin. Enzyme digesters for protein, always used cold or warm because heat sets protein permanently. Solvent-based spotters for grease, make-up, tar and ink. Reducing agents for some dye stains. Each is applied to the mark alone and tested on the fabric first.',
      },
      {
        step: 'Dwell time and gentle agitation',
        body: 'Stain chemistry needs contact time — anything from five minutes for a fresh coffee spill to twenty or more for an enzyme on dried protein. We tamp with a soft brush or work from the outside of the mark inwards so it does not spread, rather than scrubbing, which roughens the fibre and pushes residue deeper.',
      },
      {
        step: 'Odour treatment to the depth the liquid went',
        body: 'For urine and vomit we work out how far the liquid travelled — often much wider in the foam than on the surface — and apply enzyme to that whole area so it reaches the source. Enzymes are living chemistry and need time and moisture to digest uric acid salts and protein residue, so this step is never rushed.',
      },
      {
        step: 'Rinse out and clean the whole piece',
        body: 'Every treated area is rinsed and extracted so no product stays behind. Residue left in a spot is what causes a ring to appear as it dries, or a patch that resoils faster than the rest. Then the whole sofa is cleaned by its normal method so the result is even.',
      },
    ],
    sections: [
      {
        h2: 'Common sofa stains and what to expect',
        paragraphs: [
          'Realistic outcomes for the stains we are asked about most, assuming nothing has already been put on them. A mark that has had a household product or hot water applied usually sits one row lower on the scale.',
        ],
        table: {
          head: ['Stain', 'Type', 'Fresh (days)', 'Old (months+)'],
          rows: [
            ['Coffee and tea', 'Tannin', 'Usually lifts fully', 'Usually lifts, may leave a faint shadow'],
            ['Red wine', 'Tannin and dye', 'Usually lifts fully', 'Often lightens a lot; oxidised wine can leave a shadow'],
            ['Milk, formula, vomit', 'Protein', 'Lifts with enzyme', 'Lifts with enzyme; odour needs treating in the foam'],
            ['Pet urine', 'Protein and salts', 'Lifts; odour treatable', 'Yellow ring may remain; odour depends on foam saturation'],
            ['Blood', 'Protein', 'Lifts if never heated', 'Often lightens; heat-set blood may remain'],
            ['Grease, food oil, make-up', 'Oil', 'Lifts with solvent', 'Usually lifts; curry and turmeric oil may stain yellow'],
            ['Body oil on arms and headrests', 'Oil', 'Lifts', 'Lifts well — the most common "stain" we see'],
            ['Ballpoint ink', 'Dye in solvent', 'Often lifts', 'Often permanent, especially on natural fibres'],
            ['Permanent marker, hair dye', 'Dye', 'Sometimes lightens', 'Usually permanent'],
            ['Bleach, cleaning product', 'Colour loss', 'Permanent', 'Permanent — no colour left to restore'],
          ],
        },
      },
      {
        h2: 'Pet urine and odour: what actually works',
        paragraphs: [
          'Urine is the job we are most often asked about and the one where honesty matters most. Fresh urine sits in the fabric and the top of the foam, and an enzyme treatment followed by extraction usually removes both the mark and the smell. The difficulty is urine that has been left, or a spot a pet has used repeatedly. Liquid soaks down and spreads sideways in foam, so the contaminated area inside the cushion is often several times the size of the mark on top.',
          'The smell itself comes from bacteria breaking down urea and from uric acid salts that are not water-soluble, which is why washing or steaming alone does not shift it and why a damp day can bring the smell back weeks later. Enzymes digest those salts. They need to be applied to the full depth the urine reached and given time to work — sometimes we leave enzyme to dwell while we clean the rest of the room.',
          'If a cushion foam is saturated right through, we will tell you that cleaning can reduce the odour substantially but may not eliminate it, and that replacing the cushion interior is the guaranteed fix. Removable cushion foam is inexpensive to replace compared with the frame, and an upholsterer can cut new foam to size.',
        ],
      },
      {
        h2: 'What to do in the first ten minutes after a spill',
        paragraphs: [
          'What happens straight after a spill decides most of the outcome. These steps are safe on almost any fabric and will make our job easier if the mark still needs professional treatment.',
        ],
        bullets: [
          'Blot, never rub. Press a clean white cloth or kitchen roll onto the spill to draw liquid up; rubbing spreads it and drives it into the foam.',
          'Work from the outside in, so the mark does not get bigger.',
          'Use cold water only, and only if the care label is W or W/S. Hot water sets protein stains such as milk, blood and urine.',
          'Scrape off solids gently with a spoon edge before blotting.',
          'Do not use bleach, washing-up liquid, baby wipes or carpet shampoo — they leave residue, strip colour or set the stain.',
          'For pet urine, blot as much as possible, then keep the pet off that spot until it is treated, because the smell invites repeat marking.',
          'Take a photo and tell us what it was and when. That information changes the chemistry we choose.',
        ],
      },
      {
        h2: 'Fabric protector after stain removal',
        paragraphs: [
          'A fluorochemical-free fabric protector applied after cleaning slows liquid soaking into the fibre and gives you time to blot a spill before it becomes a stain. It does not make a sofa stain-proof, and it wears off with use over roughly a year, but on pale fabrics, family sofas and sofas shared with pets it noticeably reduces how often stains become permanent.',
          'Protector is optional and priced per seat on the price list. It has to be applied straight after cleaning while the fibre is open and free of residue, so it is worth deciding at the booking stage.',
        ],
      },
    ],
    suitedTo: [
      'Coffee, tea, wine, juice and food stains on fabric sofas and chairs',
      'Pet urine, vomit and spilled milk, including the odour in the foam',
      'Greasy arms, headrests and seat fronts from body oil and hair products',
      'End-of-tenancy sofas with marks that need lifting before checkout',
      'Leather sofas with ink, dye transfer from jeans or food marks (with leather cleaning)',
    ],
    notSuitedTo: [
      'Bleach marks and sun fading — these are colour loss and cannot be cleaned back',
      'Burns, tears and pet scratches — these need an upholsterer or repairer',
      'Foam saturated through by repeated urine — replacement is the reliable fix',
      'Mould inside a sofa that has been stored damp',
    ],
    faqs: [
      {
        q: 'How much does sofa stain removal cost?',
        a: 'General spot treatment is included free in every sofa clean. Extra charges apply only where a stain needs a separate, time-consuming treatment: an enzyme odour treatment for urine, vomit or milk that has reached the foam is £20–£45, and heavy pet-hair removal is £15–£30. Both are agreed with you before any work starts.',
      },
      {
        q: 'Can you get pet urine smell out of a sofa?',
        a: 'Usually, yes. Fresh or occasional accidents respond well to an enzyme treatment applied to the full depth the urine reached, followed by extraction. Where a pet has used the same spot repeatedly and the foam is saturated, cleaning reduces the odour substantially but may not remove it completely — we will tell you that before you pay.',
      },
      {
        q: 'Can old stains be removed from a sofa?',
        a: 'Many can. Old coffee, tea, food and body-oil marks often lift well. Old red wine usually lightens a lot. Old ink, hair dye and marks that have had household products used on them are more often permanent. We assess each mark at the walk-through and treat one first if you want to see the result before committing.',
      },
      {
        q: 'Should I try to remove a sofa stain myself first?',
        a: 'Blotting with a dry white cloth straight away always helps. Beyond that, be careful: hot water sets protein stains, washing-up liquid and carpet shampoo leave sticky residue that attracts dirt, and bleach or baby wipes strip colour. If the label says S or X, do not use any water at all. When in doubt, blot and call.',
      },
      {
        q: 'Why did a water ring appear after I cleaned a spot?',
        a: 'Water dissolves soil and residue in the fibre and carries it outwards as it dries, depositing it at the edge — that is the ring. It happens most on cotton, linen and viscose. It can usually be corrected professionally by cleaning the whole panel evenly and drying it quickly.',
      },
      {
        q: 'Can you remove ink from a leather sofa?',
        a: 'Fresh ballpoint on pigmented (coated) leather often lifts with a specialist ink remover. On aniline leather, which has no protective coating, ink soaks into the hide and is frequently permanent. We identify the leather type first and never use solvent-based removers on uncoated hide.',
      },
    ],
    related: ['fabric-sofa-cleaning-london', 'steam-sofa-cleaning-london', 'leather-sofa-cleaning-london'],
  },

  {
    slug: 'mattress-cleaning-london',
    navLabel: 'Mattress cleaning',
    name: 'Mattress Deep Cleaning',
    h1: 'Mattress Cleaning in London',
    title: 'Mattress Cleaning London | Stains, Odour & Dust Mites',
    metaDescription:
      'Mattress deep cleaning across London: dust mite allergen, sweat stains, urine and odour removed at home. Dry in 4–6 hours. Single from £35, double £45.',
    summary:
      'In-home mattress deep cleaning that removes dust mite allergen, sweat and body-oil staining, urine and odour — single, double, king and super king.',
    image: 'mattress',
    keyFacts: [
      { label: 'Sizes', value: 'Cot, single, double, king, super king' },
      { label: 'Removes', value: 'Dust mite allergen, sweat stains, urine, odour' },
      { label: 'Typical drying time', value: '4–6 hours' },
      { label: 'Both sides', value: 'Cleaned where the mattress is flippable' },
      { label: 'From', value: '£35 single, £45 double, £55 king' },
    ],
    intro: [
      'A mattress is the most heavily used piece of upholstery in most homes and the one least often cleaned. We spend a third of our lives on it, and in that time it collects sweat, body oil, shed skin and the dust mites that feed on that skin. The allergen that triggers asthma and rhinitis is mite droppings, and a mattress is where it concentrates.',
      'Vacuuming the surface lifts what is loose. It does not reach the moisture and oil that have soaked into the top layers, or the yellow staining that develops where sweat dries repeatedly in the same place. A deep clean does — lifting soil out of the ticking and the upper comfort layer and leaving the mattress fresh rather than masked with fragrance.',
      'The method depends on the mattress. Pocket-sprung and open-coil mattresses with a fabric ticking take a controlled low-moisture extraction. Memory foam and latex need much less moisture still, because dense foam holds water and dries slowly. We check the label and the construction before choosing, and we never saturate a mattress — a mattress that stays damp is a mattress that develops mould.',
    ],
    method: [
      {
        step: 'Inspect the label and construction',
        body: 'We check the manufacturer label for care instructions and whether the mattress is single- or double-sided, and identify the construction — open coil, pocket sprung, memory foam, latex or hybrid. Foam and latex mattresses get the lowest-moisture approach. We also note existing stains and any damage before starting.',
      },
      {
        step: 'High-filtration vacuuming',
        body: 'A HEPA-filtered vacuum with a mattress head goes over every surface, along the tape edge, around buttons and tufts, and into the handles and vents where dust gathers. This lifts loose skin flakes, mite debris and dust before any moisture is introduced, so it is removed rather than turned into a paste.',
      },
      {
        step: 'Spot treatment for stains',
        body: 'Sweat and body-oil staining, urine, blood and spills each get matched chemistry — enzymes for protein stains used cool so they do not set, and an oxygen-based treatment for yellow sweat marks where the fabric allows. Spot treatments are given time to dwell before cleaning.',
      },
      {
        step: 'Controlled low-moisture extraction',
        body: 'A mattress-safe solution is applied lightly and extracted immediately with a hand tool, working in overlapping passes. Moisture is kept to the ticking and the top comfort layer. We make extra dry passes because the aim is the shortest possible drying time.',
      },
      {
        step: 'Deodorise and sanitise',
        body: 'Where there is odour from urine, sweat or a pet, an enzyme deodoriser goes on to digest the source rather than perfume over it. A sanitising rinse leaves the surface hygienically clean without harsh residue next to skin.',
      },
      {
        step: 'Assisted drying',
        body: 'The mattress is stood on its side or propped to let air reach both faces, with an air mover where possible. Most mattresses are dry enough to make up the bed in four to six hours. We advise putting a mattress protector on afterwards so the next clean is lighter work.',
      },
    ],
    sections: [
      {
        h2: 'Mattress cleaning and allergies',
        paragraphs: [
          'House dust mites live in mattresses, pillows and upholstery in almost every UK home, feeding on shed skin and thriving in the warmth and humidity of a bed. The mites themselves are not the problem for allergy sufferers — their droppings are. The allergen is a protein that becomes airborne when the bed is disturbed and is breathed in overnight.',
          'Cleaning cannot make a mattress permanently mite-free, and anyone claiming that is overselling. What a deep clean does is physically remove a large share of the allergen and the skin debris mites feed on, which lowers the load in the bedroom. Combined with an allergen-proof mattress encasement, washing bedding at 60°C weekly and keeping the bedroom ventilated, it is one of the more effective things a household with asthma or rhinitis can do.',
          'Our solutions are fragrance-light and fully extracted, which matters for allergy sufferers who react to perfumed products as much as to dust.',
        ],
      },
      {
        h2: 'Which mattresses we clean, and how',
        table: {
          head: ['Mattress type', 'Approach', 'Notes'],
          rows: [
            ['Open coil', 'Low-moisture extraction', 'Tolerates cleaning well. Older coil mattresses often have heavy sweat staining.'],
            ['Pocket sprung', 'Low-moisture extraction', 'Tufted tops need care around the tufts where soil collects.'],
            ['Memory foam', 'Very low moisture', 'Dense foam holds water. Surface-focused clean, longer drying.'],
            ['Latex', 'Very low moisture, no heat', 'Latex is sensitive to heat and direct sunlight while damp.'],
            ['Hybrid', 'By top layer', 'Treated according to the comfort layer — foam or fibre.'],
            ['Cot and children’s', 'Low moisture, fragrance-free', 'Often booked for urine and milk. Waterproof covers wiped, not extracted.'],
            ['Sofa bed mattress', 'Low-moisture extraction', 'Usually booked with the sofa bed frame — see sofa bed cleaning.'],
          ],
        },
      },
      {
        h2: 'Urine, sweat and stains: realistic results',
        paragraphs: [
          'Fresh urine from a child or pet usually cleans out well, including the odour, if the enzyme can reach the depth the liquid soaked to. Old urine that has dried repeatedly leaves a yellow tide mark which lightens with treatment but may not fully disappear, because the uric acid has discoloured the fibre itself.',
          'Yellowing from sweat is the most common mattress stain. It builds slowly over years and often lightens considerably, though rarely back to the original white. Blood comes out well if it has never had hot water on it. Rust from old springs, dye transfer and mould generally do not clean out — and a mattress with mould inside it should be replaced rather than cleaned.',
          'We tell you before starting which of your marks fall into which group.',
        ],
      },
      {
        h2: 'Mattress cleaning for landlords, short lets and tenancy checkouts',
        paragraphs: [
          'Furnished lettings, serviced apartments and short-let properties turn mattresses over between occupants, and a stained mattress is one of the fastest routes to a poor review or a deposit dispute. We clean mattresses between tenancies, issue a dated invoice listing each mattress and the work done, and can clean several in one visit alongside sofas and carpets so the property is turned round in a day.',
          'For tenants, a professional mattress clean is evidence that you returned a furnished property in the condition it was let, fair wear and tear excepted. Book it after the bedding has been stripped and before the checkout appointment.',
        ],
      },
    ],
    suitedTo: [
      'Single, double, king and super king mattresses in the home',
      'Allergy and asthma households wanting dust mite allergen reduced',
      'Sweat staining, urine accidents, spills and general odour',
      'Landlords, letting agents and short-let hosts between occupants',
      'Cot and children’s mattresses (non-waterproof covers)',
    ],
    notSuitedTo: [
      'Mattresses with mould inside — replace rather than clean',
      'Mattresses with broken springs or collapsed foam',
      'Rust stains from springs and dye transfer, which rarely clean out',
      'Bed bug infestations — these need a pest controller first',
    ],
    faqs: [
      {
        q: 'How much does mattress cleaning cost in London?',
        a: 'A single mattress is from £35, a double £45–£65 and a king from £55, with a £60 minimum call-out. Mattresses booked alongside a sofa or carpet clean share the visit, so the minimum usually stops applying. Odour treatment for urine that has soaked into the foam is priced separately and agreed before starting.',
      },
      {
        q: 'How long does a mattress take to dry after cleaning?',
        a: 'Usually four to six hours with good ventilation. Memory foam and very thick mattresses can take longer. We use low-moisture extraction and extra dry passes specifically to keep the drying time short, and the mattress should be fully dry before bedding goes back on.',
      },
      {
        q: 'Does mattress cleaning get rid of dust mites?',
        a: 'It removes a large share of the dust mite allergen — the droppings that trigger symptoms — and the skin debris mites feed on. No cleaning makes a mattress permanently mite-free. For allergy sufferers, a deep clean combined with an allergen-proof encasement and weekly hot washing of bedding gives the best result.',
      },
      {
        q: 'Can you remove urine from a mattress?',
        a: 'Fresh accidents usually come out well, smell included, with an enzyme treatment followed by extraction. Old, repeated urine often leaves a yellow tide mark that lightens but may not disappear entirely. The odour responds well as long as the enzyme can reach the depth the urine soaked to.',
      },
      {
        q: 'Can a memory foam mattress be cleaned?',
        a: 'Yes, carefully. Memory foam is dense and holds water, so it gets a very low-moisture clean focused on the cover and surface layer, with longer drying. It must never be saturated. If the cover is removable and the label allows, it can be cleaned separately.',
      },
      {
        q: 'How often should a mattress be professionally cleaned?',
        a: 'Every 6 to 12 months for allergy sufferers, and every 12 to 24 months for most households. Using a washable mattress protector and vacuuming the mattress when you change the bedding extends the interval considerably.',
      },
    ],
    related: ['sofa-bed-cleaning-london', 'sofa-stain-removal-london', 'carpet-and-sofa-cleaning-london'],
  },
];
