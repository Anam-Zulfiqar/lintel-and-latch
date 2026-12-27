import { site } from "@/config/site";
import { ContactAction } from "@/components/Contact";
import { photos } from "@/config/images";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = pageMeta({
  title: "Home Service Quote Form Demo",
  description: "A demonstration quote form and contact buttons for a fictional home services business. Nothing is sent or stored.",
  path: "/contact",
  photo: photos.hallway,
  keywords: ["home services quote"],
});

export default function Contact() {
  return (
    <>
      <PageHead crumbs={[{ name: "Contact", path: "/contact" }]} title="How a quote request works" intro="A neighborhood, a short description and a photo are usually enough to begin. This page does not send anything." />
      <section id="quote" className="dark pt-16">
        <div className="wrap split">
          <div className="pb-16">
            <h2 className="sr-only">Contact details</h2>
            <p className="lede max-w-[36ch]">This concept business has no phone line, inbox or office. The buttons and form show how contact would work on a client website.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ContactAction kind="call" className="btn btn-line">Call</ContactAction>
              <ContactAction kind="whatsapp" className="btn btn-line">WhatsApp</ContactAction>
            </div>
            <p className="mt-8">Example hours: {site.hoursExample}.</p>
            <p className="mt-10 max-w-[34ch] border-t border-paper/25 pt-5">This site cannot receive requests. For a gas smell, fire or electrical danger, get out safely and call 911 or your utility.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
