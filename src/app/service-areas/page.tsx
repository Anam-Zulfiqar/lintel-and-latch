import Link from "next/link";
import { areas } from "@/content/areas";
import { pageMeta } from "@/lib/seo";
import { Art, PageHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Service Areas and Neighbourhoods",
  description: "Lintel & Latch covers the city centre, north side, riverside and outer suburbs. Find notes for your part of town.",
  path: "/service-areas",
  og: "service-areas",
  keywords: ["home services in my area", "local home maintenance"],
});

export default function Areas() {
  return (
    <>
      <PageHead crumbs={[{ name: "Service areas", path: "/service-areas" }]} title="Neighbourhoods we serve" intro="Houses differ from one part of the city to another, and so does getting to them. Choose your area for what to check and tell us." />
      <section className="wrap sec !pt-4">
        <div className="rows">
          {areas.map((a) => (
            <Link key={a.slug} href={`/service-areas/${a.slug}`}>
              <h2>{a.name}</h2>
              <p>{a.places.join(", ")}</p>
            </Link>
          ))}
        </div>
        <p className="mt-10">Not listed? <Link className="link" href="/contact">Ask whether we can attend</Link>.</p>
      </section>
      <Art src="/images/hero.svg" alt="Illustration of a house with green hills behind it" className="banner" parallax />
    </>
  );
}
