import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { breadcrumbSchema } from "@/lib/seo";
import { DemoNote } from "./DemoNote";
import type { Photo } from "@/config/images";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Art({ photo, className = "", parallax = false, mask = true, priority = false, sizes = "(min-width: 900px) 50vw, 100vw" }: { photo: Photo; className?: string; parallax?: boolean; mask?: boolean; priority?: boolean; sizes?: string }) {
  return (
    <div className={`art ${className}`} {...(mask ? { "data-mask": true } : {})}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} {...(parallax ? { "data-parallax": true } : {})} />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {all.map((c, i) => (
          <li key={c.path}>
            {i === all.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faqs">
      {items.map((f) => (
        <details key={f.q} name="faq">
          <summary><h3>{f.q}</h3><Plus aria-hidden="true" size={22} /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PageHead({ crumbs, title, intro, children }: { crumbs: { name: string; path: string }[]; title: string; intro: string; children?: React.ReactNode }) {
  return (
    <div className="pagehead wrap">
      <Breadcrumbs items={crumbs} />
      <h1 className="display h-page rise">{title}</h1>
      <div className="pagehead-intro rise" style={{ animationDelay: ".15s" }}>
        <p className="lede">{intro}</p>
        {children}
        <DemoNote className="mt-5" />
      </div>
    </div>
  );
}
