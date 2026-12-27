import Link from "next/link";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { services } from "@/content/services";
import { measured } from "@/content/measured";

export const metadata = pageMeta({
  title: "Project Case Study: Local SEO Demonstration",
  description: "How this demonstration website was planned and built: brief, design, technical SEO, measured results and a clearly labeled simulation.",
  path: "/project",
});

/** Invented planning figures. They do not describe this website or any real business. */
const simulated: [string, number, number][] = [
  ["Month 1", 40, 1],
  ["Month 2", 90, 3],
  ["Month 3", 180, 6],
  ["Month 4", 290, 11],
  ["Month 5", 420, 17],
  ["Month 6", 560, 24],
];

export default function Project() {
  return (
    <>
      <PageHead crumbs={[{ name: "About this project", path: "/project" }]} title="About this project" intro={site.disclosure} />
      <div className="wrap sec !pt-4">
        <div className="prose lg:ml-[20%]">
          <h2>The brief</h2>
          <p>Show how a home services company in the United States could present itself and be found in search, using a fictional business so that no real company is imitated.</p>

          <h2>What was built</h2>
          <ul>
            <li>A responsive Next.js site with service, area, article and contact pages</li>
            <li>A unique title, description and canonical URL for each page</li>
            <li>A sitemap, robots file, social sharing tags and Search Console verification support</li>
            <li>Structured data for the website, breadcrumbs, articles and FAQs</li>
            <li>Original copy, internal linking, a quote form that sends nothing, and demonstration call and WhatsApp buttons</li>
          </ul>
          <p>There is no business, address or review markup, because there is no real business to describe.</p>

          <h2>Target searches</h2>
          <p>These phrases are planning assumptions. No search volume data was used and no ranking is claimed.</p>
          <div className="table-scroll">
            <table className="metrics">
              <thead><tr><th scope="col">Page</th><th scope="col">Primary phrase</th><th scope="col">Intent</th></tr></thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}><td><Link className="link" href={`/services/${s.slug}`}>{s.name}</Link></td><td>{s.keywords.primary}</td><td>{s.keywords.intent}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Actual results</h2>
          {measured.rows.length > 0 && (
            <div className="table-scroll">
              <table className="metrics">
                <caption>Measured in a lab test on {measured.date}. Not real visitor data.</caption>
                <tbody>{measured.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
              </table>
            </div>
          )}
          <p>No traffic, ranking, customer or revenue results are reported for this website.</p>

          <h2>Simulated campaign scenario</h2>
          <p><strong>Every number in this table is invented</strong> to show how a campaign report could be laid out. None of it was measured, and it is not a forecast or a promise.</p>
          <div className="table-scroll">
            <table className="metrics">
              <caption>SIMULATED. Not data from this or any website.</caption>
              <thead><tr><th scope="col">Period</th><th scope="col">Simulated organic visits</th><th scope="col">Simulated quote requests</th></tr></thead>
              <tbody>{simulated.map(([m, v, q]) => <tr key={m}><th scope="row">{m}</th><td>{v}</td><td>{q}</td></tr>)}</tbody>
            </table>
          </div>

          <h2>For a real client</h2>
          <p>Real contact details, service area, photographs of completed work and permitted reviews would replace the demonstration content, followed by a Business Profile for the genuine company and tracking of real results.</p>
        </div>
      </div>
    </>
  );
}
