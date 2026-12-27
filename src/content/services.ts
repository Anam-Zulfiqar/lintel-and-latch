export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  room: string;
  teaser: string;
  h1: string;
  title: string;
  metaDescription: string;
  keywords: { primary: string; secondary: string[]; intent: string };
  intro: string;
  signs: string[];
  includes: { title: string; body: string }[];
  note: { title: string; body: string };
  faqs: Faq[];
  related: string[];
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "ac-servicing",
    name: "AC servicing and repair",
    room: "Bedroom",
    teaser: "Cleaning, fault finding and installation for split and inverter units.",
    h1: "AC servicing and repair near you",
    title: "AC Service & Repair Near You",
    metaDescription:
      "Split and inverter AC cleaning, leak checks, repairs and installation for your home. Written quote before any part is replaced.",
    keywords: {
      primary: "ac service near me",
      secondary: ["ac repair near me", "inverter ac servicing", "ac installation"],
      intent: "Transactional",
    },
    intro:
      "Most cooling complaints start with something ordinary: a filter packed with dust, a coil that cannot breathe or a drain line that has blocked. A proper service finds which one it is before anyone talks about gas.",
    signs: [
      "The room takes much longer to cool than it did last summer",
      "Water drips from the indoor unit onto the wall",
      "The unit smells musty when it starts",
      "The outdoor unit runs loudly or keeps cutting out",
    ],
    includes: [
      { title: "Indoor unit", body: "Filters washed, evaporator coil and blower cleaned, drain tray and pipe flushed." },
      { title: "Outdoor unit", body: "Condenser coil cleared of dust, fan and mounting brackets checked." },
      { title: "Electrical checks", body: "Terminals, capacitor and running current inspected for signs of strain." },
      { title: "Cooling test", body: "Supply air temperature and pressure checked so a gas top-up is only suggested when the reading calls for it." },
    ],
    note: {
      title: "About gas refills",
      body: "An air conditioner does not use up refrigerant in normal operation. If the level is low, there is a leak. We look for it and quote the repair, because refilling alone only postpones the same problem.",
    },
    faqs: [
      { q: "How often should an AC be serviced?", a: "A full service before summer suits most homes. Units that run all day, or sit near a construction site or main road, may need a second clean mid-season. Filters can be rinsed by you every two to four weeks of heavy use." },
      { q: "Do you service inverter units?", a: "Yes. Inverter units have control boards that should not be tested by shorting terminals. Tell us the brand and model, or send a photo of the label, when you ask for a quote." },
      { q: "Can you move an AC to another room?", a: "Yes. The quote depends on pipe length, wall type, drainage route and whether the electrical circuit at the new position can carry the load." },
    ],
    related: ["ac-not-cooling-checks", "water-heater-safety-before-winter"],
    imageAlt: "Illustration of a split air conditioner above a shaded window in a bedroom",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    room: "Bathroom and tank",
    teaser: "Leaks, pumps, tanks, water heaters and blocked drains.",
    h1: "Plumbers for homes near you",
    title: "Plumber for Leaks, Pumps & Drains",
    metaDescription:
      "Leak tracing, water motor and tank problems, water heater connections and blocked drains. Clear diagnosis and a written quote.",
    keywords: {
      primary: "plumber near me",
      secondary: ["water leak repair", "water pump repair", "blocked drain"],
      intent: "Transactional",
    },
    intro:
      "A damp ceiling and a dry tap can both start several metres from where you notice them. We trace the run of the water first, so the tile that gets lifted is the right one.",
    signs: [
      "The water pump runs longer than usual or starts on its own",
      "The water tank empties overnight",
      "Pressure has dropped at upstairs taps",
      "A drain gurgles or water stands on the bathroom floor",
    ],
    includes: [
      { title: "Leak tracing", body: "Fixtures, tank overflow and supply lines isolated one at a time to narrow the source." },
      { title: "Water and pressure pumps", body: "Suction line, foot valve, seals and wiring checked before recommending replacement." },
      { title: "Fixtures and fittings", body: "Mixers, commodes, flush tanks and shower sets repaired or fitted." },
      { title: "Drainage", body: "Blockages cleared mechanically, with advice on the cause when it keeps returning." },
    ],
    note: {
      title: "A test you can do tonight",
      body: "Close every tap, note your water meter or tank level and keep any pump off. If the reading changes by morning, water is leaving the system somewhere: often a running flush, sometimes a concealed pipe.",
    },
    faqs: [
      { q: "Can you find a leak without breaking tiles?", a: "Often the area can be narrowed by isolating lines and watching the tank and pressure. Some concealed leaks still need an opening. We explain why and where before cutting anything." },
      { q: "Do you clean water tanks?", a: "Tank cleaning is part of our deep cleaning service. Plumbing faults found during cleaning, such as a failed float valve, are quoted separately." },
      { q: "What should I do while waiting for a burst pipe visit?", a: "Close the main valve or the outlet from the water tank, switch off any water pump and keep water away from sockets and extension leads." },
    ],
    related: ["damp-walls-seepage-leak-condensation", "water-heater-safety-before-winter"],
    imageAlt: "Illustration of a rooftop water tank and pipes running down to a tiled bathroom",
  },
  {
    slug: "electrician",
    name: "Electrical work",
    room: "Kitchen and board",
    teaser: "Fault finding, distribution boards, lighting and backup wiring.",
    h1: "Home electricians near you",
    title: "Electrician for Home Electrical Faults",
    metaDescription:
      "Tripping breakers, distribution boards, earthing, lighting and backup power wiring. Faults diagnosed before parts are quoted.",
    keywords: {
      primary: "electrician near me",
      secondary: ["home wiring repair", "backup power wiring", "breaker keeps tripping"],
      intent: "Transactional",
    },
    intro:
      "A breaker that trips is doing its job. Replacing it with a bigger one removes the warning and keeps the fault. We find what is drawing too much current, or leaking it, and fix that.",
    signs: [
      "A breaker trips when the AC, iron or water heater is on",
      "Sockets or switches feel warm or show brown marks",
      "Lights flicker when a large appliance starts",
      "Taps or appliance bodies give a tingle",
    ],
    includes: [
      { title: "Fault finding", body: "Circuits separated and tested to locate shorts, overloads and damaged insulation." },
      { title: "Distribution boards", body: "Loose connections, breaker sizing and labelling checked; residual current protection advised where missing." },
      { title: "Lighting and fans", body: "Fittings, dimmers, ceiling fans and outdoor lights installed or repaired." },
      { title: "Backup power wiring", body: "Battery backup and inverter circuits separated so heavy loads do not drain the battery." },
    ],
    note: {
      title: "Stop and switch off",
      body: "If you smell burning, see sparks or feel a shock from a tap or appliance, turn off the main breaker if you can reach it safely and do not touch the affected item. Call an electrician before switching it back on.",
    },
    faqs: [
      { q: "Why does my breaker trip only in summer?", a: "Summer adds air conditioners and long fan hours to the same wiring. A circuit that was adequate in March can be overloaded in June. The fix may be moving a load to its own circuit." },
      { q: "Do you check earthing?", a: "Yes. We check continuity to earth at the board and key points. A tingle from a metal body is a reason to test earthing promptly." },
      { q: "Do you install solar panels?", a: "No. We handle household wiring, including circuits that a solar installer may ask you to prepare." },
    ],
    related: ["ac-not-cooling-checks", "roof-checklist-before-heavy-rain"],
    imageAlt: "Illustration of a home distribution board with labelled breakers beside pendant lights",
  },
  {
    slug: "house-painting",
    name: "House painting",
    room: "Drawing room",
    teaser: "Surface preparation first, then interior and exterior finishes.",
    h1: "House painting",
    title: "Interior & Exterior House Painting",
    metaDescription:
      "Interior and exterior house painting with damp checks, surface preparation and a room-by-room written quote.",
    keywords: {
      primary: "house painters near me",
      secondary: ["interior house painting", "exterior wall paint", "peeling paint repair"],
      intent: "Commercial",
    },
    intro:
      "The finish you see depends on the wall you cannot. Scraping, drying, filling and priming take most of the time on a good job, and they are what a low quote usually leaves out.",
    signs: [
      "Paint bubbles or peels near the floor or ceiling",
      "White powdery patches keep returning",
      "Exterior colour has faded unevenly after the wet season",
      "Hairline cracks run across plaster",
    ],
    includes: [
      { title: "Damp check", body: "Walls inspected for moisture so paint is not applied over an active problem." },
      { title: "Preparation", body: "Loose paint scraped, cracks filled, surfaces sanded and primed." },
      { title: "Protection", body: "Floors, furniture and fittings covered; switch plates masked." },
      { title: "Finish", body: "Agreed number of coats in the named product, with a walk-through at the end." },
    ],
    note: {
      title: "Ask what the quote names",
      body: "A useful painting quote states the primer, the paint product, the number of coats and which surfaces are included. Without those, two prices cannot be compared.",
    },
    faqs: [
      { q: "When is the best time to paint outside?", a: "Dry, mild weather. That is usually spring or early autumn, depending on your climate, once walls have dried after wet months." },
      { q: "Can you paint while we live in the house?", a: "Yes, one area at a time. Tell us about children, elderly family members or breathing conditions so the order of rooms and ventilation can be planned." },
      { q: "Do you supply the paint?", a: "Either way works. The quote states whether materials are included and names the products." },
    ],
    related: ["why-paint-peels", "damp-walls-seepage-leak-condensation"],
    imageAlt: "Illustration of a half-painted drawing room wall with a ladder and roller",
  },
  {
    slug: "deep-cleaning",
    name: "Deep cleaning",
    room: "Living floor",
    teaser: "Move-in cleans, sofas and carpets, kitchens and water tanks.",
    h1: "Deep cleaning for your home",
    title: "Home Deep Cleaning Services",
    metaDescription:
      "Move-in and seasonal deep cleaning: kitchens, bathrooms, sofas, carpets and water tanks, with a checklist agreed in advance.",
    keywords: {
      primary: "deep cleaning services",
      secondary: ["sofa cleaning", "water tank cleaning", "move in cleaning"],
      intent: "Transactional",
    },
    intro:
      "Deep cleaning is the work weekly housekeeping does not reach: grease above the stove, scale on fittings, grit in window tracks and sediment in the tank. We agree the list with you before the team arrives.",
    signs: [
      "You are moving into or out of a house",
      "Construction or painting has just finished",
      "Taps and shower heads are crusted with scale",
      "Tank water looks cloudy or leaves residue",
    ],
    includes: [
      { title: "Kitchen", body: "Cabinet exteriors, hob, hood filters, tiles and sink degreased." },
      { title: "Bathrooms", body: "Scale removed from fittings, tiles and grout scrubbed, drains cleared of hair and residue." },
      { title: "Upholstery and carpets", body: "Fabric type checked and a patch tested before washing or extraction." },
      { title: "Water tanks", body: "Tank drained, sediment removed, surfaces scrubbed and rinsed before refilling." },
    ],
    note: {
      title: "Marble needs care",
      body: "Acidic descalers etch marble, a popular surface for floors and counters. Point out marble, granite and wooden surfaces before work starts so suitable products are used.",
    },
    faqs: [
      { q: "How long does a deep clean take?", a: "It depends on the size and condition of the house and how much furniture is in place. The quote gives an estimate of team size and hours." },
      { q: "Do I need to provide water and electricity?", a: "Yes. Tell us in advance about water shortages or scheduled power cuts so the visit can be planned around them." },
      { q: "How soon can we use a washed carpet?", a: "Only once it is fully dry. Drying time varies with pile thickness, weather and airflow, and is slower during the rainy season." },
    ],
    related: ["why-paint-peels", "roof-checklist-before-heavy-rain"],
    imageAlt: "Illustration of a bright living room with a clean sofa, rug and arched window",
  },
  {
    slug: "waterproofing-seepage",
    name: "Seepage and waterproofing",
    room: "Roof",
    teaser: "Roof, wall and bathroom seepage traced and treated.",
    h1: "Roof waterproofing and seepage treatment near you",
    title: "Roof Waterproofing & Damp Treatment",
    metaDescription:
      "Roof heat and waterproofing, damp wall diagnosis and bathroom seepage treatment. We identify the source before quoting.",
    keywords: {
      primary: "roof waterproofing",
      secondary: ["damp treatment", "damp wall repair", "bathroom leakage solution"],
      intent: "Commercial",
    },
    intro:
      "Seepage is a symptom with several possible causes: a cracked roof surface, a blocked outlet, a leaking pipe, groundwater or condensation. Each needs a different remedy, so diagnosis comes first.",
    signs: [
      "Ceiling stains appear or spread after rain",
      "Ground floor walls are damp up to knee height",
      "A wall shared with a bathroom is bubbling",
      "Water ponds on the roof long after it stops raining",
    ],
    includes: [
      { title: "Inspection", body: "Roof slope, outlets, parapet joints, adjoining bathrooms and pipe routes examined." },
      { title: "Roof treatment", body: "Cracks and joints repaired, then a waterproofing system suited to the surface and foot traffic." },
      { title: "Walls", body: "Damaged plaster removed and the cause addressed before replastering." },
      { title: "Bathrooms", body: "Grout, traps and concealed connections checked before any floor is lifted." },
    ],
    note: {
      title: "No coating fixes a pipe",
      body: "If water comes from plumbing, sealing the wall traps it inside. Ask any contractor what they believe the source is, and how they checked.",
    },
    faqs: [
      { q: "Can waterproofing be done during the rainy season?", a: "Emergency patching can, but most coatings need a dry surface and dry weather to cure. Full treatment is better scheduled before the rains." },
      { q: "Will a damp wall dry immediately after repair?", a: "No. Masonry can take weeks to dry. Repainting too early traps moisture and the finish fails again." },
      { q: "Does roof treatment also reduce heat?", a: "Some systems include a reflective or insulating layer that lowers heat gain on the top floor. The quote should say whether yours does." },
    ],
    related: ["roof-checklist-before-heavy-rain", "damp-walls-seepage-leak-condensation"],
    imageAlt: "Illustration of heavy rain running off a sealed flat roof with the green hills behind",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
