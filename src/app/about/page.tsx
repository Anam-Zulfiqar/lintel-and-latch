import Link from "next/link";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { Art, PageHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "About Our Home Maintenance Approach",
  description: "How Lintel & Latch approaches home maintenance: diagnosis first, written quotes, approval for changes and honest limits.",
  path: "/about",
  og: "about",
  keywords: ["home maintenance company"],
});

export default function About() {
  return (
    <>
      <PageHead crumbs={[{ name: "About", path: "/about" }]} title="Look first, then quote" intro={`${site.name} is built around a plain idea: home repairs go better when the owner understands what is wrong before paying to fix it.`} />
      <section className="wrap sec !pt-4 split">
        <Art src="/images/about.svg" alt="Illustration of an arched lattice screen lit from behind" className="aspect-[4/5]" parallax />
        <div className="prose self-end">
          <h2>What that looks like</h2>
          <p>A damp wall gets traced to a source before it gets painted. An AC that will not cool gets its filters, coils and leaks checked before anyone mentions gas. A tripping breaker is treated as a warning to follow, not a part to upsize.</p>
          <h2>What we ask of you</h2>
          <p>Tell us what you have noticed and when it started. Point out surfaces that need care, such as marble and wood. If something we say is unclear, ask: the decision stays with you.</p>
          <h2>Where we stop</h2>
          <p>Structural cracks, gas distribution lines and utility meters belong with qualified engineers or the utility itself. We will tell you when a job is one of these.</p>
        </div>
      </section>
      <section className="dark sec">
        <div className="wrap">
          <p className="statement max-w-[22ch]" data-split>A good visit ends with you knowing more about your house than you did that morning.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/services" className="btn btn-accent" data-magnetic>See the services</Link>
            <Link href="/contact" className="btn btn-line" data-magnetic>Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
