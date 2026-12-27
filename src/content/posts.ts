export type Block = { h: string; p?: string[]; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  intro: string;
  blocks: Block[];
  service: string;
};

export const posts: Post[] = [
  {
    slug: "roof-checklist-before-heavy-rain",
    title: "A roof checklist before the rainy season",
    metaTitle: "Roof Checklist Before Heavy Rain",
    metaDescription: "Check outlets, slope, parapet joints and tank connections before the rains. A practical roof checklist for homeowners.",
    keyword: "roof leak checklist",
    date: "2026-12-22",
    category: "Roofs",
    excerpt: "Twenty minutes on the roof before the wet season can save a stained ceiling later.",
    image: "/images/waterproofing-seepage.svg",
    imageAlt: "Illustration of rain running off a flat roof towards a clear outlet",
    service: "waterproofing-seepage",
    intro: "Heavy rain tests a flat roof in ways the rest of the year does not. The best time to find a weak spot is on a dry morning, weeks before the first downpour. Go up only if there is safe access and a parapet, and never during rain or lightning.",
    blocks: [
      { h: "Start with the outlets", p: ["Water that cannot leave will find another way down. Remove leaves, plaster rubble and plastic from every roof outlet and the mouth of each rainwater pipe. Pour a bucket of water near the outlet and watch it go. Slow draining suggests a blockage further down the pipe."] },
      { h: "Look for standing water marks", p: ["Rings of dried silt show where water collects. A patch that holds water for a day after washing the roof needs the slope corrected. Coating over a low spot leaves the pond in place."] },
      { h: "Inspect the joints", p: ["Most entry points are at edges and penetrations rather than the middle of the slab. Check:"], list: ["The line where the roof meets the parapet wall", "Around pipes, cable entries and AC brackets", "Under tank stands and water pump bases", "Expansion joints and earlier patch repairs"] },
      { h: "Do not forget the tank", p: ["An overflowing tank can wet the same spot every day and look like a roof defect. Check the float valve and the overflow pipe."] },
      { h: "Decide what needs a professional", p: ["Clearing outlets is routine housekeeping. Wide cracks, loose tiles, hollow-sounding areas or a ceiling that already stains are reasons to get an inspection. Ask for the suspected entry point in writing, along with the proposed material and the drying time it needs."] },
    ],
  },
  {
    slug: "ac-not-cooling-checks",
    title: "AC not cooling? Five checks before you book a visit",
    metaTitle: "AC Not Cooling? 5 Checks Before You Call",
    metaDescription: "Mode, filters, airflow, outdoor unit and breaker: safe checks to make when your split AC stops cooling, and when to stop.",
    keyword: "ac not cooling",
    date: "2026-12-15",
    category: "Cooling",
    excerpt: "Some cooling faults are settings or dust. Here is what you can safely check yourself.",
    image: "/images/ac-servicing.svg",
    imageAlt: "Illustration of a split air conditioner with its filter panel over a window",
    service: "ac-servicing",
    intro: "Before assuming the gas has gone, rule out the simple causes. None of these checks needs tools, and none should involve opening electrical covers.",
    blocks: [
      { h: "1. Confirm the mode", p: ["Set the remote to cool, not fan or dry, with a temperature below that of the room. A child or a flat battery can change more than you expect."] },
      { h: "2. Look at the filters", p: ["Switch the unit off, lift the front panel and slide out the mesh filters. If you cannot see light through them, rinse with water, let them dry completely and refit. Clogged filters can cause weak airflow and ice on the coil."] },
      { h: "3. Feel the airflow", p: ["Weak flow with clean filters points to a dirty coil or blower. Frost on the pipes or indoor coil is a reason to switch off and let it thaw."] },
      { h: "4. Check outside", p: ["The outdoor unit needs space to release heat. Move covers, stored items or drying laundry away. Look without reaching into the fan."] },
      { h: "5. Check the breaker once", p: ["If it has tripped, you may reset it a single time. If it trips again, leave it off. Repeated tripping indicates an electrical fault."] },
      { h: "When to stop", p: ["Burning smells, scorched plugs, grinding noises or water near electrics all call for the unit to stay off until a technician has seen it. When you book, mention what you have already checked."] },
    ],
  },
  {
    slug: "damp-walls-seepage-leak-condensation",
    title: "Damp wall: seepage, pipe leak or condensation?",
    metaTitle: "Damp Wall: Seepage, Leak or Condensation?",
    metaDescription: "Read the clues from position, timing and weather to tell rain seepage, plumbing leaks, rising damp and condensation apart.",
    keyword: "damp wall causes",
    date: "2026-12-08",
    category: "Damp",
    excerpt: "Where the patch sits and when it grows tells you more than how it looks.",
    image: "/images/damp.svg",
    imageAlt: "Illustration of a wall with a spreading damp patch below a window",
    service: "waterproofing-seepage",
    intro: "Different sources of water can leave very similar marks. Keeping notes for a week or two, with dated photos, gives whoever inspects the wall something better than a guess.",
    blocks: [
      { h: "It grows after rain", p: ["Patches on top floor ceilings, outer walls or around windows that darken after rainfall suggest water entering from outside. Check the roof, parapet, window seals and external cracks."] },
      { h: "It stays wet in dry weather", p: ["A patch that never changes with the forecast, especially near a bathroom or kitchen, points towards plumbing. Watch the water tank level with all taps closed."] },
      { h: "It rises from the floor", p: ["A tide line along the lower wall of a ground floor room, often with white salts, is typical of moisture drawn up from the ground or from a waterlogged bed outside."] },
      { h: "It appears on cold mornings", p: ["Beads of water or black spotting on cold surfaces in winter, behind wardrobes or in shut rooms, are usually condensation. Ventilation and air movement matter more here than any coating."] },
      { h: "What not to do", p: ["Do not seal, tile or panel over an unexplained patch. It hides the evidence and lets the damage continue. Fix the source, allow the wall to dry, then repair the finish."] },
    ],
  },
  {
    slug: "water-heater-safety-before-winter",
    title: "Water heater checks to make before winter",
    metaTitle: "Water Heater Safety Checks Before Winter",
    metaDescription: "Ventilation, gas smell, pilot flame, pressure relief and wiring: what to check on gas and electric water heaters before the cold.",
    keyword: "water heater safety check",
    date: "2026-12-01",
    category: "Winter",
    excerpt: "A water heater that has sat idle deserves a careful look before its first cold morning.",
    image: "/images/water-heater.svg",
    imageAlt: "Illustration of a water heater with its flue venting outdoors",
    service: "plumbing",
    intro: "Water heaters combine water with gas or electricity, so this is one job where caution beats improvisation.",
    blocks: [
      { h: "If you smell gas", p: ["Do not light anything or operate electrical switches. Open doors and windows, turn off the gas supply if it is safe to reach and leave the area. Contact your gas utility's emergency line from outside."] },
      { h: "Ventilation is essential", p: ["A gas water heater needs air to burn and a clear route for exhaust. It should not be in a bathroom or a closed space. Carbon monoxide has no smell. Headache, dizziness or nausea near a running heater means get everyone into fresh air and seek medical help."] },
      { h: "Signs that need a technician", list: ["A yellow or unsteady flame", "Soot around the burner or flue", "Rumbling, banging or boiling sounds", "Water collecting beneath the tank", "A pressure relief valve that is missing or constantly discharging"] },
      { h: "Electric water heaters", p: ["Check for a dedicated circuit and proper earthing. A tripping breaker, a tingle from a tap or a scorched plug means switch off at the board and call for help."] },
      { h: "Scale and sediment", p: ["Mineral deposits reduce heating efficiency and can make the tank noisy. Ask about descaling or flushing as part of a service."] },
    ],
  },
  {
    slug: "why-paint-peels",
    title: "Why paint peels, and what to fix before repainting",
    metaTitle: "Why Paint Peels & How to Fix It First",
    metaDescription: "Damp, chalky surfaces, skipped primer and rushed coats are common reasons paint fails. Fix these before you repaint.",
    keyword: "why is my paint peeling",
    date: "2026-11-24",
    category: "Painting",
    excerpt: "A fresh coat over a failing one usually buys a few months, not years.",
    image: "/images/house-painting.svg",
    imageAlt: "Illustration of a partly painted wall with a ladder",
    service: "house-painting",
    intro: "Peeling is paint losing its grip. The useful question is what came between the coating and the wall.",
    blocks: [
      { h: "Moisture behind the film", p: ["Water moving through masonry pushes paint off from behind and leaves salts. Until the source is fixed, no product will hold for long."] },
      { h: "A chalky or dusty surface", p: ["Old distemper and weathered exterior paint can leave powder on your hand. New paint bonds to the powder, not the wall. Clean, scrape and use a suitable primer."] },
      { h: "Fresh plaster painted too soon", p: ["New plaster holds water and is alkaline. It needs to cure and dry, then receive a primer made for it. Follow the manufacturer's stated times."] },
      { h: "Incompatible or rushed coats", p: ["A water-based paint over a glossy oil-based one can slide off without sanding and a bonding primer. A second coat applied before the first has dried can wrinkle or blister."] },
      { h: "Before you accept a quote", list: ["Ask how damp will be checked", "Ask which primer and paint will be used", "Ask how many coats are included", "Ask what happens to loose paint and cracks"] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
