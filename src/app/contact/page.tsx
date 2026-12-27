import { site, whatsappLink } from "@/config/site";
import { photos } from "@/config/images";
import { businessId, absoluteUrl, pageMeta } from "@/lib/seo";
import { JsonLd, PageHead } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = pageMeta({
  title: "Contact Us for a Home Service Quote",
  description: "Request a home service quote by form, phone or WhatsApp. Open Monday to Saturday, 9am to 7pm.",
  path: "/contact",
  photo: photos.hallway,
  keywords: ["home services quote"],
});

export default function Contact() {
  return (
    <>
      <PageHead crumbs={[{ name: "Contact", path: "/contact" }]} title="Tell us what needs fixing" intro="Your neighbourhood, a short description and a photo on WhatsApp are usually enough to begin." />
      <section id="quote" className="dark pt-16">
        <div className="wrap split">
          <div className="pb-16">
            <h2 className="sr-only">Contact details</h2>
            <dl className="space-y-7">
              <div><dt className="opacity-70">Phone</dt><dd className="font-display text-4xl font-bold"><a href={`tel:${site.phone.tel}`}>{site.phone.display}</a></dd></div>
              <div><dt className="opacity-70">WhatsApp</dt><dd><a className="link" href={whatsappLink()}>Start a chat</a></dd></div>
              <div><dt className="opacity-70">Email</dt><dd><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt className="opacity-70">Office</dt><dd>{site.address.street}, {site.address.city} {site.address.postalCode}</dd></div>
              <div><dt className="opacity-70">Hours</dt><dd>{site.hours.display}</dd></div>
            </dl>
            <p className="mt-10 max-w-[34ch] border-t border-paper/25 pt-5">For a gas smell, fire or live electrical danger, do not wait for a form reply. Get out safely and contact the emergency service or utility.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: absoluteUrl("/contact"), about: { "@id": businessId } }} />
    </>
  );
}
