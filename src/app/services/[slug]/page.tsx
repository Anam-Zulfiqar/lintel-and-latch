import Link from "next/link";
import { notFound } from "next/navigation";
import { site, whatsappLink } from "@/config/site";
import { services, getService } from "@/content/services";
import { areas } from "@/content/areas";
import { getPost } from "@/content/posts";
import { absoluteUrl, businessId, faqSchema, pageMeta } from "@/lib/seo";
import { Art, Faqs, JsonLd, PageHead } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";
import { servicePhoto } from "@/config/images";
import { ServiceIcon } from "@/components/icons";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.metaDescription, path: `/services/${s.slug}`, photo: servicePhoto[s.slug], keywords: [s.keywords.primary, ...s.keywords.secondary] });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path }]} title={s.h1} intro={s.intro}>
        <div className="flex flex-wrap gap-3">
          <a href="#enquire" className="btn btn-dark" data-magnetic>Ask about this service</a>
          <a href={whatsappLink(`Hello, I need help with ${s.name.toLowerCase()}.`)} className="btn btn-line" data-magnetic>Message on WhatsApp</a>
        </div>
      </PageHead>
      <Art photo={servicePhoto[s.slug]} className="banner" parallax mask={false} priority sizes="100vw" />

      <section className="wrap sec split">
        <h2 className="display h-sec" data-split>When to call</h2>
        <ul className="checks">{s.signs.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="dark sec">
        <div className="wrap split">
          <div>
            <h2 className="display h-sec" data-split>What the work covers</h2>
            <ServiceIcon slug={s.slug} className="mt-8 h-14 w-14 text-accent-soft" />
          </div>
          <div>
            {s.includes.map((i) => (
              <div key={i.title} className="border-t border-paper/25 py-6">
                <h3 className="mb-2 text-3xl">{i.title}</h3>
                <p>{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="commit">
        <div className="wrap split">
          <h2 className="display h-sec">{s.note.title}</h2>
          <p className="lede">{s.note.body}</p>
        </div>
      </section>

      <section className="wrap sec split">
        <h2 className="display h-sec" data-split>Common questions</h2>
        <Faqs items={s.faqs} />
      </section>

      <section id="enquire" className="dark pt-20">
        <div className="wrap split">
          <div className="pb-16">
            <h2 className="display h-sec">Prefer to talk?</h2>
            <p className="lede mt-5">Call <a className="link" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, {site.hours.display}.</p>
            <h3 className="mt-12 mb-3 text-2xl">Useful reading</h3>
            <ul className="space-y-2">{s.related.map((r) => <li key={r}><Link className="link" href={`/blog/${r}`}>{getPost(r)!.title}</Link></li>)}</ul>
            <h3 className="mt-10 mb-3 text-2xl">Areas served</h3>
            <ul className="space-y-2">{areas.map((a) => <li key={a.slug}><Link className="link" href={`/service-areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
          </div>
          <QuoteForm service={s.slug} heading={`Enquire about ${s.name.toLowerCase()}`} />
        </div>
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, serviceType: s.name, description: s.metaDescription, url: absoluteUrl(path), provider: { "@id": businessId }, areaServed: areas.map((a) => ({ "@type": "Place", name: a.name })) }} />
      <JsonLd data={faqSchema(s.faqs)} />
    </>
  );
}
