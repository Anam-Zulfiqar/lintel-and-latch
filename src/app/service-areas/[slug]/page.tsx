import Link from "next/link";
import { notFound } from "next/navigation";
import { areas, getArea } from "@/content/areas";
import { getService } from "@/content/services";
import { photos } from "@/config/images";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";

export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.metaDescription, path: `/service-areas/${a.slug}`, photo: photos.exterior, keywords: [a.keyword] });
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHead crumbs={[{ name: "Service areas", path: "/service-areas" }, { name: a.name, path: `/service-areas/${a.slug}` }]} title={a.h1} intro={a.intro}>
        <p><strong>Includes:</strong> {a.places.join(", ")}.</p>
      </PageHead>
      <section className="wrap sec !pt-4 split">
        <div>
          <h2 className="display h-sec mb-6">Often requested here</h2>
          <ul className="checks">
            {a.services.map((slug) => (
              <li key={slug}><Link className="link" href={`/services/${slug}`}>{getService(slug)!.name}</Link><br />{getService(slug)!.teaser}</li>
            ))}
          </ul>
        </div>
        <div className="prose">
          {a.body.map((b) => (<div key={b.title}><h2>{b.title}</h2><p>{b.text}</p></div>))}
        </div>
      </section>
      <section className="dark pt-20">
        <div className="wrap split">
          <div className="pb-16"><h2 className="display h-sec">Book a look in {a.name}</h2><p className="lede mt-5">Add your street or postcode so the visit can be planned.</p></div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
