import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "What Lintel & Latch collects through its enquiry forms, how it is used, what your browser stores and how to ask for deletion.",
  path: "/privacy-policy",
});

export default function Privacy() {
  return (
    <>
      <PageHead crumbs={[{ name: "Privacy policy", path: "/privacy-policy" }]} title="Privacy policy" intro="Plain answers about the information this website handles. Last updated 27 December 2026." />
      <div className="wrap sec !pt-0">
        <div className="prose lg:ml-[41.6%]">
          {site.isDemo && <p><strong>This is a demonstration website.</strong> Unless an inbox has been connected, enquiries are checked and then discarded.</p>}
          <h2>What the forms collect</h2>
          <p>Your name, phone number, chosen service, area and description. Please do not include identity document numbers, bank details or passwords.</p>
          <h2>How it is used</h2>
          <p>To reply to your enquiry and arrange any work you ask for. It is not sold or used for advertising.</p>
          <h2>Who processes it</h2>
          <p>The website host processes technical data such as IP address in its server logs. Some photographs load from Unsplash, which therefore receives your IP address and browser details. If an enquiry inbox is connected, the provider of that service receives the form contents.</p>
          <h2>Cookies and storage</h2>
          <p>This site sets no advertising or analytics cookies. It stores one value in your browser for the current session so the opening animation plays once.</p>
          <h2>WhatsApp, phone and email</h2>
          <p>If you contact us this way, the service you use applies its own privacy terms.</p>
          <h2>Your choices</h2>
          <p>Ask to see, correct or delete your details by writing to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </div>
    </>
  );
}
