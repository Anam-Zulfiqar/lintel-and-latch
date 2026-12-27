/**
 * Every photograph on the site. Swap a `src` to change it.
 * Unsplash photos are hotlinked under the Unsplash License (https://unsplash.com/license).
 * Files in /photos were supplied by the site owner: confirm usage rights before commercial use.
 */
export type Photo = { src: string; alt: string; credit?: string; position?: string };
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  hero: { src: u("1777428762767-e3a797da389a"), alt: "Large family house with clipped hedges and red flowers in the front garden", credit: "QY Liu" },
  exterior: { src: u("1600596542815-ffad4c1539a9"), alt: "White contemporary house under a blue sky", credit: "Frames For Your Heart" },
  livingRoom: { src: u("1554995207-c18c203602cb"), alt: "Bright, furnished living room", credit: "Kara Eads" },
  ac: { src: u("1761330440311-16e160cad236"), alt: "Modern living room with a wall-mounted air conditioner", credit: "Caroline Badran" },
  acUnit: { src: u("1762341123870-d706f257a12e"), alt: "White air conditioner showing its temperature setting", credit: "Zulfugar Karimov" },
  plumbing: { src: u("1749532125405-70950966b0e5"), alt: "Plumber repairing pipework in a bathroom", credit: "bhagya laxmi" },
  electrical: { src: u("1758101755915-462eddc23f57"), alt: "Electrician testing an electrical panel with a multimeter", credit: "Toolmash Expo" },
  painting: { src: u("1717281234297-3def5ae3eee1"), alt: "Man painting a wall with a roller", credit: "Ernys" },
  paintingLadder: { src: u("1742900280861-32bed068938b"), alt: "Painter working on a wall from a ladder", credit: "Savannah du Toit" },
  cleaning: { src: u("1758273238415-01ec03d9ef27"), alt: "Woman mopping the floor of a bright living room", credit: "Vitaly Gariev" },
  roof: { src: u("1786295866839-d17f879c65cd"), alt: "Worker fitting flashing on a house roof", credit: "Matt Adams" },
  damp: { src: u("1693594560514-258c66283f0d"), alt: "Close-up of a wall with peeling paint", credit: "Krakograff Textures" },
  waterHeater: { src: u("1575299737366-39c143459bc5"), alt: "Water heater mounted on a wall above a sink", credit: "Michal Balog" },
  penthouse: { src: "/photos/penthouse-living-room.jpg", alt: "Double-height living room with a curved sofa, sculptural chandelier and city views" },
  staircase: { src: "/photos/timber-staircase.jpg", alt: "Timber-lined room with a wooden staircase and a tan leather sofa" },
  hallway: { src: "/photos/entrance-hallway.jpg", alt: "Light entrance hallway with a console table, runner and front door" },
} satisfies Record<string, Photo>;

export const servicePhoto: Record<string, Photo> = {
  "ac-servicing": photos.ac,
  plumbing: photos.plumbing,
  electrician: photos.electrical,
  "house-painting": photos.painting,
  "deep-cleaning": photos.cleaning,
  "waterproofing-seepage": photos.roof,
};

export const postPhoto: Record<string, Photo> = {
  "roof-checklist-before-heavy-rain": photos.roof,
  "ac-not-cooling-checks": photos.acUnit,
  "damp-walls-seepage-leak-condensation": photos.damp,
  "water-heater-safety-before-winter": photos.waterHeater,
  "why-paint-peels": photos.paintingLadder,
};

/** 1200x630 version for social sharing. */
export const socialImage = (p: Photo) => (p.src.startsWith("http") ? `${p.src}?auto=format&fit=crop&w=1200&h=630&q=75&fm=jpg` : p.src);
