import Link from "next/link";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { Art, PageHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Home Maintenance and Repair Services",
  description: "Six home services: AC, plumbing, electrical work, painting, deep cleaning and seepage treatment. Compare and request a quote.",
  path: "/services",
  og: "services",
  keywords: ["home maintenance services", "handyman services"],
});

export default function Services() {
  return (
    <>
      <PageHead crumbs={[{ name: "Services", path: "/services" }]} title="Home maintenance services" intro="Pick the closest match. If your problem crosses two of them, as damp often does, describe it and we will work out who should look." />
      <section className="wrap sec !pt-4">
        <div className="rows">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              <h2>{s.name}</h2>
              <p>{s.teaser}</p>
            </Link>
          ))}
        </div>
      </section>
      <Art src="/images/deep-cleaning.svg" alt="Illustration of a sunlit living room with a sofa, rug and arched window" className="banner" parallax />
    </>
  );
}
