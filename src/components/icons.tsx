import type { SVGProps } from "react";

const base = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const glyphs: Record<string, React.ReactNode> = {
  "ac-servicing": <><rect x="5" y="9" width="38" height="14" rx="6" /><path d="M11 18h26M14 29c-2 4 2 6 0 10M24 29c-2 4 2 6 0 10M34 29c-2 4 2 6 0 10" /></>,
  "plumbing": <><path d="M7 14h18a8 8 0 0 1 8 8v4M5 8v12M28 26h10" /><path d="M33 33c3 4 4 6 4 7a4 4 0 0 1-8 0c0-1 1-3 4-7Z" /></>,
  "electrician": <><path d="M14 42V22a10 10 0 0 1 20 0v20M8 42h32" /><path d="m26 19-6 10h8l-6 10" /></>,
  "house-painting": <><rect x="8" y="7" width="28" height="11" rx="3" /><path d="M36 12h5v12H24v6" /><rect x="21" y="30" width="6" height="12" rx="2" /></>,
  "deep-cleaning": <><path d="M24 6c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16Z" /><path d="M39 36v7M35.5 39.5h7" /></>,
  "waterproofing-seepage": <><path d="M6 24 24 10l18 14M11 24v18h26V24" /><path d="M24 24c4 5 6 8 6 10a6 6 0 0 1-12 0c0-2 2-5 6-10Z" /></>,
};

export function ServiceIcon({ slug, ...props }: { slug: string } & SVGProps<SVGSVGElement>) {
  return <svg {...base} {...props}>{glyphs[slug]}</svg>;
}

export function Mark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} strokeWidth={3} {...props}>
      <path pathLength={1} d="M10 42V22C10 13 16 8 24 5c8 3 14 8 14 17v20H10" />
      <circle pathLength={1} cx="24" cy="21" r="5.5" />
      <path pathLength={1} d="M24 27v13M24 34h5" />
    </svg>
  );
}

export function WhatsAppGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 20.5 5 16.2A8.5 8.5 0 1 1 8 19.1Z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2.3-1.1-1 1.1c-1.2-.4-2.3-1.5-2.7-2.7l1.1-1L10.5 7.5 9 8.500Z" />
    </svg>
  );
}
