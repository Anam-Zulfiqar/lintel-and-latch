import Link from "next/link";
import { site } from "@/config/site";
import { ContactAction } from "@/components/Contact";
import { DemoNote } from "@/components/DemoNote";
import { services } from "@/content/services";
import { areas } from "@/content/areas";
import { posts } from "@/content/posts";
import { photos } from "@/config/images";
import { pageMeta } from "@/lib/seo";
import { Art, Faqs, JsonLd } from "@/components/ui";
import { faqSchema } from "@/lib/seo";
import { HouseExplorer } from "@/components/HouseExplorer";
import { Commitments } from "@/components/Commitments";
import { QuoteForm } from "@/components/QuoteForm";
import { PostCard } from "@/components/PostCard";

export const metadata = pageMeta({
  title: "Home Services Concept: Repairs & Maintenance",
  description: site.description,
  path: "/",
  keywords: ["home repair services", "home maintenance services"],
});

const faqs = [
  { q: "Which areas do you cover?", a: "The downtown, northern neighborhoods, riverside streets and outer suburbs. If your address is elsewhere, ask and we will tell you whether we can attend." },
  { q: "How do I get a quote?", a: "In this concept, a homeowner sends the form, calls or messages with their area and a short description. This demonstration does not collect or answer requests." },
  { q: "Is there a charge for a site visit?", a: "Any visit or inspection charge is stated when the visit is booked, so you can decide before anyone sets out." },
  { q: "Can one visit cover several jobs?", a: "Often, yes. List everything when you ask so the right people and materials can be planned." },
];

export default function Home() {
  return (
    <>
      <div className="hero">
        <Art photo={photos.hero} className="hero-photo" mask={false} priority sizes="100vw" />
        <div className="wrap hero-inner">
          <h1 className="display h-hero">
            <span className="line"><span>Care for the home</span></span>{" "}
            <span className="line"><span>you live in.</span></span>
          </h1>
          <div className="hero-copy">
            <p className="lede">Cooling, plumbing, electrics, paint, cleaning and damp treatment, with a written quote before work starts.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact#quote" className="btn btn-accent" data-magnetic>Request a quote</Link>
              <ContactAction kind="whatsapp" className="btn btn-line" data-magnetic>Message on WhatsApp</ContactAction>
            </div>
              <DemoNote />
          </div>
        </div>
      </div>

      <section className="sec wrap">
        <p className="statement max-w-[24ch]" data-split>Summer strains the cooling. Heavy rain finds the roof. Winter wakes the water heater. Every house has a calendar of its own.</p>
        <div className="split mt-14">
          <Art photo={photos.hallway} className="aspect-[4/3]" parallax />
          <div className="self-end">
            <p className="lede">We would rather look before we quote, explain what we found and leave you a note of what was done.</p>
            <p className="mt-5"><Link className="link" href="/about">How we work and why</Link></p>
          </div>
        </div>
      </section>

      <section className="dark sec !pb-10" aria-labelledby="services-h">
        <div className="wrap">
          <h2 id="services-h" className="display h-sec max-w-[13ch]" data-split>One house, six kinds of trouble</h2>
          <p className="lede mt-5">Scroll through the work, or <Link className="link" href="/services">see all services</Link>.</p>
          <HouseExplorer />
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="figures-h">
        <h2 id="figures-h" className="display h-sec mb-10" data-split>The short version</h2>
        <dl className="figures">
          {[
            [services.length, "services, from roof to water tank"],
            [areas.length, "neighborhood zones across town"],
            [1, "written quote to approve before work starts"],
            [0, "extra jobs carried out without your agreement"],
          ].map(([n, label]) => (
            <div className="figure" key={label}>
              <dt>{label}</dt>
              <dd data-count={n}>{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap sec !pt-0 split" aria-labelledby="process-h">
        <div>
          <h2 id="process-h" className="display h-sec" data-split>How a job runs</h2>
          <Art photo={photos.staircase} className="mt-10 aspect-[4/5] max-md:hidden" parallax />
        </div>
        <ol className="steps">
          <li><div><h3>Tell us what you see</h3><p>A call, a message or the form. Your neighborhood, the problem and a photo if you have one.</p></div></li>
          <li><div><h3>We diagnose</h3><p>Simple jobs can be priced from your description. Leaks, damp and electrical faults usually need a visit.</p></div></li>
          <li><div><h3>You get a written quote</h3><p>Scope, materials and price, so you can compare and decide without pressure.</p></div></li>
          <li><div><h3>Work and walk-through</h3><p>We do the agreed job, clear up, show you the result and note anything to watch.</p></div></li>
        </ol>
      </section>

      <Commitments />

      <section className="sec wrap" aria-labelledby="areas-h">
        <h2 id="areas-h" className="display h-sec mb-10" data-split>Where we work</h2>
        <div className="rows">
          {areas.map((a) => (
            <Link key={a.slug} href={`/service-areas/${a.slug}`}>
              <h3>{a.name}</h3>
              <p>{a.places.join(", ")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec !pt-0" aria-labelledby="journal-h">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="journal-h" className="display h-sec" data-split>From the journal</h2>
          <Link className="link" href="/blog">All articles</Link>
        </div>
        <div className="journal">{posts.slice(0, 2).map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>

      <section className="dark pt-[clamp(4.5rem,10vw,9rem)]" id="quote">
        <div className="wrap split">
          <div className="pb-16">
            <h2 className="display h-sec mb-8" data-split>Before you ask</h2>
            <Faqs items={faqs} />
          </div>
          <QuoteForm />
        </div>
        <JsonLd data={faqSchema(faqs)} />
      </section>
    </>
  );
}
