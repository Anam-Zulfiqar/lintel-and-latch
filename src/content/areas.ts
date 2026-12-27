export type Area = {
  slug: string;
  name: string;
  places: string[];
  title: string;
  metaDescription: string;
  keyword: string;
  h1: string;
  intro: string;
  body: { title: string; text: string }[];
  services: string[];
};

export const areas: Area[] = [
  {
    slug: "downtown",
    name: "Downtown",
    places: ["apartments", "older row houses", "apartments above stores"],
    title: "Home Services for Downtown Apartments",
    metaDescription: "Repairs for central apartments and older buildings: damp checks, electrical faults and painting, planned around access rules.",
    keyword: "home repairs downtown",
    h1: "Home services in the downtown",
    intro: "Central homes mix older buildings with newer apartments. Access and what an earlier renovation covered up often shape the job.",
    body: [
      { title: "Older pipes and wiring", text: "Where a property has been altered in stages, old and new lines may be joined out of sight. Before adding a water heater or an AC, check what the circuit and pipe run were designed for." },
      { title: "Shared buildings", text: "A leak may start in a neighboring apartment or a common riser. Tell your building manager early and note when the damp changes." },
      { title: "Access and parking", text: "Tell us the floor, elevator and parking arrangement, and any building rules on working hours or roof access." },
    ],
    services: ["electrician", "house-painting", "plumbing"],
  },
  {
    slug: "northside",
    name: "Northside",
    places: ["family houses", "semi-detached homes", "garden plots"],
    title: "Home Services for Northside Family Homes",
    metaDescription: "Roof, plumbing and electrical help for family houses with gardens: gutters, water pressure and busy circuits.",
    keyword: "home services northside",
    h1: "Home services on the north side",
    intro: "Family houses bring larger roofs, gardens and more people using water and power at once.",
    body: [
      { title: "Trees and gutters", text: "Leafy streets are pleasant and hard on roof outlets. Clear them before the wet season and again after leaf fall." },
      { title: "Busy circuits", text: "Extensions and home offices add load to wiring planned for less. Labeled circuits make later faults quicker to find." },
      { title: "Water pressure", text: "Note which faucets lose pressure and at what time of day. It helps separate a pipe fault from high demand." },
    ],
    services: ["waterproofing-seepage", "plumbing", "electrician"],
  },
  {
    slug: "riverside",
    name: "Riverside",
    places: ["ground floor homes", "cottages", "low-lying streets"],
    title: "Home Services for Riverside Homes",
    metaDescription: "Damp diagnosis, ventilation advice, repainting and cleaning for homes in low-lying and riverside streets.",
    keyword: "damp repair riverside homes",
    h1: "Home services by the riverside",
    intro: "Homes in low-lying streets often deal with moisture, so finding its source matters before any cosmetic work.",
    body: [
      { title: "Damp from below", text: "A tide line low on a ground floor wall can point to moisture from the ground. Photograph it over a few weeks." },
      { title: "Ventilation", text: "Cold rooms behind closed doors collect condensation. Airflow helps more than another coat of paint." },
      { title: "After flooding", text: "Do not switch on wet circuits or appliances. Have the electrics checked first, then let the structure dry before redecorating." },
    ],
    services: ["waterproofing-seepage", "house-painting", "deep-cleaning"],
  },
  {
    slug: "outer-suburbs",
    name: "Outer suburbs",
    places: ["new builds", "gated communities", "detached houses"],
    title: "Home Services for Suburban New Builds",
    metaDescription: "AC installation, move-in cleaning and finishing work for new builds and gated communities in the outer suburbs.",
    keyword: "home services new build suburbs",
    h1: "Home services in the outer suburbs",
    intro: "Newer houses have their own list: settling plaster, first-time installations and entry rules at the gate.",
    body: [
      { title: "Entry rules", text: "Share any gate pass or contractor registration requirements when booking." },
      { title: "New plaster", text: "Fresh plaster needs time before final paint. Move-in cleaning should follow the last dusty job, not precede it." },
      { title: "Grouping visits", text: "Longer journeys make it worth listing every small job at once, so one visit can cover more." },
    ],
    services: ["ac-servicing", "deep-cleaning", "house-painting"],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
