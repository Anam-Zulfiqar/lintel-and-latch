import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "What this demonstration website does with form entries, server logs, photographs and browser storage.",
  path: "/privacy-policy",
});

export default function Privacy() {
  return (
    <>
      <PageHead crumbs={[{ name: "Privacy policy", path: "/privacy-policy" }]} title="Privacy policy" intro="Plain answers about the information this website handles. Last updated 27 December 2026." />
      <div className="wrap sec !pt-0">
        <div className="prose lg:ml-[41.6%]">
          <p><strong>{site.disclosure}</strong></p>
          <h2>The forms</h2>
          <p>What you type is checked inside your browser. It is not sent to a server, stored or read by anyone. Use made-up details anyway.</p>
          <h2>Technical data</h2>
          <p>The website host processes data such as your IP address in its server logs. Some photographs load from Unsplash, which therefore receives your IP address and browser details.</p>
          <h2>Cookies and storage</h2>
          <p>This site sets no advertising or analytics cookies. It stores one value in your browser for the current session so the opening animation plays once.</p>
        </div>
      </div>
    </>
  );
}
