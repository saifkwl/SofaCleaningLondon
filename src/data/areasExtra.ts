import type { Area } from './areas';

/**
 * Area pages added in November 2026. Same content bar as src/data/areas.ts:
 * every VARY field carries real local detail — postcodes, stations, housing
 * stock, parking and the actual Congestion Charge position — so no two area
 * pages differ only by a swapped place name.
 */
export const extraAreas: Area[] = [
  {
    slug: 'battersea',
    name: 'Battersea',
    preposition: 'in',
    h1: 'Sofa Cleaning in Battersea',
    title: 'Sofa Cleaning Battersea SW11 | Upholstery Cleaners',
    metaDescription:
      'Sofa cleaning in Battersea SW11 and Nine Elms SW8 — Northcote Road terraces, Prince of Wales Drive mansion flats and Power Station apartments. From £75.',
    localAuthority: 'London Borough of Wandsworth',
    postcodes: ['SW11', 'SW8'],
    coverage: [
      'Northcote Road and the streets between the commons',
      'Battersea Park and Prince of Wales Drive',
      'Battersea Power Station and Circus West',
      'Nine Elms and Embassy Gardens',
      'Shaftesbury Park Estate and Lavender Hill',
      'Clapham Junction and St John’s Hill',
    ],
    stations: [
      'Clapham Junction (South Western Railway, Southern, London Overground)',
      'Battersea Power Station (Northern line)',
      'Battersea Park (Southern)',
      'Queenstown Road (South Western Railway)',
    ],
    neighbours: ['clapham', 'wandsworth', 'kensington-and-chelsea'],
    alsoNearby: ['Nine Elms', 'Vauxhall', 'Clapham Junction', 'Wandsworth Common', 'Chelsea Bridge'],
    intro: [
      'Battersea has three distinct housing types within a mile of each other, and each produces a different kind of sofa job. The Victorian terraces between Clapham Common and Wandsworth Common — the Northcote Road streets locals call Nappy Valley — are family houses with big, hard-working fabric sofas. The mansion blocks along Prince of Wales Drive face the park and hold older, often higher-value upholstery. And the riverside from Battersea Power Station to Nine Elms is now one of the largest concentrations of new-build apartments in London.',
      'We cover all of SW11 and the Nine Elms side of SW8: Northcote Road and Battersea Rise, Lavender Hill and the Shaftesbury Park Estate, Battersea Park Road, Clapham Junction, Circus West Village at the Power Station, and the towers around Embassy Gardens.',
      'Battersea is south of the river and entirely outside the Congestion Charge zone, and our van is ULEZ compliant, so a Battersea booking carries no travel surcharge. The quoted price is the price you pay.',
    ],
    housing: {
      heading: 'What we typically find in Battersea homes',
      paragraphs: [
        'Between the commons, the standard job is a large corner sofa in a knocked-through Victorian reception room, shared with children and very often a dog. These are mostly polyester or poly-blend and take hot water extraction well. What we find is predictable: body oil darkening the arm tops and headrests, food and drink marks on the seat fronts, and pet hair woven into the weave. Pet-hair removal and enzyme odour treatment are common add-ons here.',
        'The Prince of Wales Drive and Albert Bridge Road mansion flats are a different picture — older furniture, more linen, wool and cotton velvet, occasionally antique pieces with horsehair stuffing. Those need identification and usually the low-moisture method. Access is via shared entrances and, in some blocks, small lifts, so we plan equipment accordingly.',
        'At the Power Station and Nine Elms, sofas are newer and smaller, often velvet or bouclé chosen to suit a designed interior, in flats with sealed or tilt-only windows. Restricted ventilation and hot water extraction are a poor mix, so we default to low-moisture cleaning there unless the fabric clearly calls for extraction.',
      ],
    },
    accessNote:
      'Most new developments at Battersea Power Station and Nine Elms require contractors to be booked in with the concierge, and some need a loading bay or service lift reserved in advance. Tell us the building when you book and we will arrange it with building management, or give you the details to pass on — turning up unannounced at a managed block costs everyone time.',
    parking:
      'Wandsworth runs controlled parking zones across Battersea, and the streets around Northcote Road and Clapham Junction are among the busiest. A visitor permit from you is the simplest fix. In the managed developments, the building’s loading bay is usually the answer. Otherwise pay-and-display is added at cost as a separate invoice line.',
    congestionCharge:
      'Battersea, including Nine Elms and the Power Station, is outside the Congestion Charge zone, and our van meets ULEZ standards. No travel surcharge applies to SW11 or SW8 bookings.',
    commercial: {
      heading: 'Commercial work in Battersea',
      body:
        'Battersea’s commercial upholstery is concentrated in two places: the restaurant and bar strip along Northcote Road and Battersea Rise, and the new hospitality, office and residential-amenity spaces at the Power Station and Nine Elms. Residents’ lounges and co-working floors in the new towers carry a lot of fabric seating that needs a maintenance cycle.',
      examples: [
        'Restaurants and bars on Northcote Road and Battersea Rise',
        'Residents’ lounges and co-working spaces in Nine Elms developments',
        'Offices and showrooms around Battersea Power Station',
        'Nurseries and children’s activity centres between the commons',
        'Short-let and serviced apartments at Circus West and Embassy Gardens',
      ],
    },
    faqs: [
      {
        q: 'Do you clean sofas in the Battersea Power Station apartments?',
        a: 'Yes. Most buildings there need contractors booked in with the concierge, sometimes with a loading bay or service lift reserved. Tell us your building when you book and we will arrange access. Because many apartments have restricted ventilation, we usually recommend the low-moisture method so the sofa is usable again in one to two hours.',
      },
      {
        q: 'Is there a Congestion Charge for Battersea or Nine Elms?',
        a: 'No. Battersea and Nine Elms are south of the river and outside the Congestion Charge zone. Our van is ULEZ compliant, so there is no emissions charge either. The only cost that can be added is parking, and only where no visitor permit or loading bay is available.',
      },
      {
        q: 'Can you deal with dog hair and odour on a family sofa near Northcote Road?',
        a: 'Yes — it is one of our most common Battersea jobs. Hair woven into the weave gets a separate removal pass before cleaning (£15–£30), and odour that has reached the foam gets an enzyme treatment (£20–£45). Both are agreed with you before we start, and most fabric family sofas then take hot water extraction well.',
      },
      {
        q: 'My mansion flat on Prince of Wales Drive has an old linen sofa. Can it be cleaned?',
        a: 'Usually, with the low-moisture method. Linen shrinks and develops brown watermarks if it is over-wetted, so we test first, keep moisture low and dry it quickly. If the piece is antique or has original horsehair stuffing, we will tell you whether cleaning is appropriate or whether it needs an upholsterer.',
      },
      {
        q: 'How soon can you get to Clapham Junction?',
        a: 'Battersea is core coverage for us, alongside Clapham and Wandsworth next door, so a standard booking is normally available within two to three working days and we can often fit a same-week slot. If you have a deadline such as a tenancy checkout, say so when you call.',
      },
      {
        q: 'Do you offer end-of-tenancy sofa cleaning in Battersea?',
        a: 'Yes, and SW11 has a lot of rented flats, so it is a regular booking. You get a dated invoice naming the address, each item cleaned and the method — the document letting agents and deposit schemes ask for. Book the sofa clean after the flat is empty and the carpets are done.',
      },
    ],
    popularServices: ['steam-sofa-cleaning-london', 'sofa-stain-removal-london', 'sofa-dry-cleaning-london'],
  },

  {
    slug: 'kensington-and-chelsea',
    name: 'Kensington & Chelsea',
    preposition: 'in',
    h1: 'Sofa Cleaning in Kensington & Chelsea',
    title: 'Sofa Cleaning Kensington & Chelsea | SW3, SW7, W8',
    metaDescription:
      'Sofa and upholstery cleaning in Kensington, Chelsea, Notting Hill and Earl’s Court — silk, linen, velvet and aniline leather handled with care. From £75.',
    localAuthority: 'Royal Borough of Kensington and Chelsea',
    postcodes: ['SW3', 'SW5', 'SW7', 'SW10', 'W8', 'W11', 'W10'],
    coverage: [
      'Chelsea, the King’s Road and Cheyne Walk',
      'South Kensington and Brompton',
      'Kensington High Street and Holland Park',
      'Notting Hill and Portobello Road',
      'Earl’s Court and West Brompton',
      'World’s End and the Chelsea riverside',
    ],
    stations: [
      'South Kensington (District, Circle and Piccadilly lines)',
      'Sloane Square (District and Circle lines)',
      'High Street Kensington (District and Circle lines)',
      'Notting Hill Gate (Central, District and Circle lines)',
      'Earl’s Court (District and Piccadilly lines)',
    ],
    neighbours: ['fulham', 'hammersmith', 'battersea'],
    alsoNearby: ['Knightsbridge', 'Belgravia', 'Holland Park', 'Ladbroke Grove', 'Gloucester Road'],
    intro: [
      'Upholstery in Kensington and Chelsea is, on average, more delicate and more valuable than anywhere else we work. Silk and silk-blend damasks, pure linen, cotton and mohair velvet, antique pieces, and aniline leather that has never had a protective coat are routine here rather than occasional. That changes the job: identification and testing matter more, the low-moisture method is used more often, and some pieces should be referred to a specialist restorer rather than cleaned at all.',
      'We cover the whole Royal Borough — Chelsea and the King’s Road in SW3 and SW10, South Kensington and Brompton in SW7, Earl’s Court in SW5, Kensington and Holland Park in W8, and Notting Hill and North Kensington in W11 and W10.',
      'The borough has been outside the Congestion Charge zone since the western extension was removed in 2011, and our van is ULEZ compliant, so there is no travel surcharge here. Parking is the one practical consideration, covered below.',
    ],
    housing: {
      heading: 'What we typically find in Kensington & Chelsea homes',
      paragraphs: [
        'The stucco-fronted terraces and garden squares of South Kensington, Chelsea and Notting Hill are largely divided into flats or kept as substantial single houses. Either way, the reception rooms are formal, and the furniture tends to be designer or bespoke — sofas covered in linen, silk blends or natural velvet, often with matching armchairs, footstools and upholstered dining chairs. These are almost always low-moisture jobs, tested panel by panel.',
        'Mansion blocks around Earl’s Court, Kensington Court and the Chelsea Embankment have porters, shared lifts and sometimes rules on contractor hours. Mews houses are a separate access puzzle — cobbled, narrow and often with no stopping space at all — but are usually easy once we know the layout.',
        'Leather here is more likely to be aniline or semi-aniline than the pigmented leather common elsewhere, which means no water, no general-purpose cleaners and conditioners specific to uncoated hide. We test every leather piece before opening a bottle.',
      ],
    },
    accessNote:
      'Many mansion blocks and managed buildings in the borough ask contractors to sign in with the porter and use a service lift or rear entrance, and a few restrict working hours. Mews streets often have no loading space at all. Tell us the building or mews when you book and we will plan the access in advance rather than negotiating on the doorstep.',
    parking:
      'Kensington and Chelsea controls parking across almost the entire borough, with long controlled hours and very few free spaces. Residents can usually arrange visitor parking for us, which is the simplest option and costs you nothing extra. Otherwise pay-by-phone parking is added to the invoice at cost as a separate line.',
    congestionCharge:
      'Kensington and Chelsea is outside the Congestion Charge zone — the western extension that once covered the borough was removed in 2011, and the zone now begins east of Park Lane and Vauxhall Bridge Road. Our van is ULEZ compliant. No travel surcharge applies.',
    congestionSummary: 'Outside the zone',
    commercial: {
      heading: 'Commercial work in Kensington & Chelsea',
      body:
        'Hotels, private members’ clubs, restaurants and boutique showrooms make up most of our commercial work here, along with serviced apartments and embassies’ residential properties. Front-of-house seating is cleaned outside trading hours, and we work to the venue’s own access and security procedures.',
      examples: [
        'Boutique hotels and serviced apartments in South Kensington and Earl’s Court',
        'Restaurants and bars along the King’s Road and in Notting Hill',
        'Private members’ clubs and galleries',
        'Furniture and interiors showrooms in Chelsea',
        'Managed residential buildings with residents’ lounges',
      ],
    },
    faqs: [
      {
        q: 'Can you clean a silk or linen sofa safely?',
        a: 'Often, yes, using the low-moisture method after a colourfastness test on a hidden panel. Silk and linen both watermark and shrink with too much water. Where a piece is antique, extremely fragile or of high value, we will say honestly if a textile conservator is the better choice rather than taking the job on.',
      },
      {
        q: 'Is there a Congestion Charge for Chelsea or Kensington addresses?',
        a: 'No. The Royal Borough has been outside the Congestion Charge zone since the western extension was removed in 2011. Our van is also ULEZ compliant. The only extra cost that can appear is parking, and only where visitor parking is not available.',
      },
      {
        q: 'My building has a porter and a service lift. Do you work with building management?',
        a: 'Yes, routinely. Give us the building name when you book and we will confirm contractor arrangements — sign-in, service lift, permitted hours — in advance. We bring hose and equipment in through whichever entrance the building specifies.',
      },
      {
        q: 'Do you clean aniline leather?',
        a: 'Yes, with products made for uncoated hide. Aniline leather absorbs water and general-purpose cleaners and stains permanently, so we confirm the leather type with a water-drop test on a hidden area first, then clean and condition with aniline-specific products only.',
      },
      {
        q: 'Can you clean upholstered dining chairs and headboards as well?',
        a: 'Yes. Upholstered dining chairs are priced per chair (minimum of four), and headboards, footstools and ottomans per item. Booking them with a sofa shares the visit, which is the most economical way to have a full set of furniture cleaned.',
      },
      {
        q: 'How soon can you come to Notting Hill or Earl’s Court?',
        a: 'Normally within two to three working days, and often sooner. We work in neighbouring Fulham and Hammersmith regularly, so we are frequently nearby. If you have a fixed date — guests arriving, a sale, a tenancy checkout — tell us when you call.',
      },
    ],
    popularServices: ['sofa-dry-cleaning-london', 'leather-sofa-cleaning-london', 'fabric-sofa-cleaning-london'],
  },

  {
    slug: 'wimbledon',
    name: 'Wimbledon',
    preposition: 'in',
    h1: 'Sofa Cleaning in Wimbledon',
    title: 'Sofa Cleaning Wimbledon SW19 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning in Wimbledon SW19 and Raynes Park SW20 — Village houses, town centre flats and family semis. No Congestion Charge. From £75.',
    localAuthority: 'London Borough of Merton',
    postcodes: ['SW19', 'SW20'],
    coverage: [
      'Wimbledon Village and the Common side',
      'Wimbledon town centre and the Broadway',
      'Wimbledon Park and Arthur Road',
      'South Wimbledon and Colliers Wood',
      'Raynes Park and Wimbledon Chase',
      'Wimbledon Hill Road and Woodside',
    ],
    stations: [
      'Wimbledon (District line, South Western Railway, Thameslink, Tramlink)',
      'Wimbledon Park (District line)',
      'South Wimbledon (Northern line)',
      'Raynes Park (South Western Railway)',
    ],
    neighbours: ['putney', 'tooting', 'wandsworth'],
    alsoNearby: ['Southfields', 'Merton Park', 'Morden', 'Earlsfield', 'New Malden'],
    intro: [
      'Wimbledon splits neatly in two. Up the hill, the Village and the streets around the Common are large Victorian and Edwardian houses — several reception rooms, several sofas, armchairs, upholstered dining chairs and often a leather suite in a family room. Down the hill, the town centre, South Wimbledon and Raynes Park are terraces, 1930s semis and a growing number of flats around the station.',
      'We cover SW19 and SW20: the Village and the Common side, Wimbledon Park and Arthur Road, the Broadway and town centre, South Wimbledon towards Colliers Wood, and Raynes Park and Wimbledon Chase.',
      'Wimbledon is well outside the Congestion Charge zone and our van is ULEZ compliant, so there is no travel surcharge. The one thing that does affect bookings here is the Championships, covered below.',
    ],
    housing: {
      heading: 'What we typically find in Wimbledon homes',
      paragraphs: [
        'The larger houses in the Village and around the Common usually mean a multi-item booking: a main sofa, a second sofa or snug, armchairs and a set of dining chairs. Fabrics range widely, from family-room polyester that takes hot water extraction to formal linen or velvet that needs the low-moisture method. Because these visits are long, we quote per item and plan the order of work so pieces dry in sequence.',
        'Raynes Park and Wimbledon Chase are dominated by 1930s semis with a through-lounge — one main sofa, typically polyester or a blend, used hard by a family. These are classic steam-extraction jobs, often booked with the lounge and stair carpets in the same visit.',
        'The newer apartments around Wimbledon station and the Broadway are smaller jobs, frequently end-of-tenancy, where a dated invoice for the letting agent matters as much as the clean.',
      ],
    },
    accessNote:
      'During the Championships, from late June into July, the roads around Church Road, Somerset Road and Wimbledon Park are subject to heavy traffic management and parking restrictions. We avoid booking Village and Wimbledon Park addresses during that fortnight where we can, or schedule early in the morning. Outside those weeks access is straightforward.',
    parking:
      'Merton runs controlled parking zones around Wimbledon town centre, the Village and the stations, while many residential streets further out — particularly in Raynes Park and South Wimbledon — are unrestricted or lightly controlled. Where a permit is needed, a visitor permit from you avoids any charge; otherwise parking is added at cost.',
    congestionCharge:
      'Wimbledon is outside the Congestion Charge zone by a wide margin, and our van meets ULEZ standards. No travel surcharge applies to SW19 or SW20 bookings.',
    commercial: {
      heading: 'Commercial work in Wimbledon',
      body:
        'Hospitality is the main commercial demand here — restaurants and bars in the Village and on the Broadway, and hotels and short-let properties that see a surge in use around the Championships. Offices in the town centre and schools with upholstered seating make up the rest.',
      examples: [
        'Restaurants and bars in Wimbledon Village and on the Broadway',
        'Hotels and short-let homes ahead of and after the Championships',
        'Offices around Wimbledon Bridge and the Broadway',
        'Independent schools and nurseries with upholstered furniture',
        'Dental and medical practices with fabric waiting-room seating',
      ],
    },
    faqs: [
      {
        q: 'Do the Wimbledon Championships affect sofa cleaning bookings?',
        a: 'They can. During the Championships fortnight, roads around the grounds, Church Road and Wimbledon Park have traffic management and parking restrictions. We plan around it — booking Village and Wimbledon Park addresses before or after, or early in the day — and tell you at booking if your date is affected.',
      },
      {
        q: 'Can you clean several sofas and chairs in one visit?',
        a: 'Yes, and in the larger Wimbledon houses that is the usual booking. Everything is priced per item, the visit is shared, and we sequence the work so the first pieces are drying while we clean the rest. Dining chairs are priced per chair, minimum four.',
      },
      {
        q: 'Is there a Congestion Charge on Wimbledon bookings?',
        a: 'No. Wimbledon is far outside the Congestion Charge zone, and our van is ULEZ compliant. Parking is the only cost that can be added, and only where you cannot provide a visitor permit.',
      },
      {
        q: 'Do you cover Raynes Park and Colliers Wood?',
        a: 'Yes. Raynes Park, Wimbledon Chase, South Wimbledon and Colliers Wood are all standard coverage. Many of those streets have unrestricted parking, which keeps things simple.',
      },
      {
        q: 'Can you clean a leather suite as well as fabric sofas?',
        a: 'Yes. Leather is cleaned with pH-balanced products matched to the hide type and then conditioned, priced from £85 for a 3-seater. If your fabric and leather pieces are in the same house, they can be done in the same visit.',
      },
      {
        q: 'How quickly can you come to Wimbledon?',
        a: 'Usually within two to three working days, with same-week slots often available. Wimbledon sits next to Putney, Wandsworth and Tooting, which we cover regularly.',
      },
    ],
    popularServices: ['steam-sofa-cleaning-london', 'carpet-and-sofa-cleaning-london', 'leather-sofa-cleaning-london'],
  },

  {
    slug: 'hammersmith',
    name: 'Hammersmith',
    preposition: 'in',
    h1: 'Sofa Cleaning in Hammersmith',
    title: 'Sofa Cleaning Hammersmith W6 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning in Hammersmith W6, Shepherd’s Bush W12 and Brook Green W14 — terraces, mansion flats and riverside homes. From £75.',
    localAuthority: 'London Borough of Hammersmith & Fulham',
    postcodes: ['W6', 'W12', 'W14'],
    coverage: [
      'Brackenbury Village and Ravenscourt Park',
      'Brook Green and Blythe Road',
      'Hammersmith riverside, Lower Mall and Upper Mall',
      'Shepherd’s Bush and Askew Road',
      'White City and Wood Lane',
      'Barons Court, West Kensington and Queen’s Club Gardens',
    ],
    stations: [
      'Hammersmith (District and Piccadilly lines)',
      'Hammersmith (Hammersmith & City and Circle lines)',
      'Ravenscourt Park (District line)',
      'Shepherd’s Bush (Central line and London Overground)',
      'Barons Court (District and Piccadilly lines)',
    ],
    neighbours: ['fulham', 'chiswick', 'kensington-and-chelsea'],
    alsoNearby: ['Stamford Brook', 'Olympia', 'East Acton', 'West Kensington', 'Barnes'],
    intro: [
      'Hammersmith packs a lot of housing variety into W6, W12 and W14. Brackenbury Village and the streets around Ravenscourt Park are small Victorian terraces, many still single houses. Brook Green has larger houses and conversions. Barons Court and West Kensington are mansion flats, including the oval of blocks at Queen’s Club Gardens. Shepherd’s Bush and White City add a large amount of rented and new-build housing.',
      'We cover all three postcodes: Brackenbury, Ravenscourt Park and the riverside Malls in W6, Brook Green, Barons Court and West Kensington in W14, and Shepherd’s Bush, Askew Road and White City in W12.',
      'Hammersmith is outside the Congestion Charge zone and our van is ULEZ compliant, so there is no travel surcharge.',
    ],
    housing: {
      heading: 'What we typically find in Hammersmith homes',
      paragraphs: [
        'Brackenbury and Ravenscourt Park terraces have compact front rooms, so the sofa is often a two- or three-seater rather than a corner unit, sometimes with a sofa bed in a second room for guests. Fabrics are a mix, with a lot of linen and natural blends in the period houses. We identify and test before choosing between extraction and low-moisture cleaning.',
        'Mansion flats in Barons Court and Queen’s Club Gardens are frequently rented, and a large share of our work there is end-of-tenancy — sofa, armchair and mattress cleaned together with a dated invoice for the agent. Lifts are small or absent in the older blocks, so we run hose rather than carrying machines upstairs.',
        'White City’s new developments and the flats around Westfield bring newer sofas, often velvet or bouclé, in apartments with limited ventilation. Low-moisture cleaning is usually the right call there.',
      ],
    },
    accessNote:
      'King Street and the Hammersmith gyratory are slow at almost any hour, and the Broadway area can make a two-minute drive take twenty. We plan Hammersmith jobs to approach from the side away from the gyratory where possible. Queen’s Club Gardens is a private estate with its own access arrangements, which we confirm in advance.',
    parking:
      'Hammersmith & Fulham runs controlled parking zones across effectively the whole of W6, W12 and W14, with tighter controls around Shepherd’s Bush and the stations, and event restrictions near Loftus Road on match days. A visitor permit from you is the simplest route; otherwise parking is added at cost.',
    congestionCharge:
      'Hammersmith, Shepherd’s Bush and West Kensington are outside the Congestion Charge zone, and our van is ULEZ compliant. No travel surcharge applies.',
    commercial: {
      heading: 'Commercial work in Hammersmith',
      body:
        'Hammersmith and White City have a large office and media presence, plus the riverside pubs, theatres and restaurants. Office breakout seating, reception sofas and meeting-room chairs are cleaned out of hours, usually on a six- or twelve-month cycle.',
      examples: [
        'Offices and media studios at White City and around Hammersmith Broadway',
        'Riverside pubs and restaurants on the Malls',
        'Theatres and venues with upholstered seating',
        'Student and co-living accommodation in W12',
        'Serviced apartments around Olympia and Brook Green',
      ],
    },
    faqs: [
      {
        q: 'Do you clean sofas in Barons Court and Queen’s Club Gardens mansion flats?',
        a: 'Yes, regularly. Many are rented, so we often clean the sofa, armchairs and mattress together at the end of a tenancy and provide a dated, itemised invoice. Where there is no lift we run hose from the van rather than carrying equipment up the stairs.',
      },
      {
        q: 'Is there a Congestion Charge on Hammersmith bookings?',
        a: 'No. Hammersmith, Shepherd’s Bush and West Kensington are all outside the zone, and our van meets ULEZ standards. Parking is the only extra that can appear, and only where a visitor permit is not available.',
      },
      {
        q: 'Can you clean a sofa bed and its mattress?',
        a: 'Yes. Sofa beds are cleaned frame and mattress, from £95, with the mechanism opened so the mattress can be cleaned on both faces. They are common in the smaller Brackenbury houses where the second bedroom doubles as a study.',
      },
      {
        q: 'Do you clean office furniture at White City?',
        a: 'Yes, out of hours. Reception sofas, breakout seating and meeting-room chairs are cleaned in the evening or at weekends, usually with the low-moisture method so the space is ready by the next morning. We provide RAMS and insurance documents in advance.',
      },
      {
        q: 'My new-build flat in White City has windows that only tilt. Will the sofa dry?',
        a: 'Yes, if we use the right method. With restricted ventilation we normally recommend low-moisture cleaning, which has a sofa usable again in one to two hours, rather than hot water extraction, which can take far longer to dry in a sealed flat.',
      },
      {
        q: 'How soon can you come to Hammersmith?',
        a: 'Usually within two to three working days. We are often in neighbouring Fulham and Chiswick, so same-week slots are common. Tell us about any fixed deadline when you call.',
      },
    ],
    popularServices: ['fabric-sofa-cleaning-london', 'sofa-bed-cleaning-london', 'commercial-upholstery-cleaning-london'],
  },

  {
    slug: 'camden',
    name: 'Camden',
    preposition: 'in',
    h1: 'Sofa Cleaning in Camden',
    title: 'Sofa Cleaning Camden NW1, NW3 & NW5 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning across Camden — Hampstead, Belsize Park, Primrose Hill, Kentish Town and West Hampstead. Congestion Charge explained.',
    localAuthority: 'London Borough of Camden',
    postcodes: ['NW1', 'NW3', 'NW5', 'NW6', 'WC1'],
    coverage: [
      'Camden Town and Primrose Hill',
      'Hampstead and South End Green',
      'Belsize Park and Swiss Cottage',
      'Kentish Town and Dartmouth Park',
      'West Hampstead and Fortune Green',
      'Bloomsbury and King’s Cross',
    ],
    stations: [
      'Camden Town (Northern line)',
      'Hampstead (Northern line)',
      'Belsize Park (Northern line)',
      'Kentish Town (Northern line and Thameslink)',
      'West Hampstead (Jubilee line, London Overground, Thameslink)',
    ],
    neighbours: ['islington', 'barnet', 'hackney'],
    alsoNearby: ['Gospel Oak', 'Tufnell Park', 'Chalk Farm', 'Kilburn', 'Highgate'],
    intro: [
      'Camden runs from the Georgian squares of Bloomsbury up to the hill streets of Hampstead, and the housing changes completely along the way. Hampstead and Belsize Park are large period houses and white stucco villas divided into flats. Primrose Hill and Kentish Town are Victorian terraces. West Hampstead is mansion blocks and conversions full of young renters. Bloomsbury and King’s Cross are flats, student accommodation and offices.',
      'We cover NW1, NW3, NW5 and NW6 across the borough — Camden Town, Primrose Hill, Hampstead, Belsize Park, Swiss Cottage, Kentish Town, Dartmouth Park and West Hampstead — and WC1 in Bloomsbury.',
      'Camden is the one borough in our coverage that straddles the Congestion Charge boundary. Euston Road forms the edge of the zone: addresses north of it are outside, while Bloomsbury and the King’s Cross streets south of it are inside. We tell you which applies when you give us your postcode.',
    ],
    housing: {
      heading: 'What we typically find in Camden homes',
      paragraphs: [
        'Hampstead and Belsize Park homes tend to have high-quality upholstery — linen, wool, natural velvet and leather, sometimes antique or mid-century pieces with original covers. These are mostly low-moisture jobs, tested panel by panel, and the conversations are often about what can be safely cleaned versus what needs an upholsterer.',
        'Kentish Town, Dartmouth Park and Primrose Hill terraces bring family sofas used hard — fabric that usually takes hot water extraction well, with pet and child stains a regular feature.',
        'West Hampstead is renter territory: mansion-block flats and conversions on a tight turnover, where the booking is usually an end-of-tenancy sofa, armchair and mattress clean with an invoice for the deposit.',
      ],
    },
    accessNote:
      'Hampstead’s hill streets are steep and narrow, with tight bends and little stopping space, and Camden Town’s market streets are crowded at weekends. We schedule Hampstead visits mid-morning on weekdays and avoid Camden Town market streets on Saturdays and Sundays wherever we can.',
    parking:
      'Camden controls parking across the whole borough, and in Hampstead, Belsize Park and Camden Town spaces are scarce. Residents can buy visitor parking for us, which removes the cost entirely. Otherwise pay-by-phone parking is added at cost as a separate invoice line.',
    congestionCharge:
      'Most of Camden is outside the Congestion Charge zone. The exception is the part of the borough south of Euston Road — Bloomsbury, Holborn and the streets south of King’s Cross — which is inside it. For those addresses the daily charge is added at cost during charging hours, and we tell you before booking. Our van is ULEZ compliant.',
    congestionSummary: 'South of Euston Road only',
    commercial: {
      heading: 'Commercial work in Camden',
      body:
        'Camden’s commercial demand comes from offices around King’s Cross and Euston, the bars and music venues of Camden Town, hotels in Bloomsbury, and a lot of student and co-living accommodation. Shared lounges and hotel rooms are cleaned on a planned cycle out of hours.',
      examples: [
        'Offices around King’s Cross and Euston',
        'Hotels and guest houses in Bloomsbury',
        'Bars, pubs and music venues in Camden Town',
        'Student accommodation and co-living lounges',
        'Medical and therapy practices in Hampstead and Belsize Park',
      ],
    },
    faqs: [
      {
        q: 'Will I pay the Congestion Charge for a Camden address?',
        a: 'Only if you are south of Euston Road, in Bloomsbury, Holborn or the King’s Cross streets inside the zone. Everywhere north of Euston Road — Camden Town, Hampstead, Belsize Park, Kentish Town, West Hampstead — is outside. Where it applies, the daily charge is added at cost and we tell you when you book.',
      },
      {
        q: 'Can you clean a mid-century or antique sofa in Hampstead?',
        a: 'Often, with the low-moisture method after testing. Original covers on older pieces can be fragile, faded or weak, and some are better handled by an upholsterer or textile conservator. We look at the piece first and tell you honestly which applies.',
      },
      {
        q: 'Do you offer end-of-tenancy sofa cleaning in West Hampstead?',
        a: 'Yes — it is our most common West Hampstead booking. Sofa, armchairs and mattress can be done in one visit, with a dated invoice listing each item and the method used, which is what letting agents and deposit schemes ask for.',
      },
      {
        q: 'How do you handle parking in Hampstead?',
        a: 'Visitor parking arranged by you is easiest and costs nothing extra. Without it we use pay-by-phone bays and add the cost at the actual amount paid. We also book Hampstead visits mid-morning, when there is a better chance of space on the hill streets.',
      },
      {
        q: 'Can you remove pet stains from a family sofa in Kentish Town?',
        a: 'Usually, yes. Fresh pet accidents respond well to an enzyme treatment followed by extraction. Where urine has soaked deep into the foam, cleaning reduces the odour substantially but may not remove it completely — we tell you that before starting.',
      },
      {
        q: 'How soon can you come to Camden?',
        a: 'Normally within two to three working days. We also cover neighbouring Islington and Barnet, so same-week slots are often available. Mention any deadline when you call.',
      },
    ],
    popularServices: ['sofa-dry-cleaning-london', 'fabric-sofa-cleaning-london', 'mattress-cleaning-london'],
  },

  {
    slug: 'richmond',
    name: 'Richmond',
    preposition: 'in',
    h1: 'Sofa Cleaning in Richmond',
    title: 'Sofa Cleaning Richmond TW9, TW10 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning in Richmond, Kew, East Sheen and Twickenham — period family homes with several sofas and chairs. No Congestion Charge.',
    localAuthority: 'London Borough of Richmond upon Thames',
    postcodes: ['TW9', 'TW10', 'TW1', 'SW14'],
    coverage: [
      'Richmond town centre and Richmond Hill',
      'Kew and Kew Gardens',
      'East Sheen and Mortlake',
      'Petersham and Ham',
      'St Margarets and East Twickenham',
      'Twickenham town centre',
    ],
    stations: [
      'Richmond (District line, London Overground, South Western Railway)',
      'Kew Gardens (District line and London Overground)',
      'Mortlake (South Western Railway)',
      'St Margarets (South Western Railway)',
      'Twickenham (South Western Railway)',
    ],
    neighbours: ['chiswick', 'putney', 'ealing'],
    alsoNearby: ['Barnes', 'North Sheen', 'Teddington', 'Isleworth', 'Roehampton'],
    intro: [
      'Richmond is family-house territory. Georgian and Victorian houses on Richmond Hill and around the Green, Edwardian semis in Kew and East Sheen, and riverside homes in St Margarets and Twickenham all tend to have more upholstery than a typical London flat — a main sofa, a second sofa in a snug or playroom, armchairs and a set of dining chairs.',
      'We cover TW9, TW10, TW1 and SW14: Richmond town centre and Richmond Hill, Kew, North Sheen, East Sheen and Mortlake, Petersham and Ham, St Margarets and Twickenham.',
      'Richmond is well outside the Congestion Charge zone and our van is ULEZ compliant, so there is no travel surcharge on any booking here.',
    ],
    housing: {
      heading: 'What we typically find in Richmond homes',
      paragraphs: [
        'The larger houses around Richmond Hill, the Green and Kew usually mean a whole-house booking. Formal sitting-room furniture is often linen, wool or velvet and needs the low-moisture method; family-room and playroom sofas are typically polyester and take hot water extraction well. We plan the order so pieces dry in sequence while we work.',
        'East Sheen, Mortlake and Kew have a lot of young families and dogs — Richmond Park is on the doorstep — so muddy paw marks, pet hair and odour are regular parts of the job. Enzyme treatment and pet-hair removal are common add-ons here.',
        'Riverside properties and older houses can be prone to damp in basements and lower floors. Upholstery that smells musty in a damp room often needs the room addressed as well as the sofa; we will tell you if cleaning alone will not solve it.',
      ],
    },
    accessNote:
      'On Twickenham Stadium event days, roads and parking around Twickenham, St Margarets and Whitton are subject to event controls and heavy traffic. Richmond town centre is congested at weekends, and the bridges are a bottleneck at peak times. We check event dates and schedule accordingly.',
    parking:
      'Richmond runs controlled parking zones around the town centre, Kew and the stations, with event-day controls near Twickenham Stadium. Many residential streets in East Sheen, Ham and Petersham are unrestricted. A visitor permit from you avoids any charge where controls apply; otherwise parking is added at cost.',
    congestionCharge:
      'Richmond upon Thames is far outside the Congestion Charge zone, and our van meets ULEZ standards. No travel surcharge applies to TW9, TW10, TW1 or SW14 bookings.',
    commercial: {
      heading: 'Commercial work in Richmond',
      body:
        'Richmond’s commercial work is weighted towards hospitality and care: riverside pubs and restaurants, hotels on Richmond Hill, and care homes and retirement properties that need upholstered seating cleaned on a regular cycle. We work around residents’ routines and trading hours.',
      examples: [
        'Riverside pubs and restaurants in Richmond and Twickenham',
        'Hotels and guest houses on Richmond Hill',
        'Care homes and retirement living properties',
        'Schools and nurseries in Kew and East Sheen',
        'Clubs and venues around Twickenham Stadium',
      ],
    },
    faqs: [
      {
        q: 'Can you clean all the sofas and chairs in a house in one visit?',
        a: 'Yes — in Richmond that is the most common booking. Everything is priced per item, so you see exactly what each piece costs, and we sequence the work so earlier pieces dry while we clean the rest. Dining chairs are priced per chair, minimum of four.',
      },
      {
        q: 'Is there a Congestion Charge or ULEZ charge in Richmond?',
        a: 'No Congestion Charge — Richmond is far outside the zone. Our van is ULEZ compliant, so no emissions charge applies either. Parking is the only possible extra, and only in controlled streets where you cannot provide a visitor permit.',
      },
      {
        q: 'My dog sleeps on the sofa. Can you get the smell and hair out?',
        a: 'Usually, yes. Hair woven into the fabric gets a separate removal pass (£15–£30), and odour in the foam gets an enzyme treatment (£20–£45), both agreed before we start. Regular cleaning every 6 to 12 months keeps a dog-shared sofa fresh.',
      },
      {
        q: 'Do you cover Twickenham on rugby match days?',
        a: 'We avoid booking addresses near the stadium on event days because of road closures and parking controls. If your preferred date clashes, we will tell you when you book and offer the nearest clear day.',
      },
      {
        q: 'My sofa smells musty. Will cleaning fix it?',
        a: 'If the smell is in the fabric and the top of the foam, a clean usually clears it. If the room itself is damp — common in some basement and riverside rooms — the smell will return until the damp is dealt with. We will tell you which it looks like before starting.',
      },
      {
        q: 'How soon can you come to Richmond or Kew?',
        a: 'Usually within two to three working days. We regularly work in neighbouring Chiswick and Putney, so same-week slots are often possible.',
      },
    ],
    popularServices: ['steam-sofa-cleaning-london', 'sofa-stain-removal-london', 'sofa-dry-cleaning-london'],
  },

  {
    slug: 'tooting',
    name: 'Tooting',
    preposition: 'in',
    h1: 'Sofa Cleaning in Tooting',
    title: 'Sofa Cleaning Tooting SW17 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning in Tooting SW17 — Tooting Bec, Tooting Broadway, Furzedown and the Heaver and Totterdown Fields estates. From £75.',
    localAuthority: 'London Borough of Wandsworth',
    postcodes: ['SW17'],
    coverage: [
      'Tooting Broadway and the market streets',
      'Tooting Bec and the Heaver Estate',
      'Furzedown',
      'The Totterdown Fields estate',
      'Upper Tooting and Trinity Road',
      'The streets around St George’s Hospital',
    ],
    stations: [
      'Tooting Broadway (Northern line)',
      'Tooting Bec (Northern line)',
      'Tooting (Thameslink and Southern)',
    ],
    neighbours: ['balham', 'wimbledon', 'streatham'],
    alsoNearby: ['Earlsfield', 'Summerstown', 'Colliers Wood', 'Mitcham', 'Wandsworth Common'],
    intro: [
      'Tooting is SW17 and almost entirely terraced housing, but it has two notable estates that shape the work. The Heaver Estate near Tooting Bec Common is large Edwardian houses built in the 1890s and 1900s, many still family homes. The Totterdown Fields estate off Upper Tooting Road was the London County Council’s first cottage estate, built in the early 1900s, and is rows of small, solid terraced houses.',
      'We cover the whole of SW17 on the Wandsworth side: Tooting Broadway, Tooting Bec and the Heaver Estate, Furzedown, Totterdown Fields, Upper Tooting and the streets around St George’s Hospital.',
      'Tooting is outside the Congestion Charge zone and our van is ULEZ compliant, so there is no travel surcharge on a Tooting booking.',
    ],
    housing: {
      heading: 'What we typically find in Tooting homes',
      paragraphs: [
        'The Heaver Estate and Furzedown houses are family homes with large through-lounges and corner sofas used daily by children and pets. These are typically polyester or blends that take hot water extraction well, and stain and odour treatment is a regular add-on.',
        'Totterdown Fields and the terraces around Tooting Broadway are smaller, and a large share are shared houses and flats — including many rented by staff at St George’s Hospital. That means a steady flow of end-of-tenancy bookings, where the sofa, armchair and mattress are cleaned together and a dated invoice goes to the agent.',
        'Flats above the shops on Tooting High Street and Upper Tooting Road often have narrow rear staircases. We run hose from the van so there is no machine to carry up.',
      ],
    },
    accessNote:
      'Tooting High Street and Upper Tooting Road are heavily congested through the day and loading on them is restricted, so for flats above shops we use side streets for access. The Heaver Estate and Furzedown are quieter and generally easy to work in.',
    parking:
      'Wandsworth runs controlled parking zones around Tooting Broadway, Tooting Bec and the hospital, where spaces are tight during the working day. Parts of Furzedown are less restricted. A visitor permit from you is the simplest route; otherwise parking is added at cost.',
    congestionCharge:
      'Tooting is outside the Congestion Charge zone, and our van is ULEZ compliant. There is no travel surcharge on SW17 bookings.',
    commercial: {
      heading: 'Commercial work in Tooting',
      body:
        'Tooting’s restaurants, cafés and bars along the High Street and in the two covered markets, plus healthcare-related properties around St George’s, make up most of our commercial work. Restaurant seating is cleaned before opening or on a closed day.',
      examples: [
        'Restaurants and cafés on Tooting High Street and Upper Tooting Road',
        'Bars and food stalls in Tooting and Broadway Markets',
        'Staff and shared accommodation near St George’s Hospital',
        'Dental and medical practices',
        'Gyms and studios around Tooting Bec',
      ],
    },
    faqs: [
      {
        q: 'Do you clean sofas in shared houses near St George’s Hospital?',
        a: 'Yes — end-of-tenancy cleaning for shared houses and flats is one of our most common Tooting bookings. Sofas, armchairs and mattresses can be done in one visit with a dated invoice per address, which is what agents and deposit schemes ask for.',
      },
      {
        q: 'Is there a Congestion Charge on Tooting bookings?',
        a: 'No. Tooting is outside the Congestion Charge zone, and our van is ULEZ compliant. The only cost that can be added is parking, where you cannot provide a visitor permit.',
      },
      {
        q: 'Can you get to a flat above a shop on Tooting High Street?',
        a: 'Yes. We access from a side street where loading is allowed and run hose up to the flat, so narrow rear stairs are not a problem. Let us know the access arrangement when you book.',
      },
      {
        q: 'How much is a corner sofa clean in Tooting?',
        a: 'An L-shaped corner sofa is £115–£165, depending on the number of seats, the fabric and how soiled it is. Prices are the same across London, with a £60 minimum call-out, and the exact figure is confirmed before we start.',
      },
      {
        q: 'Do you cover Furzedown?',
        a: 'Yes, Furzedown is standard coverage along with Tooting Bec, Tooting Broadway and the Heaver Estate. We are regularly in neighbouring Balham and Streatham too.',
      },
      {
        q: 'How soon can you come?',
        a: 'Normally within two to three working days, with same-week slots often available. For a fixed checkout date, book as early as you can and tell us the deadline.',
      },
    ],
    popularServices: ['steam-sofa-cleaning-london', 'mattress-cleaning-london', 'sofa-stain-removal-london'],
  },

  {
    slug: 'ealing',
    name: 'Ealing',
    preposition: 'in',
    h1: 'Sofa Cleaning in Ealing',
    title: 'Sofa Cleaning Ealing W5 & W13 | Upholstery Cleaners',
    metaDescription:
      'Sofa and upholstery cleaning in Ealing W5, West Ealing W13 and Hanwell W7 — Edwardian family houses, Brentham Garden Suburb and new flats. From £75.',
    localAuthority: 'London Borough of Ealing',
    postcodes: ['W5', 'W13', 'W7'],
    coverage: [
      'Ealing Broadway and the town centre',
      'Ealing Common and South Ealing',
      'Pitshanger Village and Brentham Garden Suburb',
      'Hanger Hill and Haven Green',
      'West Ealing and Northfields',
      'Hanwell',
    ],
    stations: [
      'Ealing Broadway (Elizabeth line, Central and District lines, GWR)',
      'West Ealing (Elizabeth line)',
      'Ealing Common (District and Piccadilly lines)',
      'South Ealing (Piccadilly line)',
      'Hanwell (Elizabeth line)',
    ],
    neighbours: ['chiswick', 'hammersmith', 'richmond'],
    alsoNearby: ['Acton', 'Northfields', 'Perivale', 'Brentford', 'Greenford'],
    intro: [
      'Ealing earned the name “Queen of the Suburbs” in the late nineteenth century, and the housing still reflects it: streets of substantial Victorian and Edwardian family houses around Ealing Common, Pitshanger and South Ealing, the Arts and Crafts cottages of Brentham Garden Suburb, and 1930s houses on Hanger Hill. Around Ealing Broadway and West Ealing, newer apartment developments have added a large number of flats.',
      'We cover W5, W13 and W7: Ealing Broadway and the town centre, Ealing Common, South Ealing and Northfields, Pitshanger Village and Brentham, Hanger Hill, West Ealing and Hanwell.',
      'Ealing is outside the Congestion Charge zone and our van is ULEZ compliant, so there is no travel surcharge.',
    ],
    housing: {
      heading: 'What we typically find in Ealing homes',
      paragraphs: [
        'Ealing’s Edwardian family houses usually have a front sitting room and a back family room, so a booking often covers two sofas plus armchairs. Family-room sofas are mostly polyester and take hot water extraction; front-room pieces lean towards linen, wool and velvet that need the low-moisture method.',
        'Brentham Garden Suburb is a conservation area of smaller Arts and Crafts houses with narrow hallways and tight turns — access planning rather than cleaning challenge, solved by running hose from the van.',
        'The flats around Ealing Broadway, Dickens Yard and West Ealing are newer, with smaller sofas and frequent end-of-tenancy turnover. Many have restricted ventilation, so low-moisture cleaning is often the better choice there.',
      ],
    },
    accessNote:
      'Ealing Broadway and the Uxbridge Road through West Ealing are slow and loading is restricted around the town centre. We approach residential addresses from the side streets and schedule town-centre flats outside peak hours where possible.',
    parking:
      'Ealing runs controlled parking zones around Ealing Broadway, West Ealing and the stations, while many residential streets further out — in Pitshanger, Hanger Hill and parts of Hanwell — are unrestricted. Where controls apply, a visitor permit from you avoids any charge; otherwise parking is added at cost.',
    congestionCharge:
      'Ealing is well outside the Congestion Charge zone, and our van meets ULEZ standards. There is no travel surcharge on W5, W13 or W7 bookings.',
    commercial: {
      heading: 'Commercial work in Ealing',
      body:
        'Ealing’s commercial work spans offices around the Broadway, a busy restaurant and pub scene, schools and nurseries, and care homes. Office and restaurant seating is cleaned outside working hours.',
      examples: [
        'Offices around Ealing Broadway',
        'Restaurants, cafés and pubs in the town centre and Pitshanger',
        'Schools and nurseries',
        'Care homes and retirement properties',
        'Studios and creative workspaces',
      ],
    },
    faqs: [
      {
        q: 'Do you cover Pitshanger Village and Brentham?',
        a: 'Yes. Pitshanger, Brentham Garden Suburb, Hanger Hill, Ealing Common, South Ealing, West Ealing and Hanwell are all standard coverage. Brentham’s narrow hallways are no problem as we run hose from the van.',
      },
      {
        q: 'Is there a Congestion Charge on Ealing bookings?',
        a: 'No. Ealing is well outside the zone and our van is ULEZ compliant. Parking is the only cost that can be added, and only in controlled streets where you cannot provide a visitor permit.',
      },
      {
        q: 'Can you clean two sofas and armchairs in one visit?',
        a: 'Yes, and that is common in Ealing’s larger houses. Each piece is priced individually, the visit is shared, and we plan the order so the pieces dry in sequence.',
      },
      {
        q: 'Do you offer end-of-tenancy sofa cleaning near Ealing Broadway?',
        a: 'Yes. We clean sofas, armchairs and mattresses at the end of a tenancy and provide a dated invoice listing each item and method — the document letting agents and deposit schemes look for.',
      },
      {
        q: 'Can you clean a velvet sofa in a new-build flat?',
        a: 'Yes. We identify the velvet first — synthetic velvet can be wet-cleaned with grooming, natural velvet needs the low-moisture method. In flats with limited ventilation we lean towards low-moisture cleaning so the sofa is usable in one to two hours.',
      },
      {
        q: 'How soon can you come to Ealing?',
        a: 'Usually within two to three working days. We also work in neighbouring Chiswick and Hammersmith, so same-week appointments are often available.',
      },
    ],
    popularServices: ['fabric-sofa-cleaning-london', 'steam-sofa-cleaning-london', 'carpet-and-sofa-cleaning-london'],
  },
];
