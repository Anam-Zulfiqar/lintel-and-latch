import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { posts, getPost } from "@/content/posts";
import { getService } from "@/content/services";
import { absoluteUrl, businessId, pageMeta } from "@/lib/seo";
import { postPhoto, socialImage } from "@/config/images";
import { Art, JsonLd, PageHead } from "@/components/ui";
import { PostCard, formatDate } from "@/components/PostCard";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/blog/${p.slug}`, photo: postPhoto[p.slug], keywords: [p.keyword], type: "article", publishedTime: p.date });
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const service = getService(p.service)!;
  const path = `/blog/${p.slug}`;
  return (
    <article>
      <PageHead crumbs={[{ name: "Journal", path: "/blog" }, { name: p.title, path }]} title={p.title} intro={p.intro}>
        <p className="italic">{p.category}. Published <time dateTime={p.date}>{formatDate(p.date)}</time> by the {site.name} team.</p>
      </PageHead>
      <Art photo={postPhoto[p.slug]} className="banner" parallax mask={false} priority sizes="100vw" />
      <div className="wrap sec split">
        <aside>
          <div className="lg:sticky lg:top-28">
            <h2 className="mb-3 text-3xl">Need a hand?</h2>
            <p className="mb-5">{service.teaser}</p>
            <Link className="btn btn-dark" href={`/services/${service.slug}`} data-magnetic>{service.name}</Link>
          </div>
        </aside>
        <div className="prose">
          {p.blocks.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              {b.p?.map((t) => <p key={t}>{t}</p>)}
              {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <p className="!mt-10 text-base italic">This is general guidance, not an inspection of your property.</p>
        </div>
      </div>
      <section className="wrap sec !pt-0">
        <h2 className="display h-sec mb-10">Keep reading</h2>
        <div className="journal">{posts.filter((x) => x.slug !== p.slug).slice(0, 2).map((x) => <PostCard key={x.slug} post={x} />)}</div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.metaDescription, datePublished: p.date, dateModified: p.date, image: socialImage(postPhoto[p.slug]), mainEntityOfPage: absoluteUrl(path), author: { "@id": businessId }, publisher: { "@id": businessId } }} />
    </article>
  );
}
